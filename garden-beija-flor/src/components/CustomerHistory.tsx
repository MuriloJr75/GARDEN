import React, { useState } from "react";
import { History, Search, ArrowRight, CheckCircle, Clock, Truck, ShoppingBag, DollarSign, Calendar, MessageSquare } from "lucide-react";
import { Order, OrderStatus } from "../types";

interface CustomerHistoryProps {
  orders: Order[];
}

export function CustomerHistory({ orders }: CustomerHistoryProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [triggeredSearch, setTriggeredSearch] = useState(false);
  const [searchResults, setSearchResults] = useState<Order[]>([]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim().toLowerCase();
    
    if (!query) {
      setSearchResults([]);
      setTriggeredSearch(false);
      return;
    }

    // Search by email, name or phone
    const filtered = orders.filter(
      (order) =>
        order.clientEmail.toLowerCase().includes(query) ||
        order.clientPhone.replace(/\D/g, "").includes(query.replace(/\D/g, "")) ||
        order.clientName.toLowerCase().includes(query)
    );

    setSearchResults(filtered);
    setTriggeredSearch(true);
  };

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.PENDING:
        return (
          <span className="bg-amber-100 text-amber-900 px-2 py-1 rounded text-[10px] font-bold flex items-center gap-1">
            <Clock className="w-3 h-3" /> {status}
          </span>
        );
      case OrderStatus.CONFIRMED:
        return (
          <span className="bg-emerald-100 text-emerald-900 px-2 py-1 rounded text-[10px] font-bold flex items-center gap-1">
            <CheckCircle className="w-3 h-3" /> {status}
          </span>
        );
      case OrderStatus.PREPARING:
        return (
          <span className="bg-purple-100 text-purple-950 px-2 py-1 rounded text-[10px] font-bold flex items-center gap-1">
            <ShoppingBag className="w-3 h-3" /> {status}
          </span>
        );
      case OrderStatus.SHIPPED:
        return (
          <span className="bg-blue-100 text-blue-900 px-2 py-1 rounded text-[10px] font-bold flex items-center gap-1">
            <Truck className="w-3 h-3 text-blue-800" /> {status}
          </span>
        );
      case OrderStatus.DELIVERED:
        return (
          <span className="bg-teal-100 text-teal-900 px-2 py-1 rounded text-[10px] font-bold flex items-center gap-1">
            <CheckCircle className="w-3 h-3 text-teal-800" /> {status}
          </span>
        );
    }
  };

  // Calculate stats for found client
  const totalSpent = searchResults.reduce((acc, order) => acc + order.total, 0);

  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-emerald-100/60 font-sans">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
          <History className="w-6 h-6 text-emerald-700" /> Histórico de Pedidos de Clientes
        </h2>
        <p className="text-slate-500 text-sm">Insira seu e-mail ou número de telefone para consultar seus pedidos, obter códigos de rastreamento de SEDEX ou transportadora, e acompanhar os status de preparação em Assis.</p>
      </div>

      {/* Query Search Panel */}
      <form onSubmit={handleSearch} className="max-w-xl bg-slate-50 p-5 rounded-2xl border border-slate-200 mb-8 space-y-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-600 block">Pesquise por E-mail, Telefone/Celular ou Nome da Compra:</label>
          <div className="flex gap-2">
            <input
              type="text"
              required
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Ex: brunomarcosgarden@gmail.com ou (18) 99781-9279"
              className="text-sm bg-white border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-1 focus:ring-emerald-700 flex-1"
              id="customer_history_query"
            />
            <button
              type="submit"
              className="bg-emerald-800 hover:bg-emerald-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl flex items-center gap-1.5 transition whitespace-nowrap"
              id="customer_history_search_btn"
            >
              <Search className="w-4 h-4" /> Buscar Pedidos
            </button>
          </div>
        </div>
        <p className="text-[10px] text-slate-400">
          *Dica: Todas as simulações de compra efetuadas no catálogo são salvas e podem ser consultadas instantaneamente aqui.
        </p>
      </form>

      {/* Results Display */}
      {triggeredSearch && (
        <div className="space-y-6">
          <div className="bg-emerald-800 text-white rounded-xl p-4 flex flex-col sm:flex-row justify-between items-center gap-3">
            <div>
              <p className="text-xs opacity-75">Resumo consolidado do perfil de cliente:</p>
              <h3 className="text-md font-bold">{searchResults[0]?.clientName || searchQuery}</h3>
            </div>
            <div className="flex gap-4">
              <div className="text-center sm:text-right">
                <span className="text-[10px] uppercase opacity-75 block">Total Compras</span>
                <span className="text-md font-bold font-mono">{searchResults.length}</span>
              </div>
              <div className="h-8 w-px bg-emerald-600"></div>
              <div className="text-center sm:text-right">
                <span className="text-[10px] uppercase opacity-75 block">Valor Acumulado</span>
                <span className="text-md font-bold font-mono">R$ {totalSpent.toFixed(2).replace(".", ",")}</span>
              </div>
            </div>
          </div>

          {searchResults.length === 0 ? (
            <div className="py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-200 text-center flex flex-col items-center justify-center p-6">
              <Search className="w-8 h-8 text-slate-300 mb-2" />
              <p className="text-slate-700 font-semibold text-sm">Nenhum pedido encontrado!</p>
              <p className="text-slate-400 text-xs mt-1">Verifique se inseriu o e-mail cadastrado ou se finalizou seu orçamento no carrinho de compras.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {searchResults.map((order) => (
                <div
                  key={order.id}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:border-slate-300 transition"
                  id={`history_order_card_${order.id}`}
                >
                  {/* Card Main line */}
                  <div className="bg-slate-50 px-4 py-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-200">
                    <div className="space-y-1">
                      <span className="text-xs font-mono font-bold text-slate-800 block">
                        Pedido ID: <span className="text-emerald-800">{order.id}</span>
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono block">
                        {new Date(order.date).toLocaleDateString("pt-BR")}{" "}
                        {new Date(order.date).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {order.trackingCode && (
                        <div className="bg-slate-100 text-slate-800 px-2 py-1 rounded text-[10px] font-mono font-semibold">
                          Rastreio: <span className="text-emerald-700">{order.trackingCode}</span>
                        </div>
                      )}
                      {getStatusBadge(order.status)}
                    </div>
                  </div>

                  {/* Card Content Table */}
                  <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Content Items */}
                    <div className="lg:col-span-8 space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Item(ns) do Pedido</h4>
                      <div className="divide-y divide-slate-100">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between items-center py-2.5 text-xs text-slate-700">
                            <div>
                              <p className="font-semibold text-slate-900">{item.name}</p>
                              <p className="text-[10px] text-slate-400 mt-0.5">
                                R$ {item.price.toFixed(2).replace(".", ",")} por unidade
                              </p>
                            </div>
                            <span className="font-mono text-slate-600 font-semibold bg-slate-50 border px-2 py-0.5 rounded">
                              {item.quantity} un
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Summary Card */}
                    <div className="lg:col-span-4 bg-slate-50/50 p-4 rounded-xl border border-slate-150 flex flex-col justify-between text-xs space-y-3">
                      <div>
                        <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">Sumário Financeiro</h4>
                        <div className="space-y-1.5 text-slate-600">
                          <div className="flex justify-between">
                            <span>Subtotal:</span>
                            <span className="font-mono">R$ {order.subtotal.toFixed(2).replace(".", ",")}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Frete ({order.shippingMethod}):</span>
                            <span className="font-mono">R$ {order.shippingCost.toFixed(2).replace(".", ",")}</span>
                          </div>
                          <div className="flex justify-between text-slate-900 font-bold border-t border-slate-200 pt-2 text-sm">
                            <span className="text-emerald-800">Orçamento:</span>
                            <span className="font-mono text-emerald-950">R$ {order.total.toFixed(2).replace(".", ",")}</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-200/50 text-[10px]">
                        <p className="text-slate-500 font-bold uppercase tracking-wider">Endereço Registrado:</p>
                        <p className="text-slate-600 leading-normal mt-1 line-clamp-2">
                          {order.clientAddress}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
