import { MoodProfile, Track, WeatherState, Playlist, TimelineSlot } from '../types';

const trackDatabase: Record<string, Track[]> = {
  upbeat: [
    { id: 'u1', title: 'Good as Hell', artist: 'Lizzo', album: 'Cuz I Love You', duration: '2:39', spotifyQuery: 'Good as Hell Lizzo' },
    { id: 'u2', title: "Can't Stop the Feeling!", artist: 'Justin Timberlake', album: 'Trolls OST', duration: '3:56', spotifyQuery: "Can't Stop the Feeling Justin Timberlake" },
    { id: 'u3', title: 'Happy', artist: 'Pharrell Williams', album: 'Despicable Me 2', duration: '3:53', spotifyQuery: 'Happy Pharrell Williams' },
    { id: 'u4', title: 'Uptown Funk', artist: 'Mark Ronson ft. Bruno Mars', album: 'Uptown Special', duration: '4:30', spotifyQuery: 'Uptown Funk Mark Ronson' },
    { id: 'u5', title: 'Dancing Queen', artist: 'ABBA', album: 'Arrival', duration: '3:51', spotifyQuery: 'Dancing Queen ABBA' },
    { id: 'u6', title: 'Levitating', artist: 'Dua Lipa', album: 'Future Nostalgia', duration: '3:23', spotifyQuery: 'Levitating Dua Lipa' },
    { id: 'u7', title: 'Blinding Lights', artist: 'The Weeknd', album: 'After Hours', duration: '3:20', spotifyQuery: 'Blinding Lights Weeknd' },
    { id: 'u8', title: 'As It Was', artist: 'Harry Styles', album: "Harry's House", duration: '2:37', spotifyQuery: 'As It Was Harry Styles' },
    { id: 'u9', title: 'Physical', artist: 'Dua Lipa', album: 'Future Nostalgia', duration: '3:13', spotifyQuery: 'Physical Dua Lipa' },
    { id: 'u10', title: 'Dance Monkey', artist: 'Tones and I', album: 'The Kids Are Coming', duration: '3:29', spotifyQuery: 'Dance Monkey Tones and I' },
  ],
  focus: [
    { id: 'f1', title: 'Experience', artist: 'Ludovico Einaudi', album: 'In a Time Lapse', duration: '5:13', spotifyQuery: 'Experience Ludovico Einaudi' },
    { id: 'f2', title: 'Clair de lune', artist: 'Claude Debussy', album: 'Suite bergamasque', duration: '5:01', spotifyQuery: 'Clair de lune Debussy' },
    { id: 'f3', title: 'Time', artist: 'Hans Zimmer', album: 'Inception OST', duration: '4:35', spotifyQuery: 'Time Hans Zimmer Inception' },
    { id: 'f4', title: "Comptine d'un autre ete", artist: 'Yann Tiersen', album: 'Amelie OST', duration: '2:22', spotifyQuery: 'Comptine autre ete Yann Tiersen' },
    { id: 'f5', title: 'River Flows in You', artist: 'Yiruma', album: 'First Love', duration: '3:51', spotifyQuery: 'River Flows in You Yiruma' },
    { id: 'f6', title: 'Divenire', artist: 'Ludovico Einaudi', album: 'Divenire', duration: '6:41', spotifyQuery: 'Divenire Ludovico Einaudi' },
    { id: 'f7', title: 'Interstellar Main Theme', artist: 'Hans Zimmer', album: 'Interstellar OST', duration: '3:23', spotifyQuery: 'Interstellar Main Theme Hans Zimmer' },
    { id: 'f8', title: 'Nuvole Bianche', artist: 'Ludovico Einaudi', album: 'Una Mattina', duration: '5:56', spotifyQuery: 'Nuvole Bianche Einaudi' },
    { id: 'f9', title: 'Gymnopedie No.1', artist: 'Erik Satie', album: 'Trois Gymnopedies', duration: '3:12', spotifyQuery: 'Gymnopedie No.1 Satie' },
    { id: 'f10', title: 'On the Nature of Daylight', artist: 'Max Richter', album: 'The Blue Notebooks', duration: '6:08', spotifyQuery: 'On the Nature of Daylight Max Richter' },
    { id: 'f11', title: 'Breathe', artist: 'Telepopmusik', album: 'Genetic World', duration: '4:44', spotifyQuery: 'Breathe Telepopmusik' },
  ],
  calm: [
    { id: 'c1', title: 'Holocene', artist: 'Bon Iver', album: 'Bon Iver', duration: '5:37', spotifyQuery: 'Holocene Bon Iver' },
    { id: 'c2', title: 'Re: Stacks', artist: 'Bon Iver', album: 'For Emma, Forever Ago', duration: '5:30', spotifyQuery: 'Re Stacks Bon Iver' },
    { id: 'c3', title: 'Skinny Love', artist: 'Bon Iver', album: 'For Emma, Forever Ago', duration: '3:58', spotifyQuery: 'Skinny Love Bon Iver' },
    { id: 'c4', title: 'Motion Picture Soundtrack', artist: 'Radiohead', album: 'Kid A', duration: '7:02', spotifyQuery: 'Motion Picture Soundtrack Radiohead' },
    { id: 'c5', title: 'Moon River', artist: 'Audrey Hepburn', album: "Breakfast at Tiffany's", duration: '2:44', spotifyQuery: 'Moon River Audrey Hepburn' },
    { id: 'c6', title: "The Blower's Daughter", artist: 'Damien Rice', album: 'O', duration: '5:01', spotifyQuery: "Blower's Daughter Damien Rice" },
    { id: 'c7', title: 'Breathe (2 AM)', artist: 'Anna Nalick', album: 'Wreck of the Day', duration: '4:05', spotifyQuery: 'Breathe 2 AM Anna Nalick' },
    { id: 'c8', title: 'Such Great Heights', artist: 'Iron and Wine', album: 'The Creek Drank the Cradle', duration: '3:49', spotifyQuery: 'Such Great Heights Iron and Wine' },
    { id: 'c9', title: 'A Thousand Years', artist: 'Christina Perri', album: 'Breaking Dawn OST', duration: '4:45', spotifyQuery: 'A Thousand Years Christina Perri' },
    { id: 'c10', title: 'Yellow', artist: 'Coldplay', album: 'Parachute', duration: '4:29', spotifyQuery: 'Yellow Coldplay' },
  ],
  stressed: [
    { id: 's1', title: 'Under Pressure', artist: 'Queen & David Bowie', album: 'Hot Space', duration: '4:04', spotifyQuery: 'Under Pressure Queen David Bowie' },
    { id: 's2', title: 'Lose Yourself', artist: 'Eminem', album: '8 Mile OST', duration: '5:26', spotifyQuery: 'Lose Yourself Eminem' },
    { id: 's3', title: 'Till I Collapse', artist: 'Eminem', album: 'The Eminem Show', duration: '4:57', spotifyQuery: 'Till I Collapse Eminem' },
    { id: 's4', title: 'Eye of the Tiger', artist: 'Survivor', album: 'Eye of the Tiger', duration: '4:05', spotifyQuery: 'Eye of the Tiger Survivor' },
    { id: 's5', title: 'Stronger', artist: 'Kanye West', album: 'Graduation', duration: '5:12', spotifyQuery: 'Stronger Kanye West' },
    { id: 's6', title: 'Not Afraid', artist: 'Eminem', album: 'Recovery', duration: '4:10', spotifyQuery: 'Not Afraid Eminem' },
    { id: 's7', title: 'Run the World (Girls)', artist: 'Beyonce', album: '4', duration: '3:56', spotifyQuery: 'Run the World Beyonce' },
    { id: 's8', title: 'Power', artist: 'Kanye West', album: 'My Beautiful Dark Twisted Fantasy', duration: '4:52', spotifyQuery: 'Power Kanye West' },
    { id: 's9', title: 'Roar', artist: 'Katy Perry', album: 'PRISM', duration: '3:43', spotifyQuery: 'Roar Katy Perry' },
    { id: 's10', title: 'Fighter', artist: 'Christina Aguilera', album: 'Stripped', duration: '4:01', spotifyQuery: 'Fighter Christina Aguilera' },
  ],
  melancholic: [
    { id: 'm1', title: 'The Night We Met', artist: 'Lord Huron', album: 'Strange Trails', duration: '3:28', spotifyQuery: 'The Night We Met Lord Huron' },
    { id: 'm2', title: 'Fix You', artist: 'Coldplay', album: 'X&Y', duration: '4:55', spotifyQuery: 'Fix You Coldplay' },
    { id: 'm3', title: 'Skinny Love', artist: 'Birdy', album: 'Birdy', duration: '3:32', spotifyQuery: 'Skinny Love Birdy' },
    { id: 'm4', title: 'The Scientist', artist: 'Coldplay', album: 'A Rush of Blood to the Head', duration: '5:09', spotifyQuery: 'The Scientist Coldplay' },
    { id: 'm5', title: 'Liability', artist: 'Lorde', album: 'Melodrama', duration: '3:47', spotifyQuery: 'Liability Lorde' },
    { id: 'm6', title: 'Someone Like You', artist: 'Adele', album: '21', duration: '4:45', spotifyQuery: 'Someone Like You Adele' },
    { id: 'm7', title: 'Fade Into You', artist: 'Mazzy Star', album: 'So Tonight That I Might See', duration: '5:31', spotifyQuery: 'Fade Into You Mazzy Star' },
    { id: 'm8', title: 'Let Her Go', artist: 'Passenger', album: 'All the Little Lights', duration: '4:17', spotifyQuery: 'Let Her Go Passenger' },
    { id: 'm9', title: 'Falling', artist: 'Harry Styles', album: 'Fine Line', duration: '4:00', spotifyQuery: 'Falling Harry Styles' },
    { id: 'm10', title: 'Dark Red', artist: 'Steve Lacy', album: "Steve Lacy's Demo", duration: '3:53', spotifyQuery: 'Dark Red Steve Lacy' },
    { id: 'm11', title: 'idk you yet', artist: 'Alexander 23', album: 'idk you yet', duration: '2:49', spotifyQuery: 'idk you yet Alexander 23' },
  ],
  energetic: [
    { id: 'e1', title: 'Mr. Brightside', artist: 'The Killers', album: 'Hot Fuss', duration: '3:42', spotifyQuery: 'Mr Brightside Killers' },
    { id: 'e2', title: 'Shake It Off', artist: 'Taylor Swift', album: '1989', duration: '3:39', spotifyQuery: 'Shake It Off Taylor Swift' },
    { id: 'e3', title: 'Dynamite', artist: 'BTS', album: 'Dynamite', duration: '3:19', spotifyQuery: 'Dynamite BTS' },
    { id: 'e4', title: 'MONTERO', artist: 'Lil Nas X', album: 'MONTERO', duration: '2:18', spotifyQuery: 'MONTERO Lil Nas X' },
    { id: 'e5', title: 'Watermelon Sugar', artist: 'Harry Styles', album: 'Fine Line', duration: '2:54', spotifyQuery: 'Watermelon Sugar Harry Styles' },
    { id: 'e6', title: 'Flowers', artist: 'Miley Cyrus', album: 'Endless Summer Vacation', duration: '3:20', spotifyQuery: 'Flowers Miley Cyrus' },
    { id: 'e7', title: 'Anti-Hero', artist: 'Taylor Swift', album: 'Midnights', duration: '3:20', spotifyQuery: 'Anti-Hero Taylor Swift' },
    { id: 'e8', title: 'Peaches', artist: 'Justin Bieber', album: 'Justice', duration: '3:18', spotifyQuery: 'Peaches Justin Bieber' },
    { id: 'e9', title: 'Butter', artist: 'BTS', album: 'Butter', duration: '2:44', spotifyQuery: 'Butter BTS' },
    { id: 'e10', title: 'good 4 u', artist: 'Olivia Rodrigo', album: 'SOUR', duration: '2:58', spotifyQuery: 'good 4 u Olivia Rodrigo' },
    { id: 'e11', title: 'Heat Waves', artist: 'Glass Animals', album: 'Dreamland', duration: '3:59', spotifyQuery: 'Heat Waves Glass Animals' },
    { id: 'e12', title: 'Levitating', artist: 'Dua Lipa', album: 'Future Nostalgia', duration: '3:23', spotifyQuery: 'Levitating Dua Lipa' },
  ],
};

