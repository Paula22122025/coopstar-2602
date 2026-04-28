"use client";

import { motion } from "framer-motion";
import { ArrowRight, Clock, MapPin, ChevronDown } from "lucide-react";

const stats = [
  { value: "9+", label: "Anos de mercado" },
  { value: "24h", label: "Funcionamento" },
  { value: "SP+RMSP", label: "Cobertura" },
  { value: "100%", label: "Dedicação" },
];

export default function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-midnight-900"
      aria-label="Apresentação Coopstar Express"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-midnight-900 via-midnight-800 to-brand-950 z-0" />

      {/* Decorative orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-brand-600/20 rounded-full blur-3xl z-0" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent-500/15 rounded-full blur-3xl z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-700/10 rounded-full blur-3xl z-0" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 container-max section-padding flex flex-col justify-center min-h-screen">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 glass border border-brand-500/30 text-brand-300 text-sm font-medium px-4 py-2 rounded-full mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-accent-500 animate-pulse" />
            Funcionamos 24h · Segunda a Segunda
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] tracking-tight mb-6"
          >
            Sua entrega no{" "}
            <span className="text-gradient">horário certo.</span>
            <br />
            Sempre.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-slate-300 leading-relaxed mb-8 max-w-xl"
          >
            Há mais de{" "}
            <strong className="text-white">9 anos</strong> a Coopstar Express
            conecta São Paulo com agilidade e segurança. Moto frete, delivery e
            coletas para{" "}
            <strong className="text-white">SP Capital e Grande SP</strong>.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <button
              onClick={() => scrollTo("contato")}
              id="hero-cta-primary"
              className="group flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-white font-bold px-7 py-3.5 rounded-xl transition-all hover:shadow-xl hover:shadow-accent-500/30 hover:-translate-y-1 active:translate-y-0 text-base"
            >
              Solicitar Coleta Agora
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollTo("cobertura")}
              id="hero-cta-secondary"
              className="flex items-center gap-2 glass border border-white/20 text-white hover:bg-white/10 font-semibold px-7 py-3.5 rounded-xl transition-all text-base"
            >
              Ver Cobertura & Preços
            </button>
          </motion.div>

          {/* Info pills */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-3"
          >
            <span className="flex items-center gap-1.5 text-sm text-slate-400">
              <Clock className="w-4 h-4 text-accent-500" />
              Agendamento com hora marcada
            </span>
            <span className="text-slate-600 hidden sm:inline">·</span>
            <span className="flex items-center gap-1.5 text-sm text-slate-400">
              <MapPin className="w-4 h-4 text-accent-500" />
              Av. Juruçê, 898 – Moema, SP
            </span>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass border border-white/10 rounded-xl p-4 text-center"
            >
              <div className="text-2xl font-extrabold text-white mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-slate-400 font-medium uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        onClick={() => scrollTo("sobre")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 hover:text-white transition-colors z-10"
        aria-label="Rolar para baixo"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </motion.button>
    </section>
  );
}

