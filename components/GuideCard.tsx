'use client';

import { useState } from 'react';
import { BookOpen, Share2, Eye, Clock } from 'lucide-react';
import { LegalGuide } from '@/lib/types';
import { cn } from '@/lib/utils';

interface GuideCardProps {
  guide: LegalGuide;
  variant?: 'static' | 'dynamic';
  onView?: (guide: LegalGuide) => void;
  onShare?: (guide: LegalGuide) => void;
  className?: string;
}

export function GuideCard({ 
  guide, 
  variant = 'static', 
  onView, 
  onShare,
  className 
}: GuideCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleView = () => {
    setIsExpanded(!isExpanded);
    onView?.(guide);
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    onShare?.(guide);
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      traffic_stops: 'from-blue-500 to-cyan-500',
      searches: 'from-purple-500 to-pink-500',
      arrests: 'from-red-500 to-orange-500',
      questioning: 'from-green-500 to-teal-500',
      general_rights: 'from-indigo-500 to-purple-500',
    };
    return colors[category as keyof typeof colors] || 'from-gray-500 to-gray-600';
  };

  const formatContent = (content: string) => {
    return content
      .split('\n')
      .map((line, index) => {
        if (line.startsWith('**') && line.endsWith('**')) {
          return (
            <h3 key={index} className="font-semibold text-lg mt-4 mb-2 text-white">
              {line.replace(/\*\*/g, '')}
            </h3>
          );
        }
        if (line.startsWith('•')) {
          return (
            <li key={index} className="ml-4 mb-1 text-gray-100">
              {line.substring(1).trim()}
            </li>
          );
        }
        if (line.trim()) {
          return (
            <p key={index} className="mb-2 text-gray-100">
              {line}
            </p>
          );
        }
        return null;
      })
      .filter(Boolean);
  };

  return (
    <div className={cn('feature-card', className)}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={cn(
            'w-12 h-12 rounded-lg flex items-center justify-center bg-gradient-to-r',
            getCategoryColor(guide.category)
          )}>
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-lg text-white">{guide.title}</h3>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <Clock className="w-4 h-4" />
              <span>Updated {guide.lastUpdated.toLocaleDateString()}</span>
              {variant === 'dynamic' && (
                <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-2 py-1 rounded-full text-xs">
                  AI Generated
                </span>
              )}
            </div>
          </div>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={handleView}
            className="p-2 rounded-lg bg-white bg-opacity-10 hover:bg-opacity-20 transition-all duration-200"
          >
            <Eye className="w-4 h-4 text-white" />
          </button>
          <button
            onClick={handleShare}
            className="p-2 rounded-lg bg-white bg-opacity-10 hover:bg-opacity-20 transition-all duration-200"
          >
            <Share2 className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="mt-4 p-4 bg-black bg-opacity-20 rounded-lg">
          <div className="prose prose-invert max-w-none">
            {formatContent(guide.content)}
          </div>
        </div>
      )}

      {!isExpanded && (
        <p className="text-gray-200 text-sm line-clamp-3">
          {guide.content.split('\n')[0]}
        </p>
      )}
    </div>
  );
}
