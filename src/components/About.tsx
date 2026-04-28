"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { ShieldCheck, Users, Award, Zap } from "lucide-react";

const highlights = [
  { icon: ShieldCheck, label: "Segurança garantida" },
  { icon: Users, label: "Equipe especializada" },
  { icon: Award, label: "9+ anos de excelência" },
  { icon: Zap, label: "Agilidade comprovada" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="sobre"
      className="section-padding bg-slate-50"
      aria-labelledby="about-title"
    >
      <div className="container-max">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center"
        >
          {/* Text column */}
          <div className="order-2 lg:order-1">
            <motion.span
              variants={itemVariants}
              className="inline-block text-sm font-semibold text-accent-500 uppercase tracking-widest mb-3"
            >
              Quem Somos
            </motion.span>

            <motion.h2
              id="about-title"
              variants={itemVariants}
              className="text-3xl sm:text-4xl font-extrabold text-midnight-900 leading-tight mb-6"
            >
              9 anos conectando São Paulo{" "}
              <span className="text-brand-600">em velocidade recorde</span>
            </motion.h2>

            <motion.p variants={itemVariants} className="text-slate-600 leading-relaxed mb-4">
              A <strong className="text-midnight-900">Coopstar Express</strong> é
              uma empresa especializada no serviço de entregas e coletas,
              atuando há mais de nove anos no mercado. Oferecemos ótimos serviços
              e desempenhamos uma função importante para nossos clientes:{" "}
              <strong className="text-midnight-900">
                agilizar os mais diversos serviços
              </strong>
              , tornando-nos uma empresa de destaque neste segmento.
            </motion.p>

            <motion.p variants={itemVariants} className="text-slate-600 leading-relaxed mb-8">
              Atendemos em <strong className="text-midnight-900">São Paulo (Capital)</strong>{" "}
              e <strong className="text-midnight-900">Grande São Paulo</strong> com
              uma equipe especializada para suprir a necessidade e garantir o
              êxito de sua empresa. Funcionamos{" "}
              <strong className="text-midnight-900">24 horas</strong>, de
              Segunda a Segunda-feira.
            </motion.p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {highlights.map(({ icon: Icon, label }) => (
                <motion.div
                  key={label}
                  variants={itemVariants}
                  className="flex items-center gap-3 bg-white p-3 rounded-xl border border-slate-100 shadow-sm"
                >
                  <div className="w-8 h-8 rounded-lg bg-brand-50 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-brand-600" />
                  </div>
                  <span className="text-xs font-bold text-midnight-800">{label}</span>
                </motion.div>
              ))}
            </div>

            <motion.div variants={itemVariants}>
              <button
                onClick={() =>
                  document
                    .getElementById("contato")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold px-6 py-3 rounded-xl transition-all hover:shadow-lg hover:shadow-brand-600/25 hover:-translate-y-0.5"
              >
                Faça seu cadastro
              </button>
            </motion.div>
          </div>

          {/* Image Column */}
          <motion.div
            variants={itemVariants}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <Image
                src="/images/motoboy.png"
                alt="Motoboy profissional da Coopstar Express"
                width={600}
                height={700}
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
              />
              {/* Decorative tag */}
              <div className="absolute bottom-4 left-4 right-4 glass p-4 rounded-xl">
                <p className="text-white text-sm font-bold flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  Pronto para coletar agora em SP
                </p>
              </div>
            </div>
            
            {/* Background pattern */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-accent-500/10 rounded-full blur-2xl z-0" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-brand-600/10 rounded-full blur-3xl z-0" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
