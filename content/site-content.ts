export const site = {
  brand: "JWFOREX",
  tagline: "Premium Mentoring Group",
  community: "400+ traderów w społeczności",
  nav: [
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
    "W większości grup płacisz i zostajesz sam. Ja uczę Cię mojego systemu od A do Z i odpowiadam na Twoje pytania. 90% z nich dostaje odpowiedź w 30 minut.",
  ctaPrimary: "Dołącz do JW Trading",
  ctaSecondary: "Zobacz, jak to działa",
  stats: [
    {
      value: 2023,
      suffix: "",
      prefix: "",
      label: "rok założenia grupy",
      decimals: 0,
    },
    { value: 500, suffix: "+", label: "przeszkolonych traderów" },
    { value: 400, suffix: "+", label: "członków grupy" },
    { value: 90, suffix: "%", label: "odpowiedzi w 30 min" },
  ],
};


export const heroVideo = {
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
  "Każdy plan opłacasz jednorazowo, nic nie odnawia się samo. Zaczynasz od 3 albo 6 miesięcy i chcesz zostać na zawsze? Dopłacasz tylko różnicę do Lifetime. Link do grupy dostajesz od razu po zapłacie.";

export const installmentsNote =
  "Podane ceny są końcowe. Możesz zapłacić w ratach 0% z PayU albo później z PayPo. Metodę wybierasz przy płatności.";

export const proof = {
  eyebrow: "Dowody",
  title: "Dziesiątki traderów fundowanych.",
  description:
    "Certyfikaty z FTMO, FundedNext, The5ers i innych firm, przysłane przez członków grupy.",
  cta: "Dołącz do JW Trading",
  images: [
    "cert-1.png",
    "cert-2.png",
    "cert-3.png",
    "cert-4.png",
    "cert-5.png",
    "cert-6.png",
    "cert-7.png",
    "cert-8.png",
    "cert-9.png",
    "cert-10.png",
    "cert-16.png",
    "cert-17.png",
    "cert-18.png",
    "cert-19.png",
    "cert-20.png",
    "cert-21.png",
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
    excerpt: "Największą wartością, jaką dał mi ten system, nie są nawet wyniki finansowe, ale spokój, klarowność działania…",
    alt: "Opinia: Kamil D.",
    width: 1190,
    height: 529,
  },
  {
    name: "Magdalena C.",
    date: "maj 2026",
    avatar: "/landing/avatar-magdalena.webp",
    src: "/landing/opinia-magdalena.webp",
    excerpt: "JW słucha swoich kursantów, „czuje ich” i bardziej ogarnia ich mental niż oni sami.",
    alt: "Opinia: Magdalena C.",
    width: 1173,
    height: 206,
  },
  {
    name: "Aga",
    date: "czerwiec 2025",
    avatar: "/landing/avatar-aga.webp",
    src: "/landing/opinia-aga.webp",
    excerpt: "Wszystko jest tłumaczone prostym językiem, zero lania wody.",
    alt: "Opinia: Aga",
    width: 1177,
    height: 356,
  },
  {
    name: "Damian",
    date: "październik 2025",
    avatar: "/landing/avatar-damian.webp",
    src: "/landing/opinia-damian.webp",
    excerpt: "…nie ma szans, żeby nie ogarnąć tego wszystkiego z taką społecznością jaka tu jest.",
    alt: "Opinia: Damian",
    width: 1198,
    height: 187,
  },
  {
    name: "agat",
    date: "marzec 2025",
    avatar: "/landing/avatar-agat.webp",
    src: "/landing/opinia-agat.webp",
    excerpt: "Jestem na grupie już prawie drugi miesiąc i widzę spory progres u siebie…",
    alt: "Opinia: agat",
    width: 1206,
    height: 197,
  },
  {
    name: "sliwka_TP",
    date: "marzec 2025",
    avatar: "/landing/avatar-sliwka.webp",
    src: "/landing/opinia-sliwka.webp",
    excerpt: "…każdy kto chce zająć się tradingiem powinien trafić na takiego mentora jak Ty!",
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
    question: "Co się dzieje po zapłacie?",
    answer: "Link do grupy dostajesz od razu. Wchodzisz i masz kurs, analizy, case studies i możliwość zadawania pytań.",
  },
  {
    question: "Jak wygląda konsultacja 1:1?",
    answer: "To godzina tylko dla Ciebie, w planie Lifetime. Omawiamy Twoje problemy i pytania, a potem układamy Ci plan działania.",
  },
  {
    question: "Co się dzieje po 3 albo 6 miesiącach?",
    answer: "Jeśli nie przedłużysz, tracisz dostęp do całej grupy. Nic nie pobiera się samo, a jeśli chcesz zostać na zawsze, dopłacasz tylko różnicę do Lifetime.",
  },
  {
    question: "Ile kapitału potrzebuję na start?",
    answer: "Nie musisz mieć dużego rachunku. Dzisiaj można tradować na koncie fundowanym, czyli na kapitale firmy. Dlatego bardziej od wielkości portfela liczy się umiejętność zyskownego tradingu, a w kontach fundowanych się specjalizujemy.",
  },
  {
    question: "Czy mogę dostać zwrot?",
    answer: "Dostęp do grupy to treść cyfrowa. Zwrot jest możliwy tylko zaraz po płatności, dopóki nie wszedłeś jeszcze na Discorda. Po wejściu zwrotów nie ma. Szczegóły są w §4 regulaminu.",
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
      "Tak. Zaczynamy od zera, od tego, jak czytać wykres, a kończymy na moich modelach wejścia. Nie musisz nic umieć na start, a jak się na czymś zatrzymasz, to pytasz.",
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
      "90% pytań dostaje odpowiedź w 30 minut. Czasem trwa to dłużej. Pytania zadajesz bez limitu.",
  },
  {
    question: "Czy mogę zapłacić w ratach?",
    answer: "Tak — możliwa jest płatność w ratach 0%, bez dodatkowych kosztów.",
  },
  {
    question: "Ile czasu zajmie mi codzienny trading?",
    answer:
      "Zależy, jak chcesz tradować. Przy swing tradingu to 10–15 minut dziennie, da się to pogodzić z pracą. Przy day tradingu licz około półtorej godziny przy wykresie.",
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
  title: "Co dostajesz w grupie.",
  accent: "w grupie.",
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
  journal: {
    title: "Dziennik Tradera",
    description:
      "Mój dziennik jest w każdym planie. Zapisujesz pozycje, masz kalendarz, statystyki i plan tradingowy, więc widzisz, co Ci działa, a co kosztuje Cię pieniądze.",
    image: {
      src: "/landing/dziennik-pulpit.webp",
      alt: "Pulpit Dziennika Tradera: 31 pozycji, win rate 51,9%, średnie RR 4,71 i krzywa kapitału",
      width: 1138,
      height: 738,
    },
  },
  response: {
    title: "Pracujesz ze mną",
    description:
      "Pytasz, o co chcesz i ile chcesz. W większości grup na odpowiedź się czeka, u mnie 90% pytań ma odpowiedź w 30 minut.",
    time: "30",
    unit: "minut do odpowiedzi",
    image: {
      src: "/landing/odpowiedz.webp",
      alt: "Pytanie członka grupy o strefę supply i odpowiedź JW po 4 minutach",
      width: 1161,
      height: 492,
    },
    delay: "Odpowiedź po 4 minutach",
    delayNote: "Nie zawsze będzie aż tak szybko, ale 90% pytań dostaje odpowiedź w 30 minut.",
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


export const instagramProof = {
  heroLine: "4200 obserwujących, uczę od 2023",
  title: "To wszystko jest publiczne.",
  description: "Nie musisz mi wierzyć na słowo. Wejdź na mojego Instagrama i sprawdź sam.",
  tiles: [
    { label: "Opinie", detail: "Co piszą ludzie z grupy", href: "https://www.instagram.com/stories/highlights/17913322841685379/" },
    { label: "Wyniki", detail: "Certyfikaty i wypłaty członków", href: "https://www.instagram.com/stories/highlights/17983273541885461/" },
    { label: "Starsze wyniki", detail: "Jak to szło wcześniej", href: "https://www.instagram.com/stories/highlights/18008788691751790/" },
  ],
  allTestimonials: "Zobacz 100 opinii na Instagramie",
  testimonialsUrl: "https://www.instagram.com/stories/highlights/17913322841685379/",
};
