import { UserMessage, CalendarEvent, WeatherState, MoodProfile, MoodOverrides, TimelineSlot } from '../types';

const energyKeywords = ['excited', 'pumped', 'energized', 'energy', 'run', 'gym', 'workout', 'coffee', 'morning', 'awake', 'alert', 'motivated', 'ready', 'active', 'strong', 'running'];
const happinessKeywords = ['happy', 'great', 'awesome', 'fun', 'love', 'laugh', 'laughed', 'celebrate', 'good', 'yay', 'amazing', 'fantastic', 'wonderful', 'joy', 'smile', 'thrilled', 'excited'];
const stressKeywords = ['stressed', 'worried', 'anxious', 'deadline', 'late', 'busy', 'overwhelmed', 'tired', 'exhausted', 'pressure', 'difficult', 'hard', 'struggling', 'ugh', 'behind', 'too many', 'so many'];
const focusKeywords = ['work', 'meeting', 'project', 'deadline', 'study', 'concentrate', 'focus', 'task', 'review', 'prepare', 'plan', 'organize', 'finish', 'complete', 'emails'];
const calmKeywords = ['relax', 'peaceful', 'chill', 'quiet', 'rest', 'sleep', 'meditate', 'breathe', 'calm', 'gentle', 'easy', 'flow', 'slow', 'zen'];

function scoreText(text: string, keywords: string[]): number {
  const lower = text.toLowerCase();
  let score = 0;
  for (const kw of keywords) {
    if (lower.includes(kw)) score += 12;
  }
  return Math.min(score, 45);
}

function analyzeMessages(messages: UserMessage[]): MoodProfile {
  if (messages.length === 0) {
    return { energy: 50, happiness: 50, stress: 50, focus: 50, calm: 50 };
  }

  let energy = 0, happiness = 0, stress = 0, focus = 0, calm = 0;

  for (const msg of messages) {
    energy += scoreText(msg.text, energyKeywords);
    happiness += scoreText(msg.text, happinessKeywords);
    stress += scoreText(msg.text, stressKeywords);
    focus += scoreText(msg.text, focusKeywords);
    calm += scoreText(msg.text, calmKeywords);
  }

  const count = messages.length;
  return {
    energy: Math.min(100, Math.round(30 + energy / count)),
    happiness: Math.min(100, Math.round(30 + happiness / count)),
    stress: Math.min(100, Math.round(20 + stress / count)),
    focus: Math.min(100, Math.round(25 + focus / count)),
    calm: Math.min(100, Math.round(25 + calm / count)),
  };
}

function analyzeCalendarEvents(events: CalendarEvent[]): Partial<MoodProfile> {
  let energy = 0, happiness = 0, stress = 0, focus = 0, calm = 0;

  for (const event of events) {
    const title = event.title.toLowerCase();

    switch (event.type) {
      case 'meeting':
        stress += 10;
        focus += 15;
        break;
      case 'interview':
        stress += 35;
        focus += 25;
        energy += 10;
        break;
      case 'workout':
        energy += 25;
        happiness += 10;
        calm += 5;
        break;
      case 'social':
        happiness += 20;
        energy += 10;
        stress -= 5;
        break;
      case 'medical':
        stress += 15;
        calm -= 10;
        break;
      case 'deadline':
        stress += 25;
        focus += 20;
        energy += 5;
        break;
      case 'personal':
        calm += 10;
        happiness += 5;
        break;
    }

    if (title.includes('interview')) { stress += 15; focus += 10; }
    if (title.includes('standup') || title.includes('sync')) focus += 10;
    if (title.includes('gym') || title.includes('yoga') || title.includes('run')) energy += 15;
    if (title.includes('lunch') || title.includes('dinner') || title.includes('coffee')) happiness += 10;
    if (title.includes('party') || title.includes('celebrat')) { happiness += 15; energy += 10; }
    if (title.includes('deadline') || title.includes('review')) { stress += 10; focus += 10; }
  }

  return {
    energy: Math.min(50, Math.max(-50, energy)),
    happiness: Math.min(50, Math.max(-50, happiness)),
    stress: Math.min(70, Math.max(-30, stress)),
    focus: Math.min(70, Math.max(-30, focus)),
    calm: Math.min(50, Math.max(-50, calm)),
  };
}

function analyzeWeather(weather: WeatherState): Partial<MoodProfile> {
  switch (weather.condition) {
    case 'Sunny':
      return { energy: 15, happiness: 20, stress: -5, focus: 5, calm: 5 };
    case 'Cloudy':
      return { energy: -5, happiness: -5, stress: 0, focus: 10, calm: 10 };
    case 'Rainy':
      return { energy: -10, happiness: -10, stress: 0, focus: 15, calm: 15 };
    case 'Stormy':
      return { energy: -5, happiness: -20, stress: 15, focus: -5, calm: -15 };
    case 'Snowy':
      return { energy: 5, happiness: 10, stress: -5, focus: 5, calm: 15 };
    case 'Foggy':
      return { energy: -10, happiness: -5, stress: 5, focus: 5, calm: 10 };
    case 'Windy':
      return { energy: 10, happiness: 0, stress: 5, focus: -5, calm: -5 };
    default:
      return { energy: 0, happiness: 0, stress: 0, focus: 0, calm: 0 };
  }
}

