
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Order = {
  id?: string | number;
  nama?: string;
  customer?: string;
  customerName?: string;
  layanan?: string;
  service?: string;
  status?: string;
  tanggal?: string;
};

const menu = [
  { label: "Dashboard", href: "/admin/dashboard", icon: "▦" },
  { label: "Kelola Layanan", href: "/admin/layanan", icon: "◇" },
  { label: "Kelola Mitra", href: "/admin/mitra", icon: "♧" },
  { label: "Kelola Pesanan", href: "/admin/pesanan", icon: "▤" },
];

export default function AdminDashboard() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const loadOrders = () => {
      try {
        const saved = localStorage.getItem("kreasika_orders");
        const parsed = saved ? JSON.parse(saved) : [];
        setOrders(Array.isArray(parsed) ? parsed : []);
      } catch {
        setOrders([]);
      }
    };

    loadOrders();
    window.addEventListener("storage", loadOrders);

    return () => window.removeEventListener("storage", loadOrders);
  }, []);

  const waitingOrders = orders.filter(
    (order) =>
      order.status?.toLowerCase() === "menunggu konfirmasi"
  );

  const stats = [
    {
      title: "Total Pesanan",
      value: orders.length,
      description: "Seluruh pesanan masuk",
      icon: "▤",
    },
    {
      title: "Menunggu Konfirmasi",
      value: waitingOrders.length,
      description: "Perlu ditindaklanjuti",
      icon: "◷",
    },
    {
      title: "Pesanan Diproses",
      value: orders.filter(
        (order) => order.status?.toLowerCase() === "diproses"
      ).length,
      description: "Sedang dikerjakan",
      icon: "◈",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F1F5FA] md:flex">
      {/* SIDEBAR */}
      <aside className="w-full bg-[#142B4A] p-6 text-white md:min-h-screen md:w-64">
        <div className="mb-10">
          <h1 className="text-2xl font-bold tracking-wide">KREASIKA</h1>
          <p className="mt-1 text-xs tracking-widest text-blue-200">
            ADMIN PANEL
          </p>
        </div>

        <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-blue-200">
          Menu Utama
        </p>

        <nav className="space-y-2">
          {menu.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                item.href === "/admin/dashboard"
                  ? "bg-white text-[#142B4A] font-semibold"
                  : "text-blue-100 hover:bg-white/10"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-12 border-t border-white/20 pt-6">
          <Link
            href="/"
            className="block rounded-xl px-4 py-3 text-blue-100 transition hover:bg-white/10"
          >
            ← Kembali ke Website
          </Link>
          <Link
            href="/login"
            className="mt-2 block rounded-xl px-4 py-3 text-blue-100 transition hover:bg-white/10"
          >
            Keluar
          </Link>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="min-w-0 flex-1 p-5 md:p-9">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">KREASIKA / ADMIN</p>
            <h2 className="mt-2 text-3xl font-bold text-[#142B4A]">
              Dashboard
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Selamat datang di panel pengelolaan Kreasika.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
            <p className="text-xs text-slate-500">Status Sistem</p>
            <p className="mt-1 text-sm font-semibold text-green-600">
              ● Aktif
            </p>
          </div>
        </header>

        {/* STATISTIK */}
        <section className="mb-9">
          <h3 className="mb-4 text-lg font-bold text-[#142B4A]">
            Ringkasan Aktivitas
          </h3>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.title}
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    {stat.title}
                  </p>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF0F7] text-xl text-[#6686AC]">
                    {stat.icon}
                  </span>
                </div>
                <p className="mt-5 text-3xl font-bold text-[#142B4A]">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* MENU PENGELOLAAN */}
        <section className="mb-9">
          <h3 className="mb-4 text-lg font-bold text-[#142B4A]">
            Pengelolaan Website
          </h3>

          <div className="grid gap-4 md:grid-cols-3">
            <Link
              href="/admin/layanan"
              className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <span className="text-2xl text-[#6686AC]">◇</span>
              <h4 className="mt-4 font-bold text-[#142B4A]">
                Kelola Layanan
              </h4>
              <p className="mt-2 text-sm text-slate-500">
                Atur informasi dan layanan kreatif Kreasika.
              </p>
              <p className="mt-5 text-sm font-semibold text-[#6686AC]">
                Buka halaman →
              </p>
            </Link>

            <Link
              href="/admin/mitra"
              className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <span className="text-2xl text-[#6686AC]">♧</span>
              <h4 className="mt-4 font-bold text-[#142B4A]">
                Kelola Mitra
              </h4>
              <p className="mt-2 text-sm text-slate-500">
                Lihat dan kelola data mitra kreatif.
              </p>
              <p className="mt-5 text-sm font-semibold text-[#6686AC]">
                Buka halaman →
              </p>
            </Link>

            <Link
              href="/admin/pesanan"
              className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <span className="text-2xl text-[#6686AC]">▤</span>
              <h4 className="mt-4 font-bold text-[#142B4A]">
                Kelola Pesanan
              </h4>
              <p className="mt-2 text-sm text-slate-500">
                Pantau pesanan dan tindak lanjuti statusnya.
              </p>
              <p className="mt-5 text-sm font-semibold text-[#6686AC]">
                Buka halaman →
              </p>
            </Link>
          </div>
        </section>

        {/* PESANAN TERBARU */}
        <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-6">
            <div>
              <h3 className="font-bold text-[#142B4A]">
                Pesanan Terbaru
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Data pesanan yang tersimpan pada perangkat ini
              </p>
            </div>

            <Link
              href="/admin/pesanan"
              className="text-sm font-semibold text-[#6686AC] hover:underline"
            >
              Lihat semua →
            </Link>
          </div>

          {orders.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-3xl">▤</p>
              <p className="mt-3 font-semibold text-[#142B4A]">
                Belum ada pesanan
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Pesanan pelanggan akan muncul di bagian ini.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {orders.slice(-5).reverse().map((order, index) => (
                <div
                  key={order.id ?? index}
                  className="flex flex-wrap items-center justify-between gap-3 px-6 py-4"
                >
                  <div>
                    <p className="font-semibold text-[#142B4A]">
                      {order.customerName || order.nama || order.customer || "Pelanggan"}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {order.service || order.layanan || "Layanan Kreasika"}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#EAF0F7] px-3 py-1 text-xs font-medium text-[#6686AC]">
                    {order.status || "Belum ada status"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        <footer className="mt-8 text-center text-xs text-slate-400">
          © 2026 Kreasika Admin Panel
        </footer>
      </main>
    </div>
  );
}
