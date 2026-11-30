"use client";

import { useRef, useState } from "react";

import {
  Camera,
  FileText,
  Play,
  Plus,
  Trash2,
  Upload,
  Video,
} from "lucide-react";
import { toast } from "sonner";

import { SpmQuizRunner, type QuizItem } from "@/components/spm-quiz-runner";
import { Button } from "@/components/ui/button";
import {
  MAX_TEXT_LENGTH,
  parseExamTextToQuestions,
  sanitizeText,
  validateDocumentUpload,
  validateImageUpload,
} from "@/lib/security";
import { t } from "@/lib/i18n";
import { SPM_SUBJECTS } from "@/lib/spm-data";
import {
  useExamkuStore,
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

export default function UploadSchoolPaperPage() {
  const { lang, customPapers, addCustomPaper, removeCustomPaper } =
    useExamkuStore();

  const [title, setTitle] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [subjectId, setSubjectId] = useState("sejarah");
  const [form, setForm] = useState<4 | 5>(5);
  const [rawText, setRawText] = useState("");
  const [imagePreview, setImagePreview] = useState<string | undefined>(
    undefined
  );

  // Live camera capture state
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const streamRef = useRef<MediaStream | null>(null);

  // Active quiz state
  const [activePaper, setActivePaper] = useState<CustomSchoolPaper | null>(
    null
  );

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
    const dataUrl = canvas.toDataURL("image/jpeg", 0.8);
    setImagePreview(dataUrl);
    stopCamera();
    toast.success(
      lang === "ms"
        ? "Gambar kertas peperiksaan berjaya dirakam!"
        : "Exam paper photo captured!"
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
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImagePreview(reader.result);
        toast.success("Image loaded safely.");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDocumentFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const check = validateDocumentUpload(file);
    if (!check.ok) {
      toast.error(check.error);
      return;
    }
    const text = await file.text();
    setRawText(sanitizeText(text, MAX_TEXT_LENGTH));
    if (!title) {
      setTitle(sanitizeText(file.name.replace(/\.[^.]+$/, ""), 80));
    }
    toast.success("Document text imported and sanitized.");
  };

  const handleSaveOnlinePaper = () => {
    const cleanTitle = sanitizeText(title, 100);
    const cleanSchool = sanitizeText(schoolName, 80) || "My School";

    if (!cleanTitle) {
      toast.error(
        lang === "ms"
          ? "Sila masukkan tajuk kertas peperiksaan."
          : "Please enter a title for your exam paper."
      );
      return;
    }

    const parsed = parseExamTextToQuestions(rawText);
    if (parsed.length === 0) {
      toast.error(
        lang === "ms"
          ? "Sila masukkan sekurang-kurangnya satu soalan bernombor (cth: 1. Soalan...)."
          : "Please paste or upload at least 1 numbered question (e.g. 1. Question...)."
      );
      return;
    }

    const paper: CustomSchoolPaper = {
      id: `school-${Date.now()}`,
      title: cleanTitle,
      schoolName: cleanSchool,
      subjectId,
      form,
      createdAt: new Date().toISOString(),
      imagePreview,
      questions: parsed,
    };

    addCustomPaper(paper);
    setTitle("");
    setSchoolName("");
    setRawText("");
    setImagePreview(undefined);
    toast.success(
      lang === "ms"
        ? `Berjaya dimuat naik (${parsed.length} soalan sedia dijawab dalam talian)!`
        : `Paper published online (${parsed.length} interactive questions ready)!`
    );
  };

  if (activePaper) {
    const quizQuestions: QuizItem[] = activePaper.questions.map((q) => ({
      id: q.id,
      type: "SELECT",
      yearTag: activePaper.schoolName,
      question: q.question,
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
        form={activePaper.form}
        lessonId={activePaper.id}
        drillKind="school"
        questions={quizQuestions}
        backHref="/upload"
        onFinishCustom={() => setActivePaper(null)}
      />
    );
  }

  return (
    <div className="mx-auto max-w-[960px] space-y-6 px-4 pb-16">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-extrabold text-neutral-800">
          <Camera className="h-7 w-7 text-rose-500" />
          {lang === "ms"
            ? "Muat Naik atau Imbas Kertas Peperiksaan Sekolah"
            : "Insert Document or Capture School Exam Paper Online"}
        </h1>
        <p className="mt-1 text-sm text-neutral-500">
          {lang === "ms"
            ? "Rakam gambar kertas ujian sekolah anda atau muat naik dokumen soalan untuk dijadikan kuiz dalam talian."
            : "Capture a photo of your school exam paper or insert a document to convert it into an interactive online quiz."}
        </p>
      </div>

      {/* Builder Form */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Left: Metadata & Camera/File Upload */}
        <div className="space-y-4 rounded-2xl border-2 bg-white p-5">
          <h2 className="text-base font-extrabold text-neutral-800">
            1.{" "}
            {lang === "ms"
              ? "Maklumat & Kamera / Dokumen"
              : "Paper Details & Capture / Document"}
          </h2>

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
              className="w-full rounded-xl border-2 px-3 py-2 text-sm font-medium outline-none focus:border-green-500"
            />

            <input
              type="text"
              value={schoolName}
              onChange={(e) => setSchoolName(e.target.value)}
              placeholder={
                lang === "ms"
                  ? "Nama Sekolah (Pilihan)"
                  : "School Name (Optional)"
              }
              className="w-full rounded-xl border-2 px-3 py-2 text-sm font-medium outline-none focus:border-green-500"
            />

            <div className="grid grid-cols-2 gap-3">
              <select
                value={subjectId}
                onChange={(e) => setSubjectId(e.target.value)}
                className="rounded-xl border-2 bg-white px-3 py-2 text-sm font-bold"
              >
                {SPM_SUBJECTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {t(s.shortTitle, lang)}
                  </option>
                ))}
              </select>

              <select
                value={form}
                onChange={(e) => setForm(Number(e.target.value) as 4 | 5)}
                className="rounded-xl border-2 bg-white px-3 py-2 text-sm font-bold"
              >
                <option value={4}>Form 4 / Tingkatan 4</option>
                <option value={5}>Form 5 / Tingkatan 5</option>
              </select>
            </div>
          </div>

          {/* Camera & Upload Controls */}
          <div className="flex flex-wrap gap-2 pt-2">
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-b-4 bg-white px-3 py-2 text-xs font-extrabold text-neutral-700 hover:bg-slate-50">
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

            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-b-4 bg-white px-3 py-2 text-xs font-extrabold text-neutral-700 hover:bg-slate-50">
              <Upload className="h-4 w-4 text-sky-600" />
              {lang === "ms" ? "Muat Naik Dokumen (.txt/.md)" : "Insert Document (.txt/.md)"}
              <input
                type="file"
                accept=".txt,.md,.csv,.json"
                onChange={handleDocumentFile}
                className="hidden"
              />
            </label>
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
            <div className="space-y-2 rounded-xl border-2 bg-slate-50 p-3">
              <div className="flex items-center justify-between text-xs font-bold text-neutral-600">
                <span>
                  {lang === "ms"
                    ? "Pratonton Gambar Kertas:"
                    : "Captured Paper Image Preview:"}
                </span>
                <button
                  type="button"
                  onClick={() => setImagePreview(undefined)}
                  className="text-rose-600 hover:underline"
                >
                  Remove
                </button>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imagePreview}
                alt="Captured school paper"
                className="max-h-56 w-full rounded-lg border object-contain"
              />
            </div>
          )}
        </div>

        {/* Right: Exam Question Text / Parser */}
        <div className="space-y-4 rounded-2xl border-2 bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-neutral-800">
              2.{" "}
              {lang === "ms"
                ? "Teks Soalan Peperiksaan"
                : "Exam Questions (Paste or Auto-Import)"}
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

          <textarea
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            rows={11}
            placeholder={`1. Question text...\nA. Option 1\nB. Option 2\nC. Option 3\nD. Option 4\nAnswer: A\nExplanation: Reason...`}
            className="w-full rounded-xl border-2 p-3 font-mono text-xs outline-none focus:border-green-500"
          />

          <Button
            type="button"
            size="lg"
            variant="secondary"
            className="w-full gap-2"
            onClick={handleSaveOnlinePaper}
          >
            <Plus className="h-5 w-5" />
            {lang === "ms"
              ? "Terbitkan Kertas Dalam Talian"
              : "Publish School Paper Online"}
          </Button>
        </div>
      </div>

      {/* Saved Online School Papers */}
      <div className="space-y-3">
        <h2 className="flex items-center gap-2 text-lg font-extrabold text-neutral-800">
          <FileText className="h-5 w-5 text-green-600" />
          {lang === "ms"
            ? "Kertas Sekolah Anda Dalam Talian"
            : "Your Online School Exam Papers"}
        </h2>

        {customPapers.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed p-8 text-center text-sm text-neutral-500">
            {lang === "ms"
              ? "Belum ada kertas sekolah dimuat naik. Muat naik dokumen atau klik 'Isi Contoh' di atas untuk mencuba."
              : "No school papers published yet. Insert a document, capture a photo, or click 'Load Sample' above to try."}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {customPapers.map((paper) => (
              <div
                key={paper.id}
                className="flex flex-col justify-between rounded-2xl border-2 bg-white p-4 shadow-sm"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="rounded-md bg-rose-50 px-2 py-0.5 text-[11px] font-extrabold text-rose-700">
                        {paper.schoolName} • Form {paper.form}
                      </span>
                      <h3 className="mt-1 text-base font-extrabold text-neutral-800">
                        {paper.title}
                      </h3>
                      <p className="text-xs text-neutral-500">
                        {paper.questions.length} interactive questions
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeCustomPaper(paper.id)}
                      className="text-neutral-400 hover:text-rose-600"
                      aria-label="Delete paper"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  {paper.imagePreview && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={paper.imagePreview}
                      alt={paper.title}
                      className="mt-3 max-h-32 w-full rounded-lg border object-cover"
                    />
                  )}
                </div>

                <Button
                  size="sm"
                  variant="secondary"
                  className="mt-4 w-full gap-1.5"
                  onClick={() => setActivePaper(paper)}
                >
                  <Play className="h-4 w-4" />
                  {lang === "ms" ? "Jawab Dalam Talian" : "Practice Online"}
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
