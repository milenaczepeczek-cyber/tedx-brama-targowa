// ─────────────────────────────────────────────────────────────
//  Treść strony TEDxBramaTargowa ("Przekraczając próg") — Elbląg
// ─────────────────────────────────────────────────────────────

export type Tone = 'night' | 'dusk' | 'desert' | 'snow' | 'sea' | 'people' | 'red' | 'city'

export interface TedxCard {
  tag: string
  title: string
  body: string
  link?: { label: string; href: string }
}

export interface VenueCard {
  id: string
  badge: string
  name: string
  place: string
  status: string
  img: string
  alt: string
  description: string
  highlights: string[]
}

export interface GalleryItem {
  src: string
  title: string
  caption: string
}

export interface SpeakerSlot {
  n: string
  tone: Tone
  phLabel: string
  badge: string
  name: string
  topic: string
}

export interface ProgramSlot {
  n: string
  time: string
  title: string
  place: string
  text: string
}

export const brand = {
  name: 'TEDxBramaTargowa',
  sub: 'Brama Targowa',
  email: 'kontakt@tedxbramatargowa.pl',
  cta: 'Zapisz się',
  date: '2026',
  venue: 'Biblioteka w Elblągu · Watch Party w Ratuszu',
}

export const nav = [
  { label: 'O wydarzeniu', href: '#idea' },
  { label: 'Czym jest TEDx', href: '#tedx' },
  { label: 'Miejsca', href: '#miejsca' },
  { label: 'Prelegenci', href: '#speakers' },
  { label: 'Program', href: '#program' },
  { label: 'Kontakt', href: '#zapisy' },
]

export const hero = {
  titleTop: 'Przekraczając',
  titleBottom: 'próg',
  body: 'Pierwsze niezależnie organizowane wydarzenie TEDx w Elblągu. Główna scena w Bibliotece w Elblągu oraz wspólne oglądanie podczas Watch Party w Ratuszu.',
  primaryCta: 'Zapisz się na powiadomienia',
  secondaryCta: 'Poznaj wydarzenie',
  scrollHint: 'Przewiń w dół',
}

export const idea = {
  eyebrow: 'Motyw przewodni · Elbląg',
  title: 'Przekraczając',
  titleEm: 'próg',
  lead: 'TEDxBramaTargowa to pierwsze w historii Elbląga niezależne wydarzenie organizowane na oficjalnej licencji TED — przestrzeń dla idei wartych rozpowszechniania.',
  paragraphs: [
    'Nazwa wydarzenia nawiązuje do XIV-wiecznej Bramy Targowej — najbardziej rozpoznawalnego symbolu Elbląga, przez który od stuleci do miasta napływali ludzie, opowieści i nowe spojrzenia na świat.',
    'Pod hasłem „Przekraczając próg” spotkamy się w dwóch miejscach na Starym Mieście: na scenie głównej w Bibliotece w Elblągu oraz podczas otwartego Watch Party w Ratuszu. Lista prelegentów i szczegółowy harmonogram są obecnie w przygotowaniu.',
  ],
  metrics: [
    { value: '1.', label: 'Niezależny TEDx w historii Elbląga' },
    { value: '2', label: 'Miejsca: Biblioteka w Elblągu i Watch Party w Ratuszu' },
    { value: '18 min', label: 'Maksymalny czas jednego wystąpienia TEDx' },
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
      body: 'TEDx to lokalne, niezależnie organizowane wydarzenia tworzone na bezpłatnej licencji TED. Połączenie wystąpień na żywo oraz wyselekcjonowanych nagrań TED Talks staje się impulsem do pogłębionych rozmów w lokalnej społeczności.',
      link: { label: 'Poznaj program TEDx na TED.com', href: 'https://www.ted.com/about/programs-initiatives/tedx-program' },
    },
    {
      tag: 'Ideas worth spreading',
      title: 'O organizacji TED',
      body: 'TED to globalna organizacja non-profit poświęcona ideom wartym rozpowszechniania — najczęściej w formie krótkich, maksymalnie 18-minutowych prelekcji z zakresu nauki, technologii, kultury, edukacji i sztuki.',
      link: { label: 'Odwiedź oficjalną stronę TED.com', href: 'https://www.ted.com' },
    },
    {
      tag: 'Elbląg · Dwie przestrzenie',
      title: 'TEDxBramaTargowa',
      body: 'Wydarzenie pod hasłem „Przekraczając próg” połączy w Elblągu główną salę konferencyjną w Bibliotece w Elblągu oraz strefę Watch Party w Ratuszu, dzięki której transmisję na żywo obejrzy wspólnie więcej mieszkańców.',
    },
  ],
}

