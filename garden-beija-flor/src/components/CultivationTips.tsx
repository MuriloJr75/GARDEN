import React, { useState } from "react";
import { Sun, Droplets, Leaf, ShieldAlert, Award, Grid3X3, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface CareCard {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  color: string;
  bgLight: string;
  details: string[];
  keyAdvice: string;
}

export function CultivationTips() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const careGuides: CareCard[] = [
    {
      title: "Rega Perfeita",
      subtitle: "Menos é mais quando o assunto é suculenta",
      icon: <Droplets className="w-5 h-5 text-blue-500" />,
      color: "border-blue-500 text-blue-700 bg-blue-50",
      bgLight: "bg-blue-50/50",
      details: [
        "A regra de ouro: Regue abundantemente apenas quando o solo estiver 100% seco.",
        "Para testar, insira um palito de madeira ou o dedo no substrato até o fundo; se sair terra úmida grudada, não regue.",
        "Sempre use vasos com furos de drenagem. Pratinhos embaixo devem ser esvaziados logo após a rega para não apodrecer as raízes.",
        "Evite molhar as folhas e o miolo da roseta, pois o acúmulo de gotas pode provocar fungos ou apodrecimento."
      ],
      keyAdvice: "Dica de ouro do Bruno: É muito mais provável matar uma suculenta por excesso de água do que por falta!"
    },
    {
      title: "Incidência de Sol",
      subtitle: "A busca pelas cores exuberantes",
      icon: <Sun className="w-5 h-5 text-brand-orange" />,
      color: "border-amber-500 text-amber-700 bg-amber-50",
      bgLight: "bg-amber-50/50",
      details: [
        "A imensa maioria das suculentas necessita de pelo menos 4 a 6 horas diárias de luz solar direta.",
        "Sol pleno da manhã (até as 11h) ou do fim de tarde é o mais saudável, pois evita queimaduras nas folhas.",
        "Estiolamento: Se sua planta está crescendo muito alta, pescoçuda e com folhas espaçadas, ela está buscando luz. Mova-a para um local mais ensolarado gradativamente.",
        "A coloração estressada e linda (tons vermelhos, rosa, roxos) só aparece se houver luz solar direta abundante combinada com regas corretas."
      ],
      keyAdvice: "Dica de ouro do Bruno: Plantas variegadas ou de tons claros toleram menos sol escaldante direto do que as de cores verdes profundas."
    },
    {
      title: "Substrato & Vasos",
      subtitle: "Drenagem é a palavra-chave",
      icon: <Leaf className="w-5 h-5 text-brand-green" />,
      color: "border-emerald-500 text-emerald-700 bg-emerald-50",
      bgLight: "bg-emerald-50/50",
      details: [
        "Use terra vegetal misturada com areia grossa de construção ou vermiculita/perlita na proporção de 1:1.",
        "Substratos comerciais leves para cactos e suculentas contendo casca de pinus moída são excelentes opções.",
        "Nunca use terra argilosa de jardim pura. Ela compacta demais, asfixiando e apodrecendo as raízes.",
        "Adicione uma camada de drenagem no fundo do vaso usando argila expandida, cacos de telha ou brita antes de colocar a terra."
      ],
      keyAdvice: "Dica de ouro do Bruno: Vasos de barro/cerâmica ajudam a água a evaporar mais rápido, sendo ótimos para iniciantes."
    },
    {
      title: "Controle de Pragas",
      subtitle: "Protegendo suas joias vegetais",
      icon: <ShieldAlert className="w-5 h-5 text-rose-500" />,
      color: "border-rose-500 text-rose-700 bg-rose-50",
      bgLight: "bg-rose-50/50",
      details: [
        "Cochonilhas são as pragas mais comuns. Parecem pequenos chumaços de algodão branco nas frestas das folhas.",
        "Previna aplicando óleo de neem diluído em água a cada 15 dias, sempre ao entardecer para que o sol não queime as folhas.",
        "Para infestações leves, remova os insetos usando um cotonete embebido em álcool isopropílico 70%.",
        "Mantenha plantas recém-adquiridas sob 'quarentena' por alguns dias antes de misturá-las com sua coleção principal."
      ],
      keyAdvice: "Dica de ouro do Bruno: Excesso de umidade e falta de vento são as condições favoritas dos fungos e pragas."
    }
  ];

  return (
    <div className="bg-white/95 rounded-3xl p-6 md:p-8 shadow-xs border border-brand-green-light transition duration-300">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-brand-green-light/40 rounded-2xl">
          <Award className="w-6 h-6 text-brand-green-dark" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-brand-green-dark tracking-tight font-display">Manual Prático de Cultivo</h2>
          <p className="text-gray-500 text-sm">Aprenda a deixar suas suculentas sempre saudáveis, viçosas e coloridas</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side Tab Selectors */}
        <div className="lg:col-span-4 flex flex-col gap-2">
          {careGuides.map((guide, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`flex items-center gap-4 text-left p-4 rounded-2xl border transition-all ${
                activeTab === idx
                  ? "border-brand-green bg-brand-green-light/40 shadow-2xs ring-1 ring-brand-green/20"
                  : "border-brand-green-light/60 hover:border-brand-green/30 hover:bg-brand-bg bg-white"
              }`}
              id={`cultivation_tab_${idx}`}
            >
              <div className="p-2 bg-white rounded-xl shadow-2xs shrink-0">{guide.icon}</div>
              <div>
                <h3 className={`font-black text-xs md:text-sm ${activeTab === idx ? "text-brand-green-dark" : "text-brand-text/90"}`}>
                  {guide.title}
                </h3>
                <p className="text-[11px] text-gray-400 mt-0.5 line-clamp-1">{guide.subtitle}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Right Side Detail Output */}
        <div className="lg:col-span-8 bg-brand-bg rounded-3xl p-6 border border-brand-green-light/80 flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-black tracking-widest text-brand-green-dark uppercase bg-brand-green-light/85 px-3 py-1 rounded-full">
                  Guia Prático
                </span>
                <span className="text-gray-300 text-xs">•</span>
                <span className="text-gray-500 text-xs font-bold">{careGuides[activeTab].subtitle}</span>
              </div>

              <h3 className="text-xl font-black text-brand-green-dark mb-2">{careGuides[activeTab].title}</h3>

              <ul className="space-y-3">
                {careGuides[activeTab].details.map((detail, dIdx) => (
                  <li key={dIdx} className="flex gap-2.5 text-brand-text/95 text-xs md:text-sm leading-relaxed">
                    <span className="text-brand-orange select-none font-black">✓</span>
                    <p>{detail}</p>
                  </li>
                ))}
              </ul>

              <div className="mt-6 p-4 bg-brand-orange/10 border-l-4 border-brand-orange rounded-r-2xl">
                <h4 className="text-[10px] font-black text-brand-green-dark uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <Leaf className="w-3.5 h-3.5 text-brand-green shrink-0" /> DICA DO BRUNO
                </h4>
                <p className="text-brand-green-dark text-xs font-semibold leading-relaxed">{careGuides[activeTab].keyAdvice}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 pt-4 border-t border-brand-green-light flex justify-between items-center text-xs text-gray-400">
            <span className="font-medium">Quer saber mais sobre o cultivo de suculentas exóticas?</span>
            <a
              href="https://wa.me/5518997819279"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-orange font-bold hover:underline flex items-center gap-1"
            >
              Falar com o Bruno <ArrowRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