function getPlaylistName(profile: MoodProfile): string {
  const { energy, happiness, stress, focus, calm } = profile;

  if (energy >= 80 && happiness >= 75) return 'Euphoric Highs';
  if (stress >= 75 && energy >= 65) return 'Pressure Drop';
  if (calm >= 70 && stress <= 30 && energy <= 45) return 'Zen Garden';
  if (happiness >= 75 && energy >= 65) return 'Sunshine State';
  if (focus >= 70 && stress <= 50) return 'Deep Work Mode';
  if (stress >= 70 && happiness <= 35) return 'Dark Hours';
  if (energy >= 70 && happiness >= 55) return 'High Voltage';
  if (calm >= 65 && happiness >= 55) return 'Peaceful Drift';
  if (stress >= 60 && focus >= 60) return 'Under Pressure';
  if (happiness >= 65 && energy <= 45) return 'Mellow Gold';
  if (energy <= 35 && happiness <= 40) return 'Low Tide';
  if (focus >= 65) return 'Locked In';
  return 'Steady Flow';
}

export function getMoodGradient(profile: MoodProfile): string {
  const { energy, happiness, stress, calm } = profile;

  if (stress >= 70) return 'from-red-900 via-red-700 to-orange-800';
  if (energy >= 75 && happiness >= 70) return 'from-yellow-500 via-orange-400 to-pink-500';
  if (calm >= 65 && stress <= 35) return 'from-blue-900 via-blue-700 to-teal-700';
  if (happiness >= 70) return 'from-yellow-600 via-amber-500 to-orange-500';
  if (energy >= 70) return 'from-purple-700 via-violet-600 to-indigo-700';
  return 'from-indigo-900 via-purple-800 to-violet-900';
}

