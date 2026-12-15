// ─────────────────────────────────────────────────────────────
//  Cała polska treść i dane strony TEDxBramaTargowa ("Przekraczając próg").
//  Zdjęcia lokalne znajdują się w public/img/. Każdy obiekt `PhSpec` bez `src`
//  renderuje klimatyczny placeholder czerń/czerwień z ziarnem i podpisem.
// ─────────────────────────────────────────────────────────────

export type Tone = 'night' | 'dusk' | 'desert' | 'snow' | 'sea' | 'people' | 'red' | 'city'
/** Obraz: `src` to ścieżka do zdjęcia, `tone` + `label` tworzą placeholder, gdy brak `src` */
export interface PhSpec { tone: Tone; label: string; src?: string }
export type StatementToken = string | { img: PhSpec } | { count: number; unit: string }
export interface SkyStat { label: string; value: string | number }
export interface Sky {
  id: string
  name: string
  country: string
  coords: string
  stats: [SkyStat, SkyStat, SkyStat, SkyStat]
  season: string
  text: string
  ph: PhSpec
  seed: number
}
export interface Step { n: string; title: string; ph: PhSpec; text: string }
export interface Note { q: string; who: string; from: string; site: string; month: string; year: string }
export interface Departure {
  label: string
  start: string
  end: string
  title: string
  subtitle: string
  site: string
  seats: number
  price: string
}
export interface TedxCard {
  tag: string
  title: string
  body: string
  link?: { label: string; href: string }
}
export interface SpeakerSlot {
  n: string
  tone: Tone
  phLabel: string
  badge: string
  name: string
  topic: string
}

export const brand = {
  name: 'TEDxBramaTargowa',
  sub: 'Brama Targowa',
  email: 'kontakt@tedxbramatargowa.pl',
  cta: 'Bądź na bieżąco',
  closingCta: 'Napisz do nas',
  date: '2026',
  venue: 'Biblioteka w Elblągu · Watch Party w Ratuszu',
}

export const nav = [
  { label: 'Idea', href: '#why' },
  { label: 'O TEDx', href: '#tedx' },
  { label: 'Miejsca', href: '#skies' },
  { label: 'Prelegenci', href: '#speakers' },
  { label: 'Program', href: '#week' },
  { label: 'Informacje', href: '#departures' },
]

export const loader = {
  from: 0,
  to: 100,
  caption: 'TEDxBramaTargowa · Elbląg',
  line: 'Przekraczając próg',
}

export const hero = {
  titleTop: 'Przekraczając',
  titleBottom: 'próg',
  body: 'Konferencja TEDxBramaTargowa w Elblągu. Główna scena w Bibliotece w Elblągu oraz Watch Party w Ratuszu.',
  scrollHint: 'Przewiń niżej',
}

export const why: { statement: StatementToken[]; scatterIntro: string; scatterBody: string; photos: PhSpec[] } = {
  statement: [
    'Każda zmiana zaczyna się od pierwszego kroku —',
    { img: { tone: 'dusk', label: 'Widok z Bramy Targowej na Elbląg', src: 'img/elblag-luk.jpg' } },
    'Przekraczając próg spotykamy się w Bibliotece w Elblągu oraz na Watch Party w Ratuszu ·',
    { count: 2026, unit: '·' },
    'Idee warte rozpowszechniania.',
  ],
  scatterIntro: 'TEDxBramaTargowa — Przekraczając próg. ',
  scatterBody: 'Pierwsze niezależnie organizowane wydarzenie na licencji TED w Elblągu. Prelegentów oraz szczegółowy program ogłosimy wkrótce.',
  photos: [
    { tone: 'city', label: 'Widok z Bramy Targowej', src: 'img/elblag-luk.jpg' },
    { tone: 'red', label: 'Scena TEDx · Przekraczając próg', src: 'img/scena.jpg' },
    { tone: 'dusk', label: 'Stare Miasto w Elblągu', src: 'img/elblag-starowka.jpg' },
    { tone: 'night', label: 'Miejsce na zdjęcie · Biblioteka w Elblągu' },
    { tone: 'city', label: 'Brama Targowa i Stare Miasto', src: 'img/brama-dzien.jpg' },
    { tone: 'people', label: 'Miejsce na zdjęcie · Watch Party w Ratuszu' },
    { tone: 'sea', label: 'Katedra i panorama Elbląga', src: 'img/elblag-katedra.jpg' },
    { tone: 'dusk', label: 'Brama Targowa nocą', src: 'img/brama-noc.jpg' },
    { tone: 'night', label: 'Mosty zwodzone nad rzeką Elbląg', src: 'img/elblag-mosty.jpg' },
    { tone: 'city', label: 'Elbląg · Miasto gospodarz', src: 'img/elblag-napis.jpg' },
  ],
}

