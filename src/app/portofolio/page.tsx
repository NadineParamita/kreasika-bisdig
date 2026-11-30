import Link from "next/link";

const portfolio = [
  {
    number: "01",
    category: "Product Photography",
    title: "Visual Produk Kuliner",
    description: "Fotografi produk makanan dengan komposisi dan pencahayaan yang menarik.",
    type: "Fotografi Produk",
    style: "from-orange-100 via-amber-50 to-yellow-100",
    symbol: "FOOD",
  },
  {
    number: "02",
    category: "Product Photography",
    title: "Beauty Product Campaign",
    description: "Visual produk kecantikan dengan konsep minimalis dan elegan.",
    type: "Fotografi Produk",
    style: "from-rose-100 via-pink-50 to-orange-100",
    symbol: "BEAUTY",
  },
  {
    number: "03",
    category: "Video Production",
    title: "Promotional Video",
    description: "Konsep video promosi untuk memperkenalkan produk dan identitas brand.",
    type: "Video Promosi",
    style: "from-sky-100 via-blue-50 to-indigo-100",
    symbol: "VIDEO",
  },
  {
    number: "04",
    category: "Creative Design",
    title: "Social Media Campaign",
    description: "Desain konten media sosial dengan visual yang konsisten dan menarik.",
    type: "Desain Konten",
    style: "from-violet-100 via-purple-50 to-fuchsia-100",
    symbol: "DESIGN",
  },
  {
    number: "05",
    category: "Creative Design",
    title: "Brand Identity Concept",
    description: "Eksplorasi identitas visual untuk membangun karakter sebuah brand.",
    type: "Desain Konten",
    style: "from-emerald-100 via-green-50 to-teal-100",
    symbol: "BRAND",
  },
  {
    number: "06",
    category: "Video Production",
    title: "Product Video Showcase",
    description: "Penyajian produk melalui video singkat untuk kebutuhan promosi digital.",
    type: "Video Promosi",
    style: "from-slate-200 via-slate-100 to-blue-100",
    symbol: "SHOWCASE",
  },
];

const categories = ["Semua Karya", "Fotografi Produk", "Video Promosi", "Desain Konten"];

export default function PortofolioPage() {
  return (
    <main className="min-h-screen bg-[#F1F5FA] text-[#142B4A]">
      <nav className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-black tracking-tight">
            KREASIKA<span className="text-[#6686AC]">.</span>
          </Link>
          <div className="hidden items-center gap-8 text-sm font-medium md:flex">
            <Link href="/" className="hover:text-[#6686AC]">Beranda</Link>
            <Link href="/layanan" className="hover:text-[#6686AC]">Layanan</Link>
            <Link href="/harga" className="hover:text-[#6686AC]">Harga</Link>
            <Link href="/portofolio" className="text-[#6686AC]">Portofolio</Link>
          </div>
          <Link href="/login" className="rounded-full bg-[#142B4A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#24466D]">
            Masuk
          </Link>
        </div>
      </nav>

      <section className="mx-auto max-w-7xl px-6 pb-14 pt-20">
        <p className="mb-4 text-sm font-bold tracking-[0.25em] text-[#6686AC]">
          OUR CREATIVE WORKS
        </p>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
          Setiap Karya Punya Cerita.
        </h1>
        <p className="mt-6 max-w-2xl leading-8 text-slate-600">
          Jelajahi berbagai eksplorasi karya kreatif Kreasika, mulai dari
          fotografi produk, video promosi, hingga desain visual untuk membantu
          brand tampil lebih menarik.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="mb-8 flex flex-wrap items-center gap-3">
          {categories.map((category, index) => (
            <span
              key={category}
              className={`rounded-full px-5 py-3 text-sm font-semibold ${
                index === 0
                  ? "bg-[#142B4A] text-white"
                  : "border border-slate-200 bg-white text-slate-600"
              }`}
            >
              {category}
            </span>
          ))}
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.map((item) => (
            <article key={item.number} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className={`relative flex aspect-[4/3] items-center justify-center bg-gradient-to-br ${item.style}`}>
                <span className="text-5xl font-black tracking-[0.15em] text-[#142B4A]/20">
                  {item.symbol}
                </span>
                <span className="absolute left-5 top-5 rounded-full bg-white/80 px-4 py-2 text-xs font-semibold text-[#142B4A]">
                  {item.number}
                </span>
                {item.type === "Video Promosi" && (
                  <span className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-white text-lg text-[#142B4A]">
                    ▶
                  </span>
                )}
              </div>
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#6686AC]">
                  {item.category}
                </p>
                <h2 className="mt-3 text-xl font-bold">{item.title}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-slate-500">
          Contoh konsep portofolio untuk demonstrasi Kreasika.
        </p>
      </section>

      <section className="bg-[#142B4A] px-6 py-20 text-center text-white">
        <p className="text-sm font-bold tracking-[0.25em] text-[#B8C9DC]">
          CREATE YOUR OWN STORY
        </p>
        <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-bold md:text-4xl">
          Ingin Karya Kreatif untuk Brand Anda?
        </h2>
        <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-300">
          Wujudkan ide dan kebutuhan visual bisnis Anda bersama mitra kreatif Kreasika.
        </p>
        <Link href="/layanan" className="mt-8 inline-flex rounded-full bg-white px-8 py-4 font-bold text-[#142B4A] hover:bg-[#EAF0F7]">
          Jelajahi Layanan
        </Link>
      </section>

      <footer className="bg-white px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-slate-500 md:flex-row">
          <p><strong className="text-[#142B4A]">KREASIKA.</strong> Creative Partner for Business.</p>
          <p>© 2026 Kreasika. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
