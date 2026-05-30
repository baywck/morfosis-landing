"use client";

import { FormEvent, KeyboardEvent, useEffect, useMemo, useState } from "react";

type Product = {
  name: string;
  category: string;
  tagline: string;
  description: string;
  accent: string;
  soft: string;
  icon: string;
  features: string[];
  disclaimer?: string;
};

const featuredProducts: Product[] = [
  {
    name: "MorfoSchools",
    category: "Pendidikan",
    tagline: "Sistem Operasional Sekolah yang Lebih Terhubung",
    description:
      "Pusat operasional digital untuk sekolah Indonesia — dari jadwal, absensi, pembelajaran, komunikasi, keuangan, hingga administrasi harian dalam satu sistem.",
    accent: "#7C3AED",
    soft: "#EDE9FE",
    icon: "🏫",
    features: ["Jadwal & kelas", "Absensi digital", "LMS sekolah", "AI insight sekolah"],
  },
  {
    name: "MorfoFlow",
    category: "Keuangan keluarga",
    tagline: "Keuangan Pribadi dan Keluarga yang Lebih Tertata",
    description:
      "Aplikasi pencatat dan perencana keuangan untuk memahami arus kas, mengatur anggaran, mencatat pengeluaran, dan membangun kebiasaan finansial sehat.",
    accent: "#2563EB",
    soft: "#DBEAFE",
    icon: "💧",
    features: ["Catatan transaksi", "Budget bulanan", "Wallet keluarga", "AI financial companion"],
  },
  {
    name: "MorfoStocks",
    category: "Market & investasi",
    tagline: "Indonesian Trades Assistant",
    description:
      "Asisten trading dan investasi pasar Indonesia dengan AI analysis, realtime market reading saat market open, whales tracker, strategy planner, dan jurnal keputusan agar pengguna tetap disiplin berbasis data.",
    accent: "#0369A1",
    soft: "#E0F2FE",
    icon: "📈",
    features: ["Realtime analysis", "AI strategy", "Whales tracker", "Risk reminder"],
    disclaimer: "Bukan penasihat keuangan. Informasi hanya untuk edukasi dan alat bantu analisis.",
  },
];

const ecosystemProducts: Product[] = [
  {
    name: "MorfoPOS",
    category: "UMKM",
    tagline: "Kasir dan Operasional UMKM yang Lebih Cerdas",
    description: "Transaksi, stok, laporan penjualan, multi-outlet, dan AI Agent yang membaca pola penjualan, stok lambat, serta peluang promo untuk bisnis kecil Indonesia.",
    accent: "#EA580C",
    soft: "#FFEDD5",
    icon: "🧾",
    features: ["Kasir cepat", "Stok", "AI promo", "Multi-outlet"],
  },
  {
    name: "MorfoTeam",
    category: "HR",
    tagline: "HR Sederhana untuk Tim Kecil dan UMKM",
    description: "Kelola data karyawan, absensi, shift, payroll, slip gaji, KPI, dan AI Agent untuk merangkum performa serta pola kehadiran tim.",
    accent: "#0369A1",
    soft: "#E0F2FE",
    icon: "👥",
    features: ["Absensi", "Shift", "Payroll", "AI summary"],
  },
  {
    name: "MorfoKos",
    category: "Properti",
    tagline: "Manajemen Kos dan Properti Kecil Tanpa Ribet",
    description: "Kamar, penghuni, tagihan, reminder pembayaran, status hunian, laporan pendapatan, dan AI Agent untuk membaca okupansi serta risiko tunggakan.",
    accent: "#059669",
    soft: "#D1FAE5",
    icon: "🏘️",
    features: ["Kamar", "Tagihan", "AI reminder", "Okupansi"],
  },
  {
    name: "MorfoClinic",
    category: "Klinik",
    tagline: "Operasional Klinik dan Praktik Dokter yang Lebih Tertata",
    description: "Antrian, jadwal pasien, rekam medis, billing, obat, dan AI Agent untuk membantu ringkasan administratif klinik kecil.",
    accent: "#0891B2",
    soft: "#CFFAFE",
    icon: "🩺",
    features: ["Antrian", "RME", "Billing", "AI summary"],
    disclaimer: "Membantu administrasi klinik, bukan menggantikan keputusan medis.",
  },
  {
    name: "MorfoDes",
    category: "Desa",
    tagline: "Administrasi Desa yang Lebih Rapi dan Terbuka",
    description: "Data warga, layanan surat, arsip dokumen, aset desa, agenda, pengumuman, dan AI Agent untuk draft surat serta rangkuman laporan desa.",
    accent: "#92400E",
    soft: "#FEF3C7",
    icon: "🌾",
    features: ["Data warga", "Surat", "AI draft", "Laporan"],
  },
  {
    name: "MorfoLearn",
    category: "B2C LMS",
    tagline: "Platform Belajar Online untuk Skill Masa Depan",
    description: "Kursus on-demand, learning path, quiz, sertifikat, komunitas, progress tracker, dan AI Tutor yang memandu proses belajar personal.",
    accent: "#7C3AED",
    soft: "#EDE9FE",
    icon: "🎓",
    features: ["Kursus", "Quiz", "AI tutor", "Sertifikat"],
  },
  {
    name: "MorfoCare",
    category: "Keluarga",
    tagline: "Buku Kesehatan Keluarga Digital",
    description: "Profil kesehatan, riwayat penyakit, vaksin, kontrol dokter, pengingat obat, tumbuh kembang anak, dan AI Agent untuk ringkasan kesehatan keluarga.",
    accent: "#DC2626",
    soft: "#FEE2E2",
    icon: "❤️",
    features: ["Riwayat", "Vaksin", "AI summary", "KMS"],
    disclaimer: "Alat bantu pencatatan dan pengingat, bukan pengganti dokter.",
  },
  {
    name: "MorfoLegal",
    category: "Legal",
    tagline: "Asisten Dokumen Legal untuk Individu dan UMKM",
    description: "Template kontrak, surat perjanjian, arsip dokumen, checklist legal dasar, dan AI Agent untuk membantu memahami isi dokumen dengan bahasa sederhana.",
    accent: "#4F46E5",
    soft: "#E0E7FF",
    icon: "⚖️",
    features: ["Kontrak", "Arsip", "AI review", "Checklist"],
    disclaimer: "Alat bantu informasi legal dasar, bukan pengganti nasihat pengacara.",
  },
];