export const aboutTedx: { eyebrow: string; title: string; titleEm: string; lead: string; cards: TedxCard[] } = {
  eyebrow: 'Idea i oficjalna licencja',
  title: 'Czym jest',
  titleEm: 'TEDx?',
  lead: 'W duchu idei wartych rozpowszechniania program TEDx przenosi doświadczenie konferencji TED do lokalnych społeczności na całym świecie — a teraz po raz pierwszy do Elbląga.',
  cards: [
    {
      tag: 'x = niezależne wydarzenie',
      title: 'Program TEDx',
      body: 'TEDx to lokalne, niezależnie organizowane wydarzenia tworzone na bezpłatnej licencji TED. Połączenie wystąpień na żywo oraz wyselekcjonowanych nagrań TED Talks staje się punktem wyjścia do głębokich rozmów i budowania więzi w społeczności.',
      link: { label: 'Poznaj program TEDx na TED.com', href: 'https://www.ted.com/about/programs-initiatives/tedx-program' },
    },
    {
      tag: 'Ideas worth spreading',
      title: 'O organizacji TED',
      body: 'TED to globalna organizacja non-profit poświęcona ideom wartym rozpowszechniania — najczęściej w formie krótkich, maksymalnie 18-minutowych wystąpień poświęconych nauce, technologii, kulturze, sztuce i wyzwaniom współczesności.',
      link: { label: 'Odwiedź oficjalną stronę TED.com', href: 'https://www.ted.com' },
    },
    {
      tag: 'Elbląg · Dwie przestrzenie',
      title: 'TEDxBramaTargowa',
      body: 'Pod hasłem „Przekraczając próg” łączymy w Elblągu dwa miejsca: główne wydarzenie na żywo w Bibliotece w Elblągu oraz otwarte Watch Party w Ratuszu, dzięki któremu transmisję obejrzy wspólnie szersze grono mieszkańców.',
    },
  ],
}

export const skies: { title: [string, string]; list: Sky[] } = {
  title: ['Miejsca', 'wydarzenia'],
  list: [
    {
      id: 'biblioteka',
      name: 'Biblioteka w Elblągu',
      country: 'Główna przestrzeń konferencji · Stare Miasto',
      coords: '54.15° N · 19.40° E · SCENA GŁÓWNA',
      stats: [
        { label: 'Edycja w Elblągu', value: 1 },
        { label: 'Maks. czas mowy (min)', value: 18 },
        { label: 'Przestrzenie w mieście', value: 2 },
        { label: 'Rok wydarzenia', value: 2026 },
      ],
      season: 'Główna sala wystąpień na żywo · Przekraczając próg',
      text: 'Serce konferencji TEDxBramaTargowa. W historycznych murach Biblioteki w Elblągu na Starym Mieście stanie scena główna z czerwonym dywanem TEDx. Szczegóły dotyczące puli miejsc i prelegentów opublikujemy wkrótce.',
      ph: { tone: 'red', label: 'Scena główna · Biblioteka w Elblągu', src: 'img/scena.jpg' },
      seed: 11,
    },
    {
      id: 'ratusz',
      name: 'Watch Party w Ratuszu',
      country: 'Ratusz Staromiejski · Strefa transmisji na żywo',
      coords: '54.15° N · 19.40° E · WATCH PARTY',
      stats: [
        { label: 'Transmisja na żywo', value: 1 },
        { label: 'Przestrzenie w mieście', value: 2 },
        { label: 'Maks. czas mowy (min)', value: 18 },
        { label: 'Rok wydarzenia', value: 2026 },
      ],
      season: 'Wspólne oglądanie i rozmowy w Ratuszu w Elblągu',
      text: 'Równolegle z wydarzeniem w Bibliotece w Elblągu zapraszamy na oficjalne Watch Party w Ratuszu. To otwarta przestrzeń wspólnego oglądania transmisji wystąpień i wymiany myśli pod hasłem „Przekraczając próg”.',
      ph: { tone: 'city', label: 'Stare Miasto i Ratusz w Elblągu', src: 'img/elblag-starowka.jpg' },
      seed: 23,
    },
    {
      id: 'brama',
      name: 'Brama Targowa',
      country: 'Symbol miasta · XIV wiek',
      coords: '54.16° N · 19.40° E · SYMBOL WYDARZENIA',
      stats: [
        { label: 'Założenie Elbląga', value: 1237 },
        { label: 'Wiek bramy (w.)', value: 14 },
        { label: 'Stulecia historii', value: 7 },
        { label: 'Edycja TEDx', value: 1 },
      ],
      season: 'Inspiracja nazwy TEDxBramaTargowa · Przekraczając próg',
      text: 'Gotycka Brama Targowa z XIV wieku to najbardziej rozpoznawalny punkt Elbląga. Przez stulecia witała kupców, podróżników i nowe idee — dziś daje nazwę naszemu wydarzeniu i hasłu „Przekraczając próg”.',
      ph: { tone: 'dusk', label: 'Widok z Bramy Targowej na Stare Miasto', src: 'img/elblag-luk.jpg' },
      seed: 37,
    },
    {
      id: 'elblag',
      name: 'Elbląg',
      country: 'Miasto gospodarz · Polska Północna',
      coords: '54.15° N · 19.40° E · RZEKA ELBLĄG',
      stats: [
        { label: 'Prawa miejskie', value: 1237 },
        { label: 'Lokalizacje wydarzenia', value: 2 },
        { label: 'Edycja TEDx', value: 1 },
        { label: 'Rok wydarzenia', value: 2026 },
      ],
      season: 'Biblioteka w Elblągu + Watch Party w Ratuszu',
      text: 'Jedno z najstarszych miast w Polsce łączy hanzeatycką tradycję otwartości ze współczesną energią mieszkańców. W 2026 roku Elbląg po raz pierwszy dołącza do globalnej mapy wydarzeń TEDx.',
      ph: { tone: 'night', label: 'Mosty zwodzone w Elblągu o zmierzchu', src: 'img/elblag-mosty.jpg' },
      seed: 53,
    },
  ],
}

export const speakers: { eyebrow: string; title: string; titleEm: string; sub: string; slots: SpeakerSlot[] } = {
  eyebrow: 'Sylwetki mówców · Już wkrótce',
  title: 'Prelegenci',
  titleEm: 'w przygotowaniu',
  sub: 'Nie ogłosiliśmy jeszcze listy prelegentów. Poniższe karty czekają na mówców, którzy wystąpią w Bibliotece w Elblągu pod hasłem „Przekraczając próg”.',
  slots: [
    {
      n: '01',
      tone: 'red',
      phLabel: 'Miejsce na zdjęcie',
      badge: 'Ogłoszenie wkrótce',
      name: 'Miejsce na prelegenta',
      topic: 'Temat wystąpienia · Przekraczając próg — wkrótce',
    },
    {
      n: '02',
      tone: 'night',
      phLabel: 'Miejsce na zdjęcie',
      badge: 'Ogłoszenie wkrótce',
      name: 'Miejsce na prelegenta',
      topic: 'Temat wystąpienia · Przekraczając próg — wkrótce',
    },
    {
      n: '03',
      tone: 'people',
      phLabel: 'Miejsce na zdjęcie',
      badge: 'Ogłoszenie wkrótce',
      name: 'Miejsce na prelegenta',
      topic: 'Temat wystąpienia · Przekraczając próg — wkrótce',
    },
    {
      n: '04',
      tone: 'dusk',
      phLabel: 'Miejsce na zdjęcie',
      badge: 'Ogłoszenie wkrótce',
      name: 'Miejsce na prelegenta',
      topic: 'Temat wystąpienia · Przekraczając próg — wkrótce',
    },
  ],
}

export const week: { title: string; titleEm: string; steps: Step[] } = {
  title: 'Program',
  titleEm: 'w przygotowaniu',
  steps: [
    {
      n: '01',
      title: 'Otwarcie wydarzenia — szczegóły wkrótce',
      ph: { tone: 'city', label: 'Brama Targowa i Stare Miasto w Elblągu', src: 'img/brama-dzien.jpg' },
      text: 'Miejsce zarezerwowane na otwarcie rejestracji w Bibliotece w Elblągu oraz start strefy Watch Party w Ratuszu. Dokładne godziny podamy wkrótce.',
    },
    {
      n: '02',
      title: 'Część I — miejsce na blok wystąpień',
      ph: { tone: 'red', label: 'Miejsce na opis pierwszego bloku programu' },
      text: 'Slot przygotowany na pierwszą część prelekcji pod hasłem „Przekraczając próg”. Tytuły wystąpień i nazwiska mówców uzupełnimy po oficjalnym ogłoszeniu.',
    },
    {
      n: '03',
      title: 'Przerwa i rozmowy — szczegóły wkrótce',
      ph: { tone: 'desert', label: 'Miejsce na opis przerwy i aktywności w kuluarach' },
      text: 'Czas na rozmowy uczestników w Bibliotece w Elblągu oraz wspólne spotkania podczas Watch Party w Ratuszu. Szczegóły pojawią się wraz z pełną agendą.',
    },
    {
      n: '04',
      title: 'Część II — miejsce na blok wystąpień',
      ph: { tone: 'night', label: 'Miejsce na opis drugiego bloku programu' },
      text: 'Slot zarezerwowany na kolejne prelekcje na żywo oraz projekcje TED Talks w ramach motywu „Przekraczając próg”. Harmonogram w przygotowaniu.',
    },
    {
      n: '05',
      title: 'Zakończenie — szczegóły wkrótce',
      ph: { tone: 'dusk', label: 'Panorama Elbląga · Katedra św. Mikołaja', src: 'img/elblag-katedra.jpg' },
      text: 'Miejsce na finałowy punkt programu w Bibliotece w Elblągu oraz podsumowanie Watch Party w Ratuszu. Pełny plan dnia opublikujemy przed otwarciem zapisów.',
    },
  ],
}

export const notes: { title: string; hint: string; caption: string; list: Note[] } = {
  title: 'Przekraczając próg',
  hint: 'Przewijaj, przeciągnij lub użyj strzałek ← →',
  caption: 'Dwanaście kart zarezerwowanych na myśli przewodnie, przestrzenie wydarzenia oraz przyszłe cytaty prelegentów.',
  list: [
    { q: 'Przekraczając próg — główna scena konferencji zagości w murach Biblioteki w Elblągu.', who: 'Biblioteka w Elblągu', from: 'Scena główna', site: 'Elbląg', month: 'TEDx', year: '2026' },
    { q: 'Przekraczając próg — wspólnie obejrzymy transmisję na żywo podczas Watch Party w Ratuszu.', who: 'Watch Party w Ratuszu', from: 'Strefa transmisji', site: 'Ratusz', month: 'TEDx', year: '2026' },
    { q: 'Miejsce zarezerwowane na cytat i ideę prelegenta nr 01 — ogłoszenie już wkrótce.', who: 'Slot prelegenta 01', from: 'W przygotowaniu', site: 'Elbląg', month: 'Wkrótce', year: '2026' },
    { q: 'Miejsce zarezerwowane na cytat i ideę prelegenta nr 02 — ogłoszenie już wkrótce.', who: 'Slot prelegenta 02', from: 'W przygotowaniu', site: 'Elbląg', month: 'Wkrótce', year: '2026' },
    { q: 'Każde wystąpienie TEDx trwa maksymalnie 18 minut — tyle wystarczy, by podzielić się ideą wartą rozpowszechniania.', who: 'Format TEDx', from: 'Ideas worth spreading', site: 'Licencja TED', month: '18 min', year: '2026' },
    { q: 'Miejsce zarezerwowane na cytat i ideę prelegenta nr 03 — ogłoszenie już wkrótce.', who: 'Slot prelegenta 03', from: 'W przygotowaniu', site: 'Elbląg', month: 'Wkrótce', year: '2026' },
    { q: 'Miejsce zarezerwowane na cytat i ideę prelegenta nr 04 — ogłoszenie już wkrótce.', who: 'Slot prelegenta 04', from: 'W przygotowaniu', site: 'Elbląg', month: 'Wkrótce', year: '2026' },
    { q: 'XIV-wieczna Brama Targowa od stuleci jest symbolem Elbląga — teraz patronuje pierwszemu wydarzeniu TEDx w mieście.', who: 'Brama Targowa', from: 'Stare Miasto', site: 'Elbląg', month: 'Symbol', year: '2026' },
    { q: 'Miejsce zarezerwowane na cytat i ideę prelegenta nr 05 — ogłoszenie już wkrótce.', who: 'Slot prelegenta 05', from: 'W przygotowaniu', site: 'Elbląg', month: 'Wkrótce', year: '2026' },
    { q: 'Miejsce zarezerwowane na cytat i ideę prelegenta nr 06 — ogłoszenie już wkrótce.', who: 'Slot prelegenta 06', from: 'W przygotowaniu', site: 'Elbląg', month: 'Wkrótce', year: '2026' },
    { q: 'Szczegółowy program dnia oraz zasady rejestracji na wydarzenie i Watch Party opublikujemy wkrótce.', who: 'Zespół organizacyjny', from: 'TEDxBramaTargowa', site: 'Elbląg', month: 'Info', year: '2026' },
    { q: 'Przekraczając próg — do zobaczenia w Bibliotece w Elblągu oraz na Watch Party w Ratuszu.', who: 'TEDxBramaTargowa', from: 'Motyw przewodni', site: 'Elbląg', month: 'TEDx', year: '2026' },
  ],
}

