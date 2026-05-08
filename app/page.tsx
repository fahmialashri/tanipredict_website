import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  CloudSun,
  Leaf,
  LineChart,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
  Sprout,
  UserPlus,
  Wheat,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Sprout,
    title: "Prediksi Tanaman",
    desc: "Membantu pengguna mendapatkan perkiraan kondisi tanaman berdasarkan data yang dimasukkan.",
  },
  {
    icon: CloudSun,
    title: "Analisis Kondisi",
    desc: "Menampilkan hasil analisis dengan tampilan yang sederhana, rapi, dan mudah dipahami.",
  },
  {
    icon: LineChart,
    title: "Informasi Terarah",
    desc: "Memberikan gambaran hasil prediksi agar pengguna lebih mudah mengambil keputusan.",
  },
];

const benefits = [
  "Tampilan mudah digunakan oleh pengguna baru.",
  "Cocok untuk kebutuhan monitoring pertanian digital.",
  "Hasil prediksi ditampilkan secara ringkas dan jelas.",
];

const steps = [
  {
    title: "Masukkan Data",
    desc: "Pengguna mengisi data yang dibutuhkan melalui form yang tersedia.",
  },
  {
    title: "Proses Analisis",
    desc: "Sistem memproses data dan menghasilkan informasi prediksi.",
  },
  {
    title: "Lihat Hasil",
    desc: "Hasil ditampilkan secara jelas agar mudah dipahami pengguna.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f4f0df] text-[#172412]">
      <section className="relative isolate">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,#c7f36a_0,transparent_32%),radial-gradient(circle_at_75%_15%,#7ec850_0,transparent_24%),linear-gradient(135deg,#f4f0df_0%,#e9dfbd_48%,#d4e8a2_100%)]" />

        <div className="absolute left-8 top-28 hidden h-32 w-32 rounded-full border-4 border-[#172412] bg-[#d5ff5f] shadow-[8px_8px_0_#172412] lg:block" />
        <div className="absolute bottom-16 right-10 hidden h-24 w-24 rotate-12 rounded-3xl border-4 border-[#172412] bg-[#ffcc4d] shadow-[8px_8px_0_#172412] lg:block" />

        <header className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
          <Link href="/" className="flex items-center gap-3 !text-[#172412]">
            <div className="grid h-12 w-12 place-items-center rounded-2xl border-4 border-[#172412] bg-[#b8f34f] shadow-[5px_5px_0_#172412]">
              <Sprout className="h-6 w-6 text-[#172412]" />
            </div>

            <div>
              <p className="text-lg font-black tracking-tight !text-[#172412]">
                TaniPredict
              </p>
              <p className="text-xs font-bold !text-[#516344]">
                Smart Farming App
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-bold md:flex">
            <a href="#fitur" className="!text-[#172412] hover:underline">
              Fitur
            </a>
            <a href="#cara-kerja" className="!text-[#172412] hover:underline">
              Cara Kerja
            </a>
            <a href="#keunggulan" className="!text-[#172412] hover:underline">
              Keunggulan
            </a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-full border-4 border-[#172412] bg-white px-5 py-2 text-sm font-black !text-[#172412] shadow-[4px_4px_0_#172412] transition hover:-translate-y-1 hover:shadow-[6px_6px_0_#172412]"
            >
              <LockKeyhole className="h-4 w-4 text-[#172412]" />
              <span className="!text-[#172412]">Login</span>
            </Link>

            <Link
              href="/signup"
              className="inline-flex items-center gap-2 rounded-full border-4 border-[#172412] bg-[#172412] px-5 py-2 text-sm font-black !text-white shadow-[4px_4px_0_#7aa63b] transition hover:-translate-y-1 hover:shadow-[6px_6px_0_#7aa63b]"
            >
              <UserPlus className="h-4 w-4 text-white" />
              <span className="!text-white">Register</span>
            </Link>
          </div>
        </header>

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24 lg:pt-20">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border-4 border-[#172412] bg-[#fff7d1] px-4 py-2 text-sm font-black !text-[#172412] shadow-[4px_4px_0_#172412]">
              <Leaf className="h-4 w-4 text-[#172412]" />
              <span className="!text-[#172412]">
                Solusi Digital untuk Pertanian
              </span>
            </div>

            <h1 className="max-w-4xl text-5xl font-black leading-[0.95] tracking-[-0.05em] !text-[#172412] md:text-7xl lg:text-8xl">
              Prediksi Pertanian Lebih Mudah dan Modern.
            </h1>

            <p className="mt-7 max-w-2xl text-lg font-semibold leading-8 !text-[#3f5133] md:text-xl">
              TaniPredict membantu pengguna melakukan analisis dan prediksi
              pertanian dengan tampilan yang sederhana, informatif, dan mudah
              digunakan.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border-4 border-[#172412] bg-[#172412] px-7 py-4 text-base font-black !text-white shadow-[6px_6px_0_#7aa63b] transition hover:-translate-y-1 hover:shadow-[8px_8px_0_#7aa63b]"
              >
                <span className="!text-white">Daftar Sekarang</span>
                <ArrowRight className="h-5 w-5 text-white" />
              </Link>

              <Link
                href="/login"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border-4 border-[#172412] bg-white px-7 py-4 text-base font-black !text-[#172412] shadow-[6px_6px_0_#172412] transition hover:-translate-y-1 hover:shadow-[8px_8px_0_#172412]"
              >
                <span className="!text-[#172412]">Masuk Akun</span>
                <ChevronRight className="h-5 w-5 text-[#172412]" />
              </Link>
            </div>

            <div className="mt-10 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                ["Fokus", "Pertanian"],
                ["Tampilan", "Modern"],
                ["Sistem", "Mudah"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-2xl border-4 border-[#172412] bg-[#fffdf3] p-4 shadow-[4px_4px_0_#172412]"
                >
                  <p className="text-xs font-black uppercase !text-[#5b6c4e]">
                    {label}
                  </p>
                  <p className="mt-1 text-lg font-black !text-[#172412]">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-3 -top-3 h-full w-full rounded-[2rem] border-4 border-[#172412] bg-[#c4f45d] sm:-left-6 sm:-top-6" />

            <div className="relative rounded-[2rem] border-4 border-[#172412] bg-[#fffdf3] p-4 shadow-[10px_10px_0_#172412] sm:p-5 lg:shadow-[12px_12px_0_#172412]">
              <div className="mb-5 flex items-center justify-between rounded-2xl border-4 border-[#172412] bg-[#eaf8c8] p-4">
                <div>
                  <p className="text-xs font-black uppercase !text-[#657450]">
                    Dashboard
                  </p>
                  <h2 className="text-2xl font-black !text-[#172412]">
                    TaniPredict
                  </h2>
                </div>

                <div className="grid h-12 w-12 place-items-center rounded-2xl border-4 border-[#172412] bg-[#ffcc4d]">
                  <Wheat className="h-6 w-6 text-[#172412]" />
                </div>
              </div>

              <div className="grid gap-4">
                <div className="rounded-3xl border-4 border-[#172412] bg-white p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <p className="font-black !text-[#172412]">
                      Status Analisis
                    </p>
                    <span className="rounded-full bg-[#dcfce7] px-3 py-1 text-xs font-black !text-[#166534]">
                      Siap
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="mb-2 flex justify-between text-sm font-bold">
                        <span className="!text-[#172412]">Kualitas Data</span>
                        <span className="!text-[#172412]">92%</span>
                      </div>
                      <div className="h-4 rounded-full border-2 border-[#172412] bg-[#e5e7eb]">
                        <div className="h-full w-[92%] rounded-full bg-[#84cc16]" />
                      </div>
                    </div>

                    <div>
                      <div className="mb-2 flex justify-between text-sm font-bold">
                        <span className="!text-[#172412]">Potensi Hasil</span>
                        <span className="!text-[#172412]">87%</span>
                      </div>
                      <div className="h-4 rounded-full border-2 border-[#172412] bg-[#e5e7eb]">
                        <div className="h-full w-[87%] rounded-full bg-[#facc15]" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border-4 border-[#172412] bg-[#d9f99d] p-5">
                    <CloudSun className="mb-5 h-8 w-8 text-[#172412]" />
                    <p className="text-sm font-black !text-[#52643f]">
                      Kondisi
                    </p>
                    <p className="mt-1 text-3xl font-black !text-[#172412]">
                      Baik
                    </p>
                  </div>

                  <div className="rounded-3xl border-4 border-[#172412] bg-[#fde68a] p-5">
                    <BarChart3 className="mb-5 h-8 w-8 text-[#172412]" />
                    <p className="text-sm font-black !text-[#715c1a]">
                      Analisis
                    </p>
                    <p className="mt-1 text-3xl font-black !text-[#172412]">
                      Aktif
                    </p>
                  </div>
                </div>

                <div className="rounded-3xl border-4 border-[#172412] bg-[#10240f] p-5 !text-white">
                  <div className="mb-3 flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-white" />
                    <p className="font-black !text-white">Hasil Prediksi</p>
                  </div>
                  <p className="text-sm font-semibold !text-white/75">
                    Sistem membantu menampilkan informasi prediksi secara cepat,
                    jelas, dan mudah dipahami oleh pengguna.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-3 md:hidden">
            <Link
              href="/login"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border-4 border-[#172412] bg-white px-4 py-3 text-sm font-black !text-[#172412] shadow-[4px_4px_0_#172412]"
            >
              <LockKeyhole className="h-4 w-4 text-[#172412]" />
              <span className="!text-[#172412]">Login</span>
            </Link>

            <Link
              href="/signup"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border-4 border-[#172412] bg-[#172412] px-4 py-3 text-sm font-black !text-white shadow-[4px_4px_0_#7aa63b]"
            >
              <UserPlus className="h-4 w-4 text-white" />
              <span className="!text-white">Register</span>
            </Link>
          </div>
        </div>
      </section>

      <section id="fitur" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 inline-flex rounded-full border-4 border-[#172412] bg-[#d5ff5f] px-4 py-2 text-sm font-black !text-[#172412] shadow-[4px_4px_0_#172412]">
            Fitur Utama
          </p>
          <h2 className="text-4xl font-black tracking-[-0.04em] !text-[#172412] md:text-6xl">
            Dibuat untuk membantu kebutuhan pertanian digital.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-[2rem] border-4 border-[#172412] bg-[#fffdf3] p-7 shadow-[8px_8px_0_#172412] transition hover:-translate-y-2"
              >
                <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl border-4 border-[#172412] bg-[#b8f34f]">
                  <Icon className="h-7 w-7 text-[#172412]" />
                </div>
                <h3 className="text-2xl font-black !text-[#172412]">
                  {feature.title}
                </h3>
                <p className="mt-3 font-semibold leading-7 !text-[#4d5f40]">
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section id="cara-kerja" className="bg-[#172412] px-4 py-16 text-white sm:px-6 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-3 inline-flex rounded-full border-4 border-white bg-[#ffcc4d] px-4 py-2 text-sm font-black !text-[#172412] shadow-[4px_4px_0_#ffffff]">
                Cara Kerja
              </p>
              <h2 className="max-w-3xl text-4xl font-black tracking-[-0.04em] !text-white md:text-6xl">
                Alur penggunaan dibuat sederhana.
              </h2>
            </div>
            <p className="max-w-md font-semibold leading-7 !text-white/70">
              Pengguna cukup mengisi data, menunggu proses analisis, lalu
              melihat hasil prediksi yang ditampilkan oleh sistem.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="rounded-[2rem] border-4 border-white bg-[#26361f] p-7 shadow-[8px_8px_0_#7aa63b]"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl border-4 border-white bg-[#d5ff5f]">
                    <Zap className="h-7 w-7 text-[#172412]" />
                  </div>
                  <span className="text-5xl font-black !text-white/20">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="text-2xl font-black !text-white">
                  {step.title}
                </h3>
                <p className="mt-3 font-semibold leading-7 !text-white/70">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="keunggulan" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="mb-4 inline-flex rounded-full border-4 border-[#172412] bg-[#fff7d1] px-4 py-2 text-sm font-black !text-[#172412] shadow-[4px_4px_0_#172412]">
              Keunggulan
            </p>
            <h2 className="text-4xl font-black tracking-[-0.04em] !text-[#172412] md:text-6xl">
              Lebih rapi, mudah digunakan, dan cocok untuk pengguna umum.
            </h2>
            <p className="mt-5 text-lg font-semibold leading-8 !text-[#4d5f40]">
              TaniPredict dirancang agar pengguna dapat memahami hasil prediksi
              tanpa tampilan yang rumit.
            </p>
          </div>

          <div className="rounded-[2rem] border-4 border-[#172412] bg-[#fffdf3] p-6 shadow-[10px_10px_0_#172412]">
            <div className="mb-5 flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl border-4 border-[#172412] bg-[#b8f34f]">
                <ShieldCheck className="h-6 w-6 text-[#172412]" />
              </div>
              <div>
                <h3 className="text-xl font-black !text-[#172412]">
                  Kenapa TaniPredict?
                </h3>
                <p className="text-sm font-bold !text-[#607054]">
                  Fokus pada kemudahan pengguna
                </p>
              </div>
            </div>

            <div className="grid gap-3">
              {benefits.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border-4 border-[#172412] bg-[#f4f0df] p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#172412]" />
                  <p className="font-bold !text-[#172412]">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 md:pb-24">
        <div className="relative overflow-hidden rounded-[2.5rem] border-4 border-[#172412] bg-[#c4f45d] p-8 shadow-[12px_12px_0_#172412] md:p-12">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border-4 border-[#172412] bg-[#ffcc4d]" />
          <div className="absolute -bottom-12 left-12 h-32 w-32 rotate-12 rounded-[2rem] border-4 border-[#172412] bg-white" />

          <div className="relative z-10 max-w-3xl">
            <h2 className="text-4xl font-black tracking-[-0.04em] !text-[#172412] md:text-6xl">
              Mulai gunakan TaniPredict sekarang.
            </h2>
            <p className="mt-5 text-lg font-bold leading-8 !text-[#314128]">
              Buat akun baru untuk mulai menggunakan fitur prediksi, atau masuk
              jika sudah memiliki akun sebelumnya.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/signup"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border-4 border-[#172412] bg-[#172412] px-7 py-4 font-black !text-white shadow-[6px_6px_0_#ffffff] transition hover:-translate-y-1"
              >
                <span className="!text-white">Register</span>
                <UserPlus className="h-5 w-5 text-white" />
              </Link>

              <Link
                href="/login"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border-4 border-[#172412] bg-white px-7 py-4 font-black !text-[#172412] shadow-[6px_6px_0_#172412] transition hover:-translate-y-1"
              >
                <span className="!text-[#172412]">Login</span>
                <LockKeyhole className="h-5 w-5 text-[#172412]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t-4 border-[#172412] bg-[#fffdf3] px-4 py-8 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl border-4 border-[#172412] bg-[#b8f34f]">
              <Sprout className="h-5 w-5 text-[#172412]" />
            </div>
            <p className="font-black !text-[#172412]">TaniPredict</p>
          </div>

          <p className="text-sm font-bold !text-[#5f7055]">
            Sistem Prediksi Pertanian Digital
          </p>
        </div>
      </footer>
    </main>
  );
}