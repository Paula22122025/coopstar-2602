"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ClipboardList, CalendarCheck, PackageCheck, ThumbsUp } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    number: "01",
    title: "Solicite",
    description:
      "Entre em contato por telefone ou preencha o formulário. Nos informe o que precisa e onde buscar.",
  },
  {
    icon: CalendarCheck,
    number: "02",
    title: "Agendamos",
    description:
      "Confirmamos o horário de coleta com hora marcada. Você sabe exatamente quando passaremos.",
  },
  {
    icon: PackageCheck,
    number: "03",
    title: "Coletamos",
    description:
      "Nosso motoboy especializado retira o item no local combinado com total segurança e agilidade.",
  },
  {
    icon: ThumbsUp,
    number: "04",
    title: "Entregamos",
    description:
      "Entrega realizada no destino. Missão cumprida — simples, rápido e confiável como deve ser.",
  },
];

export default function HowWeWork() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="como-funciona"
      className="section-padding bg-midnight-900 relative overflow-hidden"
      aria-labelledby="how-title"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-midnight-900 to-midnight-800 z-0" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-600/10 rounded-full blur-3xl z-0" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl z-0" />

      <div className="container-max relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-semibold text-accent-500 uppercase tracking-widest mb-3"
          >
            Como Funciona
          </motion.span>
          <motion.h2
            id="how-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-white mb-4"
          >
            Do pedido à entrega em{" "}
            <span className="text-gradient">4 passos simples</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 max-w-lg mx-auto"
          >
            Processo ágil, transparente e sem burocracia. Você foca no seu
            negócio, nós cuidamos da entrega.
          </motion.p>
        </div>

        {/* Steps */}
        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-brand-700 via-accent-500 to-brand-700 z-0" />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative z-10 flex flex-col items-center text-center group"
              >
                {/* Icon circle */}
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-midnight-700 border border-white/10 flex items-center justify-center group-hover:border-brand-500/50 group-hover:bg-midnight-600 transition-all duration-300 shadow-lg">
                    <Icon className="w-8 h-8 text-brand-400 group-hover:text-accent-400 transition-colors" />
                  </div>
                  {/* Step number badge */}
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-accent-500 text-white text-xs font-bold flex items-center justify-center shadow-md">
                    {i + 1}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* CTA bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-14 text-center"
        >
          <button
            onClick={() =>
              document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-white font-bold px-8 py-3.5 rounded-xl transition-all hover:shadow-xl hover:shadow-accent-500/30 hover:-translate-y-1"
          >
            Quero minha primeira coleta
          </button>
        </motion.div>
      </div>
    </section>
  );
}
