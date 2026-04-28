"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, AlertCircle } from "lucide-react";

type FormData = {
  nome: string;
  email: string;
  assunto: string;
  mensagem: string;
};

const contactInfo = [
  {
    icon: Phone,
    label: "Telefone",
    value: "(11) 5052-3563 / 5051-4442",
    href: "tel:1150523563",
  },
  {
    icon: Mail,
    label: "E-mail",
    value: "coopstar_express@hotmail.com",
    href: "mailto:coopstar_express@hotmail.com",
  },
  {
    icon: MapPin,
    label: "Endereço",
    value: "Av. Juruçê, 898 — Moema, São Paulo-SP",
    href: "https://maps.google.com/?q=Av+Juruce+898+Moema+Sao+Paulo",
  },
  {
    icon: Clock,
    label: "Horário",
    value: "24h · Segunda a Segunda-feira",
    href: null,
  },
];

export default function Contact() {
  const [submitState, setSubmitState] = useState<"idle" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    // Simulates submission — integrate with EmailJS/Resend/backend as needed
    await new Promise((r) => setTimeout(r, 1200));
    try {
      console.log("Form data:", data);
      setSubmitState("success");
      reset();
      setTimeout(() => setSubmitState("idle"), 5000);
    } catch {
      setSubmitState("error");
      setTimeout(() => setSubmitState("idle"), 4000);
    }
  };

  return (
    <section
      id="contato"
      className="section-padding bg-midnight-900 relative overflow-hidden"
      aria-labelledby="contact-title"
    >
      {/* Bg decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-midnight-900 via-midnight-800 to-midnight-900 z-0" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-600/10 rounded-full blur-3xl z-0" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl z-0" />

      <div className="container-max relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sm font-semibold text-accent-500 uppercase tracking-widest mb-3"
          >
            Contato
          </motion.span>
          <motion.h2
            id="contact-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-white mb-4"
          >
            Fale com a nossa equipe
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 max-w-lg mx-auto"
          >
            Faça seu cadastro, solicite uma coleta ou tire dúvidas. Respondemos
            rapidamente!
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left — Contact info + map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            {/* Info cards */}
            <div className="space-y-3">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <div
                  key={label}
                  className="glass border border-white/10 rounded-xl p-4 flex items-start gap-4 hover:border-brand-500/30 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-brand-600/30 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-brand-400" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs font-medium uppercase tracking-wide mb-0.5">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="text-white text-sm font-medium hover:text-brand-300 transition-colors"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-white text-sm font-medium">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Google Maps embed */}
            <div className="rounded-xl overflow-hidden border border-white/10 flex-1 min-h-[200px]">
              <iframe
                title="Localização Coopstar Express — Av. Juruçê 898, Moema"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.7055703637267!2d-46.66293!3d-23.59763!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce5a1b2be3c9b5%3A0x2e3f7dc6bc3f5c3a!2sAv.+Juru%C3%A7%C3%AA%2C+898+-+Moema%2C+S%C3%A3o+Paulo+-+SP!5e0!3m2!1spt-BR!2sbr!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "220px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3"
          >
            <div className="glass border border-white/10 rounded-2xl p-8">
              <h3 className="text-white font-bold text-xl mb-6">
                Envie uma mensagem
              </h3>

              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-5"
                aria-label="Formulário de contato"
              >
                {/* Nome */}
                <div>
                  <label htmlFor="contact-nome" className="block text-slate-300 text-sm font-medium mb-1.5">
                    Nome <span className="text-accent-400">*</span>
                  </label>
                  <input
                    id="contact-nome"
                    type="text"
                    placeholder="Seu nome completo"
                    autoComplete="name"
                    aria-invalid={!!errors.nome}
                    aria-describedby={errors.nome ? "nome-error" : undefined}
                    className={`w-full bg-midnight-700 border rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all ${
                      errors.nome ? "border-red-500" : "border-white/10 focus:border-brand-500"
                    }`}
                    {...register("nome", { required: "Por favor, informe seu nome." })}
                  />
                  {errors.nome && (
                    <p id="nome-error" role="alert" className="flex items-center gap-1 text-red-400 text-xs mt-1.5">
                      <AlertCircle className="w-3 h-3" /> {errors.nome.message}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className="block text-slate-300 text-sm font-medium mb-1.5">
                    E-mail <span className="text-accent-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="seu@email.com"
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={`w-full bg-midnight-700 border rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all ${
                      errors.email ? "border-red-500" : "border-white/10 focus:border-brand-500"
                    }`}
                    {...register("email", {
                      required: "Por favor, informe seu e-mail.",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Digite um e-mail válido.",
                      },
                    })}
                  />
                  {errors.email && (
                    <p id="email-error" role="alert" className="flex items-center gap-1 text-red-400 text-xs mt-1.5">
                      <AlertCircle className="w-3 h-3" /> {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Assunto */}
                <div>
                  <label htmlFor="contact-assunto" className="block text-slate-300 text-sm font-medium mb-1.5">
                    Assunto <span className="text-accent-400">*</span>
                  </label>
                  <input
                    id="contact-assunto"
                    type="text"
                    placeholder="Ex: Solicitar cadastro, Cotação de preço..."
                    aria-invalid={!!errors.assunto}
                    aria-describedby={errors.assunto ? "assunto-error" : undefined}
                    className={`w-full bg-midnight-700 border rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all ${
                      errors.assunto ? "border-red-500" : "border-white/10 focus:border-brand-500"
                    }`}
                    {...register("assunto", { required: "Por favor, informe o assunto." })}
                  />
                  {errors.assunto && (
                    <p id="assunto-error" role="alert" className="flex items-center gap-1 text-red-400 text-xs mt-1.5">
                      <AlertCircle className="w-3 h-3" /> {errors.assunto.message}
                    </p>
                  )}
                </div>

                {/* Mensagem */}
                <div>
                  <label htmlFor="contact-mensagem" className="block text-slate-300 text-sm font-medium mb-1.5">
                    Mensagem <span className="text-accent-400">*</span>
                  </label>
                  <textarea
                    id="contact-mensagem"
                    rows={4}
                    placeholder="Descreva sua necessidade..."
                    aria-invalid={!!errors.mensagem}
                    aria-describedby={errors.mensagem ? "mensagem-error" : undefined}
                    className={`w-full bg-midnight-700 border rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all resize-none ${
                      errors.mensagem ? "border-red-500" : "border-white/10 focus:border-brand-500"
                    }`}
                    {...register("mensagem", { required: "Por favor, escreva sua mensagem." })}
                  />
                  {errors.mensagem && (
                    <p id="mensagem-error" role="alert" className="flex items-center gap-1 text-red-400 text-xs mt-1.5">
                      <AlertCircle className="w-3 h-3" /> {errors.mensagem.message}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <button
                  id="contact-submit"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 bg-accent-500 hover:bg-accent-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-3.5 px-6 rounded-xl transition-all hover:shadow-lg hover:shadow-accent-500/30 hover:-translate-y-0.5 active:translate-y-0"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Enviando…
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Enviar Mensagem
                    </>
                  )}
                </button>

                {/* Feedback messages */}
                {submitState === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 text-emerald-400 text-sm font-medium bg-emerald-900/30 border border-emerald-700/40 rounded-xl px-4 py-3"
                    role="status"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Mensagem enviada! Em breve entraremos em contato.
                  </motion.div>
                )}
                {submitState === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 text-red-400 text-sm font-medium bg-red-900/30 border border-red-700/40 rounded-xl px-4 py-3"
                    role="alert"
                  >
                    <AlertCircle className="w-4 h-4" />
                    Ocorreu um erro. Por favor, tente novamente.
                  </motion.div>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