const interests = [
  "Sekolah / yayasan",
  "Orang tua / keluarga",
  "Pemilik UMKM",
  "Pemilik kos/properti",
  "Perangkat desa",
  "Klinik / tenaga kesehatan",
  "Trader / investor",
  "Pembelajar / instruktur",
  "Partner / lainnya",
];

const allProductNames = [...featuredProducts, ...ecosystemProducts].map((product) => product.name);

function LogoMark() {
  return (
    <div className="flex items-center gap-3" aria-label="MORFOSIS">
      <div className="grid h-10 w-10 place-items-center rounded-2xl border border-[var(--border)] bg-white shadow-[var(--shadow-sky)]">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 11C10.4 6.2 7.2 3.6 4.8 4.5 2.3 5.4 2.4 9.4 4.6 11.4c1.8 1.6 4.4 1.4 7.4-.4Z" fill="var(--sky-bright)" />
          <path d="M12 11c1.6-4.8 4.8-7.4 7.2-6.5 2.5.9 2.4 4.9.2 6.9-1.8 1.6-4.4 1.4-7.4-.4Z" fill="var(--primary)" />
          <path d="M12 13c-2.4 3.2-5.6 4.6-7.5 3.1-1.8-1.4-.8-4.3 1.5-5.2 1.7-.7 3.7.1 6 2.1Z" fill="var(--primary-light)" />
          <path d="M12 13c2.4 3.2 5.6 4.6 7.5 3.1 1.8-1.4.8-4.3-1.5-5.2-1.7-.7-3.7.1-6 2.1Z" fill="var(--sky-mid)" />
          <path d="M12 9.5v6" stroke="var(--neutral-dark)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
      <span className="text-lg font-extrabold tracking-[0.16em] text-[var(--primary)]">MORFOSIS</span>
    </div>
  );
}

function Button({ children, variant = "primary", onClick, href }: { children: React.ReactNode; variant?: "primary" | "secondary" | "light"; onClick?: () => void; href?: string }) {
  const className =
    variant === "primary"
      ? "bg-[var(--primary)] text-white shadow-[0_12px_28px_rgba(37,99,235,0.28)] hover:bg-[var(--primary-dark)]"
      : variant === "light"
        ? "bg-white text-[var(--primary-dark)] shadow-[0_12px_28px_rgba(255,255,255,0.18)] hover:bg-[var(--primary-pale)]"
        : "border border-[var(--primary)] bg-white/70 text-[var(--primary)] hover:bg-[var(--primary-pale)]";

  if (href) {
    return <a className={`inline-flex h-12 items-center justify-center rounded-full px-6 text-sm font-bold transition active:scale-[0.98] ${className}`} href={href}>{children}</a>;
  }

  return <button className={`inline-flex h-12 items-center justify-center rounded-full px-6 text-sm font-bold transition active:scale-[0.98] ${className}`} onClick={onClick}>{children}</button>;
}

function Cloud({ className = "", delay = "0s" }: { className?: string; delay?: string }) {
  return (
    <svg
      className={`animate-float-cloud pointer-events-none absolute ${className}`}
      style={{ animationDelay: delay }}
      viewBox="0 0 420 180"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M104 136c-40 0-72-25-72-57 0-28 24-51 56-56C101 9 122 0 146 0c34 0 63 18 76 44 12-7 27-11 43-11 38 0 70 25 75 58 28 5 48 22 48 44 0 26-28 45-63 45H104Z"
        fill="currentColor"
      />
    </svg>
  );
}

