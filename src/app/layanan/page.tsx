import Link from "next/link";

const services = [
  {
    number: "01",
    title: "Fotografi Produk",
    subtitle: "Product Photography",
    description:
      "Foto produk profesional dengan pencahayaan, latar, dan komposisi yang menarik untuk meningkatkan daya tarik produk.",
    features: [
      "Foto produk berkualitas tinggi",
      "Pengaturan pencahayaan",
      "Background sesuai kebutuhan",
      "Basic photo retouching",
    ],
  },
  {
    number: "02",
    title: "Video Promosi",
    subtitle: "Video Production",
    description:
      "Video kreatif untuk memperkenalkan produk, menyampaikan keunggulan brand, dan menarik perhatian calon pelanggan.",
    features: [
      "Konsep video promosi",
      "Pengambilan video produk",
      "Editing dan transisi",
      "Video siap untuk media sosial",
    ],
  },
  {
    number: "03",
    title: "Desain Konten",
    subtitle: "Creative Design",
    description:
      "Desain visual yang menarik dan konsisten untuk membantu bisnis membangun identitas brand di berbagai platform.",
    features: [
      "Desain konten media sosial",
      "Desain materi promosi",
      "Penyesuaian identitas visual",
      "File hasil desain",
    ],
  },
  {
    number: "04",
    title: "Editing & Konsultasi",
    subtitle: "Creative Support",
    description:
      "Dukungan kreatif melalui penyuntingan konten dan konsultasi untuk mengembangkan kualitas visual bisnis.",
    features: [
      "Editing foto dan video",
      "Evaluasi konten",
      "Konsultasi kebutuhan visual",
      "Saran pengembangan brand",
    ],
  },
];

export default function LayananPage() {
  return (
    <main className="min-h-screen bg-[#F1F5FA] text-[#142B4A]">
      <nav className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-black tracking-tight">
            KREASIKA<span className="text-[#6686AC]">.</span>
          </Link>

          <div className="hidden items-center gap-8 text-sm font-medium md:flex">
            <Link href="/" className="hover:text-[#6686AC]">Beranda</Link>
            <Link href="/layanan" className="text-[#6686AC]">Layanan</Link>
            <Link href="/harga" className="hover:text-[#6686AC]">Harga</Link>
            <Link href="/portofolio" className="hover:text-[#6686AC]">Portofolio</Link>
          </div>

          <Link
            href="/login"
            className="rounded-full bg-[#142B4A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#24466D]"
          >
            Masuk
          </Link>
        </div>
      </nav>

      <section className="mx-auto max-w-7xl px-6 pb-16 pt-20">
        <p className="mb-4 text-sm font-bold tracking-[0.25em] text-[#6686AC]">
          OUR CREATIVE SERVICES
        </p>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
          Solusi Kreatif untuk Mengembangkan Brand Anda.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">
          Temukan layanan kreatif yang sesuai dengan kebutuhan bisnis Anda.
          Mulai dari fotografi produk hingga pengembangan identitas visual,
          semuanya dapat Anda temukan bersama Kreasika.
        </p>
        <div className="mt-8">
          <Link
            href="/harga"
            className="inline-flex rounded-full bg-[#142B4A] px-7 py-4 font-semibold text-white hover:bg-[#24466D]"
          >
            Lihat Pilihan Harga
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm font-bold tracking-[0.2em] text-[#6686AC]">
              WHAT WE OFFER
            </p>
            <h2 className="text-3xl font-bold md:text-4xl">
              Layanan Unggulan Kami
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-600">
            Setiap layanan dirancang untuk membantu bisnis Anda tampil lebih
            profesional dan memiliki visual yang berkesan.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.number}
              className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-7 flex items-center justify-between">
                <span className="text-4xl font-bold text-[#B8C9DC]">
                  {service.number}
                </span>
                <span className="rounded-full bg-[#EAF0F7] px-4 py-2 text-xs font-semibold text-[#6686AC]">
                  {service.subtitle}
                </span>
              </div>

              <h3 className="text-2xl font-bold">{service.title}</h3>
              <p className="mt-4 leading-7 text-slate-600">
                {service.description}
              </p>

              <div className="my-7 border-t border-slate-100 pt-6">
                <p className="mb-4 text-sm font-bold">Yang termasuk:</p>
                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm text-slate-600">
                      <span className="font-bold text-[#6686AC]">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/harga"
                className="inline-flex items-center gap-2 font-semibold text-[#6686AC] hover:text-[#142B4A]"
              >
                Lihat pilihan paket <span>→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#142B4A] px-6 py-20 text-center text-white">
        <p className="text-sm font-bold tracking-[0.25em] text-[#B8C9DC]">
          LET'S CREATE TOGETHER
        </p>
        <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-bold md:text-4xl">
          Punya Ide Kreatif untuk Bisnis Anda?
        </h2>
        <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-300">
          Temukan paket yang sesuai dengan kebutuhan dan anggaran bisnis Anda.
        </p>
        <Link
          href="/harga"
          className="mt-8 inline-flex rounded-full bg-white px-8 py-4 font-bold text-[#142B4A] hover:bg-[#EAF0F7]"
        >
          Lihat Harga Paket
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
