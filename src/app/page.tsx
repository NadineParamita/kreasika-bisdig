
import Link from "next/link";

const services = [
  {
    number: "01",
    title: "Fotografi Produk",
    description:
      "Foto produk profesional dengan pencahayaan dan komposisi yang menarik.",
    tag: "Product Photography",
  },
  {
    number: "02",
    title: "Video Promosi",
    description:
      "Konten video kreatif untuk memperkenalkan produk dan meningkatkan daya tarik brand.",
    tag: "Video Production",
  },
  {
    number: "03",
    title: "Desain Konten",
    description:
      "Desain visual yang konsisten untuk kebutuhan media sosial dan promosi bisnis.",
    tag: "Creative Design",
  },
  {
    number: "04",
    title: "Editing & Konsultasi",
    description:
      "Penyuntingan konten dan konsultasi kreatif untuk mengembangkan identitas brand.",
    tag: "Creative Support",
  },
];

const packages = [
  {
    name: "Starter UMKM",
    price: "Rp50.000",
    description: "Untuk bisnis yang baru memulai.",
    features: ["5 foto produk", "Background polos", "Basic retouch"],
  },
  {
    name: "Naik Kelas",
    price: "Rp100.000",
    description: "Untuk brand yang ingin berkembang.",
    features: ["12 foto produk", "1 video promosi", "2x revisi"],
    popular: true,
  },
  {
    name: "Ultimate Brand",
    price: "Rp150.000",
    description: "Untuk kebutuhan konten lebih lengkap.",
    features: ["25 foto produk", "3 video promosi", "Konsultasi brand"],
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-[#142B4A]">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-black tracking-tight">
            KREASI<span className="text-[#6686AC]">KA.</span>
          </Link>

          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <Link href="/" className="text-[#142B4A]">
              Beranda
            </Link>
            <Link href="/layanan" className="transition hover:text-[#6686AC]">
              Layanan
            </Link>
            <Link href="/harga" className="transition hover:text-[#6686AC]">
              Harga
            </Link>
            <Link href="/portofolio" className="transition hover:text-[#6686AC]">
              Portofolio
            </Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/login"
              className="rounded-full border border-[#142B4A] px-4 py-2.5 text-xs font-semibold text-[#142B4A] transition hover:bg-[#EAF0F7] sm:px-5 sm:text-sm"
            >
              Masuk
            </Link>

            <Link
              href="/daftar"
              className="rounded-full bg-[#142B4A] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#24466F] sm:px-5 sm:text-sm"
            >
              Daftar
            </Link>

            <Link
              href="/admin/dashboard"
              className="hidden rounded-full bg-[#6686AC] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#142B4A] lg:inline-block"
            >
              Login Admin
            </Link>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section className="overflow-hidden bg-[#F1F5FA]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className="mb-6 inline-block rounded-full border border-[#C9D7E8] bg-white px-4 py-2 text-xs font-bold tracking-widest text-[#6686AC]">
              CREATIVE SERVICE MARKETPLACE
            </p>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
              Make Your Brand
              <span className="block text-[#6686AC]">More Meaningful.</span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-slate-600">
              Wujudkan identitas visual bisnis yang lebih menarik melalui
              layanan foto produk, video promosi, desain konten, dan solusi
              kreatif lainnya bersama Kreasika.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/layanan"
                className="rounded-xl bg-[#142B4A] px-7 py-4 font-semibold text-white transition hover:-translate-y-1 hover:bg-[#24466F]"
              >
                Jelajahi Layanan
              </Link>
              <Link
                href="/harga"
                className="rounded-xl border border-[#142B4A] bg-white px-7 py-4 font-semibold text-[#142B4A] transition hover:bg-[#EAF0F7]"
              >
                Lihat Harga
              </Link>
            </div>

            <div className="mt-12 flex gap-10 border-t border-slate-200 pt-7">
              <div>
                <p className="text-2xl font-extrabold">Creative</p>
                <p className="mt-1 text-xs text-slate-500">Ide tanpa batas</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold">Quality</p>
                <p className="mt-1 text-xs text-slate-500">Hasil berkualitas</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold">Growth</p>
                <p className="mt-1 text-xs text-slate-500">Bisnis berkembang</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full bg-[#D8E4F2] blur-2xl" />
            <div className="relative rounded-[2rem] bg-[#142B4A] p-5 shadow-2xl md:p-8">
              <div className="rounded-2xl bg-[#EAF0F7] p-6 md:p-8">
                <p className="text-xs font-bold tracking-[0.25em] text-[#6686AC]">
                  YOUR BRAND, OUR CREATIVITY
                </p>
                <div className="mt-8 flex h-56 items-center justify-center rounded-2xl bg-gradient-to-br from-[#B9CDE3] via-[#EAF0F7] to-[#6686AC]">
                  <div className="text-center">
                    <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-white/80 shadow-xl">
                      <span className="text-5xl font-black text-[#142B4A]">
                        K.
                      </span>
                    </div>
                    <p className="mt-5 text-lg font-bold text-[#142B4A]">
                      Create Something Great
                    </p>
                  </div>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-[#142B4A]">Kreasika Studio</p>
                    <p className="text-xs text-slate-500">
                      Creative Partner for Business
                    </p>
                  </div>
                  <span className="rounded-full bg-[#142B4A] px-4 py-2 text-xs font-semibold text-white">
                    Explore
                  </span>
                </div>
              </div>
              <p className="mt-5 text-center text-sm tracking-widest text-white/70">
                IDEAS INTO VISUAL EXPERIENCES
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LAYANAN */}
      <section id="layanan" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-sm font-bold tracking-widest text-[#6686AC]">
              WHAT WE OFFER
            </p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
              Solusi Kreatif untuk Bisnis
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-slate-500">
              Berbagai layanan untuk membantu bisnis tampil lebih profesional
              dan menarik perhatian pelanggan.
            </p>
          </div>
          <Link
            href="/layanan"
            className="font-bold text-[#6686AC] hover:text-[#142B4A]"
          >
            Lihat semua layanan →
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Link
              href="/layanan"
              key={service.number}
              className="group rounded-2xl border border-slate-200 p-7 transition hover:-translate-y-2 hover:border-[#9BB2CE] hover:shadow-xl"
            >
              <p className="text-sm font-bold text-[#6686AC]">
                {service.number}
              </p>
              <div className="my-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF0F7] text-xl font-black text-[#142B4A] transition group-hover:bg-[#142B4A] group-hover:text-white">
                {service.number}
              </div>
              <p className="text-xs font-semibold tracking-wide text-[#6686AC]">
                {service.tag}
              </p>
              <h3 className="mt-3 text-xl font-bold">{service.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-500">
                {service.description}
              </p>
              <p className="mt-6 text-sm font-bold text-[#142B4A]">
                Pelajari layanan →
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* PAKET HARGA */}
      <section className="bg-[#F1F5FA] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-bold tracking-widest text-[#6686AC]">
              OUR PACKAGES
            </p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
              Pilih Paket yang Tepat
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-500">
              Mulai kembangkan visual bisnis dengan pilihan paket kreatif
              yang menyesuaikan kebutuhan dan anggaran Anda.
            </p>
          </div>

          <div className="mt-14 grid items-stretch gap-6 md:grid-cols-3">
            {packages.map((item) => (
              <div
                key={item.name}
                className={`relative flex flex-col rounded-3xl bg-white p-8 shadow-sm ${
                  item.popular
                    ? "border-2 border-[#6686AC] shadow-xl md:-translate-y-3"
                    : "border border-slate-200"
                }`}
              >
                {item.popular && (
                  <span className="absolute -top-4 left-8 rounded-full bg-[#6686AC] px-5 py-2 text-xs font-bold text-white">
                    PALING POPULER
                  </span>
                )}
                <h3 className="text-xl font-bold">{item.name}</h3>
                <p className="mt-3 text-sm text-slate-500">
                  {item.description}
                </p>
                <p className="mt-7 text-3xl font-extrabold">{item.price}</p>
                <div className="my-7 h-px bg-slate-200" />
                <ul className="flex-1 space-y-4 text-sm text-slate-600">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <span className="font-bold text-[#6686AC]">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/harga"
                  className={`mt-9 rounded-xl px-5 py-4 text-center text-sm font-bold transition ${
                    item.popular
                      ? "bg-[#142B4A] text-white hover:bg-[#24466F]"
                      : "border border-[#142B4A] text-[#142B4A] hover:bg-[#EAF0F7]"
                  }`}
                >
                  Pilih Paket
                </Link>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-slate-500">
            Ingin melihat detail paket lainnya?{" "}
            <Link href="/harga" className="font-bold text-[#6686AC]">
              Lihat semua harga
            </Link>
          </p>
        </div>
      </section>

      {/* WHY KREASIKA */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2">
        <div>
          <p className="text-sm font-bold tracking-widest text-[#6686AC]">
            WHY KREASIKA?
          </p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight md:text-4xl">
            Bukan Sekadar Visual, Tetapi Cerita untuk Brand Anda.
          </h2>
          <p className="mt-5 leading-8 text-slate-500">
            Kami menghubungkan pelanggan dengan mitra kreatif untuk
            menghadirkan solusi visual yang sesuai dengan karakter dan
            kebutuhan setiap bisnis.
          </p>
          <Link
            href="/layanan"
            className="mt-8 inline-block rounded-xl bg-[#142B4A] px-7 py-4 font-bold text-white hover:bg-[#24466F]"
          >
            Kenali Layanan Kami
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-3xl bg-[#142B4A] p-7 text-white">
            <p className="text-3xl font-extrabold">01</p>
            <h3 className="mt-12 text-lg font-bold">Mudah</h3>
            <p className="mt-2 text-sm leading-6 text-white/70">
              Pilih layanan dan pesan dalam satu platform.
            </p>
          </div>
          <div className="mt-10 rounded-3xl bg-[#EAF0F7] p-7">
            <p className="text-3xl font-extrabold">02</p>
            <h3 className="mt-12 text-lg font-bold">Terhubung</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Terhubung dengan mitra kreatif.
            </p>
          </div>
          <div className="rounded-3xl bg-[#EAF0F7] p-7">
            <p className="text-3xl font-extrabold">03</p>
            <h3 className="mt-12 text-lg font-bold">Terarah</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Proses pesanan lebih terorganisir.
            </p>
          </div>
          <div className="mt-10 rounded-3xl bg-[#6686AC] p-7 text-white">
            <p className="text-3xl font-extrabold">04</p>
            <h3 className="mt-12 text-lg font-bold">Berkualitas</h3>
            <p className="mt-2 text-sm leading-6 text-white/80">
              Fokus pada hasil kreatif yang maksimal.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#142B4A] px-8 py-16 text-center text-white md:px-16">
          <p className="text-sm font-bold tracking-widest text-[#B9CDE3]">
            LET'S CREATE TOGETHER
          </p>
          <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-extrabold md:text-5xl">
            Saatnya Membuat Brand Anda Lebih Menonjol.
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-white/70">
            Temukan layanan kreatif yang tepat dan mulai wujudkan ide bisnis
            Anda bersama Kreasika.
          </p>
          <Link
            href="/harga"
            className="mt-9 inline-block rounded-xl bg-white px-8 py-4 font-bold text-[#142B4A] transition hover:bg-[#EAF0F7]"
          >
            Mulai Sekarang
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0D1F36] px-6 py-12 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
          <div>
            <p className="text-2xl font-black">
              KREASI<span className="text-[#9BB2CE]">KA.</span>
            </p>
            <p className="mt-4 max-w-sm text-sm leading-7 text-white/60">
              Creative service marketplace untuk membantu bisnis
              mengembangkan identitas visual yang lebih menarik.
            </p>
          </div>

          <div>
            <h3 className="font-bold">Navigasi</h3>
            <div className="mt-4 flex flex-col gap-3 text-sm text-white/60">
              <Link href="/" className="hover:text-white">
                Beranda
              </Link>
              <Link href="/layanan" className="hover:text-white">
                Layanan
              </Link>
              <Link href="/harga" className="hover:text-white">
                Harga Paket
              </Link>
              <Link href="/portofolio" className="hover:text-white">
                Portofolio
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-bold">Akun</h3>
            <div className="mt-4 flex flex-col gap-3 text-sm text-white/60">
              <Link href="/login" className="hover:text-white">
                Masuk
              </Link>
              <Link href="/daftar" className="hover:text-white">
                Daftar Pelanggan / Mitra
              </Link>
              <Link href="/admin/dashboard" className="hover:text-white">
                Login Admin
              </Link>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-center text-xs text-white/40">
          © 2026 Kreasika. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