export const venues: { eyebrow: string; title: string; titleEm: string; sub: string; list: VenueCard[]; gallery: GalleryItem[] } = {
  eyebrow: 'Potwierdzone lokalizacje · Elbląg',
  title: 'Dwie przestrzenie',
  titleEm: 'jednego wydarzenia',
  sub: 'Wiemy już, gdzie się spotkamy. TEDxBramaTargowa · Przekraczając próg zagości w sercu elbląskiego Starego Miasta — równolegle na scenie głównej oraz w strefie Watch Party.',
  list: [
    {
      id: 'biblioteka',
      badge: 'Scena główna',
      name: 'Biblioteka w Elblągu',
      place: 'Stare Miasto · Elbląg',
      status: 'Rejestracja wkrótce',
      img: 'img/scena.jpg',
      alt: 'Scena główna TEDxBramaTargowa w ceglanej sali',
      description: 'Główna przestrzeń konferencji TEDxBramaTargowa. W historycznych murach Biblioteki w Elblągu stanie czerwony dywan TEDx, na którym wystąpią prelegenci pierwszej edycji pod hasłem „Przekraczając próg”.',
      highlights: [
        'Wystąpienia prelegentów na żywo na scenie TEDx',
        'Kameralna przestrzeń rozmów i kuluarów na Starym Mieście',
        'Informacje o puli biletów opublikujemy przed startem zapisów',
      ],
    },
    {
      id: 'ratusz',
      badge: 'Strefa transmisji na żywo',
      name: 'Watch Party w Ratuszu',
      place: 'Ratusz Staromiejski · Elbląg',
      status: 'Szczegóły wkrótce',
      img: 'img/elblag-starowka.jpg',
      alt: 'Stare Miasto i Ratusz w Elblągu',
      description: 'Równolegle z konferencją w Bibliotece w Elblągu odbędzie się oficjalne Watch Party w Ratuszu — wspólne oglądanie transmisji wystąpień na dużym ekranie oraz integracja lokalnej społeczności.',
      highlights: [
        'Transmisja na żywo ze sceny głównej TEDxBramaTargowa',
        'Wspólne oglądanie i dyskusje w samym sercu Elbląga',
        'Zasady wejścia na Watch Party ogłosimy wkrótce',
      ],
    },
  ],
  gallery: [
    { src: 'img/elblag-luk.jpg', title: 'Widok z Bramy Targowej', caption: 'Spojrzenie na Stare Miasto przez XIV-wieczny łuk' },
    { src: 'img/brama-dzien.jpg', title: 'Brama Targowa', caption: 'Historyczny symbol Elbląga i inspiracja nazwy wydarzenia' },
    { src: 'img/elblag-katedra.jpg', title: 'Panorama Starego Miasta', caption: 'Katedra św. Mikołaja i zabudowa elbląskiej starówki' },
    { src: 'img/elblag-mosty.jpg', title: 'Elbląg nad rzeką', caption: 'Mosty zwodzone łączące brzegi miasta o zmierzchu' },
  ],
}

