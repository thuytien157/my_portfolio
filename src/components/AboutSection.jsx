import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { useLang } from "../context/LanguageContext";
import { Terminal, ShieldCheck, Rocket } from "lucide-react";

const stepIcons = [
  <Terminal size={28} />,
  <ShieldCheck size={28} />,
  <Rocket size={28} />,
];

export default function AboutSection() {
  const { isDark } = useTheme();
  const { t } = useLang();
  const [index, setIndex] = useState(0);

  const slides = t("aboutSlides") || [];

  const nextSlide = () => setIndex((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setIndex((prev) => (prev - 1 + slides.length) % slides.length);

  const themeStyles = isDark
    ? {
        bg: "bg-[#0a0c10]",
        text: "text-white",
        accent: "text-[#4fd1c5]",
        border: "border-[#4fd1c5]/30",
        btnHover: "hover:bg-[#4fd1c5] hover:border-[#4fd1c5]",
      }
    : {
        bg: "bg-[#0f172a]",
        text: "text-white",
        accent: "text-[#4fd1c5]",
        border: "border-white/30",
        btnHover: "hover:bg-[#4fd1c5] hover:text-slate-950 hover:border-[#4fd1c5]",
      };

  return (
    <section
      className={`relative min-h-[85vh] w-full flex items-center justify-center py-24 overflow-hidden transition-colors duration-1000 ${themeStyles.bg}`}
    >
      <div className="container mx-auto px-6 md:px-20 flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Left: Interactive 3-Step Client Process Visual */}
        <div className="relative w-full md:w-1/2 flex items-center justify-center">
          <div className="w-full max-w-md space-y-4">
            {slides.map((step, i) => {
              const active = i === index;
              return (
                <motion.button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  animate={{ scale: active ? 1.02 : 0.98, opacity: active ? 1 : 0.55 }}
                  className={`w-full text-left p-5 rounded-2xl border transition-all flex items-center gap-4 ${
                    active
                      ? "bg-[#4fd1c5]/15 border-[#4fd1c5] shadow-[0_0_30px_rgba(79,209,197,0.15)]"
                      : "bg-white/[0.03] border-white/10 hover:border-white/25"
                  }`}
                >
                  <div
                    className={`p-3 rounded-xl ${
                      active ? "bg-[#4fd1c5] text-slate-950" : "bg-white/5 text-[#4fd1c5]"
                    }`}
                  >
                    {stepIcons[i % stepIcons.length]}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#4fd1c5]">
                      STEP 0{i + 1}
                    </span>
                    <div className="text-base font-black uppercase tracking-tight text-white">
                      {step.stepLabel || step.title}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Right: Slide Detail */}
        <div className={`w-full md:w-1/2 ${themeStyles.text} z-10`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#4fd1c5] block mb-3">
                {t("aboutEyebrow")}
              </span>
              <h2 className={`text-4xl md:text-6xl font-black tracking-tighter leading-none mb-6 uppercase ${themeStyles.accent}`}>
                {slides[index]?.title}
              </h2>
              <p className="text-base md:text-lg font-medium leading-relaxed max-w-md text-slate-300">
                {slides[index]?.desc}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex gap-4 mt-10">
            {[prevSlide, nextSlide].map((fn, i) => (
              <button
                key={i}
                onClick={fn}
                className={`w-12 h-12 border-2 ${themeStyles.border} rounded-full flex items-center justify-center transition-all duration-300 group ${themeStyles.btnHover}`}
              >
                <span className="text-xl group-active:scale-90">{i === 0 ? "←" : "→"}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute right-[-2%] top-1/2 -translate-y-1/2 rotate-90 origin-center hidden lg:block pointer-events-none">
        <span className="text-[8rem] font-black uppercase select-none opacity-5 text-[#4fd1c5]">
          {t("aboutTitle")}
        </span>
      </div>
    </section>
  );
}