function SkyHeroVisual() {
  return (
    <div className="relative mx-auto aspect-[1.04] w-full max-w-[560px] overflow-hidden rounded-[2.5rem] border border-white/80 bg-[linear-gradient(180deg,#7DD3FC_0%,#BAE6FD_35%,#EFF6FF_68%,#FFFFFF_100%)] p-5 shadow-[0_30px_90px_rgba(37,99,235,0.26)]">
      <div className="absolute left-1/2 top-10 h-44 w-44 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#FFFFFF_0%,#FDE68A_34%,rgba(253,230,138,0)_68%)] opacity-90 blur-[1px]" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.92)_52%,#FFFFFF_100%)]" aria-hidden="true" />
      <Cloud className="left-[-40px] top-24 w-[300px] text-white/75" delay="0.4s" />
      <Cloud className="right-[-86px] top-36 w-[380px] text-white/80" delay="1.7s" />
      <Cloud className="bottom-16 left-[-90px] w-[430px] text-white/90" delay="2.5s" />
      <Cloud className="bottom-6 right-[-120px] w-[500px] text-white" delay="3.2s" />

      <div className="absolute left-6 right-6 top-8 flex items-center justify-between rounded-full border border-white/75 bg-white/45 px-4 py-2 text-xs font-extrabold text-[var(--primary-dark)] shadow-[0_12px_30px_rgba(255,255,255,0.35)] backdrop-blur-md">
        <span>☁️ MORFOSIS CLOUD VISION</span>
        <span className="rounded-full bg-white/80 px-3 py-1">2026</span>
      </div>

      <div className="absolute inset-x-7 bottom-10 grid gap-3">
        {featuredProducts.map((product, index) => (
          <div
            key={product.name}
            className="animate-fade-in-up group relative overflow-hidden rounded-[1.35rem] border border-white/75 bg-white/72 p-4 shadow-[0_18px_48px_rgba(37,99,235,0.18)] backdrop-blur-xl transition hover:-translate-y-1"
            style={{ animationDelay: `${index * 140}ms`, marginLeft: `${index * 22}px`, marginRight: `${(2 - index) * 22}px` }}
          >
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl text-xl shadow-sm" style={{ background: product.soft }}>{product.icon}</span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-3">
                  <p className="truncate font-black text-[var(--neutral-dark)]">{product.name}</p>
                  <span className="h-2 w-2 rounded-full" style={{ background: product.accent }} />
                </div>
                <p className="mt-1 truncate text-xs font-bold text-[var(--neutral-soft)]">{product.tagline}</p>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-[var(--primary-pale)]">
                  <div className="h-full rounded-full" style={{ width: `${62 + index * 12}%`, background: product.accent }} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


function ProductCard({ product, featured = false }: { product: Product; featured?: boolean }) {
  return (
    <article className={`group rounded-[1.5rem] border border-[var(--border)] bg-white p-6 shadow-[0_1px_3px_rgba(14,165,233,0.08),0_8px_24px_rgba(37,99,235,0.08)] transition hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(37,99,235,0.14)] ${featured ? "min-h-[430px]" : "min-h-[310px] border-dashed bg-white/80"}`}>
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="grid h-12 w-12 place-items-center rounded-2xl text-xl" style={{ background: product.soft }}>{product.icon}</div>
        <span className="rounded-full px-3 py-1 text-[11px] font-bold" style={{ background: product.soft, color: product.accent }}>{featured ? product.category : "Vision Project"}</span>
      </div>
      <h3 className="text-xl font-extrabold tracking-tight text-[var(--neutral-dark)]">{product.name}</h3>
      <p className="mt-2 text-sm font-bold" style={{ color: product.accent }}>{product.tagline}</p>
      <p className="mt-4 text-sm leading-7 text-[var(--neutral-mid)]">{product.description}</p>
      <ul className="mt-5 grid gap-2 text-sm text-[var(--neutral-mid)]">
        {product.features.map((feature) => (
          <li className="flex items-center gap-2" key={feature}>
            <span className="grid h-5 w-5 place-items-center rounded-full text-[11px] font-black text-white" style={{ background: product.accent }}>✓</span>
            {feature}
          </li>
        ))}
      </ul>
      {product.disclaimer ? <p className="mt-4 rounded-2xl bg-[var(--neutral-light)] p-3 text-xs leading-5 text-[var(--neutral-soft)]">{product.disclaimer}</p> : null}
    </article>
  );
}

function WaitlistModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [organization, setOrganization] = useState("");
  const [timeline, setTimeline] = useState("");
  const [otherSoftware, setOtherSoftware] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const toggleProduct = (product: string) => {
    setSelected((current) => current.includes(product) ? current.filter((item) => item !== product) : [...current, product]);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = "Nama perlu diisi.";
    if (!email.trim() || !email.includes("@") || !email.includes(".")) nextErrors.email = "Email belum terlihat valid.";
    if (!role) nextErrors.role = "Pilih profil yang paling mendekati.";
    if (selected.length === 0 && !otherSoftware.trim()) nextErrors.products = "Pilih vision product atau isi request software lainnya.";
    if (!message.trim()) nextErrors.message = "Ceritakan kebutuhan software kamu secara singkat.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) setSent(true);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-[rgba(15,23,42,0.48)] p-3 backdrop-blur-md" role="dialog" aria-modal="true" aria-labelledby="request-title">
      <div className="relative max-h-[94vh] w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-[0_30px_100px_rgba(15,23,42,0.34)]">
        <button className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/70 bg-white/70 text-xl text-[var(--neutral-soft)] shadow-sm backdrop-blur transition hover:bg-white hover:text-[var(--primary)]" onClick={onClose} aria-label="Tutup modal">×</button>
        <div className="grid max-h-[94vh] overflow-y-auto lg:grid-cols-[0.78fr_1.22fr]">
          <aside className="relative overflow-hidden bg-[linear-gradient(180deg,#2563EB_0%,#0EA5E9_58%,#EFF6FF_100%)] p-7 text-white md:p-9">
            <Cloud className="-left-28 bottom-12 w-[420px] text-white/28" />
            <Cloud className="-right-36 top-28 w-[460px] text-white/22" delay="1.4s" />
            <div className="relative">
              <span className="inline-flex rounded-full border border-white/30 bg-white/18 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.2em] backdrop-blur">Software Request</span>
              <h2 id="request-title" className="mt-6 text-3xl font-black tracking-tight md:text-4xl">Request software yang kamu butuhkan.</h2>
              <p className="mt-4 text-sm leading-7 text-white/82">Bukan sekadar waiting list. Ceritakan masalahmu, pilih produk vision yang paling dekat, dan bantu kami menentukan prioritas roadmap MORFOSIS.</p>
              <div className="mt-8 grid gap-3">
                {[
                  ["01", "Pilih vision product yang relevan"],
                  ["02", "Ceritakan workflow atau masalah utama"],
                  ["03", "Kami gunakan request untuk prioritas build"],
                ].map(([step, text]) => (
                  <div key={step} className="flex gap-3 rounded-2xl border border-white/20 bg-white/14 p-4 backdrop-blur">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-sm font-black text-[var(--primary)]">{step}</span>
                    <p className="text-sm font-semibold leading-6 text-white/88">{text}</p>
                  </div>
                ))}
              </div>
              <p className="mt-8 rounded-2xl bg-white/14 p-4 text-xs font-semibold leading-6 text-white/78 backdrop-blur">✨ AI Agent akan menjadi highlight di setiap produk — dari analisis, ringkasan, rekomendasi, sampai automasi pekerjaan berulang.</p>
            </div>
          </aside>

          <div className="bg-[linear-gradient(180deg,#FFFFFF_0%,#F8FAFC_100%)] p-5 md:p-8">
            {sent ? (
              <div className="grid min-h-[520px] place-items-center rounded-[1.75rem] border border-[var(--border)] bg-white p-8 text-center shadow-[var(--shadow-sky)]">
                <div>
                  <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-2xl bg-[var(--primary)] text-3xl text-white shadow-[0_14px_34px_rgba(37,99,235,0.32)]">✓</div>
                  <h3 className="text-2xl font-black text-[var(--neutral-dark)]">Request software terkirim.</h3>
                  <p className="mx-auto mt-3 max-w-md leading-7 text-[var(--neutral-mid)]">Terima kasih! Request kamu membantu kami membaca kebutuhan nyata dan menentukan produk MORFOSIS mana yang perlu dibangun lebih dulu.</p>
                  <div className="mt-7"><Button onClick={onClose}>Selesai</Button></div>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="grid gap-5">
                <div className="rounded-[1.75rem] border border-[var(--border)] bg-white p-5 shadow-[0_14px_40px_rgba(37,99,235,0.08)]">
                  <div className="flex items-start gap-4">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[var(--primary-pale)] text-2xl">🧩</div>
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[var(--primary)]">Tell us what to build</p>
                      <h3 className="mt-2 text-2xl font-black text-[var(--neutral-dark)]">Form Request Software</h3>
                      <p className="mt-2 text-sm leading-6 text-[var(--neutral-soft)]">Pilih dari vision product MORFOSIS, atau request software lain yang belum ada di roadmap.</p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <label className="grid gap-2 text-sm font-bold text-[var(--neutral-dark)]">Nama lengkap
                    <input className="h-12 rounded-2xl border border-[var(--border)] bg-white/90 px-4 text-sm shadow-sm outline-none transition hover:border-[var(--sky-bright)] focus:border-[var(--primary)] focus:ring-4 focus:ring-[var(--ring)]" value={name} onChange={(event) => setName(event.target.value)} />
                    {errors.name ? <span className="text-xs font-semibold text-red-600">{errors.name}</span> : null}
                  </label>
                  <label className="grid gap-2 text-sm font-bold text-[var(--neutral-dark)]">Email aktif
                    <input className="h-12 rounded-2xl border border-[var(--border)] bg-white/90 px-4 text-sm shadow-sm outline-none transition hover:border-[var(--sky-bright)] focus:border-[var(--primary)] focus:ring-4 focus:ring-[var(--ring)]" value={email} onChange={(event) => setEmail(event.target.value)} inputMode="email" />
                    {errors.email ? <span className="text-xs font-semibold text-red-600">{errors.email}</span> : null}
                  </label>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <label className="grid gap-2 text-sm font-bold text-[var(--neutral-dark)]">Profil kamu
                    <select className="h-12 rounded-2xl border border-[var(--border)] bg-white/90 px-4 text-sm shadow-sm outline-none transition hover:border-[var(--sky-bright)] focus:border-[var(--primary)] focus:ring-4 focus:ring-[var(--ring)]" value={role} onChange={(event) => setRole(event.target.value)}>
                      <option value="">Pilih profil</option>
                      {interests.map((interest) => <option key={interest} value={interest}>{interest}</option>)}
                    </select>
                    {errors.role ? <span className="text-xs font-semibold text-red-600">{errors.role}</span> : null}
                  </label>
                  <label className="grid gap-2 text-sm font-bold text-[var(--neutral-dark)]">Organisasi / bisnis <span className="font-semibold text-[var(--neutral-soft)]">(opsional)</span>
                    <input className="h-12 rounded-2xl border border-[var(--border)] bg-white/90 px-4 text-sm shadow-sm outline-none transition hover:border-[var(--sky-bright)] focus:border-[var(--primary)] focus:ring-4 focus:ring-[var(--ring)]" value={organization} onChange={(event) => setOrganization(event.target.value)} />
                  </label>
                </div>

                <div>
                  <div className="mb-3 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-sm font-bold text-[var(--neutral-dark)]">Software yang ingin kamu request</p>
                      <p className="mt-1 text-xs font-semibold text-[var(--neutral-soft)]">Bisa pilih dari roadmap atau tulis ide software lain.</p>
                    </div>
                    <span className="rounded-full bg-[var(--primary-pale)] px-3 py-1 text-xs font-bold text-[var(--primary)]">{selected.length} dipilih</span>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                    {allProductNames.map((product) => {
                      const active = selected.includes(product);
                      return (
                        <button key={product} type="button" onClick={() => toggleProduct(product)} className={`group flex items-center justify-between rounded-2xl border p-3 text-left text-sm font-bold transition ${active ? "border-[var(--primary)] bg-[linear-gradient(135deg,#EFF6FF,#FFFFFF)] text-[var(--primary-dark)] shadow-[0_10px_24px_rgba(37,99,235,0.12)]" : "border-[var(--border)] bg-white/90 text-[var(--neutral-mid)] hover:-translate-y-0.5 hover:border-[var(--sky-bright)] hover:bg-white hover:shadow-sm"}`}>
                          <span>{product}</span>
                          <span className={`grid h-6 w-6 place-items-center rounded-full border text-xs transition ${active ? "border-[var(--primary)] bg-[var(--primary)] text-white" : "border-[var(--border)] bg-[var(--neutral-light)] text-transparent group-hover:text-[var(--primary)]"}`}>✓</span>
                        </button>
                      );
                    })}
                  </div>
                  <label className="mt-3 grid gap-2 rounded-3xl border border-dashed border-[var(--border)] bg-[var(--primary-pale)]/55 p-4 text-sm font-bold text-[var(--neutral-dark)]">
                    <span>Request software lainnya <span className="font-semibold text-[var(--neutral-soft)]">(di luar vision MORFOSIS)</span></span>
                    <input className="h-12 rounded-2xl border border-[var(--border)] bg-white/95 px-4 text-sm shadow-sm outline-none transition hover:border-[var(--sky-bright)] focus:border-[var(--primary)] focus:ring-4 focus:ring-[var(--ring)]" value={otherSoftware} onChange={(event) => setOtherSoftware(event.target.value)} />
                  </label>
                  {errors.products ? <span className="mt-2 block text-xs font-semibold text-red-600">{errors.products}</span> : null}
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <label className="grid gap-2 text-sm font-bold text-[var(--neutral-dark)]">Kapan kamu butuh?
                    <select className="h-12 rounded-2xl border border-[var(--border)] bg-white/90 px-4 text-sm shadow-sm outline-none transition hover:border-[var(--sky-bright)] focus:border-[var(--primary)] focus:ring-4 focus:ring-[var(--ring)]" value={timeline} onChange={(event) => setTimeline(event.target.value)}>
                      <option value="">Belum tahu</option>
                      <option value="sekarang">Secepatnya</option>
                      <option value="1-3 bulan">1–3 bulan</option>
                      <option value="3-6 bulan">3–6 bulan</option>
                      <option value="riset">Masih eksplorasi</option>
                    </select>
                  </label>
                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--primary-pale)] p-4">
                    <p className="text-sm font-black text-[var(--primary-dark)]">Tips request bagus</p>
                    <p className="mt-1 text-xs leading-5 text-[var(--neutral-mid)]">Tulis masalah, siapa pengguna, proses manual saat ini, dan output yang kamu harapkan.</p>
                  </div>
                </div>

                <label className="grid gap-2 text-sm font-bold text-[var(--neutral-dark)]">Ceritakan kebutuhan software kamu
                  <textarea className="min-h-32 rounded-2xl border border-[var(--border)] bg-white/90 p-4 text-sm shadow-sm outline-none transition hover:border-[var(--sky-bright)] focus:border-[var(--primary)] focus:ring-4 focus:ring-[var(--ring)]" value={message} onChange={(event) => setMessage(event.target.value)} />
                  {errors.message ? <span className="text-xs font-semibold text-red-600">{errors.message}</span> : null}
                </label>

                <div className="flex flex-col gap-3 rounded-3xl border border-[var(--border)] bg-white p-3 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                  <p className="px-2 text-xs font-semibold leading-5 text-[var(--neutral-soft)]">Tidak ada spam. Request ini hanya dipakai untuk validasi roadmap MORFOSIS.</p>
                  <div className="flex shrink-0 gap-2">
                    <button type="button" onClick={onClose} className="h-11 rounded-full border border-[var(--border)] px-5 text-sm font-bold text-[var(--neutral-mid)] transition hover:bg-[var(--neutral-light)]">Batal</button>
                    <button type="submit" className="h-11 rounded-full bg-[var(--primary)] px-5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(37,99,235,0.28)] transition hover:-translate-y-0.5 hover:bg-[var(--primary-dark)] active:scale-[0.98]">Kirim Request</button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const stats = useMemo(() => [
    ["11", "Produk dalam Roadmap"],
    ["7", "Sektor yang Disasar"],
    ["AI", "Agent di Setiap Produk"],
    ["ID", "Dirancang untuk Indonesia"],
  ], []);

  const openModal = () => {
    setMenuOpen(false);
    setModalOpen(true);
  };

  const onNavKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Enter" || event.key === " ") setMenuOpen((value) => !value);
  };

  return (
    <main className="min-h-screen bg-white text-[var(--neutral-dark)]">
      <nav className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6">
        <div className="animate-fade-in-up mx-auto flex h-18 max-w-7xl items-center justify-between rounded-full border border-white/70 bg-white/58 px-4 shadow-[0_18px_55px_rgba(37,99,235,0.16)] backdrop-blur-2xl sm:px-5 lg:px-6">
          <LogoMark />
          <div className="hidden items-center gap-2 rounded-full border border-white/70 bg-white/42 p-1 text-sm font-bold text-[var(--neutral-mid)] shadow-inner shadow-white/40 backdrop-blur md:flex">
            <a className="rounded-full px-4 py-2.5 transition hover:bg-white hover:text-[var(--primary)] hover:shadow-sm" href="#produk">Produk</a>
            <a className="rounded-full px-4 py-2.5 transition hover:bg-white hover:text-[var(--primary)] hover:shadow-sm" href="#vision">Vision</a>
            <a className="rounded-full px-4 py-2.5 transition hover:bg-white hover:text-[var(--primary)] hover:shadow-sm" href="#tentang">Tentang</a>
            <button onClick={openModal} className="ml-1 rounded-full bg-[var(--primary)] px-5 py-2.5 text-white shadow-[0_10px_24px_rgba(37,99,235,0.24)] transition hover:-translate-y-0.5 hover:bg-[var(--primary-dark)] active:scale-[0.98]">Request Software</button>
          </div>
          <button className="grid h-11 w-11 place-items-center rounded-full border border-white/80 bg-white/70 text-[var(--primary)] shadow-sm backdrop-blur md:hidden" onClick={() => setMenuOpen((value) => !value)} onKeyDown={onNavKey} aria-expanded={menuOpen} aria-label="Buka menu">☰</button>
        </div>
        {menuOpen ? (
          <div className="mx-auto mt-2 max-w-7xl rounded-[1.5rem] border border-white/70 bg-white/82 px-4 py-4 shadow-[0_18px_55px_rgba(37,99,235,0.16)] backdrop-blur-2xl md:hidden">
            <div className="grid gap-3 text-sm font-bold text-[var(--neutral-mid)]">
              <a onClick={() => setMenuOpen(false)} href="#produk">Produk</a>
              <a onClick={() => setMenuOpen(false)} href="#vision">Vision</a>
              <a onClick={() => setMenuOpen(false)} href="#tentang">Tentang</a>
              <button onClick={openModal} className="mt-2 rounded-full bg-[var(--primary)] px-5 py-3 text-white">Request Software</button>
            </div>
          </div>
        ) : null}
      </nav>

      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#38BDF8_0%,#7DD3FC_24%,#BAE6FD_46%,#E0F2FE_62%,#FFFFFF_88%,#FFFFFF_100%)] pt-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_14%,rgba(255,255,255,0.72)_0%,rgba(255,255,255,0)_30%),linear-gradient(180deg,rgba(14,165,233,0.16)_0%,rgba(255,255,255,0)_58%)]" aria-hidden="true" />
        <Cloud className="right-[-90px] top-24 w-[360px] text-white/50 blur-[0.2px]" />
        <Cloud className="left-[-120px] top-52 w-[420px] text-white/42" delay="1.2s" />
        <Cloud className="bottom-44 right-[18%] w-[300px] text-[#F0F9FF]/80" delay="2.1s" />
        <Cloud className="bottom-32 left-[14%] w-[260px] text-white/80" delay="3s" />
        <div className="absolute inset-x-[-12%] bottom-[-96px] h-[24rem]" aria-hidden="true">
          <div className="absolute inset-x-0 bottom-0 h-72 bg-[radial-gradient(ellipse_at_8%_68%,#FFFFFF_0_18%,rgba(255,255,255,0)_36%),radial-gradient(ellipse_at_26%_48%,#F8FCFF_0_20%,rgba(248,252,255,0)_39%),radial-gradient(ellipse_at_48%_62%,#FFFFFF_0_24%,rgba(255,255,255,0)_43%),radial-gradient(ellipse_at_70%_46%,#F0F9FF_0_22%,rgba(240,249,255,0)_41%),radial-gradient(ellipse_at_91%_62%,#FFFFFF_0_20%,rgba(255,255,255,0)_38%)]" />
          <div className="absolute bottom-28 left-[2%] h-40 w-[28rem] rounded-[999px] bg-white/86 blur-[6px]" />
          <div className="absolute bottom-36 left-[22%] h-48 w-[34rem] rounded-[999px] bg-[#F8FCFF]/92 blur-[5px]" />
          <div className="absolute bottom-24 left-[48%] h-44 w-[32rem] rounded-[999px] bg-white/90 blur-[7px]" />
          <div className="absolute bottom-32 right-[-2%] h-40 w-[30rem] rounded-[999px] bg-[var(--cloud-white)]/90 blur-[6px]" />
          <Cloud className="bottom-20 left-[-3%] w-[520px] text-white/95" delay="0.7s" />
          <Cloud className="bottom-28 left-[24%] w-[580px] text-[#F8FCFF]/95" delay="1.8s" />
          <Cloud className="bottom-16 right-[-6%] w-[560px] text-white" delay="2.7s" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.86)_46%,#FFFFFF_76%)]" />
        </div>
        <div className="animate-float-cloud absolute right-[-80px] top-28 h-56 w-56 rounded-full bg-white/28 blur-3xl" aria-hidden="true" />
        <div className="animate-float-cloud absolute bottom-24 left-[-90px] h-72 w-72 rounded-full bg-white/50 blur-3xl [animation-delay:1.4s]" aria-hidden="true" />
        <div className="mx-auto grid min-h-[calc(100vh-8rem)] max-w-7xl items-center gap-12 px-4 pb-28 pt-8 sm:px-6 sm:pb-32 sm:pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div className="animate-fade-in-up text-center lg:text-left">
            <span className="inline-flex rounded-full border border-[var(--border)] bg-[var(--primary-light)] px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[var(--primary-dark)]">Vision Ecosystem SaaS untuk Indonesia</span>
            <h1 className="mt-7 max-w-4xl text-5xl font-black tracking-[-0.055em] text-[var(--neutral-dark)] sm:text-6xl lg:text-7xl">Membangun Software Indonesia untuk Kehidupan Sehari-hari.</h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-9 text-[var(--neutral-mid)] lg:mx-0">MORFOSIS adalah ekosistem aplikasi yang sedang dibangun untuk membantu sekolah, keluarga, UMKM, desa, klinik, pembelajar, dan investor Indonesia bekerja lebih rapi, lebih cerdas, dan lebih percaya diri dengan bantuan AI Agent.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <Button onClick={openModal}>Request Software</Button>
              <Button href="#produk" variant="secondary">Jelajah Vision Project</Button>
            </div>
            <p className="mt-6 text-sm font-semibold text-[var(--neutral-soft)]">Saat ini dalam tahap pengembangan awal — terbuka untuk calon pengguna, partner, dan early adopter.</p>
          </div>
          <div className="relative lg:pl-6">
            <div className="absolute -inset-6 rounded-[3rem] bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.75),rgba(186,230,253,0.24)_42%,rgba(255,255,255,0)_72%)] blur-xl" aria-hidden="true" />
            <SkyHeroVisual />
          </div>
        </div>
      </section>

      <section id="produk" className="bg-white px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[var(--primary)]">Featured Vision Projects</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-[var(--neutral-dark)] sm:text-5xl">Vision Project yang Sedang Kami Bentuk</h2>
            <p className="mt-5 text-lg leading-8 text-[var(--neutral-mid)]">Beberapa produk pertama MORFOSIS sedang dirancang dan diuji secara bertahap — dimulai dari pendidikan, keuangan pribadi, dan asisten trading Indonesia.</p>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {featuredProducts.map((product) => <ProductCard product={product} featured key={product.name} />)}
          </div>
        </div>
      </section>

      <section id="vision" className="bg-white px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[var(--primary)]">Ecosystem Map</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-[var(--neutral-dark)] sm:text-5xl">Satu Ekosistem. Banyak Cara untuk Bertumbuh.</h2>
            <p className="mt-5 text-lg leading-8 text-[var(--neutral-mid)]">Dari pendidikan, keuangan keluarga, UMKM, properti, kesehatan, desa, legal, hingga pasar modal — MORFOSIS merancang produk yang dekat dengan kebutuhan nyata masyarakat Indonesia.</p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {ecosystemProducts.map((product) => <ProductCard product={product} key={product.name} />)}
          </div>
        </div>
      </section>

      <section id="tentang" className="bg-[var(--primary-pale)] px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[var(--primary)]">Tentang MORFOSIS</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-[var(--neutral-dark)] sm:text-5xl">Kami percaya software terbaik lahir dari masalah sehari-hari.</h2>
            <p className="mt-6 text-lg leading-9 text-[var(--neutral-mid)]">MORFOSIS lahir dari keyakinan bahwa teknologi modern tidak seharusnya hanya tersedia untuk perusahaan besar. Sekolah kecil, keluarga muda, pemilik warung, perangkat desa, klinik lokal, dan pembelajar mandiri juga berhak menggunakan tools yang rapi, cerdas, dan mudah dipahami.</p>
            <p className="mt-4 text-lg leading-9 text-[var(--neutral-mid)]">Kami sedang membangun ekosistem aplikasi yang menggabungkan desain yang bersih, workflow yang praktis, dan AI Agent yang membantu pekerjaan harian tanpa membuat pengguna merasa kewalahan.</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {stats.map(([value, label]) => (
              <div key={label} className="rounded-[1.5rem] border border-[var(--border)] bg-white p-6 shadow-[var(--shadow-sky)]">
                <p className="text-4xl font-black text-[var(--primary)]">{value}</p>
                <p className="mt-2 text-sm font-bold leading-6 text-[var(--neutral-mid)]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#1D4ED8_0%,#0369A1_50%,#0EA5E9_100%)] px-4 py-24 text-white sm:px-6 lg:px-8">
        <div className="absolute left-[-80px] top-[-80px] h-72 w-72 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />
        <div className="absolute bottom-[-100px] right-[-70px] h-80 w-80 rounded-full bg-white/10 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">Ingin Ikut Membentuk MORFOSIS?</h2>
          <p className="mt-5 text-lg leading-8 text-white/82">Request software yang kamu butuhkan dan bantu kami memahami masalah nyata yang layak dibangun lebih dulu.</p>
          <div className="mt-8"><Button onClick={openModal} variant="light">Request Software</Button></div>
          <p className="mt-6 text-sm font-semibold text-white/70">🔒 Tidak ada spam. Hanya update penting seputar produk MORFOSIS.</p>
        </div>
      </section>

      <footer className="bg-[linear-gradient(180deg,#0F172A_0%,#0C1A3A_100%)] px-4 py-12 text-[#94A3B8] sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-4">
          <div className="md:col-span-2"><LogoMark /><p className="mt-4 max-w-md leading-7">Vision ecosystem aplikasi untuk Indonesia yang lebih rapi, produktif, dan percaya diri.</p></div>
          <div><h3 className="font-bold text-white">Produk</h3><ul className="mt-4 grid gap-2 text-sm">{allProductNames.slice(0, 5).map((item) => <li key={item}>{item}</li>)}</ul></div>
          <div><h3 className="font-bold text-white">Vision</h3><ul className="mt-4 grid gap-2 text-sm">{allProductNames.slice(5).map((item) => <li key={item}>{item}</li>)}</ul></div>
        </div>
        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-sm">© 2026 MORFOSIS. Hak cipta dilindungi.</div>
      </footer>

      <WaitlistModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </main>
  );
}
