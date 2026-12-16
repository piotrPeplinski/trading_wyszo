export const site = {
  brand: "JWFOREX",
  tagline: "Premium Mentoring Group",
  community: "400+ traderów w społeczności",
  nav: [
    { label: "Strona główna", href: "#top" },
    { label: "Jak to działa", href: "#kurs" },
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
  ctaPrimary: "Dołącz do JW Trading",
  ctaSecondary: "Zobacz, jak to działa",
  highlights: [
    "Płacisz raz, to nie subskrypcja",
    "Odpowiadam zwykle w 20–30 minut",
    "Bez sygnałów, uczysz się tradować sam",
  ],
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

export const comparisonRows = [
  {
    without: "Dostajesz sygnały i jesteś uzależniony od innego tradera",
    with: "Uczysz się całego procesu i tradujesz samodzielnie",
  },
  {
    without: "Masz porozrzucaną wiedzę, która nie składa się w strategię",
    with: "Przechodzisz jeden system od A do Z, od podstaw po modele wejścia",
  },
  {
    without: "Na odpowiedź czekasz dniami albo nie dostajesz jej wcale",
    with: "Odpowiadam codziennie od 9 do 17, praktycznie zawsze w 20–30 minut",
  },
  {
    without: "Na kanałach jest miks analiz i narzędzi z różnych grup",
    with: "Spójna społeczność, w której wszyscy pracują na tym samym systemie",
  },
  {
    without: "Subskrypcja, którą opłacasz bez końca",
    with: "Płatność jednorazowa, a do dostępu lifetime dopłacasz tylko różnicę",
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

export const learningPath = {
  eyebrow: "Jak to działa",
  title: "Od zera do tradowania moim systemem.",
  accent: "moim systemem.",
  description:
    "To nie jest zbiór luźnych materiałów. Każdy element grupy prowadzi do jednego celu: żebyś umiał samodzielnie używać mojego systemu.",
  steps: [
    {
      icon: "BookOpen",
      title: "Uczysz się systemu",
      description:
        "Kurs 4.0 i e-book ‘Mistrzostwo SMC’ (240 stron). Od struktury rynku po gotowe modele wejścia, od A do Z.",
    },
    {
      icon: "MessagesSquare",
      title: "Pracujesz ze mną",
      description:
        "Pytasz, kiedy chcesz i ile chcesz. Odpowiadam codziennie od 9 do 17, praktycznie zawsze w 20–30 minut.",
    },
    {
      icon: "LineChart",
      title: "Patrzysz, jak ja to robię",
      description:
        "Każdego dnia wrzucam swoje analizy, a do tego case studies z moich pozycji, zyskownych i stratnych.",
    },
    {
      icon: "Users",
      title: "Wdrażasz to w grupie",
      description:
        "Wstawiasz własne analizy w spójnej społeczności. Bez materiałów i narzędzi z innych grup, wszyscy pracują na tym samym systemie.",
    },
  ],
  outcomeTitle: "Nie dostajesz sygnałów. Dostajesz umiejętność.",
  outcome:
    "Uczę całego procesu, żebyś sam znajdował i prowadził swoje pozycje. Nie uzależniasz się od innego tradera, a to, czego się nauczysz, zostaje z Tobą na lata.",
};

// Wspólna lista benefitów — każdy plan zaznacza, które ma aktywne (reszta pokazana przekreślona).
// Dziennik Tradera jest w każdym planie — etykieta per plan (pole `journal`).
export const planBenefits = [
  "E-book ‘Mistrzostwo SMC’",
  "Mentoring",
  "Codzienne analizy na żywo",
  "Dostęp do aktywnej grupy",
  "Konsultacja 1:1",
];

export const pricingPlans = [
  {
    name: "3 miesiące",
    price: 999,
    period: "za 3 miesiące",
    pill: "Płatność jednorazowa · ok. 333 PLN za miesiąc",
    description: "Tyle potrzeba minimum, żeby przerobić cały system.",
    highlight: false,
    includedCount: 4,
    journal: "Dziennik Tradera - dostęp na 90 dni",
    cta: "Dołącz teraz",
    url: "https://jwforex.pl/product/dostep-3-miesiace-do-grupy-jw-trading/",
  },
  {
    name: "6 miesięcy",
    price: 1499,
    period: "za 6 miesięcy",
    pill: "Płatność jednorazowa · ok. 250 PLN za miesiąc",
    description: "Masz czas, żeby przerobić system i wdrożyć go bez pośpiechu.",
    highlight: false,
    includedCount: 4,
    journal: "Dziennik Tradera - dostęp na 180 dni",
    cta: "Dołącz teraz",
    url: "https://jwforex.pl/product/dostep-6-miesiecy-do-grupy-jw-trading/",
  },
  {
    name: "Lifetime + 1:1",
    price: 1999,
    period: "jednorazowo",
    pill: "Płacisz raz, masz na zawsze",
    description: "Dostęp bezterminowy i konsultacja 1:1. Tylko 500 PLN więcej niż pół roku.",
    highlight: true,
    badge: "Polecany",
    includedCount: 5,
    journal: "Dziennik Tradera - dostęp na stałe",
    cta: "Dołącz teraz",
    url: "https://jwforex.pl/product/dostep-lifetime-do-grupy-jw-trading/",
  },
];

export const pricingNote =
  "Ważne! Dołączając na 3 lub 6 miesięcy nie musisz martwić się o wyrzucenie pieniędzy w błoto. Przedłużenie dostępu na stałe będzie Cię kosztować jedynie różnicę cen względem planu, który wybierzesz, a nie całą kwotę dostępu.";

export const installmentsNote =
  "Ceny są zwolnione z VAT. Możesz zapłacić w ratach 0% z PayU albo później z PayPo. Metodę wybierasz przy płatności.";

export const proof = {
  eyebrow: "Dowody",
  title: "Dziesiątki traderów fundowanych.",
  description:
    "Moi kursanci regularnie zdają wyzwania fundowane i odbierają realne wypłaty — to nie przypadkowe wygrane, tylko efekt konsekwentnego trzymania się systemu, którego uczę.",
  cta: "Dołącz do JW Trading",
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
    question: "Czy to jest subskrypcja?",
    answer:
      "Nie. Każdy plan to płatność jednorazowa i nic nie pobiera się automatycznie. Jeśli zaczniesz od krótszego planu i będziesz chciał zostać na zawsze, dopłacasz tylko różnicę do dostępu lifetime.",
  },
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
      "Odpowiadam codziennie od 9 do 17, praktycznie zawsze w ciągu 20–30 minut. Rzadko trwa to dłużej. Pytania zadajesz bez limitu.",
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
