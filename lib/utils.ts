import { type ClassValue, clsx } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export function getCurrentLocation(): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported'));
      return;
    }

    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 300000, // 5 minutes
    });
  });
}

export function formatLocation(lat: number, lng: number): string {
  return `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
}

export function generateSessionId(): string {
  return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function generateCardId(): string {
  return `card_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function sanitizeForShare(text: string): string {
  // Remove sensitive information and format for sharing
  return text
    .replace(/\*\*(.*?)\*\*/g, '$1') // Remove markdown bold
    .replace(/\n\n/g, '\n') // Reduce line breaks
    .trim();
}

export function getInteractionIcon(type: string): string {
  const icons: Record<string, string> = {
    traffic_stop: '🚗',
    search: '🔍',
    arrest: '⚖️',
    questioning: '❓',
    general: '📋',
  };
  return icons[type] || '📋';
}

export function validateEmergencyContact(contact: { name: string; phone?: string; farcasterHandle?: string }): boolean {
  return contact.name.trim().length > 0 && (
    Boolean(contact.phone && contact.phone.trim().length > 0) ||
    Boolean(contact.farcasterHandle && contact.farcasterHandle.trim().length > 0)
  );
}
