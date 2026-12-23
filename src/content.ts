// ─────────────────────────────────────────────────────────────
//  Treść strony TEDxBramaTargowa ("Przekraczając próg" / "Crossing the Threshold") — Elbląg
//  Pełna obsługa języka polskiego (PL) i angielskiego (EN)
// ─────────────────────────────────────────────────────────────

import type { Lang } from './lib/i18n'

// Jeśli masz już zewnętrzny link do sprzedaży biletów (np. Evenea / Eventbrite / Going),
// wklej go poniżej — przycisk "Kup bilet" otworzy go bezpośrednio.
// Gdy pole jest puste, przycisk otwiera okno wyboru biletu i zapisu na pierwszeństwo zakupu.
export const TICKET_URL = ''

// Data rozpoczęcia wydarzenia: 12 czerwca 2027, godz. 09:00 czasu polskiego (CEST, UTC+2)
export const EVENT_DATE_ISO = '2027-06-12T09:00:00+02:00'

export type Tone = 'night' | 'dusk' | 'desert' | 'snow' | 'sea' | 'people' | 'red' | 'city'

export interface TedxCard {
  tag: string
  title: string
  body: string
  link?: { label: string; href: string }
}

export interface VenueCard {
  id: 'biblioteka' | 'ratusz'
  spaceKey: 'biblioteka' | 'watch-party'
  badge: string
  name: string
  place: string
  status: string
  img: string
  alt: string
  description: string
  highlights: string[]
  ctaLabel: string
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

export interface TicketTier {
  id: 'biblioteka' | 'watch-party'
  badge: string
  name: string
  place: string
  availability: string
  desc: string
  perks: string[]
  cta: string
}

export interface SiteContent {
  loaderAria: string
  brand: {
    name: string
    sub: string
    email: string
    buyTicket: string
    cta: string
    date: string
    dateFull: string
    venue: string
    licenseShort: string
  }
  nav: {
    ariaMain: string
    ariaHome: string
    ariaMenu: string
    langLabel: string
    items: { label: string; href: string }[]
  }
  hero: {
    dateBadge: string
    venueBadges: string[]
    titleTop: string
    titleBottom: string
    body: string
    buyTicketCta: string
    primaryCta: string
    secondaryCta: string
    scrollHint: string
  }
  countdown: {
    label: string
    dateText: string
    units: {
      days: string
      hours: string
      minutes: string
      seconds: string
    }
    liveToday: string
    eventPassed: string
  }
  tickets: {
    eyebrow: string
    title: string
    titleEm: string
    subtitle: string
    dateInfo: string
    closeLabel: string
    note: string
    tiers: TicketTier[]
  }
  idea: {
    eyebrow: string
    title: string
    titleEm: string
    lead: string
    paragraphs: string[]
    sculptureAria: string
    sculptureHint: string
    metrics: { value: string; label: string }[]
  }
  aboutTedx: {
    eyebrow: string
    title: string
    titleEm: string
    lead: string
    cards: TedxCard[]
  }
  venues: {
    eyebrow: string
    title: string
    titleEm: string
    sub: string
    list: VenueCard[]
    galleryTitle: string
    gallerySub: string
    gallery: GalleryItem[]
  }
  speakers: {
    eyebrow: string
    title: string
    titleEm: string
    sub: string
    slotLabel: string
    slots: SpeakerSlot[]
    noteQuestion: string
    noteCta: string
  }
  program: {
    eyebrow: string
    title: string
    titleEm: string
    sub: string
    slots: ProgramSlot[]
  }
  forms: {
    eyebrow: string
    title: string
    titleEm: string
    apiLive: string
    apiAdminBtn: string
    apiStatic: string
    spaceLabels: Record<string, string>
    regTag: string
    regTitle: string
    regDesc: string
    nameLabel: string
    namePlaceholder: string
    emailLabel: string
    emailPlaceholder: string
    interestLegend: string
    noteLabel: string
    notePlaceholder: string
    consentText: string
    regSubmitIdle: string
    regSubmitBusy: string
    regSuccessTitle: string
    regStaticMailSuccess: string
    errName: string
    errEmail: string
    errConsent: string
    errRegGeneric: string
    directTag: string
    copyIdle: string
    copyDone: string
    directLoc: string
    contactTitle: string
    contactNameLabel: string
    contactNamePlaceholder: string
    contactEmailPlaceholder: string
    contactMsgLabel: string
    contactMsgPlaceholder: string
    contactSubmitIdle: string
    contactSubmitBusy: string
    contactStaticSuccess: string
    errContactName: string
    errContactMsg: string
    errContactGeneric: string
    mailRegSubjectPrefix: string
    mailContactSubjectPrefix: string
    adminAria: string
    adminTag: string
    adminTitle: string
    adminCsv: string
    adminClose: string
    adminLoading: string
    adminRegsHeading: string
    adminRegsEmpty: string
    adminMsgsHeading: string
    adminMsgsEmpty: string
    adminColsReg: [string, string, string, string, string]
    adminColsMsg: [string, string, string, string]
  }
  footer: {
    clocks: { name: string; tz: string }[]
    links: { label: string; href: string }[]
    license: string
    copyrightSuffix: string
  }
}

export const CONTENT: Record<Lang, SiteContent> = {
  pl: {
    loaderAria: 'Ładowanie strony TEDxBramaTargowa',
    brand: {
      name: 'TEDxBramaTargowa',
      sub: 'Brama Targowa',
      email: 'kontakt@tedxbramatargowa.pl',
      buyTicket: 'Kup bilet',
      cta: 'Zapisz się',
      date: '12.06.2027',
      dateFull: '12 czerwca 2027',
      venue: 'Biblioteka w Elblągu · Watch Party w Ratuszu',
      licenseShort: 'niezależnie organizowane wydarzenie TED',
    },
    nav: {
      ariaMain: 'Nawigacja główna',
      ariaHome: 'TEDxBramaTargowa — Start',
      ariaMenu: 'Menu',
      langLabel: 'Zmień język strony',
      items: [
        { label: 'O wydarzeniu', href: '#idea' },
        { label: 'Czym jest TEDx', href: '#tedx' },
        { label: 'Miejsca', href: '#miejsca' },
        { label: 'Prelegenci', href: '#speakers' },
        { label: 'Program', href: '#program' },
        { label: 'Kontakt', href: '#zapisy' },
      ],
    },
    hero: {
      dateBadge: '12 czerwca 2027 · Elbląg',
      venueBadges: ['Biblioteka w Elblągu', 'Watch Party w Ratuszu'],
      titleTop: 'Przekraczając',
      titleBottom: 'próg',
      body: 'Pierwsze niezależnie organizowane wydarzenie TEDx w Elblągu. Główna scena w Bibliotece w Elblągu oraz wspólne oglądanie podczas Watch Party w Ratuszu.',
      buyTicketCta: 'Kup bilet',
      primaryCta: 'Zapisz się na powiadomienia',
      secondaryCta: 'Poznaj wydarzenie',
      scrollHint: 'Przewiń w dół',
    },
    countdown: {
      label: 'Odliczanie do wydarzenia',
      dateText: '12 czerwca 2027 · Elbląg',
      units: {
        days: 'Dni',
        hours: 'Godz.',
        minutes: 'Min.',
        seconds: 'Sek.',
      },
      liveToday: 'To już dziś! Widzimy się w Elblągu · 12 czerwca 2027',
      eventPassed: 'Data wydarzenia · 12 czerwca 2027 · Elbląg',
    },
    tickets: {
      eyebrow: 'Bilety i wejściówki · 12 czerwca 2027',
      title: 'Wybierz swoją',
      titleEm: 'przestrzeń',
      subtitle: 'Pula biletów na pierwszą edycję TEDxBramaTargowa otworzy się już wkrótce. Wybierz interesujący Cię wariant i odbierz powiadomienie z pierwszeństwem zakupu w momencie startu sprzedaży.',
      dateInfo: 'Sobota, 12 czerwca 2027 · Stare Miasto, Elbląg',
      closeLabel: 'Zamknij',
      note: 'Zgodnie z zasadami licencji TEDx liczba miejsc na scenie głównej jest ściśle ograniczona.',
      tiers: [
        {
          id: 'biblioteka',
          badge: 'Scena główna · Pula limitowana',
          name: 'Bilet — Biblioteka w Elblągu',
          place: 'Biblioteka Elbląska · Stare Miasto',
          availability: 'Sprzedaż wkrótce',
          desc: 'Pełny udział na żywo w głównej sali konferencyjnej TEDxBramaTargowa „Przekraczając próg”.',
          perks: [
            'Wszystkie prelekcje TEDx na żywo przed czerwoną kropką',
            'Networking z prelegentami i uczestnikami w przerwach',
            'Pakiet uczestnika pierwszej edycji TEDx w Elblągu',
          ],
          cta: 'Odbierz powiadomienie o bilecie',
        },
        {
          id: 'watch-party',
          badge: 'Strefa transmisji LIVE',
          name: 'Wejściówka — Watch Party w Ratuszu',
          place: 'Ratusz Staromiejski · Elbląg',
          availability: 'Rejestracja wkrótce',
          desc: 'Wspólne oglądanie transmisji na dużym ekranie i rozmowy w samym sercu Starego Miasta.',
          perks: [
            'Transmisja na żywo wszystkich wystąpień ze sceny głównej',
            'Otwarta atmosfera, rozmowy i integracja mieszkańców',
            'Dedykowana strefa spotkań w Ratuszu Staromiejskim',
          ],
          cta: 'Zarezerwuj miejsce na Watch Party',
        },
      ],
    },
    idea: {
      eyebrow: 'Motyw przewodni · Elbląg',
      title: 'Przekraczając',
      titleEm: 'próg',
      lead: 'TEDxBramaTargowa to pierwsze w historii Elbląga niezależne wydarzenie organizowane na oficjalnej licencji TED — przestrzeń dla idei wartych rozpowszechniania.',
      paragraphs: [
        'Nazwa wydarzenia nawiązuje do XIV-wiecznej Bramy Targowej — najbardziej rozpoznawalnego symbolu Elbląga, przez który od stuleci do miasta napływali ludzie, opowieści i nowe spojrzenia na świat.',
        '12 czerwca 2027 roku pod hasłem „Przekraczając próg” spotkamy się w dwóch miejscach na Starym Mieście: na scenie głównej w Bibliotece w Elblągu oraz podczas otwartego Watch Party w Ratuszu. Lista prelegentów i szczegółowy harmonogram są obecnie w przygotowaniu.',
      ],
      sculptureAria: 'Interaktywna kula 3D sieci TEDx z punktem Elbląga — przeciągnij, aby obrócić',
      sculptureHint: '⟳ Przeciągnij myszką, aby obrócić 3D',
      metrics: [
        { value: '12.06', label: 'Data wydarzenia — 12 czerwca 2027 w Elblągu' },
        { value: '2', label: 'Miejsca: Biblioteka w Elblągu i Watch Party w Ratuszu' },
        { value: '18 min', label: 'Maksymalny czas jednego wystąpienia TEDx' },
      ],
    },
    aboutTedx: {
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
          body: 'Wydarzenie pod hasłem „Przekraczając próg” połączy 12 czerwca 2027 w Elblągu główną salę konferencyjną w Bibliotece w Elblągu oraz strefę Watch Party w Ratuszu, dzięki której transmisję na żywo obejrzy wspólnie więcej mieszkańców.',
        },
      ],
    },
    venues: {
      eyebrow: 'Potwierdzone lokalizacje · 12 czerwca 2027',
      title: 'Dwie przestrzenie',
      titleEm: 'jednego wydarzenia',
      sub: 'Wiemy już, gdzie i kiedy się spotkamy. 12 czerwca 2027 TEDxBramaTargowa · Przekraczając próg zagości w sercu elbląskiego Starego Miasta — równolegle na scenie głównej oraz w strefie Watch Party.',
      list: [
        {
          id: 'biblioteka',
          spaceKey: 'biblioteka',
          badge: 'Scena główna',
          name: 'Biblioteka w Elblągu',
          place: 'Stare Miasto · Elbląg',
          status: 'Bilety wkrótce',
          img: 'img/scena.jpg',
          alt: 'Scena główna TEDxBramaTargowa w ceglanej sali',
          description: 'Główna przestrzeń konferencji TEDxBramaTargowa. W historycznych murach Biblioteki w Elblągu stanie czerwony dywan TEDx, na którym wystąpią prelegenci pierwszej edycji pod hasłem „Przekraczając próg”.',
          highlights: [
            'Wystąpienia prelegentów na żywo na scenie TEDx',
            'Kameralna przestrzeń rozmów i kuluarów na Starym Mieście',
            'Informacje o puli biletów opublikujemy przed startem sprzedaży',
          ],
          ctaLabel: 'Kup bilet / Zapisz się na alert',
        },
        {
          id: 'ratusz',
          spaceKey: 'watch-party',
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
          ctaLabel: 'Wejściówka na Watch Party',
        },
      ],
      galleryTitle: 'Elbląg — miasto gospodarz',
      gallerySub: 'Historyczna Brama Targowa i Stare Miasto tworzą kontekst dla motywu „Przekraczając próg”.',
      gallery: [
        { src: 'img/elblag-luk.jpg', title: 'Widok z Bramy Targowej', caption: 'Spojrzenie na Stare Miasto przez XIV-wieczny łuk' },
        { src: 'img/brama-dzien.jpg', title: 'Brama Targowa', caption: 'Historyczny symbol Elbląga i inspiracja nazwy wydarzenia' },
        { src: 'img/elblag-katedra.jpg', title: 'Panorama Starego Miasta', caption: 'Katedra św. Mikołaja i zabudowa elbląskiej starówki' },
        { src: 'img/elblag-mosty.jpg', title: 'Elbląg nad rzeką', caption: 'Mosty zwodzone łączące brzegi miasta o zmierzchu' },
      ],
    },
    speakers: {
      eyebrow: 'Sylwetki mówców · W przygotowaniu',
      title: 'Prelegenci',
      titleEm: 'już wkrótce',
      sub: 'Lista prelegentów nie została jeszcze ogłoszona. Poniżej zostawiamy wolne miejsca na sylwetki osób, które 12 czerwca 2027 wystąpią w Bibliotece w Elblągu pod hasłem „Przekraczając próg”.',
      slotLabel: 'Slot',
      slots: [
        { n: '01', tone: 'red', phLabel: 'Miejsce na zdjęcie', badge: 'Ogłoszenie wkrótce', name: 'Miejsce na prelegenta', topic: 'Temat wystąpienia · Przekraczając próg — w przygotowaniu' },
        { n: '02', tone: 'night', phLabel: 'Miejsce na zdjęcie', badge: 'Ogłoszenie wkrótce', name: 'Miejsce na prelegenta', topic: 'Temat wystąpienia · Przekraczając próg — w przygotowaniu' },
        { n: '03', tone: 'people', phLabel: 'Miejsce na zdjęcie', badge: 'Ogłoszenie wkrótce', name: 'Miejsce na prelegenta', topic: 'Temat wystąpienia · Przekraczając próg — w przygotowaniu' },
        { n: '04', tone: 'dusk', phLabel: 'Miejsce na zdjęcie', badge: 'Ogłoszenie wkrótce', name: 'Miejsce na prelegenta', topic: 'Temat wystąpienia · Przekraczając próg — w przygotowaniu' },
      ],
      noteQuestion: 'Znasz osobę z wyjątkową ideą, która powinna stanąć na scenie w Bibliotece w Elblągu?',
      noteCta: 'Zaproponuj prelegenta w formularzu →',
    },
    program: {
      eyebrow: 'Plan dnia · 12 czerwca 2027',
      title: 'Program',
      titleEm: 'w przygotowaniu',
      sub: 'Nie mamy jeszcze ogłoszonego szczegółowego harmonogramu godzinowego na 12 czerwca 2027. Poniższa struktura to przygotowane miejsce na poszczególne bloki konferencji w Bibliotece w Elblągu oraz transmisji na Watch Party w Ratuszu.',
      slots: [
        { n: '01', time: '--:--', title: 'Otwarcie wydarzenia — szczegóły wkrótce', place: 'Biblioteka w Elblągu & Watch Party w Ratuszu', text: 'Miejsce na godziny rejestracji uczestników w Bibliotece w Elblągu oraz otwarcia strefy Watch Party w Ratuszu.' },
        { n: '02', time: '--:--', title: 'Część I — miejsce na blok wystąpień', place: 'Scena główna + transmisja', text: 'Slot przygotowany na pierwszą część prelekcji pod hasłem „Przekraczając próg”. Nazwiska i tytuły uzupełnimy po ogłoszeniu mówców.' },
        { n: '03', time: '--:--', title: 'Przerwa i rozmowy w kuluarach', place: 'Biblioteka w Elblągu & Ratusz', text: 'Czas na wymianę myśli i networking uczestników w obu przestrzeniach wydarzenia.' },
        { n: '04', time: '--:--', title: 'Część II — miejsce na blok wystąpień', place: 'Scena główna + transmisja', text: 'Slot zarezerwowany na kolejne wystąpienia na żywo oraz wybrane nagrania TED Talks w ramach motywu „Przekraczając próg”.' },
        { n: '05', time: '--:--', title: 'Zakończenie — szczegóły wkrótce', place: 'Elbląg · Stare Miasto', text: 'Miejsce na podsumowanie pierwszej edycji TEDxBramaTargowa oraz rozmowy po zakończeniu części oficjalnej.' },
      ],
    },
    forms: {
      eyebrow: 'Bilety, powiadomienia i kontakt',
      title: 'Zostaw kontakt',
      titleEm: 'przed startem biletów',
      apiLive: 'Backend API połączony · Zapisanych:',
      apiAdminBtn: 'Panel zgłoszeń / CSV',
      apiStatic: 'Tryb statyczny · Zgłoszenia kierowane na',
      spaceLabels: {
        biblioteka: 'Bilet: Biblioteka w Elblągu (scena główna)',
        'watch-party': 'Wejściówka: Watch Party w Ratuszu',
        oba: 'Obie przestrzenie',
        wolontariat: 'Wolontariat / Zespół',
        partner: 'Partnerstwo',
        prelegent: 'Propozycja prelegenta',
      },
      regTag: 'Lista biletowa · 12 czerwca 2027',
      regTitle: 'Powiadom mnie o starcie sprzedaży biletów',
      regDesc: 'Wybierz przestrzeń lub formę udziału. Wyślemy Ci wiadomość w pierwszej kolejności, gdy tylko ruszy sprzedaż biletów i ogłosimy prelegentów.',
      nameLabel: 'Imię i nazwisko *',
      namePlaceholder: 'np. Anna Nowak',
      emailLabel: 'Adres e-mail *',
      emailPlaceholder: 'anna@przyklad.pl',
      interestLegend: 'Interesuje mnie:',
      noteLabel: 'Dodatkowa informacja (opcjonalnie)',
      notePlaceholder: 'np. liczba biletów, propozycja prelegenta lub pytanie...',
      consentText: 'Wyrażam zgodę na kontakt mailowy w sprawie biletów i wydarzenia TEDxBramaTargowa w Elblągu.',
      regSubmitIdle: 'Zapisz mnie na listę',
      regSubmitBusy: 'Zapisywanie...',
      regSuccessTitle: '✓ Zgłoszenie przyjęte',
      regStaticMailSuccess: 'Otworzyliśmy program pocztowy z gotowym zgłoszeniem (tryb statyczny). Po uruchomieniu serwera Node zgłoszenia zapisują się bezpośrednio w bazie.',
      errName: 'Podaj imię i nazwisko (min. 2 znaki).',
      errEmail: 'Podaj poprawny adres e-mail.',
      errConsent: 'Zaznacz zgodę na kontakt w sprawie wydarzenia.',
      errRegGeneric: 'Nie udało się zapisać zgłoszenia.',
      directTag: 'Bezpośredni kontakt',
      copyIdle: 'Kopiuj adres e-mail',
      copyDone: '✓ Skopiowano adres',
      directLoc: 'Elbląg · Stare Miasto',
      contactTitle: 'Napisz wiadomość do zespołu',
      contactNameLabel: 'Twoje imię *',
      contactNamePlaceholder: 'Jan Kowalski',
      contactEmailPlaceholder: 'jan@przyklad.pl',
      contactMsgLabel: 'Wiadomość *',
      contactMsgPlaceholder: 'W czym możemy pomóc?',
      contactSubmitIdle: 'Wyślij wiadomość',
      contactSubmitBusy: 'Wysyłanie...',
      contactStaticSuccess: 'Otworzyliśmy program pocztowy z Twoją wiadomością.',
      errContactName: 'Podaj swoje imię.',
      errContactMsg: 'Wpisz wiadomość (min. 5 znaków).',
      errContactGeneric: 'Błąd wysyłki wiadomości.',
      mailRegSubjectPrefix: 'TEDxBramaTargowa — Rezerwacja / Zapis',
      mailContactSubjectPrefix: 'Kontakt ze strony TEDxBramaTargowa',
      adminAria: 'Panel zgłoszeń backendu',
      adminTag: 'Baza backendu Node.js',
      adminTitle: 'Zapisane zgłoszenia i wiadomości',
      adminCsv: 'Pobierz CSV (Excel)',
      adminClose: 'Zamknij ✕',
      adminLoading: 'Ładowanie danych z serwera...',
      adminRegsHeading: 'Zapisy na listę',
      adminRegsEmpty: 'Brak zapisów — wyślij pierwsze zgłoszenie testowe w formularzu.',
      adminMsgsHeading: 'Wiadomości kontaktowe',
      adminMsgsEmpty: 'Brak wiadomości kontaktowych.',
      adminColsReg: ['ID', 'Imię i nazwisko', 'E-mail', 'Wybór', 'Notatka'],
      adminColsMsg: ['ID', 'Od', 'E-mail', 'Treść'],
    },
    footer: {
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
      copyrightSuffix: 'Elbląg · 12 czerwca 2027 · Przekraczając próg',
    },
  },

  en: {
    loaderAria: 'Loading TEDxBramaTargowa website',
    brand: {
      name: 'TEDxBramaTargowa',
      sub: 'Brama Targowa',
      email: 'kontakt@tedxbramatargowa.pl',
      buyTicket: 'Buy Ticket',
      cta: 'Get Updates',
      date: '12.06.2027',
      dateFull: 'June 12, 2027',
      venue: 'Elbląg Library · City Hall Watch Party',
      licenseShort: 'independently organized TED event',
    },
    nav: {
      ariaMain: 'Main navigation',
      ariaHome: 'TEDxBramaTargowa — Home',
      ariaMenu: 'Menu',
      langLabel: 'Switch website language',
      items: [
        { label: 'About', href: '#idea' },
        { label: 'What is TEDx', href: '#tedx' },
        { label: 'Venues', href: '#miejsca' },
        { label: 'Speakers', href: '#speakers' },
        { label: 'Schedule', href: '#program' },
        { label: 'Contact', href: '#zapisy' },
      ],
    },
    hero: {
      dateBadge: 'June 12, 2027 · Elbląg, Poland',
      venueBadges: ['Elbląg Library', 'City Hall Watch Party'],
      titleTop: 'Crossing',
      titleBottom: 'the threshold',
      body: 'The first independently organized TEDx event in Elbląg. Main conference stage at the Elbląg Library paired with a community Watch Party at the Old Town City Hall.',
      buyTicketCta: 'Buy Ticket',
      primaryCta: 'Join ticket waitlist',
      secondaryCta: 'Explore event',
      scrollHint: 'Scroll down',
    },
    countdown: {
      label: 'Countdown to the event',
      dateText: 'June 12, 2027 · Elbląg',
      units: {
        days: 'Days',
        hours: 'Hrs',
        minutes: 'Min',
        seconds: 'Sec',
      },
      liveToday: 'Happening today! See you in Elbląg · June 12, 2027',
      eventPassed: 'Event date · June 12, 2027 · Elbląg',
    },
    tickets: {
      eyebrow: 'Tickets & Passes · June 12, 2027',
      title: 'Choose your',
      titleEm: 'experience',
      subtitle: 'Ticket sales for the inaugural edition of TEDxBramaTargowa will open soon. Select your preferred pass below to receive priority notification as soon as tickets go live.',
      dateInfo: 'Saturday, June 12, 2027 · Old Town, Elbląg',
      closeLabel: 'Close',
      note: 'In accordance with TEDx licensing guidelines, seating at the main conference stage is strictly limited.',
      tiers: [
        {
          id: 'biblioteka',
          badge: 'Main Stage · Limited Capacity',
          name: 'Main Stage Ticket — Elbląg Library',
          place: 'Elbląg Library · Old Town',
          availability: 'On sale soon',
          desc: 'Full in-person access to the main TEDxBramaTargowa “Crossing the Threshold” conference hall.',
          perks: [
            'All live TEDx talks in person on the iconic red dot carpet',
            'Break-time networking with speakers and fellow attendees',
            'Official attendee welcome pack of Elbląg’s inaugural TEDx',
          ],
          cta: 'Get priority ticket alert',
        },
        {
          id: 'watch-party',
          badge: 'LIVE Broadcast Zone',
          name: 'Watch Party Pass — City Hall',
          place: 'Old Town City Hall · Elbląg',
          availability: 'Registration soon',
          desc: 'Watch the live broadcast together on the big screen and join discussions in the heart of Old Town.',
          perks: [
            'Full live stream of every talk from the main stage',
            'Open community atmosphere and moderated conversations',
            'Dedicated gathering space inside Old Town City Hall',
          ],
          cta: 'Reserve Watch Party alert',
        },
      ],
    },
    idea: {
      eyebrow: 'Theme · Elbląg, Poland',
      title: 'Crossing',
      titleEm: 'the threshold',
      lead: 'TEDxBramaTargowa is the first-ever independently organized event in Elbląg held under an official TED license — a stage for ideas worth spreading.',
      paragraphs: [
        'Our name honors the 14th-century Market Gate (Brama Targowa) — Elbląg’s most iconic landmark, through which travelers, stories, and fresh perspectives have entered the city for centuries.',
        'On June 12, 2027, under the theme “Crossing the Threshold”, we will gather across two Old Town venues: the main stage at the Elbląg Library and an open community Watch Party at City Hall. Our speaker lineup and detailed hourly schedule are currently in preparation.',
      ],
      sculptureAria: 'Interactive 3D TEDx network globe highlighting Elbląg — drag to rotate',
      sculptureHint: '⟳ Drag with your mouse to rotate in 3D',
      metrics: [
        { value: 'Jun 12', label: 'Event date — June 12, 2027 in Elbląg' },
        { value: '2', label: 'Venues: Elbląg Library & City Hall Watch Party' },
        { value: '18 min', label: 'Maximum length of a single TEDx talk' },
      ],
    },
    aboutTedx: {
      eyebrow: 'Vision & Official License',
      title: 'What is',
      titleEm: 'TEDx?',
      lead: 'In the spirit of ideas worth spreading, the TEDx program brings the TED conference experience to local communities around the globe — and now, for the first time, to Elbląg.',
      cards: [
        {
          tag: 'x = independently organized event',
          title: 'The TEDx Program',
          body: 'TEDx is a program of local, self-organized events created under a free license from TED. Combining live speakers and curated TED Talk videos sparks deep discussion and connection within a local community.',
          link: { label: 'Learn about TEDx on TED.com', href: 'https://www.ted.com/about/programs-initiatives/tedx-program' },
        },
        {
          tag: 'Ideas worth spreading',
          title: 'About TED',
          body: 'TED is a global nonprofit organization devoted to ideas worth spreading — usually in the form of short, powerful talks of 18 minutes or less covering science, technology, culture, education, and art.',
          link: { label: 'Visit official TED.com', href: 'https://www.ted.com' },
        },
        {
          tag: 'Elbląg · Two Spaces',
          title: 'TEDxBramaTargowa',
          body: 'On June 12, 2027, “Crossing the Threshold” will connect the main conference hall at the Elbląg Library with a live Watch Party zone at City Hall, opening the experience to a wider local audience.',
        },
      ],
    },
    venues: {
      eyebrow: 'Confirmed Venues · June 12, 2027',
      title: 'Two spaces,',
      titleEm: 'one shared event',
      sub: 'We know where and when we meet. On June 12, 2027, TEDxBramaTargowa · Crossing the Threshold takes over the heart of Elbląg’s Old Town — simultaneously on the main stage and at the Watch Party.',
      list: [
        {
          id: 'biblioteka',
          spaceKey: 'biblioteka',
          badge: 'Main Stage',
          name: 'Elbląg Library',
          place: 'Old Town · Elbląg',
          status: 'Tickets soon',
          img: 'img/scena.jpg',
          alt: 'TEDxBramaTargowa main stage inside historic brick hall',
          description: 'The main conference venue of TEDxBramaTargowa. Within the historic brick walls of the Elbląg Library, speakers of our inaugural “Crossing the Threshold” edition will step onto the TEDx red carpet.',
          highlights: [
            'Live speaker talks on the official TEDx stage',
            'Intimate networking & conversation spaces in Old Town',
            'Ticket pool details will be announced ahead of launch',
          ],
          ctaLabel: 'Buy ticket / Join priority alert',
        },
        {
          id: 'ratusz',
          spaceKey: 'watch-party',
          badge: 'Live Stream Zone',
          name: 'City Hall Watch Party',
          place: 'Old Town City Hall · Elbląg',
          status: 'Details soon',
          img: 'img/elblag-starowka.jpg',
          alt: 'Old Town and City Hall in Elbląg',
          description: 'Running alongside the conference at the Elbląg Library, the official Watch Party at City Hall invites the community to watch the live broadcast on a big screen and share ideas together.',
          highlights: [
            'Live broadcast straight from the TEDxBramaTargowa main stage',
            'Shared viewing and community discussions in central Elbląg',
            'Entry rules for the Watch Party will be published soon',
          ],
          ctaLabel: 'Watch Party pass alert',
        },
      ],
      galleryTitle: 'Elbląg — our host city',
      gallerySub: 'The historic Market Gate and Old Town set the stage for “Crossing the Threshold”.',
      gallery: [
        { src: 'img/elblag-luk.jpg', title: 'View from Market Gate', caption: 'Looking out onto Old Town through the 14th-century arch' },
        { src: 'img/brama-dzien.jpg', title: 'Market Gate (Brama Targowa)', caption: 'Elbląg’s historic symbol and inspiration behind our event name' },
        { src: 'img/elblag-katedra.jpg', title: 'Old Town Skyline', caption: 'St. Nicholas Cathedral and restored Old Town architecture' },
        { src: 'img/elblag-mosty.jpg', title: 'Elbląg by the River', caption: 'Drawbridges connecting the riverbanks at dusk' },
      ],
    },
    speakers: {
      eyebrow: 'Speaker Lineup · In Preparation',
      title: 'Speakers',
      titleEm: 'coming soon',
      sub: 'Our speaker lineup has not been announced yet. Below are the reserved slots for the voices taking the Elbląg Library stage on June 12, 2027 under the theme “Crossing the Threshold”.',
      slotLabel: 'Slot',
      slots: [
        { n: '01', tone: 'red', phLabel: 'Speaker photo slot', badge: 'To be announced', name: 'Speaker slot', topic: 'Talk topic · Crossing the Threshold — in preparation' },
        { n: '02', tone: 'night', phLabel: 'Speaker photo slot', badge: 'To be announced', name: 'Speaker slot', topic: 'Talk topic · Crossing the Threshold — in preparation' },
        { n: '03', tone: 'people', phLabel: 'Speaker photo slot', badge: 'To be announced', name: 'Speaker slot', topic: 'Talk topic · Crossing the Threshold — in preparation' },
        { n: '04', tone: 'dusk', phLabel: 'Speaker photo slot', badge: 'To be announced', name: 'Speaker slot', topic: 'Talk topic · Crossing the Threshold — in preparation' },
      ],
      noteQuestion: 'Know someone with a remarkable idea worth sharing on stage in Elbląg?',
      noteCta: 'Nominate a speaker in the form →',
    },
    program: {
      eyebrow: 'Day Outline · June 12, 2027',
      title: 'Schedule',
      titleEm: 'in preparation',
      sub: 'Exact session times for June 12, 2027 will be published closer to the event. Below is the planned outline of conference sessions at the Elbląg Library and live broadcast at City Hall.',
      slots: [
        { n: '01', time: '--:--', title: 'Doors Open & Check-in — details soon', place: 'Elbląg Library & City Hall Watch Party', text: 'Reserved for attendee check-in hours at the Elbląg Library and opening of the City Hall Watch Party zone.' },
        { n: '02', time: '--:--', title: 'Session I — speaker block placeholder', place: 'Main Stage + Live Stream', text: 'Prepared for the opening block of “Crossing the Threshold” talks. Speaker names and talk titles will appear once announced.' },
        { n: '03', time: '--:--', title: 'Intermission & Conversations', place: 'Elbląg Library & City Hall', text: 'Dedicated break for exchanging ideas, coffee, and networking across both event spaces.' },
        { n: '04', time: '--:--', title: 'Session II — speaker block placeholder', place: 'Main Stage + Live Stream', text: 'Reserved for the second wave of live talks and curated TED Talk screenings.' },
        { n: '05', time: '--:--', title: 'Closing Remarks — details soon', place: 'Elbląg · Old Town', text: 'Wrap-up of the inaugural TEDxBramaTargowa edition followed by informal conversations.' },
      ],
    },
    forms: {
      eyebrow: 'Tickets, Priority Alerts & Contact',
      title: 'Get notified',
      titleEm: 'before tickets launch',
      apiLive: 'Backend API connected · Registered:',
      apiAdminBtn: 'Submissions / CSV',
      apiStatic: 'Static mode · Submissions routed to',
      spaceLabels: {
        biblioteka: 'Ticket: Elbląg Library (Main Stage)',
        'watch-party': 'Pass: City Hall Watch Party',
        oba: 'Both spaces',
        wolontariat: 'Volunteer / Join Team',
        partner: 'Partnership',
        prelegent: 'Speaker nomination',
      },
      regTag: 'Ticket Alert List · June 12, 2027',
      regTitle: 'Notify me when tickets go on sale',
      regDesc: 'Select which ticket tier or collaboration option interests you. We will notify you first as soon as tickets launch and speakers are revealed.',
      nameLabel: 'Full name *',
      namePlaceholder: 'e.g. Anna Nowak',
      emailLabel: 'Email address *',
      emailPlaceholder: 'anna@example.com',
      interestLegend: 'I am interested in:',
      noteLabel: 'Additional note (optional)',
      notePlaceholder: 'e.g. ticket questions, speaker suggestion, or partnership...',
      consentText: 'I agree to be contacted via email regarding tickets and the TEDxBramaTargowa event in Elbląg.',
      regSubmitIdle: 'Join priority list',
      regSubmitBusy: 'Saving...',
      regSuccessTitle: '✓ Registration received',
      regStaticMailSuccess: 'We opened your email client with a pre-filled registration (static mode). When the Node server is running, entries save directly to the database.',
      errName: 'Please enter your full name (at least 2 characters).',
      errEmail: 'Please enter a valid email address.',
      errConsent: 'Please check the consent box so we can contact you about the event.',
      errRegGeneric: 'Could not save your registration.',
      directTag: 'Direct contact',
      copyIdle: 'Copy email address',
      copyDone: '✓ Email copied',
      directLoc: 'Elbląg · Old Town, Poland',
      contactTitle: 'Send a message to our team',
      contactNameLabel: 'Your name *',
      contactNamePlaceholder: 'John Smith',
      contactEmailPlaceholder: 'john@example.com',
      contactMsgLabel: 'Message *',
      contactMsgPlaceholder: 'How can we help?',
      contactSubmitIdle: 'Send message',
      contactSubmitBusy: 'Sending...',
      contactStaticSuccess: 'We opened your email client with your message.',
      errContactName: 'Please enter your name.',
      errContactMsg: 'Please enter a message (at least 5 characters).',
      errContactGeneric: 'Failed to send message.',
      mailRegSubjectPrefix: 'TEDxBramaTargowa — Ticket Alert / Registration',
      mailContactSubjectPrefix: 'Contact from TEDxBramaTargowa website',
      adminAria: 'Backend submissions panel',
      adminTag: 'Node.js Backend Database',
      adminTitle: 'Saved registrations & messages',
      adminCsv: 'Download CSV (Excel)',
      adminClose: 'Close ✕',
      adminLoading: 'Loading server data...',
      adminRegsHeading: 'Waitlist registrations',
      adminRegsEmpty: 'No registrations yet — submit a test entry in the form.',
      adminMsgsHeading: 'Contact messages',
      adminMsgsEmpty: 'No contact messages yet.',
      adminColsReg: ['ID', 'Full name', 'Email', 'Selection', 'Note'],
      adminColsMsg: ['ID', 'From', 'Email', 'Message'],
    },
    footer: {
      clocks: [
        { name: 'Elbląg, Poland', tz: 'Europe/Warsaw' },
        { name: 'New York · TED', tz: 'America/New_York' },
      ],
      links: [
        { label: 'LinkedIn', href: 'https://www.linkedin.com/company/tedxbrama-targowa/posts/' },
        { label: 'Instagram', href: 'https://www.instagram.com/' },
        { label: 'TEDx Program', href: 'https://www.ted.com/about/programs-initiatives/tedx-program' },
        { label: 'TED.com', href: 'https://www.ted.com' },
      ],
      license: 'This independent TEDx event is operated under license from TED.',
      copyrightSuffix: 'Elbląg · June 12, 2027 · Crossing the Threshold',
    },
  },
}
