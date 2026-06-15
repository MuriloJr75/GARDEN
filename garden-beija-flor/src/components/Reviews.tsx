import React, { useState } from "react";
import { Star, MessageSquare, Plus, Check, User, Heart } from "lucide-react";
import { Review } from "../types";

interface ReviewsProps {
  reviews: Review[];
  onAddReview: (review: Omit<Review, "id" | "date">) => void;
}

export function Reviews({ reviews, onAddReview }: ReviewsProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const averageRating = (
    reviews.reduce((acc, rev) => acc + rev.rating, 0) / reviews.length
  ).toFixed(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    onAddReview({
      clientName: name,
      rating,
      comment
    });

    setSubmitted(true);
    setTimeout(() => {
      setName("");
      setRating(5);
      setComment("");
      setShowAddForm(false);
      setSubmitted(false);
    }, 2000);
  };

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xs border border-brand-green-light" id="customer_reviews_section">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
        <div>
          <h2 className="text-2xl font-black text-brand-green-dark tracking-tight flex items-center gap-2 font-display">
            <MessageSquare className="w-6 h-6 text-brand-orange" /> Depoimentos dos Clientes
          </h2>
          <p className="text-gray-500 text-sm">Opinião de quem confia na dedicação e cuidado do Garden Beija Flor em Assis</p>
        </div>

        {/* Global Statistics */}
        <div className="flex items-center gap-4 bg-brand-green-light/30 p-4 rounded-2xl border border-brand-green-light/70 w-full md:w-auto shrink-0 justify-between md:justify-start">
          <div className="text-center md:text-left">
            <div className="flex items-center gap-1.5 justify-center md:justify-start">
              <span className="text-3xl font-black text-brand-green-dark">{averageRating}</span>
              <div className="flex text-brand-orange">
                <Star className="w-4 h-4 fill-brand-orange text-brand-orange" />
              </div>
            </div>
            <p className="text-[11px] text-brand-green-dark font-black tracking-wide uppercase">Média de {reviews.length} vozes</p>
          </div>
          <div className="h-10 w-px bg-brand-green-light hidden md:block"></div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-brand-green hover:bg-brand-green/90 text-white text-xs font-black px-4.5 py-3 rounded-full flex items-center gap-2 transition shadow-xs active:translate-y-0.5"
            id="write_review_toggle_btn"
          >
            <Plus className="w-4 h-4" /> Deixar Depoimento
          </button>
        </div>
      </div>

      {/* Review input modal/form drawer */}
      {showAddForm && (
        <div className="mb-8 p-6 bg-brand-bg rounded-3xl border border-brand-green-light max-w-2xl">
          <h3 className="text-sm font-black text-brand-green-dark mb-4 flex items-center gap-2">
            <Heart className="w-4 h-4 text-brand-orange fill-brand-orange" /> Seu carinho nos incentiva a crescer!
          </h3>

          {submitted ? (
            <div className="bg-brand-green-light/45 border border-brand-green/20 text-brand-green-dark p-6 rounded-2xl text-center flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-brand-green text-white flex items-center justify-center font-bold text-lg">
                ✓
              </div>
              <p className="font-extrabold text-sm">Depoimento enviado com sucesso!</p>
              <p className="text-xs opacity-90">Obrigado por apoiar produtores de plantas locais em Assis.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black text-brand-green mb-1 uppercase tracking-wider">Seu Nome / apelido:</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex: Maria Alice ou João de Tarumã"
                    className="w-full text-xs font-semibold bg-white border border-brand-green-light rounded-xl px-3 py-2.5 text-brand-text outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green/30"
                    id="review_name_input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-brand-green mb-2 uppercase tracking-wide">Sua nota de qualidade:</label>
                  <div className="flex gap-1.5 items-center">
                    {[1, 2, 3, 4, 5].map((starValue) => (
                      <button
                        key={starValue}
                        type="button"
                        onClick={() => setRating(starValue)}
                        className="text-brand-orange hover:scale-110 transition shrink-0"
                        id={`review_star_btn_${starValue}`}
                      >
                        <Star
                          className={`w-6 h-6 ${
                            starValue <= rating ? "fill-brand-orange text-brand-orange" : "text-gray-300"
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-xs font-bold text-brand-green ml-2">({rating} estrelas)</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-brand-green mb-1 uppercase tracking-wider">Como foi sua experiência com as suculentas?</label>
                <textarea
                  required
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Escreva sobre o cuidado na entrega, qualidade das plantas, atendimento ou variedade..."
                  className="w-full text-xs font-semibold bg-white border border-brand-green-light rounded-xl px-3 py-2.5 text-brand-text outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green/30 resize-none"
                  id="review_comment_input"
                />
              </div>

              <div className="flex justify-end gap-2 text-xs pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2.5 rounded-full text-gray-500 hover:bg-neutral-100 font-bold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="bg-brand-orange hover:bg-brand-orange/90 text-white font-black px-5 py-2.5 rounded-full shadow-xs uppercase tracking-wider text-[11px]"
                  id="submit_review_btn"
                >
                  Publicar Depoimento
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* Review Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((rev) => (
          <div
            key={rev.id}
            className="bg-brand-bg p-5 rounded-3xl border border-brand-green-light/80 flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-brand-green-light text-brand-green-dark flex items-center justify-center font-black text-xs shrink-0 select-none">
                    {rev.clientName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold text-brand-green-dark line-clamp-1">{rev.clientName}</h4>
                    <span className="text-[10px] text-gray-400 font-mono">
                      {new Date(rev.date).toLocaleDateString("pt-BR")}
                    </span>
                  </div>
                </div>

                <div className="flex text-brand-orange shrink-0">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < rev.rating ? "fill-brand-orange text-brand-orange" : "text-gray-200"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <p className="text-xs text-brand-text/95 leading-relaxed italic">
                "{rev.comment}"
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-brand-green-light/50 flex justify-between items-center text-[10px] text-brand-green font-bold">
              <span className="flex items-center gap-1">✓ Parceria do Cliente</span>
              <span className="text-brand-green bg-brand-green-light/40 px-2.5 py-0.5 rounded-full flex items-center gap-1 text-[9px] uppercase tracking-wider font-extrabold">
                <Check className="w-3 h-3 text-brand-green-dark" /> Compra Verificada
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
