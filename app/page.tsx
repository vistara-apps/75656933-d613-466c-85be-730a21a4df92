'use client';

import { useState, useEffect } from 'react';
import { AppShell } from '@/components/AppShell';
import { GuideCard } from '@/components/GuideCard';
import { ActionButtons } from '@/components/ActionButtons';
import { ChatInterface } from '@/components/ChatInterface';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar } from '@coinbase/onchainkit/identity';
import { useMiniKit } from '@coinbase/onchainkit/minikit';
import { BookOpen, Zap, FileText, Mic, Share2, Plus, AlertTriangle, Settings2 } from 'lucide-react';
import { SAMPLE_GUIDES, INTERACTION_TYPES, EMERGENCY_SCRIPTS } from '@/lib/constants';
import { generateScript, generateKnowledgeCard } from '@/lib/openai';
import { LegalGuide, InteractionType, KnowledgeCard } from '@/lib/types';
import { getCurrentLocation, formatLocation, generateCardId } from '@/lib/utils';

export default function HomePage() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedGuide, setSelectedGuide] = useState<LegalGuide | null>(null);
  const [generatedCards, setGeneratedCards] = useState<KnowledgeCard[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const { setFrameReady } = useMiniKit();

  useEffect(() => {
    setFrameReady();
  }, [setFrameReady]);

  const handleGenerateScript = async (prompt: string): Promise<string> => {
    try {
      const location = await getCurrentLocation();
      return await generateScript({
        interactionType: 'general',
        location: formatLocation(location.coords.latitude, location.coords.longitude),
        specificSituation: prompt,
      });
    } catch (error) {
      console.error('Error generating script:', error);
      return "I'm having trouble generating a custom script right now. Please refer to our pre-written guides for immediate help.";
    }
  };

  const handleGenerateCard = async (guide: LegalGuide) => {
    setIsGenerating(true);
    try {
      const cardData = await generateKnowledgeCard({
        title: guide.title,
        content: guide.content,
      });

      const newCard: KnowledgeCard = {
        id: generateCardId(),
        title: cardData.title,
        summary: cardData.summary,
        keyPoints: cardData.keyPoints,
        timestamp: new Date(),
      };

      setGeneratedCards(prev => [newCard, ...prev]);
    } catch (error) {
      console.error('Error generating card:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleEmergencyAction = async (action: string, data?: any) => {
    try {
      const location = await getCurrentLocation();
      const locationStr = formatLocation(location.coords.latitude, location.coords.longitude);
      
      switch (action) {
        case 'start_recording':
          console.log('Starting recording...');
          // In a real app, this would start actual recording
          break;
        case 'stop_recording':
          console.log('Stopping recording...', data);
          break;
        case 'send_alert':
          console.log('Sending emergency alert...', locationStr);
          // In a real app, this would send alerts via Farcaster/SMS
          break;
        case 'share':
          console.log('Sharing content...');
          break;
      }
    } catch (error) {
      console.error('Error handling emergency action:', error);
    }
  };

  const renderHomeView = () => (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-xl">KYR</span>
          </div>
          <div className="text-left">
            <h1 className="text-4xl font-bold text-white">Know Your Rights</h1>
            <p className="text-gray-200">Instant legal guides in your pocket</p>
          </div>
        </div>

        <Wallet>
          <ConnectWallet>
            <Avatar className="h-6 w-6" />
            <Name />
          </ConnectWallet>
        </Wallet>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="feature-card text-center">
          <BookOpen className="w-12 h-12 text-purple-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">Legal Guides</h3>
          <p className="text-gray-200 mb-4">Access comprehensive guides for common police interactions</p>
          <button 
            onClick={() => setCurrentView('guides')}
            className="btn-primary w-full"
          >
            Browse Guides
          </button>
        </div>

        <div className="feature-card text-center">
          <Zap className="w-12 h-12 text-pink-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">AI Scripts</h3>
          <p className="text-gray-200 mb-4">Get personalized scripts for your specific situation</p>
          <button 
            onClick={() => setCurrentView('scripts')}
            className="btn-primary w-full"
          >
            Generate Script
          </button>
        </div>

        <div className="feature-card text-center">
          <AlertTriangle className="w-12 h-12 text-red-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">Emergency</h3>
          <p className="text-gray-200 mb-4">Quick access to recording and alert features</p>
          <button 
            onClick={() => setCurrentView('emergency')}
            className="btn-primary w-full bg-red-500 hover:bg-red-600"
          >
            Emergency Mode
          </button>
        </div>
      </div>

      {/* Recent Cards */}
      {generatedCards.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white">Recent Knowledge Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {generatedCards.slice(0, 4).map((card) => (
              <div key={card.id} className="glass-card p-4">
                <h3 className="font-semibold text-white mb-2">{card.title}</h3>
                <p className="text-gray-200 text-sm mb-3">{card.summary}</p>
                <div className="space-y-1">
                  {card.keyPoints.slice(0, 3).map((point, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm text-gray-300">
                      <div className="w-1 h-1 bg-purple-400 rounded-full"></div>
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
                <button className="mt-3 text-purple-400 text-sm hover:text-purple-300">
                  Share Card
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderGuidesView = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">Legal Guides</h1>
        <button 
          onClick={() => setCurrentView('home')}
          className="btn-secondary"
        >
          Back to Home
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {SAMPLE_GUIDES.map((guide) => (
          <GuideCard
            key={guide.guideId}
            guide={guide}
            onView={setSelectedGuide}
            onShare={() => handleGenerateCard(guide)}
          />
        ))}
      </div>

      {isGenerating && (
        <div className="text-center py-8">
          <div className="inline-flex items-center gap-2 text-white">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
            <span>Generating knowledge card...</span>
          </div>
        </div>
      )}
    </div>
  );

  const renderScriptsView = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">AI Scripts</h1>
        <button 
          onClick={() => setCurrentView('home')}
          className="btn-secondary"
        >
          Back to Home
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-white">Quick Scripts</h2>
          {INTERACTION_TYPES.map((type) => (
            <div key={type.value} className="glass-card p-4">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">{type.icon}</span>
                <h3 className="font-semibold text-white">{type.label}</h3>
              </div>
              <p className="text-gray-200 text-sm mb-3">
                {EMERGENCY_SCRIPTS[type.value as keyof typeof EMERGENCY_SCRIPTS]}
              </p>
              <button 
                onClick={() => handleGenerateScript(`Generate a script for ${type.label.toLowerCase()}`)}
                className="btn-primary w-full"
              >
                Generate Custom Script
              </button>
            </div>
          ))}
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white mb-4">AI Assistant</h2>
          <ChatInterface 
            onGenerateScript={handleGenerateScript}
            placeholder="Describe your situation for a custom script..."
          />
        </div>
      </div>
    </div>
  );

  const renderEmergencyView = () => (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white mb-2">Emergency Mode</h1>
        <p className="text-gray-200">Quick access to recording and alert features</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass-card p-8 text-center">
          <h2 className="text-xl font-semibold text-white mb-6">Record Interaction</h2>
          <ActionButtons 
            variant="record" 
            onAction={handleEmergencyAction}
          />
        </div>

        <div className="glass-card p-8 text-center">
          <h2 className="text-xl font-semibold text-white mb-6">Send Alert</h2>
          <ActionButtons 
            variant="alert" 
            onAction={handleEmergencyAction}
          />
        </div>
      </div>

      <div className="glass-card p-6">
        <h2 className="text-xl font-semibold text-white mb-4">Emergency Contacts</h2>
        <p className="text-gray-200 mb-4">
          Set up trusted contacts who will be notified in case of emergency
        </p>
        <button className="btn-primary">
          <Plus className="w-4 h-4 mr-2" />
          Add Emergency Contact
        </button>
      </div>

      <div className="text-center">
        <button 
          onClick={() => setCurrentView('home')}
          className="btn-secondary"
        >
          Exit Emergency Mode
        </button>
      </div>
    </div>
  );

  const renderCurrentView = () => {
    switch (currentView) {
      case 'guides':
        return renderGuidesView();
      case 'scripts':
        return renderScriptsView();
      case 'records':
        return <div className="text-center text-white">Records view coming soon...</div>;
      case 'emergency':
        return renderEmergencyView();
      case 'settings':
        return <div className="text-center text-white">Settings view coming soon...</div>;
      default:
        return renderHomeView();
    }
  };

  return (
    <AppShell currentView={currentView} onViewChange={setCurrentView}>
      {renderCurrentView()}
    </AppShell>
  );
}
