"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Leaf,
  Loader2,
  LockKeyhole,
  LogIn,
  Sparkles,
  Sprout,
  User,
  UserPlus,
  Wheat,
} from "lucide-react";

type User = {
  id: string;
  fullname: string;
  username: string;
  email: string;
  password: string;
  createdAt: string;
};

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);

  useEffect(() => {
    const isAuthenticated =
      sessionStorage.getItem("isAuthenticated") === "true";

    if (isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [router]);

  function handleLogin(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (!username.trim()) {
      setError("Username harus diisi");
      return;
    }

    if (!password) {
      setError("Password harus diisi");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const users: User[] = JSON.parse(localStorage.getItem("users") || "[]");

      const user = users.find(
        (item) =>
          item.username === username.trim() && item.password === password
      );

      if (!user) {
        setLoading(false);
        setError("Username atau password salah");
        return;
      }

      sessionStorage.setItem("isAuthenticated", "true");
      sessionStorage.setItem("username", user.username);
      sessionStorage.setItem("fullname", user.fullname);
      sessionStorage.setItem("email", user.email);

      router.replace("/dashboard");
    }, 500);
  }

  function handleDemoLogin() {
    setDemoLoading(true);

    setTimeout(() => {
      sessionStorage.setItem("isAuthenticated", "true");
      sessionStorage.setItem("username", "demo");
      sessionStorage.setItem("fullname", "Demo User");
      sessionStorage.setItem("email", "demo@tanipredict.local");

      router.replace("/dashboard");
    }, 400);
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f4f0df] px-4 py-20 text-[#172412] sm:py-10">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,#c7f36a_0,transparent_32%),radial-gradient(circle_at_75%_15%,#7ec850_0,transparent_24%),linear-gradient(135deg,#f4f0df_0%,#e9dfbd_48%,#d4e8a2_100%)]" />

      <Link
        href="/"
        className="absolute left-4 top-4 z-20 inline-flex items-center gap-2 rounded-full border-4 border-[#172412] bg-white px-4 py-3 text-xs font-black shadow-[4px_4px_0_#172412] transition hover:-translate-y-1 hover:shadow-[6px_6px_0_#172412] sm:left-6 sm:top-6 sm:px-5 sm:text-sm"
      >
        <ArrowLeft className="h-4 w-4" />
        <span className="hidden sm:inline">Kembali ke Landing Page</span>
        <span className="sm:hidden">Kembali</span>
      </Link>

      <div className="absolute left-6 top-24 hidden h-24 w-24 rounded-full border-4 border-[#172412] bg-[#d5ff5f] shadow-[7px_7px_0_#172412] lg:block" />
      <div className="absolute bottom-10 right-8 hidden h-28 w-28 rotate-12 rounded-[2rem] border-4 border-[#172412] bg-[#ffcc4d] shadow-[7px_7px_0_#172412] lg:block" />

      <section className="w-full max-w-[520px]">
        <div className="relative">
          <div className="absolute -left-3 -top-3 h-full w-full rounded-[2rem] border-4 border-[#172412] bg-[#b8f34f] sm:-left-5 sm:-top-5 sm:rounded-[2.5rem]" />

          <div className="relative rounded-[2rem] border-4 border-[#172412] bg-[#fffdf3] p-5 shadow-[10px_10px_0_#172412] sm:rounded-[2.5rem] sm:p-8">
            <div className="mb-6 flex items-center justify-between gap-4 rounded-[1.5rem] border-4 border-[#172412] bg-[#ecffd1] p-4 sm:p-5">
              <div>
                <p className="text-xs font-black uppercase text-[#607054] sm:text-sm">
                  Login
                </p>
                <h1 className="text-3xl font-black tracking-[-0.04em] sm:text-5xl">
                  Masuk
                </h1>
              </div>

              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-4 border-[#172412] bg-[#ffcc4d] sm:h-16 sm:w-16">
                <Wheat className="h-7 w-7 sm:h-8 sm:w-8" />
              </div>
            </div>

            <div className="mb-6 flex items-center gap-3 rounded-2xl border-4 border-[#172412] bg-[#f4f0df] p-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-4 border-[#172412] bg-[#b8f34f]">
                <Sprout className="h-5 w-5" />
              </div>

              <div>
                <p className="font-black">TaniPredict</p>
                <p className="text-sm font-bold text-[#607054]">
                  Masuk untuk mulai analisis tanaman.
                </p>
              </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-black uppercase text-[#607054]">
                  Username
                </label>

                <div className="flex items-center gap-3 rounded-2xl border-4 border-[#172412] bg-[#f4f0df] px-4 py-3 shadow-[4px_4px_0_#172412]">
                  <User className="h-5 w-5 shrink-0 text-[#607054]" />
                  <input
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Masukkan username"
                    className="w-full bg-transparent text-base font-black outline-none placeholder:text-[#7a866d]"
                    autoComplete="username"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-black uppercase text-[#607054]">
                  Password
                </label>

                <div className="flex items-center gap-3 rounded-2xl border-4 border-[#172412] bg-[#f4f0df] px-4 py-3 shadow-[4px_4px_0_#172412]">
                  <LockKeyhole className="h-5 w-5 shrink-0 text-[#607054]" />

                  <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type={showPassword ? "text" : "password"}
                    placeholder="Masukkan password"
                    className="w-full bg-transparent text-base font-black outline-none placeholder:text-[#7a866d]"
                    autoComplete="current-password"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border-4 border-[#172412] bg-white transition hover:-translate-y-0.5"
                    aria-label={
                      showPassword
                        ? "Sembunyikan password"
                        : "Tampilkan password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <div className="rounded-2xl border-4 border-[#172412] bg-[#ffcc4d] p-4 font-black shadow-[4px_4px_0_#172412]">
                  {error}
                </div>
              )}

              <button
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border-4 border-[#172412] bg-[#172412] px-6 py-4 font-black text-white shadow-[6px_6px_0_#7aa63b] transition hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                type="submit"
                disabled={loading || demoLoading}
              >
                {loading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Memproses...
                  </>
                ) : (
                  <>
                    <LogIn className="h-5 w-5" />
                    Masuk
                    <ArrowRight className="h-5 w-5" />
                  </>
                )}
              </button>

              <button
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border-4 border-[#172412] bg-[#d5ff5f] px-6 py-4 font-black text-[#172412] shadow-[6px_6px_0_#172412] transition hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                type="button"
                onClick={handleDemoLogin}
                disabled={loading || demoLoading}
              >
                {demoLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Membuka demo...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5" />
                    Masuk Demo
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 rounded-2xl border-4 border-[#172412] bg-[#10240f] p-5 text-white">
              <div className="mb-2 flex items-center gap-2">
                <Leaf className="h-5 w-5" />
                <p className="font-black">Belum punya akun?</p>
              </div>

              <p className="text-sm font-semibold leading-6 text-white/75">
                Daftar akun baru untuk mulai menggunakan fitur prediksi tanaman.
              </p>

             <Link
  href="/signup"
  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl border-4 border-white bg-white px-5 py-3 font-black text-[#172412] shadow-[4px_4px_0_#ffffff] transition hover:-translate-y-1"
>
  <UserPlus className="h-5 w-5 text-[#172412]" />
  <span className="text-[#172412]">Daftar Sekarang</span>
</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}