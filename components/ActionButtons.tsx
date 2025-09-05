'use client';

import { useState, useEffect } from 'react';
import { Mic, MicOff, AlertTriangle, Share2, Play, Square } from 'lucide-react';
import { cn, formatDuration } from '@/lib/utils';

interface ActionButtonsProps {
  variant: 'record' | 'alert' | 'share';
  onAction?: (action: string, data?: any) => void;
  disabled?: boolean;
  className?: string;
}

export function ActionButtons({ variant, onAction, disabled = false, className }: ActionButtonsProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [alertSent, setAlertSent] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const handleRecord = () => {
    if (isRecording) {
      // Stop recording
      setIsRecording(false);
      setRecordingTime(0);
      onAction?.('stop_recording', { duration: recordingTime });
    } else {
      // Start recording
      setIsRecording(true);
      setRecordingTime(0);
      onAction?.('start_recording');
    }
  };

  const handleAlert = () => {
    setAlertSent(true);
    onAction?.('send_alert');
    setTimeout(() => setAlertSent(false), 3000);
  };

  const handleShare = () => {
    onAction?.('share');
  };

  if (variant === 'record') {
    return (
      <div className={cn('flex flex-col items-center gap-4', className)}>
        <button
          onClick={handleRecord}
          disabled={disabled}
          className={cn(
            'w-20 h-20 rounded-full flex items-center justify-center transition-all duration-200 shadow-lg',
            isRecording
              ? 'bg-red-500 hover:bg-red-600 animate-pulse-slow'
              : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600',
            disabled && 'opacity-50 cursor-not-allowed'
          )}
        >
          {isRecording ? (
            <Square className="w-8 h-8 text-white" />
          ) : (
            <Mic className="w-8 h-8 text-white" />
          )}
        </button>
        
        {isRecording && (
          <div className="text-center">
            <div className="text-2xl font-mono text-white">
              {formatDuration(recordingTime)}
            </div>
            <p className="text-sm text-gray-300">Recording in progress...</p>
          </div>
        )}
        
        <p className="text-sm text-center text-gray-200 max-w-xs">
          {isRecording ? 'Tap to stop recording' : 'Tap to start recording interaction'}
        </p>
      </div>
    );
  }

  if (variant === 'alert') {
    return (
      <div className={cn('flex flex-col items-center gap-4', className)}>
        <button
          onClick={handleAlert}
          disabled={disabled || alertSent}
          className={cn(
            'w-20 h-20 rounded-full flex items-center justify-center transition-all duration-200 shadow-lg',
            alertSent
              ? 'bg-green-500'
              : 'bg-red-500 hover:bg-red-600',
            disabled && 'opacity-50 cursor-not-allowed'
          )}
        >
          <AlertTriangle className="w-8 h-8 text-white" />
        </button>
        
        <p className="text-sm text-center text-gray-200 max-w-xs">
          {alertSent 
            ? 'Alert sent to emergency contacts' 
            : 'Send emergency alert to trusted contacts'
          }
        </p>
      </div>
    );
  }

  if (variant === 'share') {
    return (
      <div className={cn('flex flex-col items-center gap-4', className)}>
        <button
          onClick={handleShare}
          disabled={disabled}
          className={cn(
            'w-16 h-16 rounded-full flex items-center justify-center transition-all duration-200 shadow-lg bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600',
            disabled && 'opacity-50 cursor-not-allowed'
          )}
        >
          <Share2 className="w-6 h-6 text-white" />
        </button>
        
        <p className="text-sm text-center text-gray-200 max-w-xs">
          Share knowledge card
        </p>
      </div>
    );
  }

  return null;
}
