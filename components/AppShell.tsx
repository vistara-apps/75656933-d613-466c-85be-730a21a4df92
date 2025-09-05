'use client';

import { useState, useEffect } from 'react';
import { BookOpen, FileText, Mic, Settings2, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AppShellProps {
  children: React.ReactNode;
  currentView: string;
  onViewChange: (view: string) => void;
}

export function AppShell({ children, currentView, onViewChange }: AppShellProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const navItems = [
    { id: 'guides', label: 'Guides', icon: BookOpen },
    { id: 'scripts', label: 'Scripts', icon: FileText },
    { id: 'records', label: 'Records', icon: Mic },
  ];

  return (
    <div className="min-h-screen flex">
      {/* Floating background shapes */}
      <div className="floating-shapes">
        <div className="shape w-16 h-16 bg-white rounded-full"></div>
        <div className="shape w-12 h-12 bg-pink-300 rounded-lg"></div>
        <div className="shape w-20 h-20 bg-purple-300 rounded-full"></div>
        <div className="shape w-8 h-8 bg-blue-300 rounded-lg"></div>
      </div>

      {/* Sidebar - Desktop */}
      {!isMobile && (
        <div className="w-64 glass-card m-4 p-6 h-fit">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">KYR</span>
            </div>
            <div>
              <h1 className="font-bold text-lg">KnowYour</h1>
              <p className="text-sm opacity-75">RightsCards</p>
            </div>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id)}
                  className={cn(
                    'nav-item w-full text-left',
                    currentView === item.id && 'active'
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-8 pt-6 border-t border-white border-opacity-20">
            <button
              onClick={() => onViewChange('settings')}
              className={cn(
                'nav-item w-full text-left',
                currentView === 'settings' && 'active'
              )}
            >
              <Settings2 className="w-5 h-5" />
              <span>Settings</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 p-4">
        <div className="max-w-4xl mx-auto">
          {children}
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      {isMobile && (
        <div className="fixed bottom-0 left-0 right-0 glass-card m-4 rounded-lg">
          <div className="flex items-center justify-around p-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id)}
                  className={cn(
                    'flex flex-col items-center gap-1 p-2 rounded-lg transition-all duration-200',
                    currentView === item.id 
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' 
                      : 'text-white opacity-75 hover:opacity-100'
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs">{item.label}</span>
                </button>
              );
            })}
            <button
              onClick={() => onViewChange('emergency')}
              className="flex flex-col items-center gap-1 p-2 rounded-lg bg-red-500 text-white"
            >
              <Plus className="w-5 h-5" />
              <span className="text-xs">Emergency</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
