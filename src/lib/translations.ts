export type Locale = "ms" | "en";

type Item = { title: string; description: string };

export type Translations = {
  nav: { work: string; services: string; process: string; portal: string; menu: string; skip: string };
  cta: { whatsapp: string; work: string; form: string };
  hero: { title: string; subtitle: string; price: string; note: string };
  work: { heading: string; intro: string; visit: string };
  assistant: {
    heading: string;
    intro: string;
    caption: string;
    log: { time: string; title: string; description: string; needsYou?: boolean }[];
    needsYou: string;
  };
  services: { heading: string; intro: string; items: Item[] };
  process: { heading: string; steps: Item[] };
  closing: { heading: string; description: string };
  footer: { about: string; clientHeading: string; clientText: string; contact: string; rights: string };
};

export const translations: Record<Locale, Translations> = {
  ms: {
    nav: { work: "Projek", services: "Servis", process: "Cara kerja", portal: "Portal Klien", menu: "Menu", skip: "Terus ke kandungan" },
    cta: { whatsapp: "WhatsApp kami", work: "Lihat projek", form: "Isi borang ringkas" },
    hero: {
      title: "Kerja berterabur, kami susun jadi sistem.",
      subtitle:
        "Tempahan dalam WhatsApp, stok dalam buku, komisen dalam Excel. Brojim Digital bina website dan sistem yang satukan semuanya, ikut cara bisnes anda berjalan.",
      price: "Website dari RM899. Harga sistem ikut skop.",
      note: "Anda dapat sebut harga bertulis sebelum kerja bermula.",
    },
    work: {
      heading: "Projek yang kami bina",
      intro: "Bengkel tayar, gerai cendol, vendor penghantaran. Setiap satu dibina ikut kerja harian pemiliknya.",
      visit: "Buka",
    },
    assistant: {
      heading: "Pembantu AI yang kerja ikut arahan anda",
      intro:
        "Kami boleh pasang pembantu AI dalam sistem anda untuk urus kerja berulang. Anda tetapkan apa yang dia boleh buat sendiri dan apa yang perlu tunggu anda.",
      caption: "Contoh sehari di sebuah bisnes servis",
      needsYou: "Tunggu kelulusan anda",
      log: [
        { time: "8.00 pagi", title: "Ringkasan semalam sampai", description: "Jualan, tempahan baharu dan invois yang belum dibayar." },
        { time: "10.15 pagi", title: "Pelanggan tanya soalan biasa", description: "Waktu buka, lokasi dan pakej dijawab terus." },
        { time: "2.30 petang", title: "Prospek baharu masuk", description: "Anda terima notifikasi bersama draf balasan.", needsYou: true },
        { time: "5.00 petang", title: "Invois dah lepas tarikh", description: "Mesej peringatan disediakan untuk dihantar.", needsYou: true },
      ],
    },
    services: {
      heading: "Apa yang kami bina",
      intro: "Mula dengan satu, tambah bila bisnes perlukan.",
      items: [
        { title: "Website dan landing page", description: "Laman mesra telefon yang terangkan servis anda dan bawa pelanggan terus ke WhatsApp atau borang tempahan." },
        { title: "Sistem syarikat", description: "Tempahan, stok, invois, gaji dan laporan dalam satu tempat, dengan akses ikut peranan staf." },
        { title: "Sistem ejen", description: "Pendaftaran ejen, prestasi jualan dan komisen yang ejen boleh semak sendiri." },
        { title: "Web apps", description: "Produk digital yang pelanggan anda guna dan bayar, lengkap dengan akaun dan bayaran online." },
        { title: "Sistem content creator", description: "Urus idea, jadual kandungan dan pelanggan tanpa tukar-tukar aplikasi." },
        { title: "Sokongan selepas siap", description: "Lapor masalah atau cadangkan tambah baik melalui portal klien, bila-bila masa." },
      ],
    },
    process: {
      heading: "Cara kami bekerja",
      steps: [
        { title: "Ceritakan kerja harian anda", description: "WhatsApp atau isi borang ringkas. Beritahu apa yang makan masa dan apa yang selalu tercicir." },
        { title: "Terima sebut harga bertulis", description: "Skop, harga dan tempoh siap ditulis dengan jelas. Kerja bermula selepas anda setuju." },
        { title: "Semak, luluskan, lancar", description: "Anda cuba sendiri sebelum dilancarkan. Lepas itu, portal klien sentiasa terbuka untuk bantuan." },
      ],
    },
    closing: {
      heading: "Apa yang paling berterabur dalam bisnes anda sekarang?",
      description: "Ceritakan pada kami. Kami beritahu sama ada sistem boleh selesaikannya, dan berapa kosnya.",
    },
    footer: {
      about: "Brojim Digital membina website dan sistem tersuai untuk bisnes di Malaysia.",
      clientHeading: "Sudah jadi klien?",
      clientText: "Laporkan masalah atau minta tambah baik di portal klien.",
      contact: "Hubungi",
      rights: "Hak cipta terpelihara.",
    },
  },
  en: {
    nav: { work: "Work", services: "Services", process: "How we work", portal: "Client Portal", menu: "Menu", skip: "Skip to content" },
    cta: { whatsapp: "WhatsApp us", work: "See our work", form: "Fill in a short form" },
    hero: {
      title: "Scattered work, put into one system.",
      subtitle:
        "Bookings in WhatsApp, stock in a notebook, commissions in Excel. Brojim Digital builds websites and systems that bring it all together, around the way your business runs.",
      price: "Websites from RM899. Systems are priced by scope.",
      note: "You get a written quote before any work starts.",
    },
    work: {
      heading: "Projects we've built",
      intro: "A tyre workshop, a cendol stall, a delivery vendor. Each one is built around its owner's daily work.",
      visit: "Open",
    },
    assistant: {
      heading: "An AI assistant that works by your rules",
      intro:
        "We can add an AI assistant to your system to handle repetitive work. You decide what it does alone and what has to wait for you.",
      caption: "An example day at a service business",
      needsYou: "Waits for your approval",
      log: [
        { time: "8.00 am", title: "Yesterday's summary arrives", description: "Sales, new bookings and unpaid invoices." },
        { time: "10.15 am", title: "A customer asks a common question", description: "Opening hours, location and packages answered right away." },
        { time: "2.30 pm", title: "A new lead comes in", description: "You get a notification with a draft reply.", needsYou: true },
        { time: "5.00 pm", title: "An invoice is overdue", description: "A reminder message is prepared, ready to send.", needsYou: true },
      ],
    },
    services: {
      heading: "What we build",
      intro: "Start with one, add more when the business needs it.",
      items: [
        { title: "Websites and landing pages", description: "Phone-friendly pages that explain your service and take customers straight to WhatsApp or a booking form." },
        { title: "Business systems", description: "Bookings, stock, invoices, payroll and reports in one place, with access by staff role." },
        { title: "Agent systems", description: "Agent sign-up, sales performance and commissions that agents can check themselves." },
        { title: "Web apps", description: "Digital products your customers use and pay for, with accounts and online payment." },
        { title: "Content creator systems", description: "Manage ideas, content schedules and clients without switching between apps." },
        { title: "Support after launch", description: "Report a problem or suggest an improvement through the client portal, any time." },
      ],
    },
    process: {
      heading: "How we work",
      steps: [
        { title: "Tell us about your day", description: "WhatsApp us or fill in a short form. Tell us what eats your time and what keeps getting missed." },
        { title: "Get a written quote", description: "Scope, price and timeline, clearly written down. Work starts once you agree." },
        { title: "Review, approve, launch", description: "You try it yourself before it goes live. After that, the client portal stays open for help." },
      ],
    },
    closing: {
      heading: "What's the messiest part of your business right now?",
      description: "Tell us about it. We'll tell you whether a system can fix it, and what it would cost.",
    },
    footer: {
      about: "Brojim Digital builds custom websites and systems for businesses in Malaysia.",
      clientHeading: "Already a client?",
      clientText: "Report a problem or request an improvement in the client portal.",
      contact: "Contact",
      rights: "All rights reserved.",
    },
  },
};
