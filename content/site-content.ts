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
  headline: ["Wreszcie masz mentora,", "który Ci odpisuje."],
  shimmerWord: "który Ci odpisuje.",
  subheadline:
    "W większości grup płacisz i zostajesz sam. Ja uczę Cię mojego systemu od A do Z i odpowiadam na Twoje pytania, praktycznie zawsze w 20–30 minut.",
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
  "Certyfikaty i wypłaty pochodzą od członków społeczności i mają charakter poglądowy. Trading wiąże się z ryzykiem utraty kapitału — wyniki nie są gwarantowane.";

export const testimonials = [
  {
    initials: "K",
    name: "Kamil",
    quote:
      "To, co najbardziej cenię w Twoim podejściu, to właśnie prostota. Zasady są jasne, konkretne i nie pozostawiają miejsca na zbędne interpretacje.",
  },
  {
    initials: "M",
    name: "Magdalena",
    quote:
      "Miałam dziś godzinną konsultację z JW. Jestem mega zadowolona. […] Przerobiliśmy 7 moich analiz, które wysłałam i omówiliśmy je od dechy do dechy - serio to rozwiało wszystkie moje wątpliwości.",
  },
  {
    initials: "A",
    name: "Aga",
    quote:
      "Kurs jest konkretny, dobrze ułożony i prowadzony w sposób, który nawet kompletnie zielonym pozwala zrozumieć trading bez przerostu formy nad treścią.",
  },
  {
    initials: "D",
    name: "Damian",
    quote:
      "Na początku kursu wszystko wydawało mi się skomplikowane i niełatwe do zrozumienia, ale nie ma szans, żeby nie ogarnąć tego wszystkiego z taką społecznością jaka tu jest.",
  },
  {
    initials: "A",
    name: "agat",
    quote:
      "Jestem na grupie już prawie drugi miesiąc i widzę spory progres u siebie, zarówno jeśli chodzi o czytanie z wykresów, dostrzeganie rzeczy istotnych dla strategii oraz mental.",
  },
  {
    initials: "S",
    name: "sliwka_TP",
    quote:
      "Krótko mówiąc każdy kto chce zająć się tradingiem powinien trafić na takiego mentora jak Ty!",
  },
];

export const testimonialsDisclaimer =
  "Opinie członków z naszego Discorda, niektóre skrócone. Trading wiąże się z ryzykiem utraty kapitału, wyniki nie są gwarantowane.";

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
  eyebrow: "Jak to działa",
  title: "Pytasz, uczysz się, patrzysz, wdrażasz.",
  accent: "wdrażasz.",
  description: "Pięć rzeczy, na których stoi ta grupa.",
  course: {
    title: "Cały system od A do Z",
    description:
      "Kurs 4.0 i e-book ‘Mistrzostwo SMC’ (240 stron). Te same zasady do scalpingu i do swingu, na forexie, krypto, surowcach i indeksach.",
    steps: [
      "Mental i zarządzanie ryzykiem",
      "Struktura rynku",
      "Supply & demand i liquidity",
      "Koncepty SMC i modele wejścia",
      "Plan tradingowy i przykłady pozycji",
    ],
  },
  response: {
    title: "Pracujesz ze mną",
    description:
      "Pytasz, o co chcesz i ile chcesz. W większości grup na odpowiedź się czeka, u mnie praktycznie zawsze masz ją w pół godziny.",
    time: "20–30",
    unit: "minut do odpowiedzi",
    chat: {
      question:
        "Pytanie o poprawność strefy supply, czy na tej świecy jest okej i ma sens, jeśli cena nie zrobi BoS, tylko wróci do tego miejsca?",
      asker: "A",
      chart: "/landing/pytanie-wykres.webp",
      delay: "4 minuty później",
      mentor: "JW FOREX",
      answer:
        "strefa supply to nie musi byc przeciwna swieczka, w tym wypadku ta czerwona swieca przed imb jest twoja strefa supply.",
      caption: "Prawdziwa rozmowa z naszego Discorda",
    },
  },
  analyses: {
    title: "Moje analizy, codziennie",
    description: "Każdego dnia widzisz, jak czytam rynek i stosuję to, czego Cię uczę.",
    days: ["Pn", "Wt", "Śr", "Cz", "Pt", "So", "Nd"],
  },
  caseStudies: {
    title: "Case studies z moich pozycji",
    description: "Rozkładam własne trade’y na części. Te stratne też.",
    items: [
      { label: "Zyskowna", note: "dlaczego zadziałała", win: true },
      { label: "Stratna", note: "gdzie był błąd", win: false },
    ],
  },
  community: {
    title: "Jedna, spójna społeczność",
    description:
      "Żadnych analiz ani narzędzi z innych grup. Wszyscy mówią tym samym językiem i pracują na tym samym systemie.",
    center: "Jeden system",
    nodes: ["Analizy członków", "Pytania do JW", "Take profity", "Popełnione błędy"],
  },
};
