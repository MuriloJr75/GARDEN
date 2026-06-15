import React, { useState } from "react";
import { Mail, ArrowRight, Clock, Star, Inbox, Send, Eye, RefreshCw, FileText } from "lucide-react";
import { SimulatedEmail } from "../types";

interface SimulatedEmailViewerProps {
  emails: SimulatedEmail[];
  onClearEmails: () => void;
}

export function SimulatedEmailViewer({ emails, onClearEmails }: SimulatedEmailViewerProps) {
  const [selectedEmail, setSelectedEmail] = useState<SimulatedEmail | null>(null);

  // Default to selecting the first email if any available
  const displayEmail = selectedEmail || emails[0] || null;

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xs border border-brand-green-light font-sans" id="simulated_email_viewer_section">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-black text-brand-green-dark tracking-tight flex items-center gap-2 font-display">
            <Inbox className="w-6 h-6 text-brand-orange animate-pulse" /> Central de Notificações por E-mail
          </h2>
          <p className="text-gray-500 text-sm">Monitore os e-mails e confirmações em tempo real enviados automaticamente para os clientes pelo sistema do Garden Beija Flor.</p>
        </div>
        {emails.length > 0 && (
          <button
            onClick={onClearEmails}
            className="bg-brand-orange hover:bg-brand-orange/95 text-white text-xs font-black px-4.5 py-2.5 rounded-full shadow-xs uppercase tracking-wider"
            id="clear_emails_btn"
          >
            Limpar Caixa de Entrada
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 outline-slate-100">
        
        {/* Email Inbox Sidebar List (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-2 max-h-[460px] overflow-y-auto pr-1">
          <span className="text-[10px] uppercase font-black text-brand-green-dark tracking-widest block mb-1">
            Caixa de Entrada ({emails.length})
          </span>

          {emails.length === 0 ? (
            <div className="py-16 text-center text-gray-400 bg-brand-bg border border-dashed border-brand-green-light rounded-2xl flex flex-col items-center justify-center p-4">
              <Mail className="w-8 h-8 text-brand-green-light mb-2" />
              <p className="font-extrabold text-xs text-brand-green-dark">Caixa de entrada vazia</p>
              <p className="text-[10px] text-gray-500 max-w-[150px] mx-auto mt-0.5">
                Simule um pedido de orçamento no Catálogo para testar as notificações instantâneas de confirmação.
              </p>
            </div>
          ) : (
            emails.map((email) => {
              const active = displayEmail?.id === email.id;
              return (
                <button
                  key={email.id}
                  onClick={() => setSelectedEmail(email)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-all text-xs flex flex-col gap-1.5 ${
                    active
                      ? "bg-brand-green text-white border-brand-green shadow-xs"
                      : "bg-brand-bg hover:bg-brand-green-light/20 border-brand-green-light/70 text-brand-text/90"
                  }`}
                  id={`email_item_${email.id}`}
                >
                  <div className="flex justify-between items-center w-full font-bold">
                    <span className="truncate max-w-[120px]">
                      {email.recipientEmail}
                    </span>
                    <span className={`text-[9px] font-mono ${active ? "text-brand-yellow font-black" : "text-brand-orange font-bold"}`}>
                      {new Date(email.date).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                  <p className="font-black truncate leading-tight">{email.subject}</p>
                  <p className="text-[10px] opacity-80 line-clamp-1">{email.body.replace(/<[^>]*>/g, "")}</p>
                </button>
              );
            })
          )}
        </div>

        {/* Selected Email Panel Content (8 cols) */}
        <div className="lg:col-span-8 bg-brand-bg border border-brand-green-light/85 rounded-3xl p-4 md:p-6 flex flex-col justify-between min-h-[360px] max-h-[460px] overflow-y-auto">
          {displayEmail ? (
            <div className="space-y-4">
              
              {/* Email Headers info */}
              <div className="bg-white p-4 rounded-2xl border border-brand-green-light/65 space-y-1.5 text-xs text-brand-text">
                <div>
                  <strong className="text-gray-400 font-bold">De:</strong>{" "}
                  <span className="text-brand-green font-black">Garden Beija Flor &lt;brunomarcosgarden@gmail.com&gt;</span>
                </div>
                <div>
                  <strong className="text-gray-400 font-bold">Para:</strong>{" "}
                  <span className="font-black text-brand-green-dark">{displayEmail.recipientEmail}</span>
                </div>
                <div>
                  <strong className="text-gray-400 font-bold">Assunto:</strong>{" "}
                  <span className="font-black text-brand-green-dark">{displayEmail.subject}</span>
                </div>
                <div>
                  <strong className="text-gray-400 font-bold">Data de Envio:</strong>{" "}
                  <span className="text-gray-500 font-mono font-bold">
                    {new Date(displayEmail.date).toLocaleDateString("pt-BR")} às{" "}
                    {new Date(displayEmail.date).toLocaleTimeString("pt-BR")}
                  </span>
                </div>
              </div>

              {/* Email Body (Renders the nice layout) */}
              <div className="bg-white p-6 rounded-2xl border border-brand-green-light/65 text-slate-800 space-y-4 font-sans text-xs max-h-[300px] overflow-y-auto">
                {/* Styled Newsletter Header inside simulation */}
                <div className="bg-gradient-to-r from-brand-green to-brand-green-dark text-white rounded-xl p-4 text-center">
                  <span className="text-[11px] font-black tracking-widest uppercase block text-brand-yellow">GARDEN BEIJA FLOR</span>
                  <h3 className="font-extrabold text-sm mt-0.5">Notificação de Atividade de Pedido</h3>
                </div>

                {/* Styled content output */}
                <div
                  className="space-y-4 leading-relaxed text-brand-text"
                  dangerouslySetInnerHTML={{ __html: displayEmail.body }}
                />

                <div className="pt-4 border-t border-brand-green-light/50 text-[10px] text-center text-gray-400">
                  <p className="font-bold">Garden Beija Flor Suculentas de Coleção | Assis - SP</p>
                  <p className="mt-0.5 font-medium">E-mail automático transacional enviado em conformidade com as diretrizes do cliente.</p>
                </div>
              </div>

            </div>
          ) : (
            <div className="my-auto text-center text-gray-400 flex flex-col items-center justify-center py-16">
              <Eye className="w-10 h-10 text-brand-green-light mb-2 animate-bounce" />
              <p className="font-extrabold text-sm text-brand-green-dark">Selecione uma notificação</p>
              <p className="text-xs text-gray-500 max-w-xs mx-auto mt-1">
                E-mails enviados pelo painel de controle ou no catálogo serão demonstrados aqui para auditoria em tempo real!
              </p>
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-brand-green-light flex justify-between items-center text-[10px] text-gray-400 font-bold uppercase tracking-wider">
            <span>Histórico de Notificações</span>
            <span className="text-brand-green">• Canal Ativo</span>
          </div>
        </div>

      </div>
    </div>
  );
}