export const speakers: { eyebrow: string; title: string; titleEm: string; sub: string; slots: SpeakerSlot[] } = {
  eyebrow: 'Sylwetki mówców · W przygotowaniu',
  title: 'Prelegenci',
  titleEm: 'już wkrótce',
  sub: 'Lista prelegentów nie została jeszcze ogłoszona. Poniżej zostawiamy wolne miejsca na sylwetki osób, które wystąpią w Bibliotece w Elblągu pod hasłem „Przekraczając próg”.',
  slots: [
    { n: '01', tone: 'red', phLabel: 'Miejsce na zdjęcie', badge: 'Ogłoszenie wkrótce', name: 'Miejsce na prelegenta', topic: 'Temat wystąpienia · Przekraczając próg — w przygotowaniu' },
    { n: '02', tone: 'night', phLabel: 'Miejsce na zdjęcie', badge: 'Ogłoszenie wkrótce', name: 'Miejsce na prelegenta', topic: 'Temat wystąpienia · Przekraczając próg — w przygotowaniu' },
    { n: '03', tone: 'people', phLabel: 'Miejsce na zdjęcie', badge: 'Ogłoszenie wkrótce', name: 'Miejsce na prelegenta', topic: 'Temat wystąpienia · Przekraczając próg — w przygotowaniu' },
    { n: '04', tone: 'dusk', phLabel: 'Miejsce na zdjęcie', badge: 'Ogłoszenie wkrótce', name: 'Miejsce na prelegenta', topic: 'Temat wystąpienia · Przekraczając próg — w przygotowaniu' },
  ],
}

export const program: { eyebrow: string; title: string; titleEm: string; sub: string; slots: ProgramSlot[] } = {
  eyebrow: 'Plan dnia · Miejsce na harmonogram',
  title: 'Program',
  titleEm: 'w przygotowaniu',
  sub: 'Nie mamy jeszcze ogłoszonego harmonogramu godzinowego. Poniższa struktura to przygotowane miejsce na poszczególne bloki konferencji w Bibliotece w Elblągu oraz transmisji na Watch Party w Ratuszu.',
  slots: [
    { n: '01', time: '--:--', title: 'Otwarcie wydarzenia — szczegóły wkrótce', place: 'Biblioteka w Elblągu & Watch Party w Ratuszu', text: 'Miejsce na godziny rejestracji uczestników w Bibliotece w Elblągu oraz otwarcia strefy Watch Party w Ratuszu.' },
    { n: '02', time: '--:--', title: 'Część I — miejsce na blok wystąpień', place: 'Scena główna + transmisja', text: 'Slot przygotowany na pierwszą część prelekcji pod hasłem „Przekraczając próg”. Nazwiska i tytuły uzupełnimy po ogłoszeniu mówców.' },
    { n: '03', time: '--:--', title: 'Przerwa i rozmowy w kuluarach', place: 'Biblioteka w Elblągu & Ratusz', text: 'Czas na wymianę myśli i networking uczestników w obu przestrzeniach wydarzenia.' },
    { n: '04', time: '--:--', title: 'Część II — miejsce na blok wystąpień', place: 'Scena główna + transmisja', text: 'Slot zarezerwowany na kolejne wystąpienia na żywo oraz wybrane nagrania TED Talks w ramach motywu „Przekraczając próg”.' },
    { n: '05', time: '--:--', title: 'Zakończenie — szczegóły wkrótce', place: 'Elbląg · Stare Miasto', text: 'Miejsce na podsumowanie pierwszej edycji TEDxBramaTargowa oraz rozmowy po zakończeniu części oficjalnej.' },
  ],
}

export const footerData = {
  clocks: [
    { name: 'Elbląg, Polska', tz: 'Europe/Warsaw' },
    { name: 'Nowy Jork · TED', tz: 'America/New_York' },
  ],
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/tedxbrama-targowa/posts/' },
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'Program TEDx', href: 'https://www.ted.com/about/programs-initiatives/tedx-program' },
    { label: 'TED.com', href: 'https://www.ted.com' },
  ],
  license: 'To niezależne wydarzenie TEDx jest organizowane na licencji udzielonej przez TED.',
}
