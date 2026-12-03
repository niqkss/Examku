"use client";

import { useEffect, useRef, useState } from "react";

import { SignInButton } from "@clerk/nextjs";
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  Clock,
  FileText,
  Loader2,
  Lock,
  Play,
  Plus,
  Sparkles,
  Trash2,
  Upload,
  Video,
} from "lucide-react";
import { toast } from "sonner";

import { SpmQuizRunner, type QuizItem } from "@/components/spm-quiz-runner";
import { Button } from "@/components/ui/button";
import {
  parseExamTextToQuestions,
  sanitizeText,
  validateDocumentUpload,
  validateImageUpload,
} from "@/lib/security";
import {
  startBackgroundPaperDeployment,
  type QuotaInfo,
} from "@/lib/upload-runner";
import { t } from "@/lib/i18n";
import { SPM_SUBJECTS } from "@/lib/spm-data";
import { cn } from "@/lib/utils";
import {
  useExamkuStore,
  type CustomPaperStatus,
  type CustomSchoolPaper,
} from "@/store/use-examku-store";

const SAMPLE_EXAM_TEXT = `1. Apakah undang-undang Kesultanan Melayu Melaka yang mengandungi 44 fasal di darat?
A. Hukum Kanun Melaka
B. Undang-Undang Laut Melaka
C. Batu Bersurat Terengganu
D. Undang-Undang 99 Perak
Answer: A
Explanation: Hukum Kanun Melaka mengandungi 44 fasal mengenai pentadbiran dan jenayah di darat.

2. Matrix [[2, 1], [4, k]] has no inverse. What is the value of k?
A. 1
B. 2
C. 4
D. 8
Answer: B
Explanation: ad - bc = 0 => 2k - 4(1) = 0 => k = 2.`;

function DeploymentStatusBadge({
  status,
  lang,
}: {
  status: CustomPaperStatus;
  lang: "en" | "ms";
}) {
  if (status === "queued") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-700">
        <span className="h-2 w-2 animate-pulse rounded-full bg-amber-500" />
        <Clock className="h-3 w-3" />
        {lang === "ms" ? "Dalam Giliran (Queue)" : "Queued"}
      </span>
    );
  }
  if (status === "processing") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-300 bg-sky-50 px-2.5 py-0.5 text-[11px] font-extrabold text-sky-700">
        <Loader2 className="h-3 w-3 animate-spin" />
        {lang === "ms" ? "Sedang Diproses (ML)" : "In Process"}
      </span>
    );
  }
  if (status === "error") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-300 bg-rose-50 px-2.5 py-0.5 text-[11px] font-extrabold text-rose-700">
        <AlertCircle className="h-3 w-3" />
        {lang === "ms" ? "Gagal" : "Error"}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-700">
      <span className="h-2 w-2 rounded-full bg-emerald-500" />
      <CheckCircle2 className="h-3 w-3" />
      {lang === "ms" ? "Sedia (Ready)" : "Ready"}
    </span>
  );
}

