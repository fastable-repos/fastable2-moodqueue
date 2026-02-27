export interface UserMessage {
  id: string;
  text: string;
  timestamp: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  type: 'meeting' | 'interview' | 'workout' | 'social' | 'medical' | 'personal' | 'deadline';
}

export interface WeatherState {
  condition: 'Sunny' | 'Cloudy' | 'Rainy' | 'Stormy' | 'Snowy' | 'Foggy' | 'Windy';
  temperature: number;
  unit: 'F' | 'C';
}

export interface MoodOverrides {
  energy: number;
  happiness: number;
  stress: number;
  useOverride: boolean;
}

export interface MoodProfile {
  energy: number;
  happiness: number;
  stress: number;
  focus: number;
  calm: number;
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  spotifyQuery: string;
}

export interface TimelineSlot {
  slot: string;
  moodLabel: string;
  primaryColor: string;
}

export interface Playlist {
  id: string;
  name: string;
  generatedAt: string;
  moodProfile: MoodProfile;
  moodTags: string[];
  weatherContext: string;
  tracks: Track[];
  timelineSlots: TimelineSlot[];
}

export interface AppData {
  spotifyConnected: boolean;
  mockToken: string;
  userMessages: UserMessage[];
  calendarEvents: CalendarEvent[];
  weatherState: WeatherState;
  moodOverrides: MoodOverrides;
  playlistHistory: Playlist[];
}
