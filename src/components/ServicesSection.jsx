import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { useLang } from "../context/LanguageContext";
import { Wrench, Workflow, PlugZap, Film, CheckCircle2, ArrowUpRight } from "lucide-react";

const icons = [
  <Wrench size={22} />,
  <Workflow size={22} />,
  <PlugZap size={22} />,
  <Film size={22} />,
];

export default function ServicesSection() {
  const { isDark } = useTheme();
  const { t } = useLang();

  const items = t("servicesItems") || [];
  const cta = t("servicesCta") || {};

  const scrollToHome = (e) => {
    e.preventDefault();
    const elem = document.getElementById("home");
    if (elem) {
      window.scrollTo({ top: elem.offsetTop - 80, behavior: "smooth" });
    }
  };

  return (
    <section
      className={`py-24 px-6 md:px-20 transition-colors duration-1000 relative overflow-hidden ${
        isDark ? "bg-[#0d1117]" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div>
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#4fd1c5] block mb-3">
              {t("servicesEyebrow")}
            </span>
            <h2
              className={`text-5xl md:text-7xl font-black tracking-tighter leading-none uppercase ${
                isDark ? "text-white" : "text-slate-900"
              }`}
            >
              {t("servicesTitle")}
            </h2>
          </div>
          <p
            className={`text-sm max-w-md font-medium ${
              isDark ? "text-slate-400" : "text-slate-600"
            }`}
          >
            {t("servicesSubtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`group p-8 rounded-2xl border transition-all duration-300 ${
                isDark
                  ? "bg-white/[0.02] border-white/10 hover:border-[#4fd1c5]/50 hover:bg-white/[0.04]"
                  : "bg-slate-50/80 border-slate-200/80 hover:border-[#4fd1c5] hover:bg-white hover:shadow-xl"
              }`}
            >
              <div className="flex items-start justify-between mb-6">
                <div className="p-3 rounded-xl bg-[#4fd1c5]/15 text-[#4fd1c5]">
                  {icons[i % icons.length]}
                </div>
                <span
                  className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${
                    isDark
                      ? "bg-white/5 text-[#4fd1c5]"
                      : "bg-[#4fd1c5]/15 text-teal-800"
                  }`}
                >
                  {service.turnaround}
                </span>
              </div>

              <h3
                className={`text-xl font-black tracking-tight mb-3 ${
                  isDark ? "text-white" : "text-slate-900"
                }`}
              >
                {service.title}
              </h3>

              <p
                className={`text-sm leading-relaxed mb-6 ${
                  isDark ? "text-slate-400" : "text-slate-600"
                }`}
              >
                {service.desc}
              </p>

              <ul className="space-y-2">
                {service.bullets?.map((b, idx) => (
                  <li
                    key={idx}
                    className={`flex items-center gap-2 text-xs font-semibold ${
                      isDark ? "text-slate-300" : "text-slate-700"
                    }`}
                  >
                    <CheckCircle2 size={14} className="text-[#4fd1c5] shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Trust CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`mt-10 p-6 md:p-8 rounded-2xl border flex flex-col md:flex-row items-start md:items-center justify-between gap-6 ${
            isDark
              ? "bg-[#4fd1c5]/10 border-[#4fd1c5]/30"
              : "bg-slate-900 border-slate-900 text-white"
          }`}
        >
          <div>
            <h4 className="text-lg font-black tracking-tight text-white mb-1">
              {cta.title}
            </h4>
            <p className="text-xs md:text-sm text-slate-300">{cta.desc}</p>
          </div>
          <a
            href="#home"
            onClick={scrollToHome}
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#4fd1c5] text-slate-950 font-black text-xs uppercase tracking-widest hover:bg-white transition-colors"
          >
            {cta.button}
            <ArrowUpRight size={15} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