export const departures: { title: string; titleEm: string; sub: string; rows: Departure[]; capacity: number } = {
  title: 'Przestrzenie',
  titleEm: 'i status ogłoszeń',
  sub: 'Potwierdzone miejsca wydarzenia to Biblioteka w Elblągu oraz Watch Party w Ratuszu. Prelegenci, harmonogram godzinowy oraz rejestracja pojawią się wkrótce.',
  rows: [
    {
      label: 'Scena główna',
      start: '2026-06-12',
      end: '2026-06-12',
      title: 'Biblioteka w Elblągu',
      subtitle: 'Główna przestrzeń konferencji TEDxBramaTargowa · Przekraczając próg',
      site: 'biblioteka',
      seats: 1,
      price: 'Rejestracja wkrótce',
    },
    {
      label: 'Watch Party',
      start: '2026-06-12',
      end: '2026-06-12',
      title: 'Watch Party w Ratuszu',
      subtitle: 'Wspólne oglądanie transmisji na żywo w Ratuszu w Elblągu',
      site: 'ratusz',
      seats: 1,
      price: 'Szczegóły wkrótce',
    },
    {
      label: 'Prelegenci',
      start: '2026-06-12',
      end: '2026-06-12',
      title: 'Lista prelegentów',
      subtitle: 'Sylwetki mówców i tematy wystąpień są w przygotowaniu',
      site: 'brama',
      seats: 1,
      price: 'Ogłoszenie wkrótce',
    },
    {
      label: 'Program dnia',
      start: '2026-06-12',
      end: '2026-06-12',
      title: 'Harmonogram konferencji',
      subtitle: 'Godziny bloków i przerw zostaną uzupełnione przed wydarzeniem',
      site: 'elblag',
      seats: 1,
      price: 'W przygotowaniu',
    },
    {
      label: 'Współpraca',
      start: '2026-06-12',
      end: '2026-06-12',
      title: 'Partnerzy, media i wolontariat',
      subtitle: 'Chcesz współtworzyć TEDxBramaTargowa w Elblągu? Odezwij się do nas',
      site: 'brama',
      seats: 1,
      price: 'Kontakt otwarty',
    },
  ],
  capacity: 100,
}

export const closing: {
  word: string
  phonetic: string
  kind: string
  definition: string
  title: string[]
  clocks: { name: string; tz: string }[]
  links: { label: string; href: string }[]
  license: string
} = {
  word: 'Przekraczając próg',
  phonetic: '/motyw przewodni/',
  kind: 'TEDxBramaTargowa',
  definition: 'Wyjście poza to, co znane i oczywiste — spotkanie z nowymi ideami w Bibliotece w Elblągu oraz podczas Watch Party w Ratuszu.',
  title: ['Przekraczając próg'],
  clocks: [
    { name: 'Elbląg, Polska', tz: 'Europe/Warsaw' },
    { name: 'Londyn', tz: 'Europe/London' },
    { name: 'Nowy Jork · TED', tz: 'America/New_York' },
    { name: 'Vancouver · TED', tz: 'America/Vancouver' },
  ],
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/tedxbrama-targowa/posts/' },
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'Program TEDx', href: 'https://www.ted.com/about/programs-initiatives/tedx-program' },
    { label: 'TED.com', href: 'https://www.ted.com' },
  ],
  license: 'To niezależne wydarzenie TEDx jest organizowane na licencji udzielonej przez TED.',
}
