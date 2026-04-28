"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Zap, Package, MapPin, Clock, Building2, Bike } from "lucide-react";

const services = [
  {
    icon: Bike,
    title: "Moto Frete",
    tag: "Mais popular",
    tagColor: "bg-accent-500",
    description:
      "Entregas rápidas de documentos e pequenos volumes de um ponto a outro da cidade. Inclui serviços bancários, cartorários, despachos e retiradas em aeroportos.",
    features: ["Documentos urgentes", "Serviços bancários", "Cartório e despachos", "Aeroportos"],
    color: "from-brand-700 to-brand-900",
    iconBg: "bg-brand-600",
  },
  {
    icon: Package,
    title: "Delivery",
    tag: "Para empresas",
    tagColor: "bg-brand-600",
    description:
      "Se sua empresa tem grande volume de documentos ou encomendas leves, implantamos um serviço de delivery personalizado com o melhor custo-benefício.",
    features: ["Farmácias", "Pizzarias e restaurantes", "Auto peças", "Grandes volumes"],
    color: "from-midnight-800 to-midnight-900",
    iconBg: "bg-accent-500",
  },
  {
    icon: MapPin,
    title: "Fora da Capital",
    tag: "Grande SP",
    tagColor: "bg-slate-600",
    description:
      "Cobertura estendida para toda a Grande São Paulo. Confira nossa tabela de preços para serviços além da capital com a mesma agilidade e confiança.",
    features: ["Grande São Paulo", "Tabela de preços transparente", "Agendamento garantido", "Rastreamento"],
    color: "from-slate-700 to-slate-900",
    iconBg: "bg-slate-600",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      id="servicos"
      className="section-padding bg-white"
      aria-labelledby="services-title"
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
            Nossos Serviços
          </motion.span>
          <motion.h2
            id="services-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-midnight-900 mb-4"
          >
            A solução certa para cada entrega
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 max-w-xl mx-auto"
          >
            Selecione o serviço ideal para o seu negócio e agilize sua logística
            hoje mesmo.
          </motion.p>
        </div>

        {/* Cards */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-6"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                variants={cardVariants}
                className={`group relative bg-gradient-to-br ${service.color} rounded-2xl p-7 text-white overflow-hidden hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 cursor-default`}
              >
                {/* Decorative circle */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full" />
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white/5 rounded-full" />

                {/* Tag */}
                <span
                  className={`inline-block ${service.tagColor} text-white text-xs font-bold px-3 py-1 rounded-full mb-5`}
                >
                  {service.tag}
                </span>

                {/* Icon */}
                <div
                  className={`w-14 h-14 ${service.iconBg} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}
                >
                  <Icon className="w-7 h-7 text-white" />
                </div>

                {/* Title + description */}
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-white/75 text-sm leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-sm text-white/80"
                    >
                      <Zap className="w-3.5 h-3.5 text-accent-400 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-10 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4">
            <Clock className="w-5 h-5 text-accent-500" />
            <p className="text-slate-700 font-medium">
              Funcionamos <strong>24 horas por dia</strong>, 7 dias por semana.{" "}
              <button
                onClick={() =>
                  document
                    .getElementById("contato")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="text-brand-600 hover:text-brand-700 font-semibold underline underline-offset-2"
              >
                Solicite agora
              </button>
            </p>
            <Building2 className="w-5 h-5 text-slate-400" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

