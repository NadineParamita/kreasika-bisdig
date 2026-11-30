
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

type Account = {
  name: string;
  email: string;
  phone?: string;
  password: string;
  role: "pelanggan" | "mitra";
};

const demoAccounts: Account[] = [
  {
    name: "Demo Pelanggan",
    email: "pelanggan@kreasika.com",
    password: "pelanggan123",
    role: "pelanggan",
  },
  {
    name: "Demo Mitra",
    email: "mitra@kreasika.com",
    password: "mitra123",
    role: "mitra",
  },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const savedAccounts: Account[] = JSON.parse(
      localStorage.getItem("kreasika_accounts") || "[]"
    );

    const accounts = [...demoAccounts, ...savedAccounts];

    const account = accounts.find(
      (item) =>
        item.email.toLowerCase() === email.toLowerCase() &&
        item.password === password
    );

    if (!account) {
      setError("Email atau password tidak sesuai.");
      return;
    }

    localStorage.setItem(
      "kreasika_session",
      JSON.stringify({
        name: account.name,
        email: account.email,
        role: account.role,
      })
    );

    router.push(
      account.role === "mitra" ? "/mitra/dashboard" : "/dashboard"
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F1F5FA] px-5 py-12">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">
        <div className="hidden flex-col justify-between bg-[#142B4A] p-12 text-white md:flex">
          <div>
            <Link href="/" className="text-3xl font-bold tracking-widest">
              KREASIKA
            </Link>
            <p className="mt-3 text-sm text-blue-200">
              Make Your Brand More Meaningful.
            </p>
          </div>
          <div>
            <p className="text-3xl font-bold leading-snug">
              Selamat datang kembali di Kreasika.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-blue-100">
              Masuk untuk melanjutkan perjalanan kreatifmu bersama kami.
            </p>
          </div>
          <p className="text-xs text-blue-200">© 2026 Kreasika</p>
        </div>

        <div className="p-7 sm:p-12">
          <Link href="/" className="text-sm text-slate-500 hover:text-[#142B4A]">
            ← Kembali ke Beranda
          </Link>

          <h1 className="mt-12 text-3xl font-bold text-[#142B4A]">
            Selamat Datang!
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Masuk ke akun Kreasika untuk melanjutkan.
          </p>

          <form onSubmit={handleLogin} className="mt-9 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Email
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className="w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-[#6686AC]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Password
              </label>
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                className="w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm outline-none focus:border-[#6686AC]"
              />
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-[#142B4A] py-3.5 font-semibold text-white transition hover:bg-[#6686AC]"
            >
              Masuk
            </button>
          </form>

          <div className="mt-8 rounded-xl bg-[#F1F5FA] p-4">
            <p className="text-xs font-bold text-[#142B4A]">
              AKUN DEMO
            </p>
            <p className="mt-2 text-xs text-slate-600">
              Pelanggan: pelanggan@kreasika.com
            </p>
            <p className="text-xs text-slate-600">
              Password: pelanggan123
            </p>
            <div className="my-2 border-t border-slate-200" />
            <p className="text-xs text-slate-600">
              Mitra: mitra@kreasika.com
            </p>
            <p className="text-xs text-slate-600">
              Password: mitra123
            </p>
          </div>

          <p className="mt-7 text-center text-sm text-slate-500">
            Belum punya akun?{" "}
            <Link href="/daftar" className="font-semibold text-[#6686AC]">
              Daftar sekarang
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
