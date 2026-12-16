export const site = {
  brand: "JWFOREX",
  tagline: "Premium Mentoring Group",
  community: "400+ traderów w społeczności",
  nav: [
    { label: "Strona główna", href: "#top" },
    { label: "Kurs 4.0", href: "#kurs" },
    { label: "Środek", href: "#srodek" },
    { label: "Cennik", href: "#cennik" },
    { label: "FAQ", href: "#faq" },
    { label: "Dziennik Tradera", href: "/journal" },
  ],
  contact: {
    instagram: "jw.forex",
    instagramUrl: "https://instagram.com/jw.forex",
    email: "jwforex11@gmail.com",
  },
};

export const hero = {
  badge: "Kurs 4.0 już dostępny",
  headline: ["Przestań zgadywać.", "Zacznij handlować", "systemowo."],
  shimmerWord: "systemowo.",
  subheadline:
    "Naucz się zaawansowanych konceptów Smart Money, poznaj moją strategię, zadawaj mi pytania bez ograniczeń i bądź częścią spójnej, aktywnej społeczności.",
  ctaPrimary: "Dołącz do JWFOREX",
  ctaSecondary: "Zobacz, jak to działa",
  stats: [
    {
      value: 2022,
      suffix: "",
      prefix: "",
      label: "rok założenia grupy",
      decimals: 0,
    },
    { value: 500, suffix: "+", label: "przeszkolonych traderów" },
    { value: 400, suffix: "+", label: "członków grupy" },
    { value: 20, suffix: "–30 min", label: "zwykły czas odpowiedzi mentora" },
  ],
};

export const trustPoints = [
  "Brak sprzedaży sygnałów",
  "Smart Money Concepts",
  "Mentoring bez limitu pytań",
  "Transparentny cennik",
  "Community na Discordzie",
  "Analizy codziennie",
  "Kurs 4.0 od podstaw",
];

export const comparisonRows = [
  {
    without:
      "Kupujesz gotowe sygnały i nie rozumiesz dlaczego wchodzisz w pozycję",
    with: "Poznajesz moją strategię, pełny plan tradingowy i umiesz samodzielnie wykonać analizę od A do Z",
  },
  {
    without: "Na pytanie czekasz dniami, jeśli w ogóle dostaniesz odpowiedź",
    with: "Mentoring bez limitu pytań, odpowiedź zwykle w 20–30 minut",
  },
  {
    without: "Rozrzucone materiały bez spójnej ścieżki nauki",
    with: "Program ‘Mistrzostwo SMC’ - 240 stron czystej wiedzy, krok po kroku",
  },
  {
    without: "Ukryte opłaty, płatne wartości premium i ciągłe zmiany cen",
    with: "Transparentny cennik — przy przedłużeniu dopłacasz tylko różnicę",
  },
  {
    without: "Dołączasz do nowej grupy bez doświadczenia mentora",
    with: "Grupa jest prowadzona od 2022 roku, od kiedy przeszkoliłem ponad 500 osób",
  },
];

export const journalVideo = {
  title: "Zobacz, jak działa Dziennik Tradera.",
  label: "Film: Dziennik Tradera",
  disclaimer: "Trading wiąże się z ryzykiem utraty kapitału. Wyniki nie są gwarantowane.",
  poster: "/video/dziennik-poster.jpg",
  sources: {
    desktop: "/video/dziennik-1080.mp4",
    mobile: "/video/dziennik-720.mp4",
  },
};

export const courseModules = [
  {
    icon: "PlayCircle",
    title: "Pełen program nauki",
    description:
      "Pełna ścieżka nauki od podstaw struktury rynku po zaawansowane koncepty SMC, krok po kroku, w ogromnych detalach.",
  },
  {
    icon: "BookOpen",
    title: "Dziennik Tradera",
    href: "/journal",
    description:
      "Zaawansowane, inteligentne narzędzie do wnikliwej analizy swojego tradingu.",
  },
  {
    icon: "BookOpen",
    title: "Program ‘Mistrzostwo SMC’",
    description:
      "240 stron czystej wiedzy. Mental tradera, zaawansowane koncepty SMC, gotowe modele wejścia, typowe błędy i wiele więcej",
  },
];

