export const site = {
  brand: "JWFOREX",
  tagline: "Premium Mentoring Group",
  community: "400+ traderów w społeczności",
  nav: [
    { label: "Strona główna", href: "#top" },
    { label: "Jak to działa?", href: "#kurs" },
    { label: "Opinie", href: "#opinie" },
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
  perksTitle: "Jeden dostęp, a w nim:",
  perks: [
    "Kurs + 240 stron e-booka",
    "Pytania bez limitu",
    "Codzienne analizy",
    "Case studies",
    "Dziennik Tradera",
  ],
  headline: ["Wreszcie masz mentora,", "który Ci odpisuje."],
  shimmerWord: "który Ci odpisuje.",
  subheadline:
    "W większości grup płacisz i zostajesz sam. Ja uczę Cię mojego systemu od A do Z i odpowiadam na Twoje pytania, praktycznie zawsze w 20–30 minut.",
  ctaPrimary: "Dołącz do JW Trading",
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


export const heroVideo = {
  title: "Zobacz, jak grupa wygląda w środku.",
  label: "Film: JW Trading od środka",
  poster: "/video/grupa-poster.jpg",
  sources: {
    desktop: "/video/grupa-1080.mp4",
    mobile: "/video/grupa-720.mp4",
  },
};


export const journalVideo = {
  title: "Zobacz, jak działa Dziennik Tradera.",
  label: "Film: Dziennik Tradera",
  poster: "/video/dziennik-poster.jpg",
  sources: {
    desktop: "/video/dziennik-1080.mp4",
    mobile: "/video/dziennik-720.mp4",
  },
};


// Wspólna lista benefitów — każdy plan zaznacza, które ma aktywne (reszta pokazana przekreślona).
// Dziennik Tradera jest w każdym planie — etykieta per plan (pole `journal`).
export const planBenefits = [
  "E-book ‘Mistrzostwo SMC’",
  "Mentoring",
  "Codzienne analizy",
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
  "Każdy plan opłacasz jednorazowo, nic nie odnawia się samo. Zaczynasz od 3 albo 6 miesięcy i chcesz zostać na zawsze? Dopłacasz tylko różnicę do Lifetime.";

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
  "Certyfikaty i wypłaty pochodzą od członków społeczności. Trading wiąże się z ryzykiem utraty kapitału — wyniki nie są gwarantowane.";

export const testimonials = [
  {
    name: "Kamil D.",
    date: "czerwiec 2026",
    avatar: "/landing/avatar-kamil.webp",
    src: "/landing/opinia-kamil.webp",
    alt: "Opinia: Kamil D.",
    width: 1190,
    height: 529,
  },
  {
    name: "Magdalena C.",
    date: "maj 2026",
    avatar: "/landing/avatar-magdalena.webp",
    src: "/landing/opinia-magdalena.webp",
    alt: "Opinia: Magdalena C.",
    width: 1173,
    height: 206,
  },
  {
    name: "Aga",
    date: "czerwiec 2025",
    avatar: "/landing/avatar-aga.webp",
    src: "/landing/opinia-aga.webp",
    alt: "Opinia: Aga",
    width: 1177,
    height: 356,
  },
  {
    name: "Damian",
    date: "październik 2025",
    avatar: "/landing/avatar-damian.webp",
    src: "/landing/opinia-damian.webp",
    alt: "Opinia: Damian",
    width: 1198,
    height: 187,
  },
  {
    name: "agat",
    date: "marzec 2025",
    avatar: "/landing/avatar-agat.webp",
    src: "/landing/opinia-agat.webp",
    alt: "Opinia: agat",
    width: 1206,
    height: 197,
  },
  {
    name: "sliwka_TP",
    date: "marzec 2025",
    avatar: "/landing/avatar-sliwka.webp",
    src: "/landing/opinia-sliwka.webp",
    alt: "Opinia: sliwka_TP",
    width: 1188,
    height: 173,
  },
];

export const testimonialsDisclaimer =
  "Screeny prosto z naszego Discorda. Trading wiąże się z ryzykiem utraty kapitału, wyniki nie są gwarantowane.";

export const faqs = [
  {
    question: "Czy to jest subskrypcja?",
    answer:
      "Nie. Każdy plan to płatność jednorazowa i nic nie pobiera się automatycznie. Jeśli zaczniesz od krótszego planu i będziesz chciał zostać na zawsze, dopłacasz tylko różnicę do dostępu lifetime.",
  },
  {
    question: "Czemu nie ma miesięcznego planu?",
    answer:
      "Bo miesiąc to za krótko, żeby wyciągnąć z grupy realną wartość. Trzeba przerobić materiał, przećwiczyć go na wykresie, popełnić swoje błędy i omówić je ze mną. Po czterech tygodniach większość osób dopiero się rozkręca, dlatego najkrótszy plan to 3 miesiące.",
  },
  {
    question: "Dla kogo ta grupa nie jest?",
    answer:
      "Dla kogoś, kto szuka sygnałów do kopiowania albo liczy na szybkie pieniądze. I dla kogoś, kto chce, żebym zrobił to za niego. Ja Ci wszystko wytłumaczę, odpowiem na każde pytanie i pokażę, co poprawić, ale materiał musisz przerobić sam i sam usiąść do wykresu. Jeśli jesteś gotowy włożyć w to kilka miesięcy pracy, to dogadamy się.",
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
      "Praktycznie zawsze odpowiadam w ciągu 20–30 minut. Rzadko trwa to dłużej. Pytania zadajesz bez limitu.",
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


export const noSignals = {
  eyebrow: "Bez sygnałów",
  title: "Nie daję sygnałów. Uczę Cię je znajdować.",
  accent: "Uczę Cię je znajdować.",
  description:
    "Sygnał starcza na jedną pozycję. Umiejętność zostaje z Tobą na lata, niezależnie od tego, w jakiej jesteś grupie i czy ja coś dziś wrzucę.",
  columns: [
    {
      title: "Grupa z sygnałami",
      positive: false,
      steps: [
        "Czekasz, aż ktoś coś wrzuci",
        "Kopiujesz wejście, którego nie rozumiesz",
        "Po stracie nie wiesz, co poszło źle",
        "Bez tego tradera jesteś w punkcie wyjścia",
      ],
    },
    {
      title: "JW Trading",
      positive: true,
      steps: [
        "Sam czytasz rynek i znajdujesz setup",
        "Wiesz, dlaczego wchodzisz i gdzie się mylisz",
        "Po stracie umiesz znaleźć błąd",
        "Tradujesz samodzielnie, także beze mnie",
      ],
    },
  ],
};

export const system = {
  eyebrow: "Jak to działa?",
  title: "Pytasz, uczysz się, patrzysz, wdrażasz.",
  accent: "wdrażasz.",
  description: "Pięć rzeczy, na których stoi ta grupa.",
  course: {
    title: "Cały system od A do Z",
    description:
      "Kurs 4.0 i e-book ‘Mistrzostwo SMC’ (240 stron). Te same zasady do scalpingu i do swingu, na forexie, krypto, surowcach i indeksach.",
    steps: [
      { title: "Zaczynasz od zera", detail: "Podstawy i realia tradingu" },
      { title: "Uczysz się czytać rynek", detail: "Struktura, liquidity, supply & demand" },
      { title: "Wiesz, kiedy wejść", detail: "Koncepty SMC i gotowe modele wejścia" },
      { title: "Panujesz nad ryzykiem i emocjami", detail: "Zarządzanie ryzykiem, mental, dziennik" },
      { title: "Tradujesz po swojemu", detail: "Własny styl, plan i przykłady pozycji" },
    ],
  },
  response: {
    title: "Pracujesz ze mną",
    description:
      "Pytasz, o co chcesz i ile chcesz. W większości grup na odpowiedź się czeka, u mnie praktycznie zawsze masz ją w pół godziny.",
    time: "20–30",
    unit: "minut do odpowiedzi",
    image: {
      src: "/landing/odpowiedz.webp",
      alt: "Pytanie członka grupy o strefę supply i odpowiedź JW po 4 minutach",
      width: 1161,
      height: 492,
    },
    delay: "Odpowiedź po 4 minutach",
    delayNote: "Nie zawsze będzie aż tak szybko, ale 90% pytań dostaje odpowiedź w ciągu 20–30 minut.",
  },
  analyses: {
    title: "Moje analizy, codziennie",
    description: "Każdego dnia widzisz, jak czytam rynek i stosuję to, czego Cię uczę.",
    image: {
      src: "/landing/analiza.webp",
      alt: "Analiza EUR/USD H1 z Discorda JW Trading",
      width: 620,
      height: 394,
    },
  },
  caseStudies: {
    title: "Case studies z moich pozycji",
    description: "Rozkładam własne trade’y na części. Te stratne też.",
    image: {
      src: "/landing/case-study.webp",
      alt: "Case study: EUR/NZD +3.5R i GBP/JPY zakończone stop lossem",
      width: 431,
      height: 343,
    },
  },
  community: {
    title: "Jedna, spójna społeczność",
    description:
      "Żadnych analiz ani narzędzi z innych grup. Wszyscy mówią tym samym językiem i pracują na tym samym systemie.",
    image: {
      src: "/landing/kanaly.webp",
      alt: "Kanały na Discordzie JW Trading",
      width: 347,
      height: 804,
    },
  },
};

export const mobileCta = {
  price: "Od 999 zł",
  note: "płacisz raz",
  cta: "Dołącz",
};