function clamp(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function analyzeMood(
  messages: UserMessage[],
  events: CalendarEvent[],
  weather: WeatherState,
  overrides: MoodOverrides,
): MoodProfile {
  const msgProfile = analyzeMessages(messages);
  const calDelta = analyzeCalendarEvents(events);
  const weatherDelta = analyzeWeather(weather);

  let profile: MoodProfile = {
    energy: clamp(msgProfile.energy + (calDelta.energy ?? 0) + (weatherDelta.energy ?? 0)),
    happiness: clamp(msgProfile.happiness + (calDelta.happiness ?? 0) + (weatherDelta.happiness ?? 0)),
    stress: clamp(msgProfile.stress + (calDelta.stress ?? 0) + (weatherDelta.stress ?? 0)),
    focus: clamp(msgProfile.focus + (calDelta.focus ?? 0) + (weatherDelta.focus ?? 0)),
    calm: clamp(msgProfile.calm + (calDelta.calm ?? 0) + (weatherDelta.calm ?? 0)),
  };

  if (overrides.useOverride) {
    profile = {
      energy: clamp(Math.round(overrides.energy * 0.6 + profile.energy * 0.4)),
      happiness: clamp(Math.round(overrides.happiness * 0.6 + profile.happiness * 0.4)),
      stress: clamp(Math.round(overrides.stress * 0.6 + profile.stress * 0.4)),
      focus: profile.focus,
      calm: profile.calm,
    };
  }

  return profile;
}

export function getMoodTags(profile: MoodProfile, weather: WeatherState): string[] {
  const tags: string[] = [];

  if (profile.energy >= 70) tags.push('high-energy');
  else if (profile.energy <= 35) tags.push('low-energy');

  if (profile.happiness >= 70) tags.push('happy');
  else if (profile.happiness <= 35) tags.push('melancholic');

  if (profile.stress >= 65) tags.push('high-stress');
  else if (profile.stress <= 30) tags.push('stress-free');

  if (profile.focus >= 65) tags.push('focused');

  if (profile.calm >= 65) tags.push('calm');
  else if (profile.calm <= 30) tags.push('restless');

  if (weather.condition === 'Rainy' || weather.condition === 'Stormy') tags.push('cozy');
  if (weather.condition === 'Stormy' || (profile.stress >= 65 && profile.happiness <= 40)) {
    if (!tags.includes('melancholic')) tags.push('melancholic');
  }
  if (profile.energy >= 75 && profile.happiness >= 75) tags.push('euphoric');
  if (profile.stress >= 70 && profile.energy >= 60) tags.push('intense');
  if (profile.calm >= 70 && profile.energy <= 40) tags.push('zen');
  if (profile.energy >= 70 && profile.happiness >= 60) tags.push('upbeat');
  if (profile.focus >= 65 && profile.calm >= 50) tags.push('deep-focus');
  if (profile.stress >= 60 && profile.energy >= 60) tags.push('high-focus');

  return [...new Set(tags)].slice(0, 6);
}

export function getMoodLabel(profile: MoodProfile): string {
  const { energy, happiness, stress, focus, calm } = profile;

  if (energy >= 80 && happiness >= 80) return 'Euphoric';
  if (stress >= 80) return 'Burned Out';
  if (calm >= 70 && stress <= 30) return 'Zen';
  if (happiness >= 70 && energy >= 60) return 'Vibrant';
  if (focus >= 70 && stress <= 50) return 'In the Zone';
  if (stress >= 65 && energy >= 60) return 'Intense';
  if (happiness >= 70 && energy <= 40) return 'Content';
  if (energy <= 35 && happiness <= 40) return 'Low Tide';
  if (calm >= 60 && happiness >= 50) return 'Peaceful';
  if (stress >= 55 && happiness <= 45) return 'Tense';
  if (energy >= 65) return 'Energized';
  if (happiness >= 60) return 'Uplifted';
  return 'Steady';
}

export function generateTimelineSlots(events: CalendarEvent[], weather: WeatherState): TimelineSlot[] {
  const timeBlocks = [
    { slot: 'Morning', hours: [6, 7, 8, 9, 10] },
    { slot: 'Midday', hours: [11, 12, 13] },
    { slot: 'Afternoon', hours: [13, 14, 15, 16, 17] },
    { slot: 'Evening', hours: [17, 18, 19, 20] },
    { slot: 'Night', hours: [20, 21, 22, 23] },
  ];

  return timeBlocks.map(({ slot, hours }) => {
    const relevantEvents = events.filter(ev => {
      const hour = parseInt(ev.startTime.split(':')[0]);
      return hours.includes(hour);
    });

    let moodLabel = 'Steady';
    let primaryColor = '#6B7280';

    if (slot === 'Morning') {
      moodLabel = weather.condition === 'Sunny' ? 'Energized' : 'Calm Start';
      primaryColor = '#F59E0B';
    } else if (slot === 'Midday') {
      moodLabel = 'Focused';
      primaryColor = '#7C3AED';
    } else if (slot === 'Afternoon') {
      moodLabel = 'Steady';
      primaryColor = '#3B82F6';
    } else if (slot === 'Evening') {
      moodLabel = 'Winding Down';
      primaryColor = '#F97316';
    } else if (slot === 'Night') {
      moodLabel = 'Peaceful';
      primaryColor = '#6366F1';
    }

    for (const event of relevantEvents) {
      if (event.type === 'interview' || event.title.toLowerCase().includes('interview')) {
        moodLabel = 'High Alert';
        primaryColor = '#EF4444';
      } else if (event.type === 'workout') {
        moodLabel = 'Energized';
        primaryColor = '#10B981';
      } else if (event.type === 'social') {
        moodLabel = 'Joyful';
        primaryColor = '#F59E0B';
      } else if (event.type === 'deadline') {
        moodLabel = 'Intense Focus';
        primaryColor = '#EF4444';
      } else if (event.type === 'meeting') {
        moodLabel = 'Focused';
        primaryColor = '#7C3AED';
      }
    }

    return { slot, moodLabel, primaryColor };
  });
}