export const memberAreas = [
  {
    icon: "LineChart",
    title: "Moja sekcja",
    description:
      "Analizy rynku na żywo, omówienia moich pozycji (zyskownych i stratnych), masa case studies i lekcji, których stale przybywa.",
  },
  {
    icon: "Users",
    title: "Sekcja członka",
    description:
      "Wstawiaj własne analizy, zadawaj nielimitowane pytania, dyskutuj z innymi członkami grupy, pochwal się take profitem i zanotuj popełniony błąd!",
  },
  {
    icon: "Repeat",
    title: "Te same koncepty - różne zastosowanie",
    description:
      "Moje metody mogą być zastosowane do szybkiego scalpingu jak i pasywnego swing tradingu. Każda osoba może je wykorzystać tak, jak tego potrzebuje.",
  },
  {
    icon: "Globe2",
    title: "Wiele rynków",
    description:
      "Strategia działa na forex, kryptowalutach, surowcach i indeksach — jedne zasady, różne instrumenty.",
  },
];

// Wspólna lista benefitów — każdy plan zaznacza, które ma aktywne (reszta pokazana przekreślona).
// Dziennik Tradera jest w każdym planie — etykieta per plan (pole `journal`).
export const planBenefits = [
  "Program ‘Mistrzostwo SMC’",
  "Mentoring",
  "Codzienne analizy na żywo",
  "Dostęp do aktywnej grupy",
  "E-book ze strategią",
  "Konsultacja 1:1",
];

export const pricingPlans = [
  {
    name: "Miesiąc",
    price: 499,
    period: "/ mies.",
    pill: "30 dni dostępu",
    description: "Przetestuj grupę. Jeśli zostaniesz na stałe, dopłacisz tylko różnicę.",
    highlight: false,
    includedCount: 5,
    journal: "Dziennik Tradera - dostęp na 30 dni",
    cta: "Dołącz teraz",
    url: "https://jwforex.pl/product/dostep-miesiac-do-grupy-jw-trading/",
  },
  {
    name: "3 miesiące",
    price: 999,
    period: "/ 3 mies.",
    pill: "ok. 333 PLN za miesiąc",
    description:
      "Najczęściej wybierany wariant - przedłuż na stałe w dowolnym momencie.",
    highlight: true,
    badge: "Popularne",
    includedCount: 5,
    journal: "Dziennik Tradera - dostęp na 90 dni",
    cta: "Dołącz teraz",
    url: "https://jwforex.pl/product/dostep-3-miesiace-do-grupy-jw-trading/",
  },
  {
    name: "Lifetime",
    price: 1999,
    period: "jednorazowo",
    pill: "Bez odnawiania",
    description: "Dostęp bezterminowy, płacisz raz.",
    highlight: false,
    badge: "Najlepsza wartość",
    includedCount: 6,
    journal: "Dziennik Tradera - dostęp na stałe",
    cta: "Dołącz teraz",
    url: "https://jwforex.pl/product/dostep-lifetime-do-grupy-jw-trading/",
  },
];

export const pricingNote =
  "Ważne! Dołączając na miesiąc lub 3 miesiące nie musisz martwić się o wyrzucenie pieniędzy w błoto. Przedłużenie dostępu na stałe będzie Cię kosztować jedynie różnicę cen względem planu, który wybierzesz, a nie całą kwotę dostępu.";

export const installmentsNote =
  "Możesz zapłacić w ratach 0% z PayU albo później z PayPo. Metodę wybierasz przy płatności.";

export const proof = {
  eyebrow: "Dowody",
  title: "Dziesiątki traderów fundowanych.",
  description:
    "Moi kursanci regularnie zdają wyzwania fundowane i odbierają realne wypłaty — to nie przypadkowe wygrane, tylko efekt konsekwentnego trzymania się systemu, którego uczę.",
  cta: "Dołącz do JWFOREX",
  images: [
    "1.png",
    "2.png",
    "3.png",
    "4.png",
    "5.png",
    "6.png",
    "7.png",
    "8.png",
    "9.png",
    "10.png",
    "16.png",
    "17.png",
    "18.png",
    "19.png",
    "20.png",
    "21.png",
  ],
};

export const proofDisclaimer =
  "Certyfikaty i wypłaty pochodzą od członków społeczności i mają charakter poglądowy. Trading wiąże się z ryzykiem utraty kapitału — wyniki nie są gwarantowane.";

export const testimonials = [
  {
    initials: "K.",
    role: "Członek społeczności · 8 miesięcy",
    rating: 5,
    quote:
      "Zanim tu trafiłem, zmieniałem strategię co miesiąc. Teraz mam jeden system i konsekwentnie go trzymam.",
  },
  {
    initials: "M.",
    role: "Członek społeczności · 1 rok",
    rating: 5,
    quote:
      "Odpowiedzi na pytania dostaję naprawdę szybko. To robi ogromną różnicę, kiedy utknę na wykresie.",
  },
  {
    initials: "P.",
    role: "Członek społeczności · 5 miesięcy",
    rating: 5,
    quote:
      "Podobał mi się brak presji na kupowanie sygnałów. Uczę się czytać rynek sam, nie kopiuję niczyich transakcji.",
  },
  {
    initials: "A.",
    role: "Członek społeczności · 3 miesiące",
    rating: 5,
    quote:
      "Kurs 4.0 poukładał mi wiedzę, którą miałem porozrzucaną z dziesiątek filmów na YouTube.",
  },
  {
    initials: "D.",
    role: "Członek społeczności · 10 miesięcy",
    rating: 5,
    quote:
      "Przejrzysty cennik i brak ukrytych kosztów przy upgrade zdecydowały, że w ogóle zostałem dłużej niż miesiąc.",
  },
];

export const testimonialsDisclaimer =
  "Opinie mają charakter poglądowy i ilustrują typowe doświadczenia członków społeczności. Trading wiąże się z ryzykiem utraty kapitału — wyniki nie są gwarantowane.";

export const faqs = [
  {
    question: "Na jakich rynkach działa strategia?",
    answer:
      "Zasady SMC, których uczę, mają zastosowanie na forex, kryptowalutach, surowcach oraz indeksach — mechanika rynku jest wspólna, zmienia się tylko instrument.",
  },
  {
    question: "Czy kurs jest dla początkujących?",
    answer:
      "Tak. Program prowadzi od podstaw struktury rynku aż po zaawansowane, przetestowane systemy — nie musisz mieć wcześniejszego doświadczenia.",
  },
  {
    question: "Czym różni się to od kanałów z sygnałami?",
    answer:
      "Nie sprzedaję sygnałów do kopiowania. Uczę samodzielnej analizy, dzięki czemu podejmujesz własne decyzje i rozumiesz dlaczego dana transakcja ma sens.",
  },
  {
    question: "Co jeśli zechcę zmienić plan na wyższy?",
    answer:
      "Dopłacasz wyłącznie różnicę między planami. Nigdy nie płacisz drugi raz za okres, który już masz opłacony.",
  },
  {
    question: "Jak szybko dostanę odpowiedź od mentora?",
    answer:
      "Typowy czas odpowiedzi w społeczności to 20–30 minut w ciągu dnia. Pytania zadajesz bez limitu.",
  },
  {
    question: "Czy mogę zapłacić w ratach?",
    answer: "Tak — możliwa jest płatność w ratach 0%, bez dodatkowych kosztów.",
  },
  {
    question: "Ile czasu zajmie mi codzienny trading?",
    answer:
      "Wszystko zależy od wybranej ścieżki. Pasywny swing trading realnie zajmuje 10-15 minut pracy na wykresie dziennie. Jest to ekstremalnie efektywny czasowo system. Aktywny day trading to realnie około 1.5h pracy na wykresie dziennie.",
  },
];

export const riskDisclaimer =
  "Trading instrumentami finansowymi wiąże się z istotnym ryzykiem utraty kapitału i nie jest odpowiedni dla każdego. Treści na tej stronie mają charakter edukacyjny i nie stanowią porady inwestycyjnej.";

export const companyInfo =
  "Nowa Mentalność sp. z o.o., ul. Letnia 28/2, 62-090 Kiekrz. KRS 0001038074, NIP 7812051468, REGON 525389477.";