export function generatePlaylist(
  profile: MoodProfile,
  weather: WeatherState,
  moodTags: string[],
  timelineSlots: TimelineSlot[],
): Playlist {
  const name = getPlaylistName(profile);

  let pool: Track[] = [];

  if (profile.energy >= 70 && profile.happiness >= 60) {
    pool = [...trackDatabase.upbeat, ...trackDatabase.energetic];
  } else if (profile.stress >= 65 && profile.energy >= 55) {
    pool = [...trackDatabase.stressed, ...trackDatabase.energetic];
  } else if (profile.focus >= 65 && profile.stress <= 55) {
    pool = [...trackDatabase.focus, ...trackDatabase.calm];
  } else if (profile.calm >= 65 && profile.happiness >= 50) {
    pool = [...trackDatabase.calm, ...trackDatabase.focus];
  } else if (profile.happiness <= 40 || weather.condition === 'Rainy' || weather.condition === 'Stormy') {
    pool = [...trackDatabase.melancholic, ...trackDatabase.calm];
  } else if (profile.energy >= 60) {
    pool = [...trackDatabase.energetic, ...trackDatabase.upbeat];
  } else {
    pool = [...trackDatabase.calm, ...trackDatabase.upbeat];
  }

  // Deduplicate by title+artist then shuffle and take 12
  const seen = new Set<string>();
  const unique = pool.filter(t => {
    const key = `${t.title}|${t.artist}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  const shuffled = [...unique]
    .sort(() => Math.random() - 0.5)
    .slice(0, 12)
    .map((t, i) => ({ ...t, id: `track-${Date.now()}-${i}` }));

  return {
    id: `playlist-${Date.now()}`,
    name,
    generatedAt: new Date().toISOString(),
    moodProfile: profile,
    moodTags,
    weatherContext: `${weather.condition}, ${weather.temperature}°${weather.unit}`,
    tracks: shuffled,
    timelineSlots,
  };
}
