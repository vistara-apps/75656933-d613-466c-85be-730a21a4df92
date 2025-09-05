// User data model
export interface User {
  userId: string;
  walletAddress?: string;
  preferredLanguage: string;
  location?: string;
  emergencyContacts: EmergencyContact[];
}

export interface EmergencyContact {
  id: string;
  name: string;
  phone?: string;
  farcasterHandle?: string;
}

// Interaction session data model
export interface InteractionSession {
  sessionId: string;
  userId: string;
  timestamp: Date;
  interactionType: InteractionType;
  recordedMediaPath?: string;
  alertSent: boolean;
  sessionNotes?: string;
  location?: string;
}

export type InteractionType = 
  | 'traffic_stop'
  | 'search'
  | 'arrest'
  | 'questioning'
  | 'general';

// Legal guide data model
export interface LegalGuide {
  guideId: string;
  title: string;
  content: string;
  stateSpecific?: string;
  language: string;
  category: GuideCategory;
  lastUpdated: Date;
}

export type GuideCategory = 
  | 'traffic_stops'
  | 'searches'
  | 'arrests'
  | 'questioning'
  | 'general_rights';

// AI-generated content
export interface GeneratedScript {
  id: string;
  interactionType: InteractionType;
  location?: string;
  script: string;
  timestamp: Date;
}

export interface KnowledgeCard {
  id: string;
  title: string;
  summary: string;
  keyPoints: string[];
  shareableUrl?: string;
  timestamp: Date;
}

// Recording state
export interface RecordingState {
  isRecording: boolean;
  startTime?: Date;
  duration: number;
  mediaPath?: string;
}

// App state
export interface AppState {
  user: User | null;
  currentSession: InteractionSession | null;
  recordingState: RecordingState;
  selectedGuide: LegalGuide | null;
}