export default function UploadSchoolPaperPage() {
  const {
    lang,
    customPapers,
    mergeCustomPapers,
    addCustomPaper,
    removeCustomPaper,
    hydrateProgressFromServer,
  } = useExamkuStore();

  const [title, setTitle] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [subjectId, setSubjectId] = useState("sejarah");
  const [customSubject, setCustomSubject] = useState("");
  const [form, setForm] = useState<0 | 4 | 5>(5);
  const [rawText, setRawText] = useState("");
  const [imagePreview, setImagePreview] = useState<string | undefined>(
    undefined
  );
  const [pendingPhotoFile, setPendingPhotoFile] = useState<File | null>(null);
  const [isSubmittingAuto, setIsSubmittingAuto] = useState(false);
  const [isSyncingPapers, setIsSyncingPapers] = useState(true);
  const [aiQuota, setAiQuota] = useState<QuotaInfo | null>(null);

  useEffect(() => {
    let active = true;
    void hydrateProgressFromServer();
    fetch("/api/ai-quota")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (active && json) {
          setAiQuota(json);
        }
      })
      .catch(() => {});
    fetch("/api/school-papers")
      .then((res) => (res.ok ? res.json() : null))
      .then((json: { signedIn?: boolean; papers?: CustomSchoolPaper[] } | null) => {
        if (active && json?.signedIn && Array.isArray(json.papers)) {
          mergeCustomPapers(json.papers);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setIsSyncingPapers(false);
      });
    return () => {
      active = false;
    };
  }, [hydrateProgressFromServer, mergeCustomPapers]);

  const savePaperToServer = (paper: CustomSchoolPaper) => {
    fetch("/api/school-papers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(paper),
    }).catch(() => {});
  };

  // Live camera capture state
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const streamRef = useRef<MediaStream | null>(null);

  // Active quiz state
  const [activePaper, setActivePaper] = useState<CustomSchoolPaper | null>(
    null
  );
  const [isLoadingDiagrams, setIsLoadingDiagrams] = useState(false);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  const startLiveCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      streamRef.current = stream;
      setCameraActive(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }, 100);
    } catch {
      toast.error(
        lang === "ms"
          ? "Kamera tidak dapat diakses. Sila guna butang muat naik gambar."
          : "Camera unavailable. Please use the photo upload button instead."
      );
    }
  };

  const snapPhoto = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth || 800;
    canvas.height = videoRef.current.videoHeight || 600;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
    setImagePreview(dataUrl);
    canvas.toBlob(
      (blob) => {
        if (blob) {
          setPendingPhotoFile(
            new File([blob], `webcam-paper-${Date.now()}.jpg`, {
              type: "image/jpeg",
            })
          );
        }
      },
      "image/jpeg",
      0.85
    );
    stopCamera();
    toast.success(
      lang === "ms"
        ? "Gambar kertas berjaya dirakam! Klik 'Proses Auto Dokumen' untuk analisis ML."
        : "Photo captured! Click 'Process Auto Document' to run ML extraction."
    );
  };

  const handleImageFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const check = validateImageUpload(file);
    if (!check.ok) {
      toast.error(check.error);
      return;
    }
    setPendingPhotoFile(file);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImagePreview(reader.result);
        toast.success(
          lang === "ms"
            ? "Gambar dimuatkan. Klik 'Proses Auto Dokumen' untuk tukar kepada kuiz."
            : "Image loaded. Click 'Process Auto Document' to convert into a quiz."
        );
      }
    };
    reader.readAsDataURL(file);
  };

  const runMlDeployment = async (file: File, previewImg?: string) => {
    setIsSubmittingAuto(true);
    setTitle("");
    setSchoolName("");
    setImagePreview(undefined);
    setPendingPhotoFile(null);

    try {
      await startBackgroundPaperDeployment({
        file,
        title,
        schoolName,
        subjectId:
          subjectId === "others"
            ? sanitizeText(customSubject, 50) || "others"
            : subjectId,
        form,
        lang,
        previewImg,
        onQuotaUpdate: (q) => setAiQuota(q),
      });
    } finally {
      setIsSubmittingAuto(false);
    }
  };

  const handleDocumentFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const check = validateDocumentUpload(file);
    if (!check.ok) {
      toast.error(check.error);
      return;
    }
    if (!title) {
      setTitle(sanitizeText(file.name.replace(/\.[^.]+$/, ""), 80));
    }
    await runMlDeployment(file);
  };

  const handleProcessPendingPhoto = async () => {
    if (!pendingPhotoFile) return;
    await runMlDeployment(pendingPhotoFile, imagePreview);
  };

  const handleSaveManualPaper = () => {
    const cleanTitle = sanitizeText(title, 100);
    const cleanSchool = sanitizeText(schoolName, 80) || "My School";

    if (!cleanTitle) {
      toast.error(
        lang === "ms"
          ? "Sila masukkan tajuk kertas peperiksaan di bahagian 1."
          : "Please enter a Paper Title in section 1 first."
      );
      return;
    }

    const parsed = parseExamTextToQuestions(rawText);
    if (parsed.length === 0) {
      toast.error(
        lang === "ms"
          ? "Sila isi mengikut format soalan bernombor (cth: 1. Soalan...)."
          : "Please follow the numbered question format (e.g. 1. Question...)."
      );
      return;
    }

    const paper: CustomSchoolPaper = {
      id: `school-${Date.now()}`,
      title: cleanTitle,
      schoolName: cleanSchool,
      subjectId:
        subjectId === "others"
          ? sanitizeText(customSubject, 50) || "others"
          : subjectId,
      form,
      createdAt: new Date().toISOString(),
      status: "ready",
      mode: "manual",
      sourceFileName: "Manual Format",
      processingNote:
        lang === "ms"
          ? `Sedia • Format manual (${parsed.length} soalan)`
          : `Ready • Manual format (${parsed.length} questions)`,
      imagePreview,
      questions: parsed,
    };

    addCustomPaper(paper);
    savePaperToServer(paper);
    setTitle("");
    setSchoolName("");
    setRawText("");
    setImagePreview(undefined);
    setPendingPhotoFile(null);
    toast.success(
      lang === "ms"
        ? `Berjaya diterbitkan (${parsed.length} soalan sedia dijawab)!`
        : `Manual paper published (${parsed.length} interactive questions ready)!`
    );
  };

  if (activePaper) {
    const quizQuestions: QuizItem[] = activePaper.questions.map((q) => ({
      id: q.id,
      type: "SELECT",
      yearTag: activePaper.schoolName,
      question: q.question,
      diagramImage: q.diagramImage,
      options: q.options.map((o) => ({
        id: o.label,
        text: `${o.label}. ${o.text}`,
        correct: o.correct,
      })),
      explanation: q.explanation,
    }));

    return (
      <SpmQuizRunner
        title={activePaper.title}
        subjectId={activePaper.subjectId}
        form={activePaper.form === 4 ? 4 : 5}
        lessonId={activePaper.id}
        drillKind="school"
        questions={quizQuestions}
        diagramsLoading={isLoadingDiagrams}
        backHref="/upload"
        onFinishCustom={() => {
          setIsLoadingDiagrams(false);
          setActivePaper(null);
        }}
      />
    );
  }

  return (
    <div className="mx-auto max-w-[960px] space-y-6 px-4 pb-16">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-extrabold text-neutral-800 dark:text-white">
          <Camera className="h-7 w-7 text-rose-500" />
          {lang === "ms"
            ? "Muat Naik Kertas Peperiksaan Sekolah"
            : "Upload School Exam Paper Online"}
        </h1>
        <p className="mt-1 text-sm text-neutral-500 dark:text-slate-300">
          {lang === "ms"
            ? "Pilih Auto Dokumen (.pdf / .docx / gambar) untuk diproses oleh Machine Learning, atau isi Format Manual."
            : "Use Auto Document (.pdf / .docx / photo) for Machine Learning extraction, or fill in the Manual Document format."}
        </p>
      </div>

      {/* Builder Form: 1. Auto Document (top) | 2. Manual Document (full-width spacious editor) */}
      <div className="grid grid-cols-1 gap-6">
        {/* 1. Auto Document */}
        <div className="space-y-4 rounded-2xl border-2 bg-white p-5 dark:border-slate-700 dark:bg-[#1b2b34]">
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-neutral-800 dark:text-white">
              <Sparkles className="h-4 w-4 text-sky-500" />
              1.{" "}
              {lang === "ms"
                ? "Auto Dokumen (Pemprosesan ML)"
                : "Auto Document (ML Upload)"}
            </h2>
            <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-sky-700">
              PDF / DOCX
            </span>
          </div>

          {aiQuota && (
            <div
              className={cn(
                "flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs font-bold",
                !aiQuota.signedIn
                  ? "border-amber-200 bg-amber-50/70 text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200"
                  : aiQuota.remaining > 0
                    ? "border-emerald-200 bg-emerald-50/70 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200"
                    : "border-rose-200 bg-rose-50/70 text-rose-800 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-200"
              )}
            >
              {!aiQuota.signedIn ? (
                <>
                  <span className="flex items-center gap-1.5">
                    <Lock className="h-3.5 w-3.5 shrink-0" />
                    {lang === "ms"
                      ? "Log masuk untuk imbasan AI PDF/Gambar (3/hari)"
                      : "Sign in for AI PDF/Photo scan (3 free/day)"}
                  </span>
                  <SignInButton mode="modal">
                    <button
                      type="button"
                      className="rounded-lg bg-amber-600 px-2.5 py-1 text-[11px] font-extrabold text-white hover:bg-amber-700"
                    >
                      {lang === "ms" ? "Log Masuk" : "Sign In"}
                    </button>
                  </SignInButton>
                </>
              ) : (
                <span>
                  {lang === "ms"
                    ? `Kuota Imbasan AI Hari Ini: ${aiQuota.remaining} / ${aiQuota.limit} baki`
                    : `AI Scans Today: ${aiQuota.remaining} / ${aiQuota.limit} remaining`}
                </span>
              )}
            </div>
          )}

          <div className="space-y-3">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={
                lang === "ms"
                  ? "Tajuk kertas (cth: Ujian 1 Sejarah)"
                  : "Paper Title (e.g. SMK Taman Melawati Mid-Year)"
              }
              className="w-full rounded-xl border-2 px-3 py-2 text-sm font-medium outline-none focus:border-green-500 dark:border-slate-700 dark:bg-[#131f24] dark:text-white"
            />

            <input
              type="text"
              value={schoolName}
              onChange={(e) => setSchoolName(e.target.value)}
              placeholder={
                lang === "ms"
                  ? "Nama Sekolah / Universiti (Pilihan)"
                  : "School / University Name (Optional)"
              }
              className="w-full rounded-xl border-2 px-3 py-2 text-sm font-medium outline-none focus:border-green-500 dark:border-slate-700 dark:bg-[#131f24] dark:text-white"
            />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <select
                value={subjectId}
                onChange={(e) => setSubjectId(e.target.value)}
                className="rounded-xl border-2 bg-white px-3 py-2 text-sm font-bold dark:border-slate-700 dark:bg-[#131f24] dark:text-white"
              >
                {SPM_SUBJECTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {t(s.shortTitle, lang)}
                  </option>
                ))}
                <option value="others">
                  {lang === "ms"
                    ? "Lain-lain (Universiti / Umum)"
                    : "Others (University / Custom)"}
                </option>
              </select>

              <select
                value={form}
                onChange={(e) => setForm(Number(e.target.value) as 0 | 4 | 5)}
                className="rounded-xl border-2 bg-white px-3 py-2 text-sm font-bold dark:border-slate-700 dark:bg-[#131f24] dark:text-white"
              >
                <option value={4}>Form 4 / Tingkatan 4</option>
                <option value={5}>Form 5 / Tingkatan 5</option>
                <option value={0}>
                  {lang === "ms"
                    ? "Lain-lain (Universiti / Diploma)"
                    : "Others (University / Diploma)"}
                </option>
              </select>
            </div>

            {subjectId === "others" && (
              <input
                type="text"
                value={customSubject}
                onChange={(e) => setCustomSubject(e.target.value)}
                placeholder={
                  lang === "ms"
                    ? "Nama Subjek / Kursus (cth: Kalkulus II, Anatomi, Undang-undang)"
                    : "Custom Subject / Course Name (e.g. Calculus II, Anatomy, Law)"
                }
                className="w-full rounded-xl border-2 border-sky-200 bg-sky-50/40 px-3 py-2 text-sm font-medium outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-[#131f24] dark:text-white"
              />
            )}
          </div>

          {/* Upload & Camera Controls */}
          <div className="space-y-2.5 pt-1">
            <label
              className={cn(
                "flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-sky-300 bg-sky-50/70 px-4 py-4 text-center text-xs font-extrabold text-sky-700 transition hover:bg-sky-100/70 dark:border-sky-800 dark:bg-sky-950/30 dark:text-sky-300",
                isSubmittingAuto && "pointer-events-none opacity-60"
              )}
            >
              <Upload className="h-4 w-4 shrink-0" />
              <span>
                {lang === "ms"
                  ? "Muat Naik Dokumen (.pdf, .docx, .txt, .md)"
                  : "Insert Document (.pdf, .docx, .txt, .md)"}
              </span>
              <input
                type="file"
                accept=".pdf,.docx,.txt,.md,.csv,.json"
                onChange={(e) => {
                  void handleDocumentFile(e);
                }}
                className="hidden"
              />
            </label>

            <div className="flex flex-wrap gap-2">
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-b-4 bg-white px-3 py-2 text-xs font-extrabold text-neutral-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#131f24] dark:text-slate-100">
                <Camera className="h-4 w-4 text-rose-500" />
                {lang === "ms" ? "Ambil / Pilih Gambar" : "Upload / Snap Photo"}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  capture="environment"
                  onChange={handleImageFile}
                  className="hidden"
                />
              </label>

              {!cameraActive ? (
                <Button
                  type="button"
                  size="sm"
                  variant="primaryOutline"
                  onClick={startLiveCamera}
                  className="gap-1.5"
                >
                  <Video className="h-4 w-4" />
                  {lang === "ms" ? "Buka Kamera Web" : "Live Webcam"}
                </Button>
              ) : (
                <Button
                  type="button"
                  size="sm"
                  variant="danger"
                  onClick={stopCamera}
                >
                  {lang === "ms" ? "Tutup Kamera" : "Stop Camera"}
                </Button>
              )}
            </div>
          </div>

          {cameraActive && (
            <div className="space-y-2 rounded-xl border-2 bg-black p-2">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                className="max-h-56 w-full rounded-lg object-cover"
              />
              <Button
                type="button"
                size="sm"
                variant="secondary"
                className="w-full"
                onClick={snapPhoto}
              >
                📸 {lang === "ms" ? "Tangkap Gambar Kertas" : "Snap Exam Photo"}
              </Button>
            </div>
          )}

          {imagePreview && (
            <div className="space-y-2 rounded-xl border-2 bg-slate-50 p-3 dark:border-slate-700 dark:bg-[#131f24]">
              <div className="flex items-center justify-between text-xs font-bold text-neutral-600 dark:text-slate-300">
                <span>
                  {lang === "ms"
                    ? "Pratonton Gambar Kertas:"
                    : "Captured Paper Image Preview:"}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setImagePreview(undefined);
                    setPendingPhotoFile(null);
                  }}
                  className="text-rose-600 hover:underline"
                >
                  Remove
                </button>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imagePreview}
                alt="Captured school paper"
                className="max-h-48 w-full rounded-lg border object-contain"
              />
              {pendingPhotoFile && (
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  disabled={isSubmittingAuto}
                  className="w-full gap-1.5"
                  onClick={() => {
                    void handleProcessPendingPhoto();
                  }}
                >
                  <Sparkles className="h-4 w-4" />
                  {lang === "ms"
                    ? "Proses Auto Dokumen (ML)"
                    : "Process Auto Document (ML)"}
                </Button>
              )}
            </div>
          )}
        </div>

        {/* 2. Manual Document */}
        <div className="space-y-4 rounded-2xl border-2 bg-white p-5 dark:border-slate-700 dark:bg-[#1b2b34]">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-extrabold text-neutral-800 dark:text-white">
              2.{" "}
              {lang === "ms"
                ? "Dokumen Manual (Isi Format)"
                : "Manual Document (Fill Format)"}
            </h2>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => setRawText(SAMPLE_EXAM_TEXT)}
              className="text-xs text-sky-600"
            >
              {lang === "ms" ? "Isi Contoh" : "Load Sample"}
            </Button>
          </div>

          <p className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] font-semibold text-neutral-600 dark:border-slate-700 dark:bg-[#131f24] dark:text-slate-300">
            {lang === "ms"
              ? "Format: 1. Soalan / A. Pilihan / B. Pilihan / C. Pilihan / D. Pilihan / Answer: A / Explanation: ..."
              : "Format: 1. Question / A. Option / B. Option / C. Option / D. Option / Answer: A / Explanation: ..."}
          </p>

          <textarea
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            rows={14}
            placeholder={`1. Question text...\nA. Option 1\nB. Option 2\nC. Option 3\nD. Option 4\nAnswer: A\nExplanation: Reason...`}
            className="min-h-[320px] w-full resize-y rounded-xl border-2 p-4 font-mono text-sm leading-relaxed outline-none focus:border-green-500 dark:border-slate-700 dark:bg-[#131f24] dark:text-white"
          />

          <Button
            type="button"
            size="lg"
            variant="secondary"
            className="w-full gap-2"
            onClick={handleSaveManualPaper}
          >
            <Plus className="h-5 w-5" />
            {lang === "ms"
              ? "Terbitkan Kertas Manual"
              : "Publish Manual Document"}
          </Button>
        </div>
      </div>

      {/* Vercel Deployments-Style Online School Papers List */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-lg font-extrabold text-neutral-800 dark:text-white">
            <FileText className="h-5 w-5 text-green-600" />
            {lang === "ms"
              ? "Kertas Sekolah Anda Dalam Talian"
              : "Your Online School Exam Papers"}
          </h2>
          <div className="flex items-center gap-3">
            {isSyncingPapers && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-bold text-sky-700 dark:bg-sky-950/40 dark:text-sky-300">
                <Loader2 className="h-3 w-3 animate-spin" />
                {lang === "ms" ? "Memuatkan..." : "Syncing papers..."}
              </span>
            )}
            {customPapers.length > 0 && (
              <span className="text-xs font-bold text-neutral-400">
                {customPapers.length} / 20{" "}
                {lang === "ms" ? "kertas disimpan" : "papers saved"}
              </span>
            )}
          </div>
        </div>

        {isSyncingPapers && customPapers.length === 0 ? (
          <div className="divide-y rounded-2xl border-2 bg-white shadow-sm dark:divide-slate-700 dark:border-slate-700 dark:bg-[#1b2b34]">
            {[1, 2].map((skeleton) => (
              <div
                key={skeleton}
                className="flex animate-pulse flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center"
              >
                <div className="space-y-2.5">
                  <div className="flex gap-2">
                    <div className="h-5 w-16 rounded-full bg-slate-200 dark:bg-slate-700" />
                    <div className="h-5 w-28 rounded-md bg-slate-200 dark:bg-slate-700" />
                    <div className="h-5 w-24 rounded-md bg-slate-200 dark:bg-slate-700" />
                  </div>
                  <div className="h-5 w-56 rounded-md bg-slate-200 dark:bg-slate-700" />
                  <div className="h-3.5 w-40 rounded-md bg-slate-100 dark:bg-slate-800" />
                </div>
                <div className="flex gap-2">
                  <div className="h-9 w-28 rounded-xl bg-slate-200 dark:bg-slate-700" />
                  <div className="h-9 w-9 rounded-lg bg-slate-100 dark:bg-slate-800" />
                </div>
              </div>
            ))}
          </div>
        ) : customPapers.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed p-8 text-center text-sm text-neutral-500 dark:border-slate-700 dark:text-slate-400">
            {lang === "ms"
              ? "Belum ada kertas sekolah dimuat naik. Muat naik PDF/DOCX di Auto Dokumen atau isi format di Dokumen Manual."
              : "No school papers deployed yet. Upload a PDF/DOCX in Auto Document or fill the format in Manual Document."}
          </div>
        ) : (
          <div className="divide-y rounded-2xl border-2 bg-white shadow-sm dark:divide-slate-700 dark:border-slate-700 dark:bg-[#1b2b34]">
            {customPapers.map((paper) => {
              const status: CustomPaperStatus = paper.status ?? "ready";
              const isReady = status === "ready" && paper.questions.length > 0;
              const subjectObj = SPM_SUBJECTS.find(
                (s) => s.id === paper.subjectId
              );

              return (
                <div
                  key={paper.id}
                  className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <DeploymentStatusBadge status={status} lang={lang} />
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-neutral-600 dark:bg-slate-800 dark:text-slate-300">
                        {paper.mode === "auto" ? "Auto ML" : "Manual"}
                        {paper.sourceFileName ? ` • ${paper.sourceFileName}` : ""}
                      </span>
                      <span className="rounded-md bg-rose-50 px-2 py-0.5 text-[11px] font-extrabold text-rose-700">
                        {paper.schoolName} •{" "}
                        {subjectObj
                          ? t(subjectObj.shortTitle, lang)
                          : paper.subjectId === "others"
                            ? lang === "ms"
                              ? "Lain-lain"
                              : "Others"
                            : paper.subjectId}{" "}
                        •{" "}
                        {paper.form === 0
                          ? lang === "ms"
                            ? "Universiti / Umum"
                            : "University / Others"
                          : `Form ${paper.form}`}
                      </span>
                    </div>

                    <h3 className="truncate text-base font-extrabold text-neutral-800 dark:text-white">
                      {paper.title}
                    </h3>

                    <p
                      className={cn(
                        "text-xs font-medium",
                        status === "error"
                          ? "text-rose-600"
                          : "text-neutral-500 dark:text-slate-300"
                      )}
                    >
                      {paper.processingNote ||
                        `${paper.questions.length} interactive questions`}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <Button
                      size="sm"
                      variant={isReady ? "secondary" : "primaryOutline"}
                      disabled={!isReady}
                      className="gap-1.5"
                      onClick={() => {
                        setActivePaper(paper);
                        if (paper.questions.some((q) => Boolean(q.diagramImage))) {
                          setIsLoadingDiagrams(false);
                          return;
                        }
                        setIsLoadingDiagrams(true);
                        fetch(
                          `/api/school-papers?paperId=${encodeURIComponent(paper.id)}`
                        )
                          .then((r) => (r.ok ? r.json() : null))
                          .then((j: { diagrams?: Record<string, string> } | null) => {
                            const diag = j?.diagrams;
                            if (!diag || Object.keys(diag).length === 0) return;
                            setActivePaper((prev) =>
                              prev && prev.id === paper.id
                                ? {
                                    ...prev,
                                    questions: prev.questions.map((q) => ({
                                      ...q,
                                      diagramImage: diag[q.id] ?? q.diagramImage,
                                    })),
                                  }
                                : prev
                            );
                          })
                          .catch(() => {})
                          .finally(() => {
                            setIsLoadingDiagrams(false);
                          });
                      }}
                    >
                      <Play className="h-4 w-4" />
                      {status === "queued"
                        ? lang === "ms"
                          ? "Giliran..."
                          : "Queued..."
                        : status === "processing"
                          ? lang === "ms"
                            ? "Memproses..."
                            : "Processing..."
                          : status === "error"
                            ? lang === "ms"
                              ? "Ralat"
                              : "Failed"
                            : lang === "ms"
                              ? "Jawab Kuiz"
                              : "Practice Quiz"}
                    </Button>

                    <button
                      type="button"
                      onClick={() => {
                        removeCustomPaper(paper.id);
                        fetch(
                          `/api/school-papers?paperId=${encodeURIComponent(paper.id)}`,
                          { method: "DELETE" }
                        ).catch(() => {});
                      }}
                      className="inline-flex items-center gap-1 rounded-lg px-2.5 py-2 text-xs font-bold text-neutral-500 transition hover:bg-rose-50 hover:text-rose-600"
                      aria-label="Delete paper"
                    >
                      <Trash2 className="h-4 w-4" />
                      <span className="hidden sm:inline">
                        {lang === "ms" ? "Padam" : "Delete"}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
