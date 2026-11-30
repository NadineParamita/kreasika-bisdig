"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function PemesananContent() {
  const searchParams = useSearchParams();
  const paket = searchParams.get("paket");

  return (
    <main className="min-h-screen bg-[#F1F5FA] p-8">
      <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow">
        <h1 className="text-2xl font-bold text-[#142B4A]">
          Formulir Pemesanan
        </h1>
        <p className="mt-4 text-gray-600">
          Paket yang kamu pilih:
        </p>
        <p className="mt-2 font-bold text-[#6686AC]">
          {paket || "Belum memilih paket"}
        </p>
      </div>
    </main>
  );
}

export default function PemesananPage() {
  return (
    <Suspense fallback={<p className="p-8">Memuat...</p>}>
      <PemesananContent />
    </Suspense>
  );
}