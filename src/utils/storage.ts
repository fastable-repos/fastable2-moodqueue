import { AppData } from '../types';

const STORAGE_KEY = 'moodqueue_data';

const defaultData: AppData = {
  spotifyConnected: false,
  mockToken: '',
  userMessages: [
    {
      id: 'msg-1',
      text: "Ugh, so many emails to catch up on today. Feeling a bit overwhelmed but coffee is helping!",
      timestamp: new Date(Date.now() - 3600000).toISOString(),
    },
    {
      id: 'msg-2',
      text: "Just got back from a great run! Feeling energized and ready to tackle the day 💪",
      timestamp: new Date(Date.now() - 7200000).toISOString(),
    },
    {
      id: 'msg-3',
      text: "Lunch with Sarah was so fun, we laughed so much. Really needed that today ☀️",
      timestamp: new Date(Date.now() - 1800000).toISOString(),
    },
  ],
  calendarEvents: [
    {
      id: 'evt-1',
      title: 'Team Standup',
      startTime: '09:00',
      endTime: '09:30',
      type: 'meeting',
    },
    {
      id: 'evt-2',
      title: 'Project Deadline Review',
      startTime: '14:00',
      endTime: '15:00',
      type: 'deadline',
    },
    {
      id: 'evt-3',
      title: 'Gym Session',
      startTime: '17:30',
      endTime: '18:30',
      type: 'workout',
    },
    {
      id: 'evt-4',
      title: 'Dinner with Friends',
      startTime: '19:30',
      endTime: '21:00',
      type: 'social',
    },
  ],
  weatherState: {
    condition: 'Sunny',
    temperature: 72,
    unit: 'F',
  },
  moodOverrides: {
    energy: 50,
    happiness: 50,
    stress: 50,
    useOverride: false,
  },
  playlistHistory: [],
};

export function loadData(): AppData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      saveData(defaultData);
      return { ...defaultData };
    }
    return JSON.parse(raw) as AppData;
  } catch (err) {
    console.error('Failed to load data from localStorage:', err);
    return { ...defaultData };
  }
}

export function saveData(data: AppData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.error('Failed to save data to localStorage:', err);
  }
}
