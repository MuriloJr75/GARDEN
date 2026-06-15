import React, { useState } from "react";
import { MapPin, Navigation, Clock, Compass, Check, Car } from "lucide-react";

interface RouterOption {
  city: string;
  distance: string;
  time: string;
  steps: string[];
}

export function LocationMap() {
  const [selectedOrigin, setSelectedOrigin] = useState<string>("Candido Mota");

  const routes: Record<string, RouterOption> = {
    "Candido Mota": {
      city: "Cândido Mota - SP",
      distance: "12 km",
      time: "15 minutos",
      steps: [
        "Siga na direção norte pela Rodovia Fortunato Petrini (SP-266).",
        "Ao se aproximar do trevo de Assis, siga as indicações para o centro da cidade.",
        "Para rotas precisas, acesse o botão do Google Maps abaixo com navegação passo a passo em tempo real."
      ]
    },
    "Palmital": {
      city: "Palmital - SP",
      distance: "32 km",
      time: "28 minutos",
      steps: [
        "Siga pela Rodovia Raposo Tavares (SP-270) sentido Oeste (Assis).",
        "Pegue a saída para Assis via Av. Otto Ribeiro.",
        "Utilize a localização oficial no Google Maps abaixo para guiar-se perfeitamente até o local."
      ]
    },
    "Taruma": {
      city: "Tarumã - SP",
      distance: "25 km",
      time: "22 minutos",
      steps: [
        "Siga sentido norte pela Rodovia Miguel Jubran (SP-333).",
        "Pegue a saída rumo a Assis na conexão com a Rodovia Raposo Tavares.",
        "Use o link de navegação do Google Maps abaixo para traçar a rota em tempo real diretamente de sua localização."
      ]
    },
    "Pedestre": {
      city: "Terminal Rodoviário (Assis)",
      distance: "1.2 km",
      time: "12 minutos de caminhada",
      steps: [
        "Ao desembarcar no Terminal Rodoviário, siga em direção ao centro de Assis - SP.",
        "Acesse o roteador integrado do Google Maps pelo link abaixo para acompanhar os passos a pé em tempo real!"
      ]
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xs border border-brand-green-light" id="location_map_section">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-black text-brand-green-dark tracking-tight flex items-center gap-2 font-display">
            <Compass className="w-6 h-6 text-brand-orange animate-spin-slow" /> Localização & Como Chegar
          </h2>
          <p className="text-gray-500 text-sm">Visite nosso espaço físico em Assis, SP. Venha escolher suas plantas pessoalmente e tomar um café conosco!</p>
        </div>
        <div className="bg-brand-green-light/40 px-3.5 py-1.5 rounded-full border border-brand-green-light/80 text-xs font-extrabold text-brand-green-dark flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-brand-orange" /> Aberto: Seg a Sáb: 8h às 18h
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Map Representation (Visually stunning interactive styled map) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="relative w-full h-[360px] bg-brand-bg rounded-3xl overflow-hidden border border-brand-green-light shadow-inner flex flex-col justify-end">
            
            {/* Embedded interactive styled OpenStreetMap frame for Assis, SP */}
            <iframe
              title="Garden Beija Flor Assis Map"
              width="100%"
              height="100%"
              frameBorder="0"
              scrolling="no"
              marginHeight={0}
              marginWidth={0}
              src="https://maps.google.com/maps?q=Assis%20-%20SP,%20Brazil&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="absolute inset-0 w-full h-full grayscale-[15%] contrast-[110%] saturate-[95%]"
              referrerPolicy="no-referrer"
            />

            {/* Address Overlay Card */}
            <div className="absolute top-4 left-4 right-4 md:right-auto md:w-80 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xs border border-brand-green-light text-brand-text">
              <h4 className="font-black text-brand-green-dark text-sm flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-brand-orange animate-bounce" /> Garden Beija Flor
              </h4>
              <p className="text-xs text-gray-600 mt-1.5 leading-relaxed font-medium">
                Cidade: Assis - SP<br />
                <span className="text-brand-green font-black mt-1 inline-block uppercase text-[10px] tracking-wider">Ref: Localização no Google Maps</span>
              </p>
              
              <a
                href="https://maps.app.goo.gl/DPPfhYeWCZYdqcSUA"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3.5 w-full bg-brand-orange hover:bg-brand-orange/95 text-white text-[11px] font-extrabold uppercase tracking-widest py-2.5 px-4 rounded-xl transition duration-300 flex items-center justify-center gap-2 shadow-xs hover:shadow-md cursor-pointer"
                id="google_maps_direct_link"
              >
                <Navigation className="w-3.5 h-3.5 animate-pulse text-white" />
                Abrir Rota no Google Maps ↗
              </a>
            </div>
          </div>
        </div>

        {/* Live Directions Finder */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-brand-green-dark bg-brand-green-light/55 px-3 py-1 rounded-full">
              Rotas Inteligentes
            </span>
            <h3 className="text-lg font-black text-brand-green-dark mt-3 mb-2 flex items-center gap-2">
              <Navigation className="w-4 h-4 text-brand-orange" /> Como chegar até a gente?
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed mb-4">
              Selecione o seu ponto de partida na região para obter as instruções passo a passo detalhadas e estimativa de percurso:
            </p>

            {/* Origin City Buttons */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              <button
                onClick={() => setSelectedOrigin("Candido Mota")}
                className={`py-2.5 px-3 rounded-xl text-xs font-black border transition text-center ${
                  selectedOrigin === "Candido Mota"
                    ? "bg-brand-green text-white border-brand-green"
                    : "bg-brand-bg text-brand-green-dark border-brand-green-light/50 hover:bg-white"
                }`}
              >
                Cândido Mota
              </button>
              <button
                onClick={() => setSelectedOrigin("Palmital")}
                className={`py-2.5 px-3 rounded-xl text-xs font-black border transition text-center ${
                  selectedOrigin === "Palmital"
                    ? "bg-brand-green text-white border-brand-green"
                    : "bg-brand-bg text-brand-green-dark border-brand-green-light/50 hover:bg-white"
                }`}
              >
                Palmital
              </button>
              <button
                onClick={() => setSelectedOrigin("Taruma")}
                className={`py-2.5 px-3 rounded-xl text-xs font-black border transition text-center ${
                  selectedOrigin === "Taruma"
                    ? "bg-brand-green text-white border-brand-green"
                    : "bg-brand-bg text-brand-green-dark border-brand-green-light/50 hover:bg-white"
                }`}
              >
                Tarumã
              </button>
              <button
                onClick={() => setSelectedOrigin("Pedestre")}
                className={`py-2.5 px-3 rounded-xl text-xs font-black border transition text-center ${
                  selectedOrigin === "Pedestre"
                    ? "bg-brand-green text-white border-brand-green"
                    : "bg-brand-bg text-brand-green-dark border-brand-green-light/50 hover:bg-white"
                }`}
              >
                Pedestre / Rodoviária
              </button>
            </div>

            {/* Selected Route Info Box */}
            <div className="bg-brand-bg rounded-2xl p-4 border border-brand-green-light/80">
              <div className="flex justify-between items-center pb-2 mb-2 border-b border-brand-green-light">
                <span className="text-xs font-black text-brand-green-dark">{routes[selectedOrigin].city}</span>
                <span className="text-xs bg-brand-orange text-white px-2 py-0.5 rounded-lg font-mono font-bold">
                  {routes[selectedOrigin].distance} • {routes[selectedOrigin].time}
                </span>
              </div>
              <div className="space-y-3 mt-3">
                {routes[selectedOrigin].steps.map((step, sIdx) => (
                  <div key={sIdx} className="flex gap-2 text-xs text-brand-text/90 leading-relaxed">
                    <span className="w-5 h-5 rounded-lg bg-white border border-brand-green-light flex items-center justify-center text-[10px] font-bold text-brand-green shrink-0 select-none">
                      {sIdx + 1}
                    </span>
                    <p>{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-brand-green-light flex items-center justify-between text-xs text-brand-green-dark">
            <span className="flex items-center gap-1 font-bold"><Car className="w-4 h-4 text-brand-orange" /> Estacionamento grátis na frente!</span>
            <span className="font-extrabold text-brand-green-dark uppercase tracking-wider text-[10px]">Assis/SP</span>
          </div>
        </div>
      </div>
    </div>
  );
}
