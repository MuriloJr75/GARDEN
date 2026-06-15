import React, { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Catalog } from "./components/Catalog";
import { CultivationTips } from "./components/CultivationTips";
import { LocationMap } from "./components/LocationMap";
import { Reviews } from "./components/Reviews";
import { CustomerHistory } from "./components/CustomerHistory";
import { SimulatedEmailViewer } from "./components/SimulatedEmailViewer";
import { AdminPanel } from "./components/AdminPanel";

import { Succulent, Review, Order, OrderStatus, SimulatedEmail, AdminUser, ThemeConfig } from "./types";
import { INITIAL_SUCCULENTS, INITIAL_REVIEWS, DEFAULT_THEME } from "./data";

import {
  Grid,
  BookOpen,
  MapPin,
  MessageSquare,
  History,
  Settings,
  Mail,
  AlertCircle,
  Sparkles,
  Award
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("catalog");

  // State definitions loaded from localStorage
  const [succulents, setSucculents] = useState<Succulent[]>(() => {
    const saved = localStorage.getItem("gbf_succulents");
    return saved ? JSON.parse(saved) : INITIAL_SUCCULENTS;
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem("gbf_reviews");
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem("gbf_orders");
    if (saved) return JSON.parse(saved);

    // Default mock orders to make the admin dashboard rich immediately
    const mockOrders: Order[] = [
      {
        id: "GBF-3801",
        clientName: "Murilo de Assis",
        clientEmail: "murilo.de1@gmail.com",
        clientPhone: "(18) 99757-4831",
        clientCep: "19800-010",
        clientAddress: "Centro - Assis - SP. CEP: 19800-010",
        shippingMethod: "Transportadora",
        shippingCost: 0,
        items: [
          { succulentId: "suc-1", name: "Echeveria Elegans (Rosa de Pedra)", quantity: 1, price: 15.90 },
          { succulentId: "suc-2", name: "Orelha de Shrek Cores Vibrantes", quantity: 2, price: 18.50 }
        ],
        subtotal: 52.90,
        total: 52.90,
        status: OrderStatus.PREPARING,
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() // 2 days ago
      },
      {
        id: "GBF-4902",
        clientName: "Bruna Albuquerque",
        clientEmail: "bruna@marilia.com",
        clientPhone: "(14) 99182-1202",
        clientCep: "17500-010",
        clientAddress: "Av. Sampaio Vidal, 222, Centro - Marília - SP. CEP: 17500-010",
        shippingMethod: "SEDEX",
        shippingCost: 19.90,
        items: [
          { succulentId: "suc-3", name: "Rabo de Burro (Dedo de Moça)", quantity: 1, price: 24.00 },
          { succulentId: "suc-4", name: "Haworthia Zebra (Planta Zebra)", quantity: 1, price: 16.00 }
        ],
        subtotal: 40.00,
        total: 59.90,
        status: OrderStatus.SHIPPED,
        date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
        trackingCode: "SEDEX-SP9810-BR"
      }
    ];
    return mockOrders;
  });

  const [emails, setEmails] = useState<SimulatedEmail[]>(() => {
    const saved = localStorage.getItem("gbf_emails");
    if (saved) return JSON.parse(saved);

    // Companion emails for the default mock orders
    const mockEmails: SimulatedEmail[] = [
      {
        id: "em-1",
        orderId: "GBF-3801",
        recipientEmail: "murilo.de1@gmail.com",
        subject: "Orçamento Recebido • Garden Beija Flor #GBF-3801",
        body: `
          <p>Olá <strong>Murilo de Assis</strong>,</p>
          <p>Seu orçamento de suculentas exóticas foi recebido com sucesso pelo sistema no Garden Beija Flor!</p>
          <p><strong>Detalhes do pedido:</strong></p>
          <ul>
            <li>1x Echeveria Elegans - R$ 15,90</li>
            <li>2x Orelha de Shrek - R$ 18,50</li>
          </ul>
          <p>Subtotal: R$ 52,90<br/>Frete (Retirada Física em Assis): <strong>Grátis</strong><br/><strong>Total Geral Estimado: R$ 52,90</strong></p>
          <p>O Bruno entrará em contato via WhatsApp <strong>(18) 99757-4831</strong> em instantes para agendar a sua entrega.</p>
        `,
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        type: "order_confirmation"
      },
      {
        id: "em-2",
        orderId: "GBF-4902",
        recipientEmail: "bruna@marilia.com",
        subject: "Rastreamento Disponível • Pedido Despachado #GBF-4902",
        body: `
          <p>Olá <strong>Bruna Albuquerque</strong>,</p>
          <p>Temos ótimas notícias! Suas plantinhas foram higienizadas, hidratadas e cuidadosamente embaladas para suportar a viagem.</p>
          <p>Seu pedido foi coletado e já se encontra em trânsito via <strong>Correios SEDEX</strong>.</p>
          <p>Código de rastreamento: <strong style="color: #047857; font-size: 14px;">SEDEX-SP9810-BR</strong></p>
          <p>O prazo estimado para entrega em Marília/SP é de 2 dias úteis.</p>
        `,
        date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        type: "status_update"
      }
    ];
    return mockEmails;
  });

  const [adminUsers, setAdminUsers] = useState<AdminUser[]>(() => {
    const saved = localStorage.getItem("gbf_admins");
    if (saved) return JSON.parse(saved);
    // Initial administrators - Bruno Marcos is the main (principal) admin
    return [
      {
        id: "admin-bruno",
        username: "bruno",
        name: "Bruno Marcos",
        password: "bruno",
        isMain: true
      },
      {
        id: "admin-colaborador",
        username: "colaborador",
        name: "Colaborador de Vendas",
        password: "gbf",
        isMain: false
      }
    ];
  });

  // Sync state with localstorage on change
  useEffect(() => {
    localStorage.setItem("gbf_succulents", JSON.stringify(succulents));
  }, [succulents]);

  useEffect(() => {
    localStorage.setItem("gbf_reviews", JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem("gbf_orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("gbf_emails", JSON.stringify(emails));
  }, [emails]);

  useEffect(() => {
    localStorage.setItem("gbf_admins", JSON.stringify(adminUsers));
  }, [adminUsers]);

  const [theme, setTheme] = useState<ThemeConfig>(() => {
    const saved = localStorage.getItem("gbf_theme");
    return saved ? JSON.parse(saved) : DEFAULT_THEME;
  });

  useEffect(() => {
    localStorage.setItem("gbf_theme", JSON.stringify(theme));
    
    // Dynamic styling injection on Document Root using real-time properties
    const root = document.documentElement;
    root.style.setProperty("--color-brand-green-dark", theme.colorGreenDark);
    root.style.setProperty("--color-brand-green", theme.colorGreen);
    root.style.setProperty("--color-brand-green-light", theme.colorGreenLight);
    root.style.setProperty("--color-brand-orange", theme.colorOrange);
    root.style.setProperty("--color-brand-yellow", theme.colorYellow);
    root.style.setProperty("--color-brand-bg", theme.colorBg);
    root.style.setProperty("--color-brand-text", theme.colorText);
    
    // Dynamically update fonts inside Tailwind v4 registered theme context
    root.style.setProperty("--font-sans", `"${theme.fontSans}", ui-sans-serif, system-ui, sans-serif`);
    root.style.setProperty("--font-mono", `"${theme.fontMono}", ui-monospace, SFMono-Regular, monospace`);

    // Dynamically load selected Google Fonts if customized
    const selectedFonts = [theme.fontSans, theme.fontMono];
    selectedFonts.forEach((font) => {
      const basicFonts = ["Inter", "JetBrains Mono", "ui-sans-serif", "ui-monospace"];
      if (font && !basicFonts.includes(font)) {
        const fontId = `gfont-${font.replace(/\s+/g, "-").toLowerCase()}`;
        if (!document.getElementById(fontId)) {
          const link = document.createElement("link");
          link.id = fontId;
          link.rel = "stylesheet";
          link.href = `https://fonts.googleapis.com/css2?family=${font.replace(/\s+/g, "+")}:wght@300;400;500;600;700;800;900&display=swap`;
          document.head.appendChild(link);
        }
      }
    });

    // Also update document font-family styling directly on the page body
    document.body.style.fontFamily = `"${theme.fontSans}", ui-sans-serif, system-ui, sans-serif`;
  }, [theme]);

  const handleAddAdmin = (newAdmin: Omit<AdminUser, "id">) => {
    const adminRecord: AdminUser = {
      ...newAdmin,
      id: "admin-" + Math.floor(1000 + Math.random() * 9000),
    };
    setAdminUsers((prev) => [...prev, adminRecord]);
  };

  const handleUpdateAdmin = (id: string, updated: Partial<AdminUser>) => {
    setAdminUsers((prev) =>
      prev.map((adm) => (adm.id === id ? { ...adm, ...updated } : adm))
    );
  };

  const handleDeleteAdmin = (id: string) => {
    setAdminUsers((prev) => prev.filter((adm) => adm.id !== id));
  };

  // Handler: Add client review/testimonial
  const handleAddReview = (newRev: Omit<Review, "id" | "date">) => {
    const reviewRecord: Review = {
      ...newRev,
      id: "rev-" + Math.floor(1000 + Math.random() * 9000),
      date: new Date().toISOString().split("T")[0]
    };
    setReviews((prev) => [reviewRecord, ...prev]);
  };

  // Handler: Place Order from Catalog Checkout
  const handlePlaceOrder = (newOrder: Omit<Order, "id" | "date" | "status">) => {
    const orderId = "GBF-" + Math.floor(1000 + Math.random() * 9000);
    const orderRecord: Order = {
      ...newOrder,
      id: orderId,
      status: OrderStatus.PENDING,
      date: new Date().toISOString()
    };

    // Deduct stock levels for plants in order
    setSucculents((prevPlants) => {
      return prevPlants.map((plant) => {
        const itemOrdered = newOrder.items.find((it) => it.succulentId === plant.id);
        if (itemOrdered) {
          const newStock = Math.max(0, plant.stock - itemOrdered.quantity);
          return { ...plant, stock: newStock };
        }
        return plant;
      });
    });

    // Save order
    setOrders((prev) => [orderRecord, ...prev]);

    // Send simulated email confirmation
    const emailId = "em-" + Math.floor(1000 + Math.random() * 9000);
    const itemListHtml = newOrder.items
      .map((it) => `<li>${it.quantity}x ${it.name} - R$ ${(it.price * it.quantity).toFixed(2).replace(".", ",")}</li>`)
      .join("");

    const confirmationEmail: SimulatedEmail = {
      id: emailId,
      orderId: orderId,
      recipientEmail: newOrder.clientEmail,
      subject: `Orçamento Recebido • Garden Beija Flor #${orderId}`,
      body: `
        <p>Olá <strong>${newOrder.clientName}</strong>,</p>
        <p>Agradecemos a sua preferência pelas espécies exclusivas do Garden Beija Flor em Assis! Seu orçamento de pedido foi registrado com sucesso.</p>
        <p style="font-size: 13px; font-weight: bold; color: #065f46;">Número de Controle do Orçamento: ${orderId}</p>
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 15px 0;"/>
        <p><strong>Itens inclusos na solicitação:</strong></p>
        <ul>${itemListHtml}</ul>
        <div style="background-color: #f8fafc; padding: 12px; border-radius: 8px; border: 1px solid #f1f5f9; margin: 15px 0;">
          <p style="margin: 0;">Subtotal de Plantas: <strong>R$ ${newOrder.subtotal.toFixed(2).replace(".", ",")}</strong></p>
          <p style="margin: 5px 0 0 0;">Frete Estimado (${newOrder.shippingMethod}): <strong>R$ ${newOrder.shippingCost.toFixed(2).replace(".", ",")}</strong></p>
          <p style="margin: 10px 0 0 0; font-size: 13px; font-weight: bold; color: #0f172a;">Total Geral do Pedido: R$ ${newOrder.total.toFixed(2).replace(".", ",")}</p>
        </div>
        <p><strong>Endereço de Envio Fornecido:</strong><br/>${newOrder.clientAddress}</p>
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 15px 0;"/>
        <p>O Bruno entrará em contato via WhatsApp <strong>${newOrder.clientPhone}</strong> o mais rápido possível para confirmar o pagamento (Pix ou Link de cartão de crédito) e liberar a higienização botânica para envio!</p>
      `,
      date: new Date().toISOString(),
      type: "order_confirmation"
    };

    setEmails((prev) => [confirmationEmail, ...prev]);
  };

  // Handler: Update Stock counts (Admin Panel)
  const handleUpdateStock = (plantId: string, newStock: number) => {
    setSucculents((prev) =>
      prev.map((plant) => (plant.id === plantId ? { ...plant, stock: Math.max(0, newStock) } : plant))
    );
  };

  // Handler: Update Price (Admin Panel)
  const handleUpdatePrice = (plantId: string, newPrice: number) => {
    setSucculents((prev) =>
      prev.map((plant) => (plant.id === plantId ? { ...plant, price: Math.max(0, newPrice) } : plant))
    );
  };

  // Handler: Add new plant to catalog
  const handleAddPlant = (newPlant: Omit<Succulent, "id">) => {
    const id = "suc-" + Math.floor(1000 + Math.random() * 9000);
    setSucculents((prev) => [...prev, { ...newPlant, id }]);
  };

  // Handler: Delete plant from catalog
  const handleDeletePlant = (plantId: string) => {
    setSucculents((prev) => prev.filter((plant) => plant.id !== plantId));
  };

  // Handler: Update entire plant
  const handleUpdatePlant = (plantId: string, updatedPlant: Succulent) => {
    setSucculents((prev) =>
      prev.map((plant) => (plant.id === plantId ? updatedPlant : plant))
    );
  };

  // Handler: Update Order Status & send live update simulated e-mail (Admin Panel)
  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus, trackingCode?: string) => {
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === orderId) {
          return { ...ord, status: status, trackingCode: trackingCode || ord.trackingCode };
        }
        return ord;
      })
    );

    const targetOrder = orders.find((o) => o.id === orderId);
    if (!targetOrder) return;

    // Send corresponding simulated email notification matching status change
    const emailId = "em-" + Math.floor(1000 + Math.random() * 9000);
    let subjectText = `Atualização de Pedido • Status: ${status} #${orderId}`;
    let bodyText = `
      <p>Olá <strong>${targetOrder.clientName}</strong>,</p>
      <p>O status de processamento do seu pedido <strong>#${orderId}</strong> foi atualizado pelo produtor rural no Garden Beija Flor.</p>
      <p style="background-color: #f0fdf4; border: 1px solid #bbf7d0; padding: 12px; border-radius: 8px; font-weight: bold; color: #166534; font-size: 13px; text-align: center; margin: 15px 0;">
        Novo Status: ${status}
      </p>
    `;

    if (status === OrderStatus.CONFIRMED) {
      subjectText = `Pagamento Confirmado • Garden Beija Flor #${orderId}`;
      bodyText += `
        <p>Seu orçamento foi aprovado e o pagamento via Pix foi recebido pelo Bruno!</p>
        <p>A partir de agora, suas suculentas farão parte da nossa triagem de vitalidade para garantir que cheguem impecáveis até você.</p>
      `;
    } else if (status === OrderStatus.PREPARING) {
      subjectText = `Plantas em Preparação • Garden Beija Flor #${orderId}`;
      bodyText += `
        <p>Sua encomenda entrou na esteira de cuidados! Estamos limpando as raízes e retirando a umidade do substrato para assegurar que as plantas sobrevivam à caixa de envio sem estresse ou apodrecimento.</p>
      `;
    } else if (status === OrderStatus.SHIPPED) {
      subjectText = `Pedido Enviado • Rastreio Disponível #${orderId}`;
      const tracking = trackingCode || "Aguardando código";
      bodyText += `
        <p>Maravilha! Suas suculentas foram devidamente acondicionadas individualmente com proteção contra choques e foram despachadas para entrega!</p>
        <div style="background-color: #f8fafc; padding: 15px; border-radius: 8px; border: 1px solid #e2e8f0; margin: 15px 0;">
          <p style="margin: 0; font-weight: bold; color: #1e293b;">Método de Envio: <span style="font-weight: normal;">${targetOrder.shippingMethod}</span></p>
          <p style="margin: 6px 0 0 0; font-weight: bold; color: #1e293b;">Código de Rastreamento: <span style="color: #047857; font-family: monospace; font-size: 14px;">${tracking}</span></p>
        </div>
        <p>Acompanhe o trajeto usando o código acima de acordo com o modal logístico escolhido.</p>
      `;
    } else if (status === OrderStatus.DELIVERED) {
      subjectText = `Pedido Entregue • Garden Beija Flor #${orderId}`;
      bodyText += `
        <p>De acordo com o rastreador, as suas novas suculentas foram entregues com segurança!</p>
        <p><strong>Não se esqueça de:</strong></p>
        <ol>
          <li>Retirar as plantas da embalagem protetora imediatamente.</li>
          <li>Colocá-las em local bem iluminado e arejado (sem sol escaldante direto no primeiro dia).</li>
          <li>Esperar 2 dias antes de realizar a primeira rega para dar tempo de adaptação ambiental.</li>
        </ol>
        <p>Se você adorou as plantinhas exóticas, deixe sua classificação na nossa aba de <strong>Depoimentos</strong> para apoiar o nosso e-commerce local em Assis/SP!</p>
      `;
    }

    const notificationEmail: SimulatedEmail = {
      id: emailId,
      orderId: orderId,
      recipientEmail: targetOrder.clientEmail,
      subject: subjectText,
      body: bodyText,
      date: new Date().toISOString(),
      type: "status_update"
    };

    setEmails((prev) => [notificationEmail, ...prev]);
  };

  const handleClearEmails = () => {
    if (confirm("Deseja realmente limpar toda a simulação de caixa de entrada?")) {
      setEmails([]);
    }
  };

  const dynamicBgStyle = theme.bodyBgType === "pattern" && theme.bodyBgImageUrl
    ? { backgroundImage: `url("${theme.bodyBgImageUrl}")`, backgroundRepeat: "repeat" }
    : theme.bodyBgType === "image" && theme.bodyBgImageUrl
      ? { backgroundImage: `url("${theme.bodyBgImageUrl}")`, backgroundSize: "cover", backgroundPosition: "center", backgroundAttachment: "fixed" }
      : {};

  return (
    <div 
      className="min-h-screen bg-brand-bg text-brand-text flex flex-col justify-between selection:bg-brand-yellow/30 selection:text-brand-green-dark transition-all duration-300"
      style={dynamicBgStyle}
    >
      
      {/* Visual Header bar containing contacts and brand info */}
      <Header />

      {/* Main Container Section */}
      <main className="max-w-7xl mx-auto px-4 py-8 flex-1 w-full space-y-8">
        
        {/* Dynamic Customizable Cover Banner */}
        <div 
          className="relative rounded-3xl overflow-hidden shadow-md flex flex-col justify-end p-6 md:p-10 text-white bg-blend-multiply bg-black/45 transition-all duration-500"
          style={{
            backgroundImage: `url("${theme.coverImageUrl}")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            height: theme.coverHeight === "small" ? "160px" : theme.coverHeight === "large" ? "400px" : "280px"
          }}
          id="custom_theme_cover_banner"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent pointer-events-none" />
          <div className="relative z-10 space-y-2">
            <span className="bg-brand-orange text-white font-black text-[10px] uppercase tracking-widest px-3 py-1 rounded-full shadow-sm inline-block">
              ★ Garden Oficial
            </span>
            <h2 className="text-2xl md:text-5xl font-black font-sans tracking-tight text-white uppercase drop-shadow-md">
              {theme.coverTitle || "GARDEN BEIJA FLOR"}
            </h2>
            <p className="text-white/90 text-xs md:text-base max-w-2xl font-semibold drop-shadow-xs leading-relaxed">
              {theme.coverSubtitle || "O seu paraíso das suculentas em Assis e região"}
            </p>
          </div>
        </div>

        {/* Navigation Tabs Menu */}
        <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-brand-green-light">
          <button
            onClick={() => setActiveTab("catalog")}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all ${
              activeTab === "catalog"
                ? "bg-brand-green text-white shadow-sm"
                : "bg-white hover:bg-brand-green-light text-brand-green border border-brand-green-light"
            }`}
            id="tab_catalog_btn"
          >
            <Grid className="w-4 h-4" /> Catálogo & Loja
          </button>

          <button
            onClick={() => setActiveTab("cultivacao")}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all ${
              activeTab === "cultivacao"
                ? "bg-brand-green text-white shadow-sm"
                : "bg-white hover:bg-brand-green-light text-brand-green border border-brand-green-light"
            }`}
            id="tab_cultivation_btn"
          >
            <BookOpen className="w-4 h-4" /> Dicas de Cultivo
          </button>

          <button
            onClick={() => setActiveTab("localizacao")}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all ${
              activeTab === "localizacao"
                ? "bg-brand-green text-white shadow-sm"
                : "bg-white hover:bg-brand-green-light text-brand-green border border-brand-green-light"
            }`}
            id="tab_location_btn"
          >
            <MapPin className="w-4 h-4" /> Onde Estamos (Assis)
          </button>

          <button
            onClick={() => setActiveTab("historico")}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all ${
              activeTab === "historico"
                ? "bg-brand-green text-white shadow-sm"
                : "bg-white hover:bg-brand-green-light text-brand-green border border-brand-green-light"
            }`}
            id="tab_history_btn"
          >
            <History className="w-4 h-4" /> Consultar Pedido
          </button>

          <button
            onClick={() => setActiveTab("depoimentos")}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all ${
              activeTab === "depoimentos"
                ? "bg-brand-green text-white shadow-sm"
                : "bg-white hover:bg-brand-green-light text-brand-green border border-brand-green-light"
            }`}
            id="tab_reviews_btn"
          >
            <MessageSquare className="w-4 h-4" /> Depoimentos
          </button>

          <button
            onClick={() => setActiveTab("notificacoes")}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all relative ${
              activeTab === "notificacoes"
                ? "bg-brand-green text-white shadow-sm"
                : "bg-white hover:bg-brand-green-light text-brand-green border border-brand-green-light"
            }`}
            id="tab_notif_btn"
          >
            <Mail className="w-4 h-4" /> Notificações
            {emails.length > 0 && (
              <span className="absolute -top-1.5 -right-1 bg-brand-orange text-white text-[9px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                {emails.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab("admin")}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all ml-auto ${
              activeTab === "admin"
                ? "bg-brand-orange text-white shadow-sm"
                : "bg-white hover:bg-brand-orange/10 text-brand-orange border border-brand-orange/30"
            }`}
            id="tab_admin_btn"
          >
            <Settings className="w-4 h-4" /> Painel Admin
          </button>
        </div>

        {/* Tab content panels with Framer Motion transitions */}
        <div className="outline-none">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
            >
              {activeTab === "catalog" && (
                <Catalog succulents={succulents} onPlaceOrder={handlePlaceOrder} />
              )}

              {activeTab === "cultivacao" && (
                <CultivationTips />
              )}

              {activeTab === "localizacao" && (
                <LocationMap />
              )}

              {activeTab === "historico" && (
                <CustomerHistory orders={orders} />
              )}

              {activeTab === "depoimentos" && (
                <Reviews reviews={reviews} onAddReview={handleAddReview} />
              )}

              {activeTab === "notificacoes" && (
                <SimulatedEmailViewer emails={emails} onClearEmails={handleClearEmails} />
              )}

              {activeTab === "admin" && (
                <AdminPanel
                  succulents={succulents}
                  orders={orders}
                  onUpdateStock={handleUpdateStock}
                  onUpdatePrice={handleUpdatePrice}
                  onUpdateOrderStatus={handleUpdateOrderStatus}
                  adminUsers={adminUsers}
                  onAddAdmin={handleAddAdmin}
                  onUpdateAdmin={handleUpdateAdmin}
                  onDeleteAdmin={handleDeleteAdmin}
                  theme={theme}
                  onUpdateTheme={setTheme}
                  onAddPlant={handleAddPlant}
                  onDeletePlant={handleDeletePlant}
                  onUpdatePlant={handleUpdatePlant}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

      </main>

      {/* Beautiful styled Footer */}
      <footer className="bg-brand-green-light border-t border-brand-green/20 text-brand-text py-8 text-xs font-sans mt-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          <div>
            <h4 className="text-brand-green-dark font-black tracking-wide text-sm mb-3 uppercase">GARDEN BEIJA FLOR SUCULENTAS</h4>
            <p className="leading-relaxed text-brand-text/80 font-medium">
              Cultivando amor, delicadeza e as melhores espécies do país com entrega expressa para toda a região paulista e envios nacionais.
            </p>
          </div>
          <div>
            <h4 className="text-brand-green-dark font-black tracking-wide text-sm mb-3 uppercase">ATENDIMENTO AO PARCEIRO</h4>
            <p className="leading-relaxed text-brand-text/80 font-medium whitespace-pre-line">
              WhatsApp: (18) 99781 9279
              {`\n`}Email: <span className="hover:text-brand-orange cursor-pointer transition">brunomarcosgarden@gmail.com</span>
              {`\n`}Cidade: Assis/SP • <a href="https://maps.app.goo.gl/DPPfhYeWCZYdqcSUA" target="_blank" rel="noopener noreferrer" className="text-brand-orange hover:underline font-bold font-sans">Ver no Google Maps ↗</a>
            </p>
          </div>
          <div className="flex flex-col items-center md:items-end justify-center">
            <span className="text-brand-green font-extrabold uppercase tracking-widest text-[10px]">CULTIVADO COM AMOR</span>
            <span className="text-brand-orange font-black text-sm mt-1">Assis - SP • Brasil</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
