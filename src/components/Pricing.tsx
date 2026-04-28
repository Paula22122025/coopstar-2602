"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, CheckCircle2, ArrowRight } from "lucide-react";

const zones = [
  {
    region: "São Paulo — Capital",
    highlight: true,
    services: [
      "Moto Frete expresso",
      "Delivery de documentos",
      "Serviços bancários",
      "Cartório e despachos",
      "Retiradas em aeroportos",
    ],
  },
  {
    region: "Grande São Paulo",
    highlight: false,
    services: [
      "Entregas intermunicipais",
      "Agendamento com hora marcada",
      "Tabela de preços transparente",
      "Coletas programadas",
      "Atendimento dedicado",
    ],
  },
];

const features = [
  { icon: Clock, label: "24h por dia", sub: "Segunda a Segunda-feira" },
  { icon: MapPin, label: "SP Capital", sub: "Cobertura total" },
  { icon: MapPin, label: "Grande SP", sub: "RMSP completa" },
];

export default function Pricing() {
  return (
    <section
      id="cobertura"
      className="section-padding bg-slate-50"
      aria-labelledby="pricing-title"
    >
      <div className="container-max">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-semibold text-accent-500 uppercase tracking-widest mb-3"
          >
            Cobertura & Preços
          </motion.span>
          <motion.h2
            id="pricing-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-midnight-900 mb-4"
          >
            Atendemos onde você precisa
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 max-w-lg mx-auto"
          >
            Preços justos e transparentes para SP Capital e toda a Grande São Paulo.
          </motion.p>
        </div>

        {/* Feature pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {features.map(({ icon: Icon, label, sub }) => (
            <div
              key={label + sub}
              className="flex items-center gap-3 bg-white border border-slate-200 rounded-xl px-5 py-3 shadow-sm"
            >
              <div className="w-9 h-9 rounded-lg bg-brand-50 flex items-center justify-center">
                <Icon className="w-4 h-4 text-brand-600" />
              </div>
              <div>
                <p className="font-bold text-midnight-900 text-sm">{label}</p>
                <p className="text-slate-400 text-xs">{sub}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Zone cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {zones.map((zone, i) => (
            <motion.div
              key={zone.region}
              initial={{ opacity: 0, x: i === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className={`rounded-2xl p-7 ${
                zone.highlight
                  ? "bg-gradient-to-br from-brand-700 to-brand-900 text-white shadow-xl shadow-brand-900/30"
                  : "bg-white border border-slate-200 text-midnight-900 shadow-sm"
              }`}
            >
              <div className="flex items-center gap-2 mb-5">
                <MapPin
                  className={`w-5 h-5 ${zone.highlight ? "text-accent-400" : "text-brand-600"}`}
                />
                <h3
                  className={`text-lg font-bold ${
                    zone.highlight ? "text-white" : "text-midnight-900"
                  }`}
                >
                  {zone.region}
                </h3>
              </div>
              <ul className="space-y-3">
                {zone.services.map((s) => (
                  <li key={s} className="flex items-center gap-2.5 text-sm">
                    <CheckCircle2
                      className={`w-4 h-4 flex-shrink-0 ${
                        zone.highlight ? "text-accent-400" : "text-brand-600"
                      }`}
                    />
                    <span className={zone.highlight ? "text-white/85" : "text-slate-600"}>
                      {s}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-r from-accent-500 to-accent-600 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-accent-500/20"
        >
          <div>
            <p className="text-white/80 text-sm font-medium mb-1">Sem surpresas</p>
            <h3 className="text-white text-xl font-extrabold">
              Solicite uma cotação personalizada
            </h3>
            <p className="text-white/75 text-sm mt-1">
              Fale conosco e receba um preço sob medida para a necessidade da sua empresa.
            </p>
          </div>
          <button
            onClick={() =>
              document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" })
            }
            className="flex-shrink-0 flex items-center gap-2 bg-white text-accent-600 font-bold px-7 py-3.5 rounded-xl hover:bg-white/90 transition-all hover:shadow-lg hover:-translate-y-0.5 whitespace-nowrap"
          >
            Solicitar Cotação
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}

