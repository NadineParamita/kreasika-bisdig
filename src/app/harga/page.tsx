"use client";

import Link from "next/link";
import { packages } from "../data/services";
import { useState } from "react";

const descriptions = {
  starter: {
    subtitle: "Mulai bangun identitas visual bisnismu.",
    description:
      "Pilihan praktis untuk UMKM yang baru memulai dan membutuhkan foto produk berkualitas.",
    highlight: "Solusi awal untuk bisnis pemula",
  },
  "naik-kelas": {
    subtitle: "Buat brand tampil lebih menarik.",
    description:
      "Kombinasi fotografi dan video pendek untuk bisnis yang ingin mengembangkan konten promosi.",
    highlight: "Foto produk sekaligus video promosi",
  },
  ultimate: {
    subtitle: "Bangun identitas brand lebih menyeluruh.",
    description:
      "Pilihan untuk bisnis yang membutuhkan lebih banyak materi visual, video promosi, dan konsultasi brand.",
    highlight: "Paket visual paling lengkap",
  },
};

export default function HargaPage() {
  const [selectedPackage, setSelectedPackage] = useState("");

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
            <Link href="/harga" className="font-bold text-[#6686AC]">Harga</Link>
            <Link href="/portofolio" className="hover:text-[#6686AC]">Portofolio</Link>
          </div>

          <Link
            href="/login"
            className="rounded-full bg-[#142B4A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#24466F]"
          >
            Masuk
          </Link>
        </div>
      </nav>

      <section className="mx-auto max-w-7xl px-6 pb-12 pt-20 text-center">
        <p className="mb-4 text-sm font-bold tracking-[0.25em] text-[#6686AC]">
          OUR PRICING
        </p>
        <h1 className="mx-auto max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
          Investasi Kreatif untuk Brand yang Lebih Menarik.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-600">
          Pilih paket layanan sesuai kebutuhan dan anggaran bisnismu.
          Setiap paket memiliki fasilitas berbeda untuk mendukung kebutuhan
          visual dan promosi brand.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid items-stretch gap-7 lg:grid-cols-3">
          {packages.map((item) => {
            const description = descriptions[item.id as keyof typeof descriptions];
            const isSelected = selectedPackage === item.id;

            return (
              <article
                key={item.id}
                className={`relative flex flex-col rounded-2xl border bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${
                  item.popular
                    ? "border-[#6686AC] ring-2 ring-[#6686AC]"
                    : "border-slate-200"
                }`}
              >
                {item.popular && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#142B4A] px-5 py-2 text-xs font-bold text-white">
                    PALING POPULER
                  </span>
                )}

                <div className="mb-6">
                  <p className="text-xs font-bold tracking-widest text-[#6686AC]">
                    {item.id === "starter"
                      ? "01 / STARTER"
                      : item.id === "naik-kelas"
                      ? "02 / GROWTH"
                      : "03 / PREMIUM"}
                  </p>

                  <h2 className="mt-4 text-2xl font-bold">
                    {item.name}
                  </h2>

                  <p className="mt-3 min-h-12 text-sm leading-6 text-slate-600">
                    {description.subtitle}
                  </p>
                </div>

                <div className="rounded-xl bg-[#F1F5FA] p-5">
                  <p className="text-xs font-medium text-slate-500">
                    Harga paket
                  </p>
                  <p className="mt-1 text-3xl font-bold text-[#142B4A]">
                    Rp{item.price.toLocaleString("id-ID")}
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    Harga sesuai fasilitas yang tercantum
                  </p>
                </div>

                <p className="mt-6 text-sm leading-7 text-slate-600">
                  {description.description}
                </p>

                <div className="my-6 border-t border-slate-200" />

                <h3 className="mb-4 font-bold">Fasilitas yang didapat:</h3>

                <ul className="flex-1 space-y-4">
                  {item.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAF0F7] text-xs font-bold text-[#6686AC]">
                        ✓
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 rounded-lg border-l-4 border-[#6686AC] bg-[#F1F5FA] p-4">
                  <p className="text-xs font-bold text-[#142B4A]">
                    KEUNGGULAN PAKET
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    {description.highlight}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedPackage(item.id)}
                  className={`mt-7 w-full rounded-xl py-3.5 font-semibold transition ${
                    isSelected
                      ? "bg-[#6686AC] text-white"
                      : "bg-[#142B4A] text-white hover:bg-[#24466F]"
                  }`}
                >
                  {isSelected ? "Paket Dipilih ✓" : "Pilih Paket"}
                </button>

                {isSelected && (
                  <Link
                    href={`/pemesanan?paket=${item.id}`}
                    className="mt-3 block w-full rounded-xl border border-[#142B4A] py-3.5 text-center font-semibold text-[#142B4A] hover:bg-[#F1F5FA]"
                  >
                    Lanjutkan Pemesanan →
                  </Link>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="rounded-2xl bg-white p-7 shadow-sm md:p-10">
          <p className="text-sm font-bold tracking-[0.2em] text-[#6686AC]">
            PACKAGE COMPARISON
          </p>
          <h2 className="mt-3 text-3xl font-bold">
            Bandingkan Fasilitas Paket
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
            Lihat perbedaan fasilitas agar lebih mudah menentukan paket
            yang sesuai dengan kebutuhan bisnismu.
          </p>

          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[650px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F1F5FA]">
                  <th className="p-4">Fasilitas</th>
                  <th className="p-4">Starter</th>
                  <th className="p-4">Naik Kelas</th>
                  <th className="p-4">Ultimate</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Foto produk", "5 foto", "12 foto", "25 foto"],
                  ["Video promosi", "-", "1 video", "3 video"],
                  ["Background polos", "✓", "-", "-"],
                  ["Basic retouch", "✓", "-", "-"],
                  ["Properti studio & lighting", "-", "✓", "-"],
                  ["Script hook", "-", "✓", "-"],
                  ["Revisi", "1x ringan", "2x", "Tidak disebutkan"],
                  ["Model lokal", "-", "-", "✓"],
                  ["Konsultasi brand", "-", "-", "✓"],
                  ["Prioritas pengerjaan", "-", "-", "✓"],
                ].map((row) => (
                  <tr key={row[0]} className="border-b border-slate-100">
                    {row.map((cell, index) => (
                      <td
                        key={index}
                        className={`p-4 ${
                          index === 0
                            ? "font-semibold text-[#142B4A]"
                            : "text-slate-600"
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs leading-6 text-slate-500">
            Tanda "-" menunjukkan fasilitas tersebut tidak tercantum dalam
            paket. Detail pengerjaan dapat dikonfirmasi saat pemesanan.
          </p>
        </div>
      </section>

      <section className="bg-[#142B4A] px-6 py-20 text-center text-white">
        <p className="text-sm font-bold tracking-[0.25em] text-[#B8C9DC]">
          READY TO GET STARTED?
        </p>
        <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-bold md:text-4xl">
          Temukan Paket yang Tepat untuk Bisnismu.
        </h2>
        <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-300">
          Pilih kebutuhan kreatifmu dan mulai wujudkan visual brand yang
          lebih menarik bersama Kreasika.
        </p>
        <Link
          href="/layanan"
          className="mt-8 inline-flex rounded-full bg-white px-8 py-4 font-bold text-[#142B4A] hover:bg-[#EAF0F7]"
        >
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


