import React, { useState } from "react";
import { Search, Grid, ListFilter, ShoppingCart, Truck, AlertCircle, Trash, Check, ArrowRight, Star, Heart, Leaf, HelpCircle, Mail, MapPin } from "lucide-react";
import { Succulent, SucculentCategory, Order, OrderStatus } from "../types";
import { calculateFreightAndAddress, FreightResult } from "../utils/freight";

interface CatalogProps {
  succulents: Succulent[];
  onPlaceOrder: (order: Omit<Order, "id" | "date" | "status">) => void;
}

export function Catalog({ succulents, onPlaceOrder }: CatalogProps) {
  // Filters & State
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>("All");

  // Cart State (succulentId -> quantity)
  const [cart, setCart] = useState<Record<string, number>>({});

  // Shipping Calculator State
  const [cep, setCep] = useState<string>("");
  const [freightResult, setFreightResult] = useState<FreightResult | null>(null);
  const [calculatingFreight, setCalculatingFreight] = useState<boolean>(false);
  const [selectedShippingMethod, setSelectedShippingMethod] = useState<"SEDEX" | "Transportadora" | "Retirada">("Transportadora");

  // Client Form Details
  const [clientName, setClientName] = useState<string>("");
  const [clientEmail, setClientEmail] = useState<string>("");
  const [clientPhone, setClientPhone] = useState<string>("");
  const [customAddressNotes, setCustomAddressNotes] = useState<string>("");
  const [orderPlacedSuccess, setOrderPlacedSuccess] = useState<boolean>(false);
  const [lastPlacedOrderId, setLastPlacedOrderId] = useState<string | null>(null);

  // Filter lists
  const filteredSucculents = succulents.filter((plant) => {
    const matchesCategory = selectedCategory === "All" || plant.category === selectedCategory;
    const matchesSize = selectedSize === "All" || plant.size === selectedSize;
    const matchesSearch =
      plant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      plant.scientificName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      plant.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSize && matchesSearch;
  });

  // Cart Handlers
  const addToCart = (plantId: string) => {
    const plant = succulents.find((s) => s.id === plantId);
    if (!plant) return;

    const currentQtyInCart = cart[plantId] || 0;
    if (plant.stock <= currentQtyInCart) {
      alert("Desculpe, não há mais estoque disponível para esta espécie!");
      return;
    }

    setCart((prev) => ({
      ...prev,
      [plantId]: currentQtyInCart + 1
    }));
  };

  const removeFromCart = (plantId: string) => {
    setCart((prev) => {
      const copy = { ...prev };
      delete copy[plantId];
      return copy;
    });
  };

  const updateCartQty = (plantId: string, delta: number) => {
    const plant = succulents.find((s) => s.id === plantId);
    if (!plant) return;

    const currentQty = cart[plantId] || 0;
    const targetQty = currentQty + delta;

    if (targetQty <= 0) {
      removeFromCart(plantId);
      return;
    }

    if (plant.stock < targetQty) {
      alert("Quantidade máxima disponível atingida!");
      return;
    }

    setCart((prev) => ({
      ...prev,
      [plantId]: targetQty
    }));
  };

  // Subtotal calculations
  const cartItems = Object.entries(cart).map(([id, qty]) => {
    const plant = succulents.find((s) => s.id === id)!;
    const numericQty = Number(qty) || 0;
    return {
      plant,
      quantity: numericQty,
      itemTotal: plant.price * numericQty
    };
  }).filter((item) => !!item.plant);

  const subtotal = cartItems.reduce((acc, curr) => acc + curr.itemTotal, 0);

  // Address lookup trigger
  const handleCepCalculate = async () => {
    if (cep.replace(/\D/g, "").length !== 8) {
      alert("Por favor, digite um CEP válido com 8 números!");
      return;
    }
    setCalculatingFreight(true);
    setFreightResult(null);

    const result = await calculateFreightAndAddress(cep);
    setCalculatingFreight(false);

    if (result.valid) {
      setFreightResult(result);
      // Auto-toggle correct default shipping
      if (result.localidade?.toLowerCase()?.includes("assis") && result.uf === "SP") {
        setSelectedShippingMethod("Retirada"); // Grátis local Assis
      } else {
        setSelectedShippingMethod("Transportadora");
      }
    } else {
      alert("CEP não encontrado. Por favor, verifique a digitação.");
    }
  };

  const getShippingCost = () => {
    if (!freightResult) return 0;
    if (selectedShippingMethod === "Retirada") return 0;
    if (selectedShippingMethod === "SEDEX") return freightResult.sedexCost;
    return freightResult.expressCost;
  };

  const grandTotal = subtotal + getShippingCost();

  // Final confirmation
  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      alert("Seu carrinho está vazio!");
      return;
    }
    if (!freightResult) {
      alert("Por favor, calcule o frete informando seu CEP antes de enviar!");
      return;
    }

    const compiledAddress = `${freightResult.logradouro || "Endereço principal"}, ${freightResult.bairro || "Bairro"}, ${freightResult.localidade} - ${freightResult.uf}. CEP: ${cep}. Detalhes: ${customAddressNotes}`;

    const itemsForOrder = cartItems.map((item) => ({
      succulentId: item.plant.id,
      name: item.plant.name,
      quantity: item.quantity,
      price: item.plant.price
    }));

    onPlaceOrder({
      clientName,
      clientEmail: clientEmail.trim().toLowerCase(),
      clientPhone,
      clientCep: cep,
      clientAddress: compiledAddress,
      shippingMethod: selectedShippingMethod === "Retirada" ? "Transportadora" : selectedShippingMethod,
      shippingCost: getShippingCost(),
      items: itemsForOrder,
      subtotal,
      total: grandTotal
    });

    // Reset All State
    setCart({});
    setCep("");
    setFreightResult(null);
    setClientName("");
    setClientEmail("");
    setClientPhone("");
    setCustomAddressNotes("");
    setOrderPlacedSuccess(true);

    const generatedOrderId = "GBF-" + Math.floor(1000 + Math.random() * 9000);
    setLastPlacedOrderId(generatedOrderId);

    setTimeout(() => {
      setOrderPlacedSuccess(false);
    }, 10000);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
      
      {/* LEFT SIDE: Catalog & Gallery */}
      <div className="xl:col-span-8 space-y-6">
        
        {/* Search & Tabs Filtering Box */}
        <div className="bg-white p-5 rounded-3xl border border-brand-green-light shadow-xs flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Quick search */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-brand-green/60" />
            <input
              type="text"
              placeholder="Buscar espécie..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-sm pl-10 pr-4 py-2 border border-brand-green-light rounded-full bg-brand-bg outline-none focus:ring-1 focus:ring-brand-green focus:border-brand-green focus:bg-white text-brand-text"
              id="catalog_search_input"
            />
          </div>

          {/* Quick Category Tab filter buttons */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto justify-start md:justify-end">
            <button
              onClick={() => setSelectedCategory("All")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
                selectedCategory === "All"
                  ? "bg-brand-green text-white border-brand-green shadow-xs"
                  : "bg-brand-bg text-brand-green border-brand-green-light hover:bg-brand-green-light"
              }`}
              id="category_tab_all"
            >
              Todos
            </button>
            {Object.values(SucculentCategory).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
                  selectedCategory === cat
                    ? "bg-brand-green text-white border-brand-green shadow-xs"
                    : "bg-brand-bg text-brand-green border-brand-green-light hover:bg-brand-green-light"
                }`}
                id={`category_tab_${cat}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Order success celebration */}
        {orderPlacedSuccess && (
          <div className="bg-brand-green-light border-2 border-brand-green/30 p-6 rounded-3xl flex flex-col md:flex-row items-center gap-5">
            <div className="w-12 h-12 rounded-full bg-brand-green text-white flex items-center justify-center font-bold text-2xl shrink-0">
              ✓
            </div>
            <div>
              <h3 className="text-brand-green-dark font-black text-lg">Orçamento Enviado com Sucesso!</h3>
              <p className="text-brand-text/90 text-sm mt-1 leading-relaxed">
                Nós já registramos o seu pedido e **enviamos uma mensagem de confirmação por e-mail**! Verifique as atualizações de status em nossa aba de **Notificações & Histórico**. O Bruno entrará em contato via WhatsApp para fechar os detalhes do frete.
              </p>
              <div className="mt-2 text-xs font-mono text-brand-green font-bold bg-white border border-brand-green-light p-1.5 inline-block rounded">
                Ref Pedido: {lastPlacedOrderId || "GBF-PREVENT-01"}
              </div>
            </div>
          </div>
        )}

        {/* Plant Species Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSucculents.length === 0 ? (
            <div className="col-span-full py-16 bg-brand-bg rounded-3xl border border-dashed border-brand-green-light text-center flex flex-col items-center justify-center p-6">
              <AlertCircle className="w-10 h-10 text-brand-green/60 mb-2" />
              <p className="text-brand-green-dark font-bold">Nenhuma suculenta encontrada!</p>
              <p className="text-gray-500 text-xs mt-1">Tente ajustar o termo de pesquisa ou trocar de categoria.</p>
            </div>
          ) : (
            filteredSucculents.map((plant) => {
              const currentInCart = cart[plant.id] || 0;
              const actualStock = plant.stock;

              return (
                <div
                  key={plant.id}
                  className="bg-white rounded-3xl overflow-hidden border border-brand-green-light hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                  id={`succulent_card_${plant.id}`}
                >
                  
                  {/* Plant Image Container */}
                  <div className="relative h-48 bg-brand-green-light/30">
                    <img
                      src={plant.imageUrl}
                      alt={plant.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition duration-500 hover:scale-105"
                    />

                    {/* Category Label Overlay */}
                    <span className="absolute top-3 left-3 bg-brand-green-dark/85 backdrop-blur-xs text-white text-[10px] font-black tracking-wider px-2.5 py-1 rounded-full uppercase">
                      {plant.category}
                    </span>

                    {/* Stock status indicator */}
                    <div className="absolute top-3 right-3 shrink-0">
                      {actualStock === 0 ? (
                        <span className="bg-brand-orange text-white font-black text-[10px] px-2.5 py-1 rounded-full shadow-xs">
                          Esgotado
                        </span>
                      ) : (
                        <span className="bg-brand-green text-white font-black text-[10px] px-2.5 py-1 rounded-full shadow-xs flex items-center gap-1">
                          Estoque: {actualStock} un
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Description */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2 mb-1">
                        <h3 className="font-extrabold text-brand-green-dark text-sm md:text-md line-clamp-1">
                          {plant.name}
                        </h3>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                          plant.size === "G" ? "bg-brand-orange/15 text-brand-orange" : plant.size === "M" ? "bg-brand-yellow/15 text-brand-green-dark" : "bg-brand-green-light text-brand-green"
                        }`}>
                          Pote {plant.size}
                        </span>
                      </div>

                      <p className="text-[11px] text-gray-400 italic mb-2.5 font-sans">
                        {plant.scientificName}
                      </p>

                      <p className="text-xs text-gray-500 leading-relaxed line-clamp-2 mb-4">
                        {plant.description}
                      </p>

                      {/* Growing Metrics Row */}
                      <div className="grid grid-cols-2 gap-2 mb-4 bg-brand-bg p-2.5 rounded-2xl border border-brand-green-light/80 text-[10px] text-brand-text/95">
                        <div>
                          <strong className="text-brand-green block">Sol / Luz:</strong>
                          <span className="line-clamp-1 font-medium">{plant.careLight}</span>
                        </div>
                        <div>
                          <strong className="text-brand-green block">Dificuldade:</strong>
                          <span className={`font-black ${
                            plant.difficulty === "Fácil" ? "text-brand-green" : plant.difficulty === "Médio" ? "text-brand-orange" : "text-brand-orange"
                          }`}>{plant.difficulty}</span>
                        </div>
                      </div>
                    </div>

                    {/* Price and Add to Button */}
                    <div className="pt-3 border-t border-brand-green-light/60 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-gray-400 font-bold block uppercase tracking-wider">Preço</span>
                        <span className="text-md font-black text-brand-green-dark">
                          R$ {plant.price.toFixed(2).replace(".", ",")}
                        </span>
                      </div>

                      <button
                        onClick={() => addToCart(plant.id)}
                        disabled={actualStock === 0}
                        className={`font-sans text-xs font-bold px-4 py-2.5 rounded-full flex items-center gap-1.5 transition-all ${
                          actualStock === 0
                            ? "bg-[#EDF2F0] text-gray-400 cursor-not-allowed border-none"
                            : currentInCart > 0
                            ? "bg-brand-green-light text-brand-green border border-brand-green/30 font-black"
                            : "bg-brand-green hover:bg-brand-green/90 text-white shadow-sm"
                        }`}
                        id={`btn_add_plant_${plant.id}`}
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        {currentInCart > 0 ? `No Carrinho (${currentInCart})` : "Adicionar"}
                      </button>
                    </div>

                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* RIGHT SIDE: Cart & Dynamic Shipping Calculator */}
      <div className="xl:col-span-4 space-y-6">
        <div className="bg-white text-brand-text rounded-3xl p-6 shadow-sm border-2 border-brand-green sticky top-4">
          <div className="flex items-center gap-2 pb-4 border-b border-brand-green-light mb-4 justify-between">
            <h3 className="font-black font-sans text-lg text-brand-green flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-brand-orange" />
              PEDIDO PERSONALIZADO
            </h3>
            <span className="bg-brand-green-light text-brand-green text-xs font-bold px-3 py-0.5 rounded-full">
              {cartItems.reduce((acc, c) => acc + c.quantity, 0)} itens
            </span>
          </div>

          {cartItems.length === 0 ? (
            <div className="py-12 text-center text-gray-400 flex flex-col items-center justify-center">
              <HelpCircle className="w-10 h-10 text-brand-green-light mb-2 animate-bounce" />
              <p className="text-sm font-bold text-brand-green-dark">Carrinho de Pedido Vazio</p>
              <p className="text-xs text-slate-500 max-w-[200px] mx-auto mt-1">
                Escolha suculentas maravilhosas do catálogo para iniciar seu orçamento personalizado.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Cart Items List */}
              <div className="max-h-48 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                {cartItems.map(({ plant, quantity }) => (
                  <div
                    key={plant.id}
                    className="bg-brand-bg p-2.5 rounded-2xl border border-brand-green-light flex justify-between items-center text-xs"
                  >
                    <div className="flex items-center gap-2 max-w-[160px]">
                      <img
                        src={plant.imageUrl}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-bold text-brand-green-dark truncate">{plant.name}</p>
                        <p className="text-[10px] text-gray-500 font-medium">Pote {plant.size}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5 bg-white p-1 rounded-lg border border-brand-green-light shrink-0">
                        <button
                          onClick={() => updateCartQty(plant.id, -1)}
                          className="w-5 h-5 flex items-center justify-center font-bold text-brand-green hover:bg-brand-green-light rounded"
                        >
                          -
                        </button>
                        <span className="text-xs font-bold w-4 text-center text-brand-green-dark">{quantity}</span>
                        <button
                          onClick={() => updateCartQty(plant.id, 1)}
                          className="w-5 h-5 flex items-center justify-center font-bold text-brand-green hover:bg-brand-green-light rounded"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(plant.id)}
                        className="text-gray-400 hover:text-brand-orange p-1 transition"
                        title="Remover planta"
                        id={`btn_remove_item_${plant.id}`}
                      >
                        <Trash className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* SEDEX & Transportadora calculation */}
              <div className="pt-4 border-t border-brand-green-light space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-brand-green-dark font-black uppercase tracking-wide block">Cálculo de Frete:</span>
                  <a
                    href="https://buscacepinter.correios.com.br/app/endereco/index.php"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] text-brand-orange font-bold hover:underline"
                  >
                    Não sei meu CEP
                  </a>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="CEP 19800-000"
                    value={cep}
                    onChange={(e) => setCep(e.target.value)}
                    maxLength={9}
                    className="bg-brand-bg text-brand-green-dark text-xs px-3 py-2 border border-brand-green-light rounded-xl outline-none focus:border-brand-green flex-1 font-mono font-bold"
                    id="cep_calc_input"
                  />
                  <button
                    type="button"
                    onClick={handleCepCalculate}
                    disabled={calculatingFreight}
                    className="bg-brand-green hover:bg-brand-green/90 text-white text-xs font-bold px-4 py-2 rounded-xl transition disabled:opacity-50 shrink-0"
                    id="cep_calc_btn"
                  >
                    {calculatingFreight ? "Buscando..." : "Calcular"}
                  </button>
                </div>

                {/* Freight output information */}
                {freightResult && (
                  <div className="bg-brand-bg p-3 rounded-2xl border border-brand-green-light text-xs space-y-2">
                    <p className="text-[10px] text-brand-green font-bold flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-brand-orange" />
                      {freightResult.logradouro ? `${freightResult.logradouro}, ${freightResult.bairro}` : ""}{" "}
                      {freightResult.localidade} - {freightResult.uf}
                    </p>

                    <div className="grid grid-cols-1 gap-2 mt-2">
                      {/* Local Pick-up choice for Assis */}
                      {freightResult.localidade?.toLowerCase()?.includes("assis") && (
                        <label className={`block p-2 rounded-xl border text-[11px] cursor-pointer transition ${
                          selectedShippingMethod === "Retirada"
                            ? "bg-brand-green-light/40 border-brand-green text-brand-green-dark"
                            : "bg-white border-brand-green-light hover:bg-brand-bg text-brand-text"
                        }`}>
                          <div className="flex justify-between items-center">
                            <span className="font-bold flex items-center gap-1">
                              <input
                                type="radio"
                                name="shipping"
                                value="Retirada"
                                checked={selectedShippingMethod === "Retirada"}
                                onChange={() => setSelectedShippingMethod("Retirada")}
                                className="mr-1 accent-brand-green"
                              /> Retirada Física / Entrega Grátis
                            </span>
                            <span className="font-bold text-brand-green">GRÁTIS</span>
                          </div>
                          <span className="text-[9px] text-gray-500 block mt-0.5">Disponível em Assis - SP</span>
                        </label>
                      )}

                      {/* Transportadora Choice */}
                      <label className={`block p-2 rounded-xl border text-[11px] cursor-pointer transition ${
                        selectedShippingMethod === "Transportadora"
                          ? "bg-brand-green-light/40 border-brand-green text-brand-green-dark"
                          : "bg-white border-brand-green-light hover:bg-brand-bg text-brand-text"
                      }`}>
                        <div className="flex justify-between items-center">
                          <span className="font-bold flex items-center gap-1">
                            <input
                              type="radio"
                              name="shipping"
                              value="Transportadora"
                              checked={selectedShippingMethod === "Transportadora"}
                              onChange={() => setSelectedShippingMethod("Transportadora")}
                              className="mr-1 accent-brand-green"
                            /> Transportadora (Loggi/Jadlog)
                          </span>
                          <span className="font-bold text-brand-green-dark">
                            R$ {freightResult.expressCost.toFixed(2).replace(".", ",")}
                          </span>
                        </div>
                        <span className="text-[9px] text-gray-500 block mt-0.5">Prazo de entrega: {freightResult.expressTime} dias úteis</span>
                      </label>

                      {/* SEDEX Choice */}
                      <label className={`block p-2 rounded-xl border text-[11px] cursor-pointer transition ${
                        selectedShippingMethod === "SEDEX"
                          ? "bg-brand-green-light/40 border-brand-green text-brand-green-dark"
                          : "bg-white border-brand-green-light hover:bg-brand-bg text-brand-text"
                      }`}>
                        <div className="flex justify-between items-center">
                          <span className="font-bold flex items-center gap-1">
                            <input
                              type="radio"
                              name="shipping"
                              value="SEDEX"
                              checked={selectedShippingMethod === "SEDEX"}
                              onChange={() => setSelectedShippingMethod("SEDEX")}
                              className="mr-1 accent-brand-green"
                            /> Correios SEDEX (Mais rápido)
                          </span>
                          <span className="font-bold text-brand-green-dark">
                            R$ {freightResult.sedexCost.toFixed(2).replace(".", ",")}
                          </span>
                        </div>
                        <span className="text-[9px] text-gray-500 block mt-0.5">Prazo de entrega: {freightResult.sedexTime} dias úteis</span>
                      </label>
                    </div>
                  </div>
                )}
              </div>

              {/* Order total lines */}
              <div className="py-2.5 border-t border-brand-green-light space-y-1.5 text-xs text-brand-text/90">
                <div className="flex justify-between font-medium">
                  <span>Subtotal Plantas:</span>
                  <span className="font-bold text-brand-green-dark">R$ {subtotal.toFixed(2).replace(".", ",")}</span>
                </div>
                <div className="flex justify-between font-medium">
                  <span>Frete ({selectedShippingMethod}):</span>
                  <span className="font-bold text-brand-green-dark">R$ {getShippingCost().toFixed(2).replace(".", ",")}</span>
                </div>
                <div className="flex justify-between text-sm font-extrabold text-brand-green-dark pt-1.5 border-t border-brand-green-light">
                  <span className="text-brand-green">Total Geral Estimado:</span>
                  <span className="text-brand-orange text-md font-black">
                    R$ {grandTotal.toFixed(2).replace(".", ",")}
                  </span>
                </div>
              </div>

              {/* Checkout Client Details Form */}
              <form onSubmit={handleCheckoutSubmit} className="pt-3 border-t border-brand-green-light space-y-3">
                <p className="text-[10px] text-brand-orange font-black uppercase tracking-wider">
                  Dados para Faturamento & Envio
                </p>

                <div>
                  <label className="block text-[10px] text-gray-500 font-bold mb-0.5">Seu Nome Completo:</label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Ex: Maria Bezerra de Assis"
                    className="w-full text-xs bg-brand-bg border border-brand-green-light rounded-lg px-2.5 py-2 text-brand-text/90 outline-none focus:border-brand-green font-semibold"
                    id="checkout_name_input"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] text-gray-500 font-bold mb-0.5">E-mail Notificações:</label>
                    <input
                      type="email"
                      required
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="seuemail@provedor.com"
                      className="w-full text-xs bg-brand-bg border border-brand-green-light rounded-lg px-2.5 py-2 text-brand-text/90 outline-none focus:border-brand-green font-mono font-semibold"
                      id="checkout_email_input"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-gray-500 font-bold mb-0.5">WhatsApp / Celular:</label>
                    <input
                      type="tel"
                      required
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="(18) 99700-0000"
                      className="w-full text-xs bg-brand-bg border border-brand-green-light rounded-lg px-2.5 py-2 text-brand-text/90 outline-none focus:border-brand-green font-mono font-bold"
                      id="checkout_phone_input"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] text-gray-500 font-bold mb-0.5">Observações ou Personalizados (Opcional):</label>
                  <textarea
                    rows={2}
                    value={customAddressNotes}
                    onChange={(e) => setCustomAddressNotes(e.target.value)}
                    placeholder="Ex: Embalar para presente, incluir laço, prefere retirar no sábado de manhã, etc."
                    className="w-full text-xs bg-brand-bg border border-brand-green-light rounded-lg px-2.5 py-2 text-brand-text/90 outline-none focus:border-brand-green resize-none font-semibold"
                    id="checkout_notes_input"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!freightResult}
                  className={`w-full text-xs font-black py-3 text-center rounded-xl flex items-center justify-center gap-2 transition-all uppercase ${
                    !freightResult
                      ? "bg-brand-bg text-gray-400 cursor-not-allowed border border-brand-green-light"
                      : "bg-brand-green hover:bg-brand-green/95 text-white font-extrabold shadow-sm hover:-translate-y-0.5 active:translate-y-0"
                  }`}
                  id="checkout_submit_btn"
                >
                  <Check className="w-4 h-4" /> Enviar Orçamento & Pedir
                </button>

                {!freightResult && (
                  <p className="text-[9px] text-center text-brand-orange font-bold block animate-pulse">
                    ▲ Informe seu CEP e calcule o frete para liberar o envio do orçamento!
                  </p>
                )}
              </form>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
