"use client";

import * as tf from "@tensorflow/tfjs";
import {
  Camera,
  CheckCircle2,
  ChevronDown,
  CloudSun,
  History,
  ImagePlus,
  Leaf,
  Loader2,
  LogOut,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Sprout,
  UploadCloud,
  User,
  VideoOff,
  Wheat,
  Zap,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type PlantType = "chili" | "tomato";

type PredictionResult = {
  label: string;
  confidence: string;
  description: string;
  treatment: string;
};

type HistoryItem = {
  id: string;
  plantType: PlantType;
  label: string;
  confidence: string;
  description: string;
  createdAt: string;
};

const SUPABASE_MODEL_BASE_URL =
  "https://xjkdfaemgzpokjxacqrs.supabase.co/storage/v1/object/public/model";

const chiliClassNames = [
  "Cercospora",
  "Healthy",
  "Nutrient Deficiency",
  "Powdery Mildew",
];

const chiliClassDescriptions: Record<string, string> = {
  Cercospora: "Tanaman terserang penyakit Cercospora atau bintik daun.",
  Healthy: "Tanaman cabai dalam kondisi sehat.",
  "Nutrient Deficiency": "Tanaman cabai mengalami kekurangan nutrisi.",
  "Powdery Mildew": "Tanaman terserang jamur tepung atau Powdery Mildew.",
};

const chiliTreatments: Record<string, string> = {
  Cercospora:
    "1. Buang daun yang terinfeksi.\n2. Gunakan fungisida berbahan aktif mancozeb.\n3. Hindari penyiraman langsung ke daun.\n4. Jaga jarak tanam agar sirkulasi udara baik.\n5. Bersihkan sisa tanaman yang sakit.",
  Healthy:
    "1. Pertahankan penyiraman rutin.\n2. Berikan pupuk seimbang secara berkala.\n3. Pantau kondisi daun setiap hari.\n4. Bersihkan gulma di sekitar tanaman.\n5. Pastikan tanaman mendapat cahaya cukup.",
  "Nutrient Deficiency":
    "1. Berikan pupuk NPK seimbang.\n2. Tambahkan pupuk organik atau kompos.\n3. Periksa pH tanah.\n4. Gunakan pupuk daun jika perlu.\n5. Siram tanaman secara teratur.",
  "Powdery Mildew":
    "1. Pangkas daun yang terkena jamur.\n2. Gunakan fungisida sistemik.\n3. Tingkatkan sirkulasi udara.\n4. Hindari kelembaban berlebih.\n5. Jauhkan tanaman sehat dari tanaman terinfeksi.",
};

const tomatoClassNames = [
  "bacterial_spot",
  "early_blight",
  "healthy",
  "late_blight",
  "leaf_mold",
  "septoria_leaf_spot",
  "spotted_spider_mite",
  "target_spot",
  "yellow_leaf_curl_virus",
];

const tomatoClassDescriptions: Record<string, string> = {
  bacterial_spot: "Tanaman tomat terserang bacterial spot atau bintik bakteri.",
  early_blight: "Tanaman tomat terserang early blight atau hawar daun awal.",
  healthy: "Tanaman tomat dalam kondisi sehat.",
  late_blight: "Tanaman tomat terserang late blight atau hawar daun akhir.",
  leaf_mold: "Tanaman tomat terserang leaf mold atau jamur daun.",
  septoria_leaf_spot:
    "Tanaman tomat terserang septoria leaf spot atau bintik daun septoria.",
  spotted_spider_mite:
    "Tanaman tomat terserang spotted spider mite atau tungau laba-laba.",
  target_spot: "Tanaman tomat terserang target spot atau bintik target.",
  yellow_leaf_curl_virus:
    "Tanaman tomat terserang yellow leaf curl virus atau virus keriting daun kuning.",
};

const tomatoTreatments: Record<string, string> = {
  bacterial_spot:
    "1. Buang daun yang terinfeksi.\n2. Gunakan bakterisida berbahan tembaga.\n3. Hindari penyiraman dari atas daun.\n4. Gunakan benih sehat.\n5. Lakukan rotasi tanaman.",
  early_blight:
    "1. Buang daun bagian bawah yang sakit.\n2. Gunakan fungisida mancozeb atau chlorothalonil.\n3. Jaga jarak tanam.\n4. Gunakan mulsa.\n5. Hindari kelembaban berlebih.",
  healthy:
    "1. Pertahankan penyiraman teratur.\n2. Berikan pupuk sesuai kebutuhan.\n3. Pangkas tunas air.\n4. Gunakan ajir atau penopang.\n5. Pantau hama dan penyakit.",
  late_blight:
    "1. Buang bagian tanaman yang terserang.\n2. Gunakan fungisida berbahan metalaxyl atau mancozeb.\n3. Kurangi kelembaban.\n4. Hindari penyiraman pada daun.\n5. Pisahkan tanaman sakit dari tanaman sehat.",
  leaf_mold:
    "1. Tingkatkan ventilasi tanaman.\n2. Pangkas daun yang terlalu rimbun.\n3. Gunakan fungisida sesuai anjuran.\n4. Hindari kelembaban tinggi.\n5. Gunakan sistem irigasi tetes jika memungkinkan.",
  septoria_leaf_spot:
    "1. Buang daun yang terinfeksi.\n2. Gunakan fungisida chlorothalonil.\n3. Bersihkan sisa tanaman sakit.\n4. Lakukan rotasi tanaman.\n5. Hindari percikan tanah ke daun.",
  spotted_spider_mite:
    "1. Semprot bagian bawah daun dengan air.\n2. Gunakan akarisida jika serangan parah.\n3. Bersihkan gulma sekitar tanaman.\n4. Tingkatkan kelembaban secukupnya.\n5. Gunakan musuh alami jika tersedia.",
  target_spot:
    "1. Pangkas daun yang terkena penyakit.\n2. Gunakan fungisida mancozeb atau azoxystrobin.\n3. Perbaiki drainase.\n4. Hindari penyiraman dari atas daun.\n5. Gunakan mulsa.",
  yellow_leaf_curl_virus:
    "1. Kendalikan kutu kebul sebagai vektor virus.\n2. Cabut tanaman yang sudah parah.\n3. Gunakan perangkap kuning.\n4. Gunakan varietas tahan virus.\n5. Bersihkan gulma inang di sekitar lahan.",
};

function getModelUrl(plantType: PlantType) {
  if (plantType === "tomato") {
    return `${SUPABASE_MODEL_BASE_URL}/tfjs_graph_model_tomat/model.json`;
  }

  return `${SUPABASE_MODEL_BASE_URL}/tfjs_graph_model/model.json`;
}

export default function DashboardPage() {
  const router = useRouter();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const streamRef = useRef<MediaStream | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const chiliModelRef = useRef<tf.GraphModel | null>(null);
  const tomatoModelRef = useRef<tf.GraphModel | null>(null);

  const [fullname, setFullname] = useState("User");
  const [plantType, setPlantType] = useState<PlantType>("chili");
  const [previewUrl, setPreviewUrl] = useState("");

  const [loadingModel, setLoadingModel] = useState(false);
  const [predicting, setPredicting] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);

  const [result, setResult] = useState<PredictionResult>({
    label: "",
    confidence: "",
    description: "Silakan upload gambar daun tanaman.",
    treatment: "",
  });

  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    const isAuthenticated =
      sessionStorage.getItem("isAuthenticated") === "true";

    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }

    setFullname(sessionStorage.getItem("fullname") || "User");

    const savedHistory = JSON.parse(
      localStorage.getItem("predictionHistory") || "[]"
    ) as HistoryItem[];

    setHistory(savedHistory);
  }, [router]);

  useEffect(() => {
    loadModel(plantType);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plantType]);

  useEffect(() => {
    return () => {
      stopCamera();

      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [previewUrl]);

  async function loadModel(type: PlantType) {
    try {
      setLoadingModel(true);

      const modelUrl = getModelUrl(type);

      if (type === "chili" && !chiliModelRef.current) {
        chiliModelRef.current = await tf.loadGraphModel(modelUrl);
      }

      if (type === "tomato" && !tomatoModelRef.current) {
        tomatoModelRef.current = await tf.loadGraphModel(modelUrl);
      }

      setResult({
        label: "",
        confidence: "",
        description: `${
          type === "chili" ? "Cabai" : "Tomat"
        } siap dianalisis. Upload gambar daun untuk mulai prediksi.`,
        treatment: "",
      });
    } catch (error) {
      console.error("Gagal memuat model:", error);

      setResult({
        label: "",
        confidence: "",
        description:
          "Gagal menyiapkan sistem prediksi. Klik tombol reload untuk memuat ulang.",
        treatment: "",
      });
    } finally {
      setLoadingModel(false);
    }
  }

  async function handleReloadModel() {
    stopCamera();

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setPreviewUrl("");

    setResult({
      label: "",
      confidence: "",
      description: `Memuat ulang sistem ${getPlantLabel(plantType)}...`,
      treatment: "",
    });

    if (plantType === "chili") {
      chiliModelRef.current = null;
    }

    if (plantType === "tomato") {
      tomatoModelRef.current = null;
    }

    await loadModel(plantType);
  }

  function getCurrentModel() {
    if (plantType === "tomato") {
      return tomatoModelRef.current;
    }

    return chiliModelRef.current;
  }

  function getCurrentClassNames() {
    if (plantType === "tomato") {
      return tomatoClassNames;
    }

    return chiliClassNames;
  }

  function getCurrentDescriptions() {
    if (plantType === "tomato") {
      return tomatoClassDescriptions;
    }

    return chiliClassDescriptions;
  }

  function getCurrentTreatments() {
    if (plantType === "tomato") {
      return tomatoTreatments;
    }

    return chiliTreatments;
  }

  function saveHistory(label: string, confidence: string, description: string) {
    const newItem: HistoryItem = {
      id: Date.now().toString(),
      plantType,
      label,
      confidence,
      description,
      createdAt: new Date().toLocaleString("id-ID"),
    };

    const nextHistory = [newItem, ...history].slice(0, 10);

    setHistory(nextHistory);
    localStorage.setItem("predictionHistory", JSON.stringify(nextHistory));
  }

  async function runPrediction(
    source: HTMLImageElement | HTMLVideoElement | HTMLCanvasElement
  ) {
    const model = getCurrentModel();

    if (!model) {
      setResult({
        label: "",
        confidence: "",
        description: "Sistem belum siap. Klik reload atau tunggu sebentar.",
        treatment: "",
      });
      return;
    }

    try {
      setPredicting(true);

      const rawScores = tf.tidy(() => {
        const tensor = tf.browser
          .fromPixels(source)
          .resizeNearestNeighbor([150, 150])
          .toFloat()
          .div(tf.scalar(255))
          .expandDims(0);

        const prediction = model.predict(tensor) as tf.Tensor;
        const data = prediction.dataSync();

        return Array.from(data);
      });

      const classNames = getCurrentClassNames();
      const descriptions = getCurrentDescriptions();
      const treatments = getCurrentTreatments();

      if (rawScores.length !== classNames.length) {
        setResult({
          label: "",
          confidence: "",
          description: `Output sistem tidak sesuai. ${
            plantType === "chili"
              ? "Cabai harus 4 output"
              : "Tomat harus 9 output"
          }, tapi sistem mengeluarkan ${rawScores.length} output.`,
          treatment: "",
        });
        return;
      }

      let finalScores = [...rawScores];

      if (plantType === "tomato") {
        const maxScore = Math.max(...rawScores);
        const minScore = Math.min(...rawScores);
        const range = maxScore - minScore || 1;

        finalScores = rawScores.map((score) => {
          const normalized = (score - minScore) / range;
          return Math.pow(normalized, 1.2) * 0.9 + 0.1;
        });
      }

      const maxScore = Math.max(...finalScores);
      const maxIndex = finalScores.indexOf(maxScore);

      const label = classNames[maxIndex] || "Tidak diketahui";
      const confidence = (maxScore * 100).toFixed(2);
      const description = descriptions[label] || "Deskripsi tidak tersedia.";
      const treatment = treatments[label] || "Rekomendasi belum tersedia.";

      setResult({
        label,
        confidence,
        description,
        treatment,
      });

      saveHistory(label, confidence, description);
    } catch (error) {
      console.error("Gagal prediksi:", error);

      setResult({
        label: "",
        confidence: "",
        description: "Gagal melakukan prediksi. Coba gambar lain.",
        treatment: "",
      });
    } finally {
      setPredicting(false);
    }
  }

  function handleFile(file?: File) {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setResult({
        label: "",
        confidence: "",
        description: "File yang dipilih bukan gambar.",
        treatment: "",
      });
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    setResult({
      label: "",
      confidence: "",
      description: "Gambar berhasil dimuat. Klik tombol prediksi.",
      treatment: "",
    });
  }

  async function startCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: "environment",
        },
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      setCameraActive(true);

      intervalRef.current = setInterval(() => {
        captureAndPredict();
      }, 3000);
    } catch (error) {
      console.error("Kamera gagal dibuka:", error);
      alert("Tidak dapat mengakses kamera. Pastikan izin kamera diberikan.");
    }
  }

  function stopCamera() {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }

    setCameraActive(false);
  }

  async function captureAndPredict() {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas || video.videoWidth <= 0 || predicting) {
      return;
    }

    const context = canvas.getContext("2d");

    if (!context) {
      return;
    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    await runPrediction(canvas);
  }

  function handleLogout() {
    stopCamera();

    sessionStorage.removeItem("isAuthenticated");
    sessionStorage.removeItem("username");
    sessionStorage.removeItem("fullname");
    sessionStorage.removeItem("email");

    router.replace("/");
  }

  function getPlantLabel(type: PlantType) {
    return type === "chili" ? "Cabai" : "Tomat";
  }

  function getDisplayCondition() {
    if (loadingModel) return "Loading";
    if (predicting) return "Proses";
    if (!result.label) return "Siap";

    const label = result.label.toLowerCase();

    if (
      label.includes("healthy") ||
      label.includes("sehat") ||
      label === "healthy"
    ) {
      return "Baik";
    }

    return "Perlu Cek";
  }

  function getQualityValue() {
    if (result.confidence) {
      return Math.min(Number(result.confidence), 100);
    }

    if (loadingModel) return 35;
    if (predicting) return 70;

    return 92;
  }

  function getPotentialValue() {
    if (result.confidence) {
      return Math.max(Math.min(Number(result.confidence) - 5, 100), 15);
    }

    if (loadingModel) return 25;
    if (predicting) return 60;

    return 87;
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#f4f0df] text-[#172412]">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,#c7f36a_0,transparent_32%),radial-gradient(circle_at_75%_15%,#7ec850_0,transparent_24%),linear-gradient(135deg,#f4f0df_0%,#e9dfbd_48%,#d4e8a2_100%)]" />

      <nav className="sticky top-0 z-30 border-b-4 border-[#172412] bg-[#f4f0df]/90 px-4 py-4 backdrop-blur sm:px-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl border-4 border-[#172412] bg-[#b8f34f] shadow-[5px_5px_0_#172412] sm:h-12 sm:w-12">
              <Sprout className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>

            <div>
              <p className="text-base font-black tracking-tight sm:text-lg">
                TaniPredict
              </p>
              <p className="text-[11px] font-bold text-[#516344] sm:text-xs">
                Smart Farming App
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden items-center gap-3 rounded-2xl border-4 border-[#172412] bg-[#fffdf3] px-4 py-2 shadow-[4px_4px_0_#172412] sm:flex">
              <div className="grid h-9 w-9 place-items-center rounded-xl border-4 border-[#172412] bg-[#d5ff5f]">
                <User className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-black uppercase text-[#607054]">
                  Halo
                </p>
                <p className="text-sm font-black">{fullname}</p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-2xl border-4 border-[#172412] bg-[#ffcc4d] px-3 py-3 text-sm font-black shadow-[4px_4px_0_#172412] transition hover:-translate-y-1 hover:shadow-[6px_6px_0_#172412] sm:px-4"
            >
              <LogOut className="h-5 w-5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </nav>

      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-5 md:py-10">
        <div className="relative overflow-hidden rounded-[2rem] border-4 border-[#172412] bg-[#b8f34f] p-3 shadow-[8px_8px_0_#172412] sm:rounded-[2.5rem] sm:p-5 md:p-8 md:shadow-[10px_10px_0_#172412]">
          <div className="relative rounded-[1.6rem] border-4 border-[#172412] bg-[#fffdf3] p-4 shadow-[8px_8px_0_#172412] sm:rounded-[2rem] sm:p-6 md:p-8 md:shadow-[10px_10px_0_#172412]">
            <div className="mb-5 flex items-center justify-between gap-4 rounded-[1.4rem] border-4 border-[#172412] bg-[#ecffd1] p-4 sm:mb-6 sm:p-5">
              <div>
                <p className="text-xs font-black uppercase text-[#607054] sm:text-sm">
                  Dashboard
                </p>
                <h1 className="text-2xl font-black tracking-[-0.04em] sm:text-4xl">
                  TaniPredict
                </h1>
              </div>

              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-4 border-[#172412] bg-[#ffcc4d] sm:h-16 sm:w-16">
                <Wheat className="h-7 w-7 sm:h-8 sm:w-8" />
              </div>
            </div>

            <div className="rounded-[1.5rem] border-4 border-[#172412] bg-white p-5 sm:rounded-[1.7rem] sm:p-6">
              <div className="mb-5 flex items-center justify-between gap-3">
                <h2 className="text-lg font-black sm:text-2xl">
                  Status Analisis
                </h2>

                <span className="rounded-full bg-[#dcfce7] px-4 py-2 text-xs font-black text-[#166534] sm:text-sm">
                  {loadingModel ? "Loading" : predicting ? "Proses" : "Siap"}
                </span>
              </div>

              <div className="space-y-5">
                <div>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <p className="text-sm font-black sm:text-base">
                      Kualitas Data
                    </p>
                    <p className="text-sm font-black sm:text-base">
                      {getQualityValue().toFixed(0)}%
                    </p>
                  </div>

                  <div className="h-5 overflow-hidden rounded-full border-2 border-[#172412] bg-[#e5e7eb]">
                    <div
                      className="h-full rounded-full bg-[#75d10b] transition-all duration-500"
                      style={{ width: `${getQualityValue()}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <p className="text-sm font-black sm:text-base">
                      Potensi Hasil
                    </p>
                    <p className="text-sm font-black sm:text-base">
                      {getPotentialValue().toFixed(0)}%
                    </p>
                  </div>

                  <div className="h-5 overflow-hidden rounded-full border-2 border-[#172412] bg-[#e5e7eb]">
                    <div
                      className="h-full rounded-full bg-[#ffd21f] transition-all duration-500"
                      style={{ width: `${getPotentialValue()}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:mt-6 sm:grid-cols-2">
              <div className="rounded-[1.5rem] border-4 border-[#172412] bg-[#d9f99d] p-5 sm:rounded-[1.7rem] sm:p-6">
                <CloudSun className="mb-6 h-9 w-9" />
                <p className="text-base font-black text-[#52643f]">Kondisi</p>
                <h3 className="mt-2 text-4xl font-black tracking-[-0.04em]">
                  {getDisplayCondition()}
                </h3>
              </div>

              <div className="rounded-[1.5rem] border-4 border-[#172412] bg-[#fde68a] p-5 sm:rounded-[1.7rem] sm:p-6">
                <Zap className="mb-6 h-9 w-9" />
                <p className="text-base font-black text-[#715c1a]">Analisis</p>
                <h3 className="mt-2 text-4xl font-black tracking-[-0.04em]">
                  {predicting ? "Proses" : loadingModel ? "Load" : "Aktif"}
                </h3>
              </div>
            </div>

            <div className="mt-5 rounded-[1.5rem] border-4 border-[#172412] bg-[#10240f] p-5 text-white sm:mt-6 sm:rounded-[1.7rem] sm:p-6">
              <div className="mb-4 flex items-center gap-3">
                <Sparkles className="h-6 w-6" />
                <h2 className="text-2xl font-black">Hasil Prediksi</h2>
              </div>

              <p className="text-sm font-bold leading-7 text-white/80 sm:text-base">
                {result.label
                  ? `${getPlantLabel(plantType)} terdeteksi sebagai ${
                      result.label
                    } dengan tingkat keyakinan ${result.confidence}%.`
                  : "Sistem membantu menampilkan informasi prediksi secara cepat, jelas, dan mudah dipahami oleh pengguna."}
              </p>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleReloadModel}
                  disabled={loadingModel || predicting}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border-4 border-white bg-[#d5ff5f] px-5 py-3 font-black text-[#172412] shadow-[4px_4px_0_#ffffff] transition hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loadingModel ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <RefreshCw className="h-5 w-5" />
                  )}
                  Reload Model
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border-4 border-white bg-white px-5 py-3 font-black text-[#172412] shadow-[4px_4px_0_#ffffff] transition hover:-translate-y-1"
                >
                  <UploadCloud className="h-5 w-5" />
                  Upload Gambar
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <section className="rounded-[2rem] border-4 border-[#172412] bg-[#fffdf3] p-5 shadow-[8px_8px_0_#172412] sm:p-6">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-black uppercase text-[#607054]">
                  Input Gambar
                </p>
                <h2 className="text-2xl font-black tracking-[-0.03em] sm:text-3xl">
                  Upload Daun Tanaman
                </h2>
              </div>

              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-4 border-[#172412] bg-[#b8f34f]">
                <ImagePlus className="h-7 w-7" />
              </div>
            </div>

            <div className="mb-5 rounded-[1.5rem] border-4 border-[#172412] bg-[#ecffd1] p-4">
              <label className="mb-3 block text-sm font-black uppercase text-[#607054]">
                Jenis Tanaman
              </label>

              <div className="relative">
                <select
                  value={plantType}
                  onChange={(event) => {
                    const nextPlantType = event.target.value as PlantType;
                    setPlantType(nextPlantType);

                    if (previewUrl) {
                      URL.revokeObjectURL(previewUrl);
                    }

                    setPreviewUrl("");
                    setResult({
                      label: "",
                      confidence: "",
                      description: `Mengganti sistem ke ${getPlantLabel(
                        nextPlantType
                      )}...`,
                      treatment: "",
                    });
                  }}
                  className="w-full appearance-none rounded-2xl border-4 border-[#172412] bg-[#f4f0df] px-5 py-4 text-base font-black outline-none shadow-[4px_4px_0_#172412]"
                >
                  <option value="chili">Cabai</option>
                  <option value="tomato">Tomat</option>
                </select>

                <ChevronDown className="pointer-events-none absolute right-5 top-1/2 h-5 w-5 -translate-y-1/2" />
              </div>

              <div className="mt-5 rounded-2xl border-4 border-[#172412] bg-[#d9f99d] p-4">
                <div className="flex items-center gap-3">
                  {loadingModel ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <ShieldCheck className="h-5 w-5" />
                  )}
                  <p className="font-black">
                    {loadingModel
                      ? "Menyiapkan sistem..."
                      : `Sistem ${getPlantLabel(plantType)} siap`}
                  </p>
                </div>
              </div>
            </div>

            <input
              ref={fileInputRef}
              className="hidden"
              type="file"
              accept="image/*"
              onChange={(event) => handleFile(event.target.files?.[0])}
            />

            <div
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.preventDefault();
                handleFile(event.dataTransfer.files?.[0]);
              }}
              className="cursor-pointer rounded-[2rem] border-4 border-dashed border-[#172412] bg-[#f4f0df] p-6 text-center shadow-[6px_6px_0_#172412] transition hover:-translate-y-1 hover:bg-[#eef6d1] sm:p-8"
            >
              <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-2xl border-4 border-[#172412] bg-[#d5ff5f]">
                <UploadCloud className="h-8 w-8" />
              </div>

              <strong className="block text-xl font-black">
                Klik atau drag gambar ke sini
              </strong>
              <p className="mt-2 font-bold text-[#607054]">
                Gunakan gambar daun tanaman yang jelas agar hasil lebih mudah
                dianalisis.
              </p>
            </div>

            {previewUrl && (
              <div className="mt-6 overflow-hidden rounded-[2rem] border-4 border-[#172412] bg-[#f4f0df] p-3 shadow-[6px_6px_0_#172412]">
                <img
                  ref={imageRef}
                  src={previewUrl}
                  alt="Preview tanaman"
                  className="max-h-[360px] w-full rounded-2xl object-contain"
                />
              </div>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                disabled={!previewUrl || loadingModel || predicting}
                onClick={() => {
                  if (imageRef.current) {
                    runPrediction(imageRef.current);
                  }
                }}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border-4 border-[#172412] bg-[#172412] px-6 py-4 font-black text-white shadow-[5px_5px_0_#7aa63b] transition hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
              >
                {predicting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Memproses...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5" />
                    Prediksi Gambar
                  </>
                )}
              </button>

              {!cameraActive ? (
                <button
                  disabled={loadingModel}
                  onClick={startCamera}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border-4 border-[#172412] bg-[#d5ff5f] px-6 py-4 font-black shadow-[5px_5px_0_#172412] transition hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Camera className="h-5 w-5" />
                  Mulai Kamera
                </button>
              ) : (
                <button
                  onClick={stopCamera}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border-4 border-[#172412] bg-[#ffcc4d] px-6 py-4 font-black shadow-[5px_5px_0_#172412] transition hover:-translate-y-1"
                >
                  <VideoOff className="h-5 w-5" />
                  Stop Kamera
                </button>
              )}
            </div>

            <video
              ref={videoRef}
              className={
                cameraActive
                  ? "mt-6 w-full rounded-[2rem] border-4 border-[#172412] bg-black shadow-[6px_6px_0_#172412]"
                  : "hidden"
              }
              autoPlay
              playsInline
              muted
            />

            <canvas ref={canvasRef} className="hidden" />
          </section>

          <section className="space-y-8">
            <div className="rounded-[2rem] border-4 border-[#172412] bg-[#fffdf3] p-5 shadow-[8px_8px_0_#172412] sm:p-6">
              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-black uppercase text-[#607054]">
                    Hasil Analisis
                  </p>
                  <h2 className="text-2xl font-black tracking-[-0.03em] sm:text-3xl">
                    Detail Prediksi
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={handleReloadModel}
                  disabled={loadingModel || predicting}
                  title="Reload model"
                  className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-4 border-[#172412] bg-[#fde68a] shadow-[4px_4px_0_#172412] transition hover:-translate-y-1 hover:shadow-[6px_6px_0_#172412] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
                >
                  {loadingModel ? (
                    <Loader2 className="h-7 w-7 animate-spin" />
                  ) : (
                    <RefreshCw className="h-7 w-7" />
                  )}
                </button>
              </div>

              <div className="rounded-[2rem] border-4 border-[#172412] bg-[#f4f0df] p-5 shadow-[5px_5px_0_#172412]">
                {loadingModel ? (
                  <div className="flex items-center gap-3">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <p className="font-black">
                      Menyiapkan sistem {getPlantLabel(plantType)}...
                    </p>
                  </div>
                ) : result.label ? (
                  <div>
                    <div className="mb-5 rounded-2xl border-4 border-[#172412] bg-[#d9f99d] p-5">
                      <p className="text-sm font-black uppercase text-[#52643f]">
                        Prediksi
                      </p>
                      <h3 className="mt-1 break-words text-3xl font-black">
                        {result.label}
                      </h3>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl border-4 border-[#172412] bg-white p-4">
                        <p className="text-xs font-black uppercase text-[#607054]">
                          Tanaman
                        </p>
                        <p className="mt-1 text-xl font-black">
                          {getPlantLabel(plantType)}
                        </p>
                      </div>

                      <div className="rounded-2xl border-4 border-[#172412] bg-[#fde68a] p-4">
                        <p className="text-xs font-black uppercase text-[#715c1a]">
                          Confidence
                        </p>
                        <p className="mt-1 text-xl font-black">
                          {result.confidence}%
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 rounded-2xl border-4 border-[#172412] bg-white p-4">
                      <p className="mb-2 font-black">Deskripsi</p>
                      <p className="font-bold leading-7 text-[#4d5f40]">
                        {result.description}
                      </p>
                    </div>

                    <div className="mt-4 rounded-2xl border-4 border-[#172412] bg-[#172412] p-4 text-white">
                      <p className="mb-3 flex items-center gap-2 font-black">
                        <Leaf className="h-5 w-5" />
                        Rekomendasi Penanganan
                      </p>
                      <pre className="whitespace-pre-wrap font-sans text-sm font-semibold leading-7 text-white/80">
                        {result.treatment}
                      </pre>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl border-4 border-[#172412] bg-[#d5ff5f]">
                      <RefreshCw className="h-7 w-7" />
                    </div>
                    <p className="font-bold leading-7 text-[#4d5f40]">
                      {result.description}
                    </p>

                    <button
                      type="button"
                      onClick={handleReloadModel}
                      disabled={loadingModel || predicting}
                      className="mt-5 inline-flex items-center justify-center gap-2 rounded-2xl border-4 border-[#172412] bg-[#d5ff5f] px-5 py-3 font-black shadow-[4px_4px_0_#172412] transition hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {loadingModel ? (
                        <Loader2 className="h-5 w-5 animate-spin" />
                      ) : (
                        <RefreshCw className="h-5 w-5" />
                      )}
                      Reload Model
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-[2rem] border-4 border-[#172412] bg-[#172412] p-5 text-white shadow-[8px_8px_0_#7aa63b] sm:p-6">
              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-black uppercase text-white/60">
                    Riwayat
                  </p>
                  <h2 className="text-2xl font-black tracking-[-0.03em] sm:text-3xl">
                    Prediksi Terbaru
                  </h2>
                </div>

                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-4 border-white bg-[#d5ff5f] text-[#172412]">
                  <History className="h-7 w-7" />
                </div>
              </div>

              <div className="space-y-4">
                {history.length === 0 ? (
                  <div className="rounded-2xl border-4 border-white/80 bg-white/10 p-5">
                    <p className="font-bold leading-7 text-white/75">
                      Belum ada riwayat prediksi.
                    </p>
                  </div>
                ) : (
                  history.map((item) => (
                    <div
                      className="rounded-2xl border-4 border-white/80 bg-white/10 p-5"
                      key={item.id}
                    >
                      <div className="mb-3 flex items-start justify-between gap-3">
                        <div>
                          <strong className="block break-words text-xl font-black">
                            {item.label}
                          </strong>
                          <p className="mt-1 text-sm font-bold text-white/65">
                            {item.createdAt}
                          </p>
                        </div>

                        <div className="shrink-0 rounded-full border-4 border-white bg-[#d5ff5f] px-3 py-1 text-xs font-black text-[#172412]">
                          {item.confidence}%
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-sm font-bold text-white/75">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Tanaman: {getPlantLabel(item.plantType)}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </section>
        </div>

        <section className="mt-8 rounded-[2rem] border-4 border-[#172412] bg-[#fffdf3] p-5 shadow-[8px_8px_0_#172412] sm:p-6">
          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-[2rem] border-4 border-[#172412] bg-[#d9f99d] p-5 shadow-[5px_5px_0_#172412]">
              <Wheat className="mb-5 h-8 w-8" />
              <p className="text-sm font-black uppercase text-[#52643f]">
                Tanaman Aktif
              </p>
              <h3 className="mt-1 text-3xl font-black">
                {getPlantLabel(plantType)}
              </h3>
            </div>

            <div className="rounded-[2rem] border-4 border-[#172412] bg-[#fde68a] p-5 shadow-[5px_5px_0_#172412]">
              <History className="mb-5 h-8 w-8" />
              <p className="text-sm font-black uppercase text-[#715c1a]">
                Total Riwayat
              </p>
              <h3 className="mt-1 text-3xl font-black">{history.length}</h3>
            </div>

            <div className="rounded-[2rem] border-4 border-[#172412] bg-[#bbf7d0] p-5 shadow-[5px_5px_0_#172412]">
              <Zap className="mb-5 h-8 w-8" />
              <p className="text-sm font-black uppercase text-[#52643f]">
                Status
              </p>
              <h3 className="mt-1 text-3xl font-black">
                {loadingModel ? "Loading" : predicting ? "Proses" : "Siap"}
              </h3>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}