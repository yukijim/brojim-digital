import type { Locale } from "./translations";

export type Project = {
  name: string;
  image: string;
  /** Public site. Leave out for systems only the client's own people should open. */
  url?: string;
  kind: Record<Locale, string>;
  summary: Record<Locale, string>;
  points: Record<Locale, string[]>;
};

/** Shown on the homepage in this order. Screenshots (16:9) live in public/work. */
export const projects: Project[] = [
  {
    name: "Mawar Teraju",
    image: "/work/mawar.webp",
    kind: { ms: "Sistem komisen rider", en: "Rider commission system" },
    summary: {
      ms: "Admin muat naik fail Excel, rider semak sendiri komisen dan potongan mereka tanpa perlu tanya admin.",
      en: "Admins upload an Excel file, riders check their own commission and deductions without having to ask an admin.",
    },
    points: {
      ms: ["Semakan sendiri guna IC atau pasport", "Slip gaji dijana sekali gus", "Rekod penalti berasingan"],
      en: ["Self-service lookup by IC or passport", "Payslips generated in one go", "Separate penalty records"],
    },
  },
  {
    name: "Enstek Pro Wheels",
    image: "/work/enstek.webp",
    url: "https://enstekprowheels.my",
    kind: { ms: "Website dan sistem bengkel", en: "Workshop website and system" },
    summary: {
      ms: "Pelanggan mohon tempahan di website. Staf urus kerja, stok tayar dan invois di belakang tabir, dalam sistem yang sama.",
      en: "Customers request bookings on the website. Staff handle jobs, tyre stock and invoices behind the scenes, in the same system.",
    },
    points: {
      ms: ["Tempahan terus jadi job card", "Stok ditolak bila kerja siap", "Resit dan sebut harga PDF ke WhatsApp"],
      en: ["Bookings turn into job cards", "Stock deducted when a job is done", "PDF receipts and quotes to WhatsApp"],
    },
  },
  {
    name: "Cendol Mak Wan",
    image: "/work/cendol.webp",
    url: "https://cendolmakwan.pages.dev",
    kind: { ms: "Website dan tempahan majlis", en: "Event booking website" },
    summary: {
      ms: "Gerai cendol sejak 2005 yang kini terima pertanyaan majlis secara online, lengkap dengan pakej ikut jumlah tetamu.",
      en: "A cendol stall running since 2005 that now takes event enquiries online, with packages by guest count.",
    },
    points: {
      ms: ["Semak tarikh majlis", "Pakej ikut jumlah tetamu", "Pendaftaran ejen"],
      en: ["Event date check", "Packages by guest count", "Agent sign-up"],
    },
  },
  {
    name: "JagaKita",
    image: "/work/jagakita.webp",
    url: "https://jagakita.my",
    kind: { ms: "Sistem komuniti berpengawal", en: "Guarded community system" },
    summary: {
      ms: "Satu tempat untuk penduduk dan pentadbir kawasan perumahan berpengawal. Penghuni baharu mohon akses unit sendiri.",
      en: "One place for residents and administrators of a guarded neighbourhood. New residents request access to their own unit.",
    },
    points: {
      ms: ["Log masuk penduduk dan admin", "Permohonan akses unit rumah"],
      en: ["Resident and admin login", "Home unit access requests"],
    },
  },
  {
    name: "Kidora",
    image: "/work/kidora.webp",
    url: "https://kidora.com.my",
    kind: { ms: "Platform belajar kanak-kanak", en: "Kids' learning platform" },
    summary: {
      ms: "Permainan pendidikan untuk anak 3 hingga 6 tahun dalam Bahasa Melayu dan Inggeris, dengan pakej dan bayaran online.",
      en: "Learning games for children aged 3 to 6 in Malay and English, with packages and online payment.",
    },
    points: {
      ms: ["39 modul huruf, kiraan dan padanan", "Bayaran FPX, eWallet dan kad", "Program affiliate"],
      en: ["39 letter modules, counting and matching", "FPX, eWallet and card payments", "Affiliate programme"],
    },
  },
];
