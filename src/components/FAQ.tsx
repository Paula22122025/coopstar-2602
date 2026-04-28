"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "Qual é a área de atendimento da Coopstar Express?",
    answer:
      "Atendemos toda São Paulo Capital e a Grande São Paulo (RMSP). Para entregas dentro da capital, utilizamos o serviço de Moto Frete expresso. Para cidades da Grande SP, oferecemos tabela de preços específica — entre em contato para saber mais.",
  },
  {
    question: "Como funciona o agendamento de coleta?",
    answer:
      "O agendamento é simples: entre em contato por telefone ou pelo formulário do site, informe o local de coleta, destino e horário desejado. Confirmamos a janela de atendimento e nosso motoboy chega no horário combinado.",
  },
  {
    question: "A Coopstar funciona nos fins de semana e feriados?",
    answer:
      "Sim! Funcionamos 24 horas por dia, de Segunda a Segunda-feira — incluindo fins de semana e feriados. Sua operação não para, e nós também não.",
  },
  {
    question: "Quais tipos de itens vocês transportam?",
    answer:
      "Transportamos documentos, encomendas leves, cargas bancárias e cartoriais, pedidos de farmácias, pizzarias, restaurantes, auto peças e mais. Para itens especiais ou de grande volume, consulte nossa equipe para uma solução personalizada.",
  },
  {
    question: "Como faço meu cadastro na Coopstar?",
    answer:
      "Basta preencher o formulário de contato nesta página ou ligar para (11) 5052-3563 / 5051-4442. Nossa equipe entrará em contato rapidamente para finalizar seu cadastro e você já pode solicitar sua primeira coleta.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="section-padding bg-white"
      aria-labelledby="faq-title"
    >
      <div className="container-max">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block text-sm font-semibold text-accent-500 uppercase tracking-widest mb-3"
            >
              FAQ
            </motion.span>
            <motion.h2
              id="faq-title"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl font-extrabold text-midnight-900 mb-4"
            >
              Perguntas frequentes
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-slate-500"
            >
              Tudo o que você precisa saber antes de contratar nossos serviços.
            </motion.p>
          </div>

          {/* Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-3"
          >
            {faqs.map((faq, i) => {
              const isOpen = openIndex === i;
              return (
                <div
                  key={i}
                  className={`rounded-xl border transition-all duration-200 ${
                    isOpen
                      ? "border-brand-300 shadow-sm shadow-brand-100"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <button
                    id={`faq-btn-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${i}`}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span
                      className={`font-semibold text-sm sm:text-base transition-colors ${
                        isOpen ? "text-brand-700" : "text-midnight-900"
                      }`}
                    >
                      {faq.question}
                    </span>
                    <span
                      className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                        isOpen
                          ? "bg-brand-600 text-white"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-answer-${i}`}
                        role="region"
                        aria-labelledby={`faq-btn-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-slate-600 text-sm leading-relaxed border-t border-slate-100 pt-4">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>

          {/* Still have questions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35 }}
            className="mt-10 text-center p-6 bg-slate-50 rounded-2xl border border-slate-200"
          >
            <p className="text-slate-600 text-sm mb-3">
              Ainda tem dúvidas? Nossa equipe está pronta para ajudar.
            </p>
            <a
              href="tel:1150523563"
              className="inline-flex items-center gap-2 text-brand-600 hover:text-brand-700 font-bold transition-colors"
            >
              Ligue agora: (11) 5052-3563
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

