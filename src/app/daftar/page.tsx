
"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

type Role = "pelanggan" | "mitra";

type Account = {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: Role;
};

export default function DaftarPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState<Role>("pelanggan");
  const [error, setError] = useState("");

  function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (password.length < 6) {
      setError("Password minimal 6 karakter.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Konfirmasi password tidak cocok.");
      return;
    }

    const accounts: Account[] = JSON.parse(
      localStorage.getItem("kreasika_accounts") || "[]"
    );

    const exists = accounts.some(
      (account) => account.email.toLowerCase() === email.toLowerCase()
    );

    if (exists) {
      setError("Email sudah terdaftar. Silakan login.");
      return;
    }

    const newAccount: Account = {
      name,
      email,
      phone,
      password,
      role,
    };

    localStorage.setItem(
      "kreasika_accounts",
      JSON.stringify([...accounts, newAccount])
    );

    alert("Pendaftaran berhasil! Silakan login.");
    router.push("/login");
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
              Mulai perjalanan kreatifmu bersama Kreasika.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-blue-100">
              Temukan layanan kreatif atau bergabung sebagai mitra untuk
              mengembangkan karya dan kemampuanmu.
            </p>
          </div>
          <p className="text-xs text-blue-200">© 2026 Kreasika</p>
        </div>

        <div className="p-7 sm:p-10">
          <Link href="/" className="text-sm text-slate-500 hover:text-[#142B4A]">
            ← Kembali ke Beranda
          </Link>

          <h1 className="mt-8 text-3xl font-bold text-[#142B4A]">
            Buat Akun
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Daftar untuk mulai menggunakan layanan Kreasika.
          </p>

          <form onSubmit={handleRegister} className="mt-7 space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Daftar sebagai
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole("pelanggan")}
                  className={`rounded-xl border p-3 text-sm font-semibold ${
                    role === "pelanggan"
                      ? "border-[#142B4A] bg-[#EAF0F7] text-[#142B4A]"
                      : "border-slate-200 text-slate-500"
                  }`}
                >
                  Pelanggan
                </button>
                <button
                  type="button"
                  onClick={() => setRole("mitra")}
                  className={`rounded-xl border p-3 text-sm font-semibold ${
                    role === "mitra"
                      ? "border-[#142B4A] bg-[#EAF0F7] text-[#142B4A]"
                      : "border-slate-200 text-slate-500"
                  }`}
                >
                  Mitra Kreatif
                </button>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Nama lengkap
              </label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Masukkan nama lengkap"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#6686AC]"
              />
            </div>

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
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#6686AC]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Nomor HP
              </label>
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="08xxxxxxxxxx"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#6686AC]"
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
                placeholder="Minimal 6 karakter"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#6686AC]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Konfirmasi password
              </label>
              <input
                required
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Ulangi password"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#6686AC]"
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
              Daftar Sekarang
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            Sudah punya akun?{" "}
            <Link href="/login" className="font-semibold text-[#6686AC]">
              Masuk
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
