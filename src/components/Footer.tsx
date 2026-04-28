"use client";

import { Truck, Phone, Mail, MapPin, Instagram, Facebook } from "lucide-react";

const quickLinks = [
  { href: "#sobre", label: "Quem Somos" },
  { href: "#servicos", label: "Nossos Serviços" },
  { href: "#como-funciona", label: "Como Funciona" },
  { href: "#cobertura", label: "Cobertura & Preços" },
  { href: "#faq", label: "Perguntas Frequentes" },
  { href: "#contato", label: "Contato" },
];

export default function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id.replace("#", ""))?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-midnight-950 border-t border-white/5" aria-label="Rodapé">
      <div className="container-max px-4 md:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-accent-500 flex items-center justify-center">
                <Truck className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-bold text-lg">
                Coopstar <span className="text-brand-400">Express</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs mb-6">
              Especialistas em moto frete e delivery há mais de 9 anos. Agilidade
              e confiança para conectar São Paulo 24 horas por dia.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                aria-label="Instagram Coopstar Express"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-brand-600 flex items-center justify-center text-slate-400 hover:text-white transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="Facebook Coopstar Express"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-brand-600 flex items-center justify-center text-slate-400 hover:text-white transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
              Navegação
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-slate-400 hover:text-white text-sm transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
              Contato
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:1150523563"
                  className="flex items-start gap-2 text-slate-400 hover:text-white text-sm transition-colors"
                >
                  <Phone className="w-4 h-4 flex-shrink-0 mt-0.5 text-brand-500" />
                  (11) 5052-3563 / 5051-4442
                </a>
              </li>
              <li>
                <a
                  href="mailto:coopstar_express@hotmail.com"
                  className="flex items-start gap-2 text-slate-400 hover:text-white text-sm transition-colors break-all"
                >
                  <Mail className="w-4 h-4 flex-shrink-0 mt-0.5 text-brand-500" />
                  coopstar_express@hotmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://maps.google.com/?q=Av+Juruce+898+Moema+Sao+Paulo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-slate-400 hover:text-white text-sm transition-colors"
                >
                  <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5 text-brand-500" />
                  Av. Juruçê, 898 — Moema, São Paulo-SP
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-500 text-xs">
            © {new Date().getFullYear()} Coopstar Express. Todos os direitos reservados.
          </p>
          <p className="text-slate-600 text-xs">
            Funcionamos 24h · Segunda a Segunda-feira
          </p>
        </div>
      </div>
    </footer>
  );
}
