import React from "react";
import { Phone, Mail, Instagram, Facebook, MapPin, Sparkles } from "lucide-react";

export function Header() {
  return (
    <header className="bg-white border-b border-brand-green-light text-brand-text shadow-xs">
      {/* Top utility bar */}
      <div className="max-w-7xl mx-auto px-4 py-2 flex flex-col sm:flex-row justify-between items-center text-xs border-b border-brand-green-light bg-brand-bg gap-2 mt-0.5">
        <div className="flex items-center gap-4">
          <a
            href="https://maps.app.goo.gl/DPPfhYeWCZYdqcSUA"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-brand-green hover:text-brand-orange transition-colors font-semibold"
            id="header_map_link_1"
          >
            <MapPin className="w-3.5 h-3.5 text-brand-orange animate-bounce" />
            Assis - SP | Ver Localização no Google Maps ↗
          </a>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="https://maps.app.goo.gl/DPPfhYeWCZYdqcSUA"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-green hover:text-brand-orange transition-colors font-semibold uppercase tracking-wider text-[10px]"
            id="header_map_link_2"
          >
            📍 Assis - SP • Como Chegar ↗
          </a>
        </div>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 py-5 md:py-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-4 text-center md:text-left">
          {/* Hummingbird Logo Symbol - stylized modern visual */}
          <div className="w-14 h-14 rounded-full bg-brand-green flex items-center justify-center shadow-md shrink-0 mx-auto text-white text-2xl font-bold">
            🌻
          </div>
          <div>
            <h1 className="text-2.5xl md:text-3.5xl font-sans font-black tracking-tight text-brand-green-dark flex items-center justify-center md:justify-start gap-2">
              GARDEN <span className="text-brand-orange">BEIJA FLOR</span>
              <Sparkles className="w-5 h-5 text-brand-yellow shrink-0" />
            </h1>
            <p className="text-gray-500 text-sm mt-0.5 font-medium font-sans">
              O seu paraíso das suculentas em Assis e região • Espécies Raras & Estoque Ativo
            </p>
          </div>
        </div>

        {/* Contact Badges */}
        <div className="flex flex-col items-end gap-3 w-full md:w-auto">
          <div className="flex flex-wrap justify-center md:justify-end gap-2 w-full">
            {/* WhatsApp Contact Button */}
            <a
              href="https://wa.me/5518997819279"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-green hover:bg-brand-green/90 text-white font-bold text-xs uppercase tracking-wider px-4 py-2.5 rounded-full flex items-center gap-2 transition shadow-sm hover:-translate-y-0.5 active:translate-y-0"
              id="header_whatsapp_btn"
            >
              <Phone className="w-4 h-4 shrink-0" />
              WhatsApp: (18) 99781-9279
            </a>

            {/* Email contact */}
            <a
              href="mailto:brunomarcosgarden@gmail.com"
              className="bg-brand-bg hover:bg-brand-green-light text-brand-text text-xs font-semibold px-4 py-2.5 rounded-full flex items-center gap-2 transition border border-brand-green-light"
              id="header_email_btn"
            >
              <Mail className="w-4 h-4 shrink-0" />
              brunomarcosgarden@gmail.com
            </a>
          </div>

          {/* Social Profiles */}
          <div className="flex justify-center md:justify-end gap-2 w-full md:w-auto">
            <a
              href="https://instagram.com/gardenbeijaflorsuculentas"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-green hover:text-brand-orange transition flex items-center gap-1 text-xs bg-brand-green-light px-3 py-1 rounded-full border border-brand-green/10 font-bold"
              id="header_instagram_link"
            >
              <Instagram className="w-3.5 h-3.5" />
              @gardenbeijaflor
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-green hover:text-brand-orange transition flex items-center gap-1 text-xs bg-brand-green-light px-3 py-1 rounded-full border border-brand-green/10 font-bold"
              id="header_facebook_link"
            >
              <Facebook className="w-3.5 h-3.5" />
              Facebook
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
