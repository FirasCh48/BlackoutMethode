import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import { speechLangMap } from "./i18n/translations";
import { extractText, ExtractionError } from "./utils/fileParser";
import {
  buildPlainRedactedText,
  buildRedactionOrder,
  getRedactedSet,
  tokenizeText,
  type Token,
} from "./utils/textProcessor";
import Header from "./components/Header";
import FileUploader from "./components/FileUploader";
import PercentageControls from "./components/PercentageControls";
import BlackoutText from "./components/BlackoutText";
import Toolbar from "./components/Toolbar";
import GuideModal from "./components/GuideModal";

interface DocumentState {
  fileName: string;
  tokens: Token[];
  order: number[];
}

function AppContent() {
  const { t, language } = useLanguage();

  const [doc, setDoc] = useState<DocumentState | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [percent, setPercent] = useState(0);
  const [revealed, setRevealed] = useState<Set<number>>(new Set());
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);

  const contentRef = useRef<HTMLDivElement>(null);

  const redacted = useMemo(() => {
    if (!doc) return new Set<number>();
    return getRedactedSet(doc.order, percent);
  }, [doc, percent]);

  const wordCount = doc?.order.length ?? 0;
  const hiddenCount = redacted.size;

  const handleFileSelected = useCallback(async (file: File) => {
    setIsProcessing(true);
    setError(null);
    try {
      const text = await extractText(file);
      if (!text || text.trim().length === 0) {
        setError(t.uploadEmpty);
        setIsProcessing(false);
        return;
      }
      const tokens = tokenizeText(text);
      const order = buildRedactionOrder(tokens);
      setDoc({ fileName: file.name, tokens, order });
      setPercent(0);
      setRevealed(new Set());
    } catch (err) {
      if (err instanceof ExtractionError) {
        setError(t.uploadError);
      } else {
        setError(t.uploadError);
      }
    } finally {
      setIsProcessing(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t]);

  const handleToggleReveal = useCallback((index: number) => {
    setRevealed((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }, []);

  const handlePercentChange = useCallback((value: number) => {
    setPercent(value);
    setRevealed(new Set());
  }, []);

  const handleResetReveal = useCallback(() => {
    setRevealed(new Set());
  }, []);

  const stopSpeech = useCallback(() => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, []);

  const handleToggleSpeech = useCallback(() => {
    if (!doc) return;
    if (isSpeaking) {
      stopSpeech();
      return;
    }
    window.speechSynthesis.cancel();
    const fullText = doc.tokens.map((tk) => tk.value).join("");
    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.lang = speechLangMap[language];
    utterance.rate = 0.95;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  }, [doc, isSpeaking, language, stopSpeech]);

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  useEffect(() => {
    stopSpeech();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [doc]);

  const handleDownloadTxt = useCallback(() => {
    if (!doc) return;
    const text = buildPlainRedactedText(doc.tokens, redacted);
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${doc.fileName.replace(/\.[^.]+$/, "")}-blackout-${percent}pct.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }, [doc, redacted, percent]);

  const handleDownloadPdf = useCallback(async () => {
    if (!doc || !contentRef.current) return;
    setIsExportingPdf(true);
    try {
      const node = contentRef.current;
      const canvas = await html2canvas(node, {
        scale: 2,
        backgroundColor: "#ffffff",
        useCORS: true,
        windowWidth: node.scrollWidth,
        windowHeight: node.scrollHeight,
        height: node.scrollHeight,
        width: node.scrollWidth,
      });

      const pdf = new jsPDF({ unit: "pt", format: "a4" });
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 24;
      const usableWidth = pageWidth - margin * 2;
      const usableHeight = pageHeight - margin * 2;

      const imgWidth = usableWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      const pageCanvasHeight = Math.floor((usableHeight * canvas.width) / usableWidth);
      let renderedHeight = 0;
      let isFirstPage = true;

      while (renderedHeight < canvas.height) {
        const sliceHeight = Math.min(pageCanvasHeight, canvas.height - renderedHeight);
        const pageCanvas = document.createElement("canvas");
        pageCanvas.width = canvas.width;
        pageCanvas.height = sliceHeight;
        const ctx = pageCanvas.getContext("2d");
        if (ctx) {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, pageCanvas.width, pageCanvas.height);
          ctx.drawImage(
            canvas,
            0,
            renderedHeight,
            canvas.width,
            sliceHeight,
            0,
            0,
            canvas.width,
            sliceHeight,
          );
        }
        const sliceImgHeight = (sliceHeight * imgWidth) / canvas.width;

        if (!isFirstPage) pdf.addPage();
        pdf.addImage(pageCanvas.toDataURL("image/jpeg", 0.95), "JPEG", margin, margin, imgWidth, sliceImgHeight);

        renderedHeight += sliceHeight;
        isFirstPage = false;
      }

      pdf.save(`${doc.fileName.replace(/\.[^.]+$/, "")}-blackout-${percent}pct.pdf`);
      void imgHeight;
    } catch (e) {
      console.error(e);
    } finally {
      setIsExportingPdf(false);
    }
  }, [doc, percent]);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const handleNewDocument = useCallback(() => {
    stopSpeech();
    setDoc(null);
    setError(null);
    setPercent(0);
    setRevealed(new Set());
  }, [stopSpeech]);

  return (
    <div className="min-h-screen bg-slate-50">
      <Header onOpenGuide={() => setIsGuideOpen(true)} onNewDocument={handleNewDocument} hasDocument={!!doc} />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 print:p-0">
        {!doc && (
          <div className="mx-auto max-w-3xl">
            <div className="mb-10 text-center print:hidden">
              <div className="mx-auto mb-4 inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2 14.5 9.5 22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z" />
                </svg>
                {t.appName}
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                {t.heroTitle}
              </h1>
              <p className="mx-auto mt-3 max-w-xl text-slate-500">{t.heroSubtitle}</p>

              <div className="mx-auto mt-6 grid max-w-xl grid-cols-1 gap-2 text-start sm:grid-cols-1">
                {[t.heroBullet1, t.heroBullet2, t.heroBullet3].map((bullet, i) => (
                  <div key={i} className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-600">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    {bullet}
                  </div>
                ))}
              </div>
            </div>

            <FileUploader onFileSelected={handleFileSelected} isProcessing={isProcessing} error={error} />

            <button
              onClick={() => setIsGuideOpen(true)}
              className="mx-auto mt-6 flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:underline print:hidden"
            >
              {t.navGuide}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        )}

        {doc && (
          <div className="space-y-5">
            <div className="print:hidden">
              <Toolbar
                fileName={doc.fileName}
                isSpeaking={isSpeaking}
                onToggleSpeech={handleToggleSpeech}
                onDownloadPdf={handleDownloadPdf}
                isExportingPdf={isExportingPdf}
                onDownloadTxt={handleDownloadTxt}
                onPrint={handlePrint}
                onResetReveal={handleResetReveal}
                onChangeFile={handleNewDocument}
              />
            </div>

            <div className="print:hidden">
              <PercentageControls
                percent={percent}
                onChange={handlePercentChange}
                hiddenCount={hiddenCount}
                totalCount={wordCount}
              />
            </div>

            <p className="text-xs font-medium text-slate-400 print:hidden">{t.clickHint}</p>

            <BlackoutText
              ref={contentRef}
              tokens={doc.tokens}
              redacted={redacted}
              revealed={revealed}
              onToggleReveal={handleToggleReveal}
            />
          </div>
        )}
      </main>

      <footer className="border-t border-slate-200 py-6 text-center text-xs text-slate-400 print:hidden">
        {t.footerText}
      </footer>

      {isGuideOpen && <GuideModal onClose={() => setIsGuideOpen(false)} />}
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
