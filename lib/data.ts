export type NewsItem = {
  id: string;
  headline: string;
  body: string;
  category: 'test' | 'deployment' | 'analysis' | 'reaction';
  status?: 'success' | 'pending' | 'warning' | 'info';
  date: string;
  source: string;
  sourceUrl: string;
  heightClass?: 'short' | 'tall';
};

export const newsData: NewsItem[] = [
  {
    id: '1',
    headline: 'Putin hails Sarmat test as "most powerful missile in the world"',
    body: 'President Vladimir Putin declared the successful test launch of the new intercontinental ballistic missile, calling it a historic milestone for Russia\'s nuclear modernization.',
    category: 'test',
    status: 'success',
    date: '2026-05-12',
    source: 'WION News',
    sourceUrl: 'https://www.youtube.com/watch?v=64wzLPNUueU',
    heightClass: 'short',
  },
  {
    id: '2',
    headline: 'Sarmat ICBM to enter combat service by end of 2026',
    body: 'Putin stated that the nuclear-armed Sarmat missile would enter combat service at the end of the year, replacing the aging Soviet-built Voyevoda system.',
    category: 'deployment',
    status: 'info',
    date: '2026-05-12',
    source: 'PTI News',
    sourceUrl: 'https://www.ptinews.com/detail/international/Putin-hails-Russia-s-test-launch-of-new-ballistic-missile-calls-it-the-world-s-most-powerful/3660362',
    heightClass: 'short',
  },
  {
    id: '3',
    headline: 'Strategic forces commander reports directly to Putin via video link',
    body: 'Colonel General Sergei Karakayev, commander of Russia\'s strategic missile forces, reported to Putin on what Moscow described as a successful launch from an undisclosed location.',
    category: 'reaction',
    status: 'info',
    date: '2026-05-12',
    source: 'Al Jazeera',
    sourceUrl: 'https://www.aljazeera.com/news/2026/5/13/putin-hails-russias-test-launch-of-most-powerful-missile-in-the-world',
    heightClass: 'tall',
  },
  {
    id: '4',
    headline: 'Sarmat warhead four times more powerful than predecessors',
    body: 'Analysts note that the Sarmat carries a warhead four times more powerful than earlier ICBMs, significantly boosting Russia\'s second-strike capability.',
    category: 'analysis',
    status: 'warning',
    date: '2026-05-13',
    source: 'Ground News',
    sourceUrl: 'https://ground.news/article/putin-hails-russias-test-launch-of-a-new-ballistic-missile-and-calls-it-the-worlds-most-powerful_9cf8b2',
    heightClass: 'tall',
  },
  {
    id: '5',
    headline: 'State television broadcasts launch footage',
    body: 'Russian state television aired footage of the missile lifting off, with commentators emphasizing the system\'s ability to penetrate any existing missile defense.',
    category: 'reaction',
    status: 'info',
    date: '2026-05-12',
    source: 'AP News',
    sourceUrl: 'https://apnews.com/video/putin-hails-successful-test-launch-of-new-intercontinental-ballistic-missile-bcc036a29fa347c891aa3c44ea86a4d7',
    heightClass: 'short',
  },
  {
    id: '6',
    headline: 'Ukraine war context: Putin claims fighting nearing an end',
    body: 'The test came just days after Putin claimed that the fighting in Ukraine is nearing an end, raising questions about the timing of the missile demonstration.',
    category: 'analysis',
    status: 'warning',
    date: '2026-05-13',
    source: 'Iowa Public Radio',
    sourceUrl: 'https://www.iowapublicradio.org/news-from-npr/2026-05-13/putin-hails-russias-test-launch-of-a-new-ballistic-missile',
    heightClass: 'tall',
  },
  {
    id: '7',
    headline: 'Sarmat designed to replace Soviet-era Voyevoda',
    body: 'The new missile is built to replace the aging Soviet-built Voyevoda, which has been the backbone of Russia\'s ground-based strategic forces for decades.',
    category: 'deployment',
    status: 'info',
    date: '2026-05-12',
    source: 'ABC News',
    sourceUrl: 'https://abcnews.com/International/wireStory/putin-hails-russias-test-launch-new-ballistic-missile-132888641',
    heightClass: 'short',
  },
  {
    id: '8',
    headline: 'Western analysts monitor missile trajectory data',
    body: 'Defense officials in NATO countries are analyzing telemetry from the test to assess the Sarmat\'s range and maneuverability characteristics.',
    category: 'analysis',
    status: 'pending',
    date: '2026-05-13',
    source: 'DAWN',
    sourceUrl: 'https://www.dawn.com/news/1999914',
    heightClass: 'short',
  },
  {
    id: '9',
    headline: 'Kremlin emphasizes modernization of nuclear triad',
    body: 'Officials stated that the Sarmat test is part of broader efforts to modernize Russia\'s nuclear forces across land, sea, and air platforms.',
    category: 'deployment',
    status: 'success',
    date: '2026-05-12',
    source: 'The Hill',
    sourceUrl: 'https://thehill.com/homenews/ap/ap-international/ap-putin-hails-russias-test-launch-of-a-new-ballistic-missile-and-calls-it-the-worlds-most-powerful/',
    heightClass: 'short',
  },
  {
    id: '10',
    headline: 'Test launch conducted from Plesetsk Cosmodrome',
    body: 'Unofficial reports suggest the launch took place from the Plesetsk Cosmodrome in northern Russia, with the missile traveling to the Kura test range on Kamchatka.',
    category: 'test',
    status: 'pending',
    date: '2026-05-12',
    source: 'Yahoo News',
    sourceUrl: 'https://www.yahoo.com/news/articles/putin-hails-russias-test-launch-171800727.html',
    heightClass: 'tall',
  },
  {
    id: '11',
    headline: 'Sarmat can carry multiple independently targetable warheads',
    body: 'The missile is capable of carrying up to 10 MIRVs, making it a formidable weapon for penetrating missile defense systems.',
    category: 'analysis',
    status: 'info',
    date: '2026-05-13',
    source: 'NPR',
    sourceUrl: 'https://www.npr.org/2026/05/13/g-s1-121801/russias-new-ballistic-missile',
    heightClass: 'short',
  },
  {
    id: '12',
    headline: 'International reaction: calls for restraint',
    body: 'Several countries expressed concern over the test, urging Russia to adhere to arms control agreements and exercise restraint.',
    category: 'reaction',
    status: 'warning',
    date: '2026-05-13',
    source: 'KSAT',
    sourceUrl: 'https://www.ksat.com/gallery/news/2026/05/12/putin-hails-russias-test-launch-of-a-new-ballistic-missile-and-calls-it-the-worlds-most-powerful/',
    heightClass: 'tall',
  },
];

export const categories = [
  { key: 'all', label: 'All' },
  { key: 'test', label: 'Tests' },
  { key: 'deployment', label: 'Deployment' },
  { key: 'analysis', label: 'Analysis' },
  { key: 'reaction', label: 'Reactions' },
] as const;
// not sure why
// nudge
