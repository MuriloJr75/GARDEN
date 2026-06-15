import React, { useState } from "react";
import {
  TrendingUp,
  BarChart3,
  DollarSign,
  ShoppingBag,
  Users,
  Settings,
  Edit2,
  Check,
  Truck,
  Plus,
  RefreshCw,
  Clock,
  Calendar,
  Layers,
  AlertTriangle,
  ChevronRight,
  Sparkles,
  Trash2,
  Lock,
  Shield,
  Key,
  LogOut,
  Palette,
  Image,
  Type,
  Maximize
} from "lucide-react";
import { Succulent, Order, OrderStatus, ClientProfile, AdminUser, ThemeConfig } from "../types";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  Cell
} from "recharts";

interface AdminPanelProps {
  succulents: Succulent[];
  orders: Order[];
  onUpdateStock: (plantId: string, newStock: number) => void;
  onUpdatePrice: (plantId: string, newPrice: number) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus, trackingCode?: string) => void;
  adminUsers: AdminUser[];
  onAddAdmin: (newAdmin: Omit<AdminUser, 'id'>) => void;
  onUpdateAdmin: (id: string, updated: Partial<AdminUser>) => void;
  onDeleteAdmin: (id: string) => void;
  theme: ThemeConfig;
  onUpdateTheme: (newTheme: ThemeConfig) => void;
  onAddPlant: (newPlant: Omit<Succulent, "id">) => void;
  onDeletePlant: (plantId: string) => void;
  onUpdatePlant: (plantId: string, updatedPlant: Succulent) => void;
}

export function AdminPanel({
  succulents,
  orders,
  onUpdateStock,
  onUpdatePrice,
  onUpdateOrderStatus,
  adminUsers,
  onAddAdmin,
  onUpdateAdmin,
  onDeleteAdmin,
  theme,
  onUpdateTheme,
  onAddPlant,
  onDeletePlant,
  onUpdatePlant
}: AdminPanelProps) {
  // Authentication & Password session checking
  const [currentAdmin, setCurrentAdmin] = useState<AdminUser | null>(() => {
    const saved = sessionStorage.getItem("gbf_logged_in_admin");
    if (saved) return JSON.parse(saved);
    return null;
  });

  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const match = adminUsers.find(
      (u) =>
        u.username.trim().toLowerCase() === loginUsername.trim().toLowerCase() &&
        u.password === loginPassword
    );

    if (match) {
      setCurrentAdmin(match);
      sessionStorage.setItem("gbf_logged_in_admin", JSON.stringify(match));
      setLoginError("");
    } else {
      setLoginError("Usuário ou senha incorreta!");
    }
  };

  const handleLogout = () => {
    setCurrentAdmin(null);
    sessionStorage.removeItem("gbf_logged_in_admin");
  };

  // Navigation Tabs for Admin Panel
  const [adminSubTab, setAdminSubTab] = useState<"dashboard" | "orders" | "catalog" | "clients" | "admins" | "appearance">("dashboard");

  // Editing state for catalog list
  const [editingPlantId, setEditingPlantId] = useState<string | null>(null);
  const [tempPrice, setTempPrice] = useState<number>(0);
  const [tempStock, setTempStock] = useState<number>(0);

  // Catalog Management States (Adding & Fully Editing Plants)
  const [showPlantForm, setShowPlantForm] = useState(false);
  const [formPlantId, setFormPlantId] = useState<string | null>(null); // if null, it's "Add new"; if set, it's "Edit"
  const [formName, setFormName] = useState("");
  const [formScientificName, setFormScientificName] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formPrice, setFormPrice] = useState<number>(0);
  const [formStock, setFormStock] = useState<number>(0);
  const [formImageUrl, setFormImageUrl] = useState("");
  const [formCategory, setFormCategory] = useState<string>("Echeveria");
  const [formSize, setFormSize] = useState<"P" | "M" | "G">("P");
  const [formDifficulty, setFormDifficulty] = useState<"Fácil" | "Médio" | "Difícil">("Fácil");
  const [formCareLight, setFormCareLight] = useState("");
  const [formCareWater, setFormCareWater] = useState("");

  const handleOpenAddPlant = () => {
    setFormPlantId(null);
    setFormName("");
    setFormScientificName("");
    setFormDescription("");
    setFormPrice(15.00);
    setFormStock(10);
    setFormImageUrl("https://images.unsplash.com/photo-1520302630591-fd1c66edc19d?w=800&auto=format&fit=crop&q=80");
    setFormCategory("Echeveria");
    setFormSize("P");
    setFormDifficulty("Fácil");
    setFormCareLight("Sol direto da manhã ou luz muito brilhante filtrada");
    setFormCareWater("Rega abundante apenas quando o substrato estiver 100% seco");
    setShowPlantForm(true);
    setAdminActionError("");
    setAdminActionSuccess("");
  };

  const handleOpenEditPlant = (plat: Succulent) => {
    setFormPlantId(plat.id);
    setFormName(plat.name);
    setFormScientificName(plat.scientificName);
    setFormDescription(plat.description);
    setFormPrice(plat.price);
    setFormStock(plat.stock);
    setFormImageUrl(plat.imageUrl);
    setFormCategory(plat.category);
    setFormSize(plat.size);
    setFormDifficulty(plat.difficulty);
    setFormCareLight(plat.careLight || "");
    setFormCareWater(plat.careWater || "");
    setShowPlantForm(true);
    setAdminActionError("");
    setAdminActionSuccess("");
  };

  const handleSavePlantForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) {
      setAdminActionError("O nome da planta é obrigatório.");
      return;
    }
    if (!formImageUrl.trim()) {
      setAdminActionError("Informe um link de imagem.");
      return;
    }

    const plantPayload = {
      name: formName.trim(),
      scientificName: formScientificName.trim(),
      description: formDescription.trim(),
      price: Number(formPrice),
      stock: Number(formStock),
      imageUrl: formImageUrl.trim(),
      category: formCategory as any,
      size: formSize,
      difficulty: formDifficulty,
      careLight: formCareLight.trim(),
      careWater: formCareWater.trim()
    };

    if (formPlantId) {
      onUpdatePlant(formPlantId, { ...plantPayload, id: formPlantId });
      setAdminActionSuccess(`Planta "${formName}" atualizada com sucesso!`);
    } else {
      onAddPlant(plantPayload);
      setAdminActionSuccess(`Nova planta "${formName}" cadastrada no catálogo.`);
    }

    setShowPlantForm(false);
    setTimeout(() => {
      setAdminActionSuccess("");
    }, 4000);
  };

  // Status edit states for orders
  const [editingOrderId, setEditingOrderId] = useState<string | null>(null);
  const [tempStatus, setTempStatus] = useState<OrderStatus>(OrderStatus.PENDING);
  const [tempTracking, setTempTracking] = useState<string>("");

  // Editing and creation states for admin users list
  const [editingAdminId, setEditingAdminId] = useState<string | null>(null);
  const [tempAdminName, setTempAdminName] = useState("");
  const [tempAdminUsername, setTempAdminUsername] = useState("");
  const [tempAdminPassword, setTempAdminPassword] = useState("");
  const [tempAdminIsMain, setTempAdminIsMain] = useState(false);

  // States for creating flat-new admin
  const [newAdminName, setNewAdminName] = useState("");
  const [newAdminUsername, setNewAdminUsername] = useState("");
  const [newAdminPassword, setNewAdminPassword] = useState("");
  const [newAdminIsMain, setNewAdminIsMain] = useState(false);

  const [adminActionError, setAdminActionError] = useState("");
  const [adminActionSuccess, setAdminActionSuccess] = useState("");
  const [themeActionSuccess, setThemeActionSuccess] = useState("");

  // Aggregate stats
  const totalRevenue = orders.reduce((acc, order) => {
    // Only count confirmed / active states, let's count all non-pending or all placed budgets for simulation
    return acc + (order.status !== OrderStatus.PENDING ? order.total : 0);
  }, 0);

  const budgetRequests = orders.filter((o) => o.status === OrderStatus.PENDING).length;
  const confirmedSales = orders.filter((o) => o.status !== OrderStatus.PENDING).length;

  const averageTicket = confirmedSales > 0 ? totalRevenue / confirmedSales : 0;

  // Monthly Financial performance report mock trend (merging with real data to make charts reactive)
  const monthlyData = [
    { name: "Jan", Faturamento: 1200, Pedidos: 22 },
    { name: "Fev", Faturamento: 1450, Pedidos: 25 },
    { name: "Mar", Faturamento: 1800, Pedidos: 31 },
    { name: "Abr", Faturamento: 2300, Pedidos: 40 },
    { name: "Mai", Faturamento: 2900, Pedidos: 48 },
    { name: "Jun (Atual)", Faturamento: 3400 + totalRevenue, Pedidos: 58 + confirmedSales }
  ];

  // Category sales breakdown
  const categorySalesStats = succulents.map((suc) => {
    const ordersForItem = orders.filter((o) => o.status !== OrderStatus.PENDING);
    const totalQtySold = ordersForItem.reduce((accum, o) => {
      const match = o.items.find((it) => it.succulentId === suc.id);
      return accum + (match ? match.quantity : 0);
    }, 0);

    return {
      name: suc.name.split(" ")[0], // short name
      category: suc.category,
      categoryLabel: sShort(suc.name),
      QtdVendida: totalQtySold,
      Receita: totalQtySold * suc.price
    };
  });

  function sShort(name: string) {
    if (name.length > 12) return name.substring(0, 12) + "...";
    return name;
  }

  // Aggregate sales by category
  const categoryBreakdown = Object.entries(
    categorySalesStats.reduce((accum, s) => {
      accum[s.category] = (accum[s.category] || 0) + s.Receita;
      return accum;
    }, {} as Record<string, number>)
  ).map(([name, Receita]) => ({ name, Receita }));

  // Dynamic colors for Recharts cell bars
  const CHART_COLORS = ["#065f46", "#047857", "#10b981", "#34d399", "#a7f3d0", "#f59e0b"];

  // Unique clients profiling derived from orders
  const uniqueClientsMap: Record<string, ClientProfile> = {};
  orders.forEach((ord) => {
    const email = ord.clientEmail.trim().toLowerCase();
    if (!uniqueClientsMap[email]) {
      uniqueClientsMap[email] = {
        email: email,
        name: ord.clientName,
        phone: ord.clientPhone,
        cep: ord.clientCep,
        totalOrders: 0,
        totalSpent: 0
      };
    }
    uniqueClientsMap[email].totalOrders += 1;
    uniqueClientsMap[email].totalSpent += ord.total;
  });
  const clientProfiles = Object.values(uniqueClientsMap);

  // Handle Catalog Edit Confirmations
  const handleSavePlantEdits = (id: string) => {
    onUpdatePrice(id, Number(tempPrice));
    onUpdateStock(id, Number(tempStock));
    setEditingPlantId(null);
  };

  // Handle Order Status modifications
  const handleSaveOrderStatus = (id: string) => {
    onUpdateOrderStatus(id, tempStatus, tempTracking);
    setEditingOrderId(null);
  };

  if (!currentAdmin) {
    return (
      <div className="bg-slate-900 text-slate-100 rounded-3xl p-6 md:p-8 border border-slate-800 shadow-2xl font-sans max-w-md mx-auto" id="admin_login_card">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="p-4 bg-slate-950 rounded-full border border-slate-800 text-brand-orange">
            <Lock className="w-10 h-10 animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white tracking-tight font-display uppercase">Área Administrativa</h2>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Autentique-se com suas credenciais de administrador do Garden Beija Flor.
            </p>
          </div>

          <form onSubmit={handleLogin} className="w-full space-y-3.5 pt-2">
            <div>
              <label className="block text-left text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 pl-1">
                Nome de Usuário
              </label>
              <input
                type="text"
                required
                value={loginUsername}
                onChange={(e) => setLoginUsername(e.target.value)}
                placeholder="Ex: bruno"
                className="w-full bg-slate-950 border border-slate-800 focus:border-brand-orange text-sm rounded-xl py-3 px-4 text-white focus:outline-none transition-colors"
                id="login_username_input"
              />
            </div>

            <div>
              <label className="block text-left text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 pl-1">
                Senha de Acesso
              </label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-950 border border-slate-800 focus:border-brand-orange text-sm rounded-xl py-3 px-4 text-white focus:outline-none transition-colors"
                id="login_password_input"
              />
            </div>

            {loginError && (
              <div className="bg-amber-950/40 border border-amber-900/60 p-3 rounded-xl text-xs text-amber-300 font-bold leading-normal text-left flex items-start gap-2">
                <span className="shrink-0">⚠️</span>
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-brand-orange hover:bg-brand-orange/90 text-white font-black py-3 px-4 rounded-xl text-xs uppercase tracking-widest cursor-pointer transition shadow-md"
              id="submit_login_btn"
            >
              Autenticar & Entrar
            </button>
          </form>

          {/* Test Accounts Reference Box */}
          <div className="w-full border border-dashed border-slate-800 rounded-2xl p-4 bg-slate-950/50 text-left pt-3">
            <span className="text-[10px] uppercase font-bold text-brand-orange tracking-widest block mb-1">
              🔑 Credenciais para Teste
            </span>
            <div className="space-y-2 text-[10px] text-slate-400 font-medium">
              <div>
                <p className="text-white font-bold">1. Administrador Principal (Bruno Marcos):</p>
                <p>Usuário: <code className="bg-slate-900 text-white px-1 py-0.5 rounded font-mono">bruno</code> | Senha: <code className="bg-slate-900 text-white px-1 py-0.5 rounded font-mono">bruno</code></p>
                <p className="text-slate-500 italic font-normal mt-0.5">* Permissão de nível principal/total para adicionar, editar e excluir colaboradores.</p>
              </div>
              <div className="border-t border-slate-900 pt-2">
                <p className="text-white font-bold">2. Colaborador Geral:</p>
                <p>Usuário: <code className="bg-slate-900 text-white px-1 py-0.5 rounded font-mono">colaborador</code> | Senha: <code className="bg-slate-900 text-white px-1 py-0.5 rounded font-mono">gbf</code></p>
                <p className="text-slate-500 italic font-normal mt-0.5">* Acesso administrativo padrão, restrito para gerenciar outros administradores.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-900 text-slate-100 rounded-2xl p-6 md:p-8 border border-slate-800 shadow-xl font-sans">
      
      {/* Admin Title Area */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-slate-800 mb-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <Settings className="w-6 h-6 text-brand-orange rotate-45" /> Painel Organizacional do Garden (Admin)
          </h2>
          <p className="text-slate-400 text-sm">Controle de estoque, faturamento de vendas, envio de notificações por email e relatórios de desempenho.</p>
        </div>

        {/* Session Info & Log Out */}
        <div className="flex items-center gap-2" id="admin_session_badge">
          <span className="text-xs bg-slate-950 border border-slate-800 px-3 py-1.5 rounded-xl text-slate-300 font-bold flex items-center gap-1.5 select-none font-sans">
            <Shield className="w-3.5 h-3.5 text-brand-orange" /> {currentAdmin.name} ({currentAdmin.isMain ? "Principal" : "Colaborador"})
          </span>
          <button
            onClick={handleLogout}
            className="bg-slate-950 hover:bg-slate-850 hover:text-rose-450 border border-slate-800 text-rose-400 p-2 rounded-xl transition cursor-pointer"
            title="Sair do Painel"
            id="admin_logout_btn"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Title separation section with tabs */}
      <div className="flex justify-end gap-1.5 mb-6">
        {/* Inner admin tab selectors */}
        <div className="flex flex-wrap gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
          <button
            onClick={() => setAdminSubTab("dashboard")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              adminSubTab === "dashboard"
                ? "bg-emerald-800 text-white"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5 inline mr-1.5" /> Desempenho
          </button>
          <button
            onClick={() => setAdminSubTab("orders")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              adminSubTab === "orders"
                ? "bg-emerald-800 text-white"
                : "text-slate-400 hover:text-white"
            }`}
            id="admin_orders_tab"
          >
            <ShoppingBag className="w-3.5 h-3.5 inline mr-1.5" /> Pedidos/Orçamentos
          </button>
          <button
            onClick={() => setAdminSubTab("catalog")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              adminSubTab === "catalog"
                ? "bg-emerald-800 text-white"
                : "text-slate-400 hover:text-white"
            }`}
            id="admin_catalog_tab"
          >
            <Layers className="w-3.5 h-3.5 inline mr-1.5" /> Ajustar Estoque
          </button>
          <button
            onClick={() => setAdminSubTab("clients")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              adminSubTab === "clients"
                ? "bg-emerald-800 text-white"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Users className="w-3.5 h-3.5 inline mr-1.5" /> Clientes ({clientProfiles.length})
          </button>
          <button
            onClick={() => setAdminSubTab("admins")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              adminSubTab === "admins"
                ? "bg-emerald-800 text-white"
                : "text-slate-400 hover:text-white"
            }`}
            id="admin_admins_tab"
          >
            <Shield className="w-3.5 h-3.5 inline mr-1.5 text-brand-orange" /> Administradores ({adminUsers.length})
          </button>
          <button
            onClick={() => setAdminSubTab("appearance")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              adminSubTab === "appearance"
                ? "bg-emerald-800 text-white"
                : "text-slate-400 hover:text-white"
            }`}
            id="admin_appearance_tab"
          >
            <Palette className="w-3.5 h-3.5 inline mr-1.5 text-pink-400" /> Customizar Tema
          </button>
        </div>
      </div>

      {/* DASHBOARD ANALYTICS OVERVIEW */}
      {adminSubTab === "dashboard" && (
        <div className="space-y-8">
          
          {/* Quick Metrics Bento Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-slate-500 text-[10px] uppercase font-bold tracking-wider block">Faturamento Junho/26</span>
                <h3 className="text-2xl font-extrabold text-emerald-400 mt-1 font-mono">
                  R$ {totalRevenue.toFixed(2).replace(".", ",")}
                </h3>
                <p className="text-[10px] text-emerald-500 mt-1">▲ Crescimento de 22% este mês</p>
              </div>
              <div className="p-3 bg-emerald-900/40 rounded-xl text-emerald-400 shrink-0">
                <DollarSign className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-slate-500 text-[10px] uppercase font-bold tracking-wider block">Vendas Confirmadas</span>
                <h3 className="text-2xl font-extrabold text-blue-400 mt-1 font-mono">
                  {confirmedSales}
                </h3>
                <p className="text-[10px] text-slate-400 mt-1">Exclui orçamentos pendentes</p>
              </div>
              <div className="p-3 bg-blue-900/40 rounded-xl text-blue-400 shrink-0">
                <Check className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-slate-500 text-[10px] uppercase font-bold tracking-wider block">Média de Pedido / Ticket</span>
                <h3 className="text-2xl font-extrabold text-amber-400 mt-1 font-mono">
                  R$ {averageTicket.toFixed(2).replace(".", ",")}
                </h3>
                <p className="text-[10px] text-amber-500 mt-1">Fidelidade alta em Assis</p>
              </div>
              <div className="p-3 bg-amber-900/40 rounded-xl text-amber-400 shrink-0">
                <TrendingUp className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-slate-500 text-[10px] uppercase font-bold tracking-wider block">Novos Orçamentos</span>
                <h3 className="text-2xl font-extrabold text-purple-400 mt-1 font-mono">
                  {budgetRequests}
                </h3>
                <p className="text-[10px] text-purple-400 mt-1">Aguardando aprovação Bruno</p>
              </div>
              <div className="p-3 bg-purple-900/40 rounded-xl text-purple-400 shrink-0">
                <Clock className="w-6 h-6" />
              </div>
            </div>

          </div>

          {/* Graphical Trends with Recharts */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Chart Left: Monthly Financial Revenue Growth (7 cols) */}
            <div className="lg:col-span-7 bg-slate-950 p-5 rounded-2xl border border-slate-800">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-emerald-400" /> Relatório Financeiro de Evolução Mensal (R$)
              </h4>

              <div className="h-64 w-full text-xs font-semibold">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                    <XAxis dataKey="name" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#0f172a", borderColor: "#1f2937", color: "#f3f4f6" }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="Faturamento"
                      stroke="#10b981"
                      strokeWidth={3}
                      activeDot={{ r: 8 }}
                      name="Faturamento Bruto (R$)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart Right: Sales Breakdown per Category (5 cols) */}
            <div className="lg:col-span-5 bg-slate-950 p-5 rounded-2xl border border-slate-800">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-amber-400" /> Vendas acumuladas por categorias (R$)
              </h4>

              {categoryBreakdown.length === 0 ? (
                <div className="h-64 flex items-center justify-center text-slate-500 text-xs">
                  Sem vendas categóricas registradas até o momento.
                </div>
              ) : (
                <div className="h-64 w-full text-xs font-semibold">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={categoryBreakdown} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                      <XAxis dataKey="name" stroke="#6b7280" />
                      <YAxis stroke="#6b7280" />
                      <Tooltip
                        contentStyle={{ backgroundColor: "#0f172a", borderColor: "#1f2937", color: "#f3f4f6" }}
                      />
                      <Bar dataKey="Receita" fill="#047857" name="Vendas (R$)">
                        {categoryBreakdown.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>

          </div>

          {/* Quick Notice */}
          <div className="bg-emerald-950/40 p-4 rounded-xl border border-emerald-900/60 text-xs flex items-center gap-3">
            <span className="p-2 bg-emerald-900 rounded-lg text-emerald-400 select-none font-bold">💡</span>
            <p className="text-emerald-100 leading-normal">
              <strong>Estratégia de Negócios:</strong> As espécies da categoria <strong>Raras & Coleção</strong> representam as maiores margens de lucro do Garden Beija Flor. Estimule as vendas destas variedades oferecendo frete com desconto via SEDEX.
            </p>
          </div>
        </div>
      )}

      {/* ORDERS & BUDGETS WORKFLOW MANAGEMENT */}
      {adminSubTab === "orders" && (
        <div className="space-y-4">
          <span className="text-xs text-slate-400 uppercase font-bold tracking-wider block">
            Painel de Faturamento e Fluxo de Encomendas ({orders.length})
          </span>

          {orders.length === 0 ? (
            <div className="py-12 bg-slate-950 border border-slate-800 rounded-2xl text-center text-slate-400 text-sm">
              Sem solicitações registradas ainda.
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => {
                const isEditing = editingOrderId === order.id;

                return (
                  <div
                    key={order.id}
                    className="bg-slate-950 p-5 rounded-2xl border border-slate-800 hover:border-slate-700 transition space-y-4"
                  >
                    {/* Header line */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 pb-3 border-b border-slate-800">
                      <div>
                        <span className="text-xs font-mono font-bold text-white block">
                          Cliente: <span className="text-emerald-400">{order.clientName}</span> | {order.id}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono block">
                          E-mail: {order.clientEmail} • WhatsApp: {order.clientPhone}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {isEditing ? (
                          <div className="flex items-center gap-2">
                            <select
                              value={tempStatus}
                              onChange={(e) => setTempStatus(e.target.value as OrderStatus)}
                              className="bg-slate-905 border border-slate-700 text-xs text-white rounded p-1"
                              id={`admin_status_select_${order.id}`}
                            >
                              {Object.values(OrderStatus).map((status) => (
                                <option key={status} value={status}>
                                  {status}
                                </option>
                              ))}
                            </select>

                            <input
                              type="text"
                              value={tempTracking}
                              onChange={(e) => setTempTracking(e.target.value)}
                              placeholder="Cód. Rastreio (SEDEX-XXXX)"
                              className="bg-slate-905 border border-slate-700 text-xs text-white rounded p-1 w-32"
                              id={`admin_tracking_input_${order.id}`}
                            />

                            <button
                              onClick={() => handleSaveOrderStatus(order.id)}
                              className="bg-emerald-700 hover:bg-emerald-600 px-2.5 py-1 rounded text-xs font-bold text-white flex items-center gap-1"
                              id={`admin_save_status_btn_${order.id}`}
                            >
                              <Check className="w-3.5 h-3.5" /> Salvar
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-3">
                            <span className="text-[11px] font-bold bg-slate-800 text-slate-300 px-2.5 py-1 rounded">
                              {order.status}
                            </span>
                            <button
                              onClick={() => {
                                setEditingOrderId(order.id);
                                setTempStatus(order.status);
                                setTempTracking(order.trackingCode || "");
                              }}
                              className="bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-semibold px-2.5 py-1.5 rounded-lg transition"
                              id={`admin_edit_order_btn_${order.id}`}
                            >
                              Alterar Status / Envio
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Order contents */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
                      <div className="md:col-span-2">
                        <span className="text-slate-500 font-bold block mb-1 uppercase text-[10px]">Plantas Solicitadas:</span>
                        <ul className="space-y-1 text-slate-300">
                          {order.items.map((item, idx) => (
                            <li key={idx} className="flex justify-between border-b border-slate-900 pb-1">
                              <span>- {item.name}</span>
                              <span className="font-semibold text-white">x{item.quantity}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <span className="text-slate-500 font-bold block mb-1 uppercase text-[10px]">Envio & Frete:</span>
                        <p className="text-slate-300 font-semibold">{order.shippingMethod}</p>
                        <p className="text-slate-400 mt-0.5">R$ {order.shippingCost.toFixed(2).replace(".", ",")}</p>
                      </div>
                      <div>
                        <span className="text-slate-500 font-bold block mb-1 uppercase text-[10px]">Total Orçado:</span>
                        <p className="text-amber-400 font-extrabold text-sm font-mono mt-0.5">
                          R$ {order.total.toFixed(2).replace(".", ",")}
                        </p>
                      </div>
                    </div>

                    {/* Address details */}
                    <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded border border-slate-900">
                      <strong>Endereço de Envio:</strong> {order.clientAddress}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
         {/* COMPLETE STOCKS / CATALÒG EDITOR */}
      {adminSubTab === "catalog" && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div>
              <span className="text-xs text-slate-400 uppercase font-bold tracking-wider block">
                Gerenciador do Catálogo de Plantas & Estoques
              </span>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Cadastre novas variedades raras, de coleção ou convencionais e mantenha o catálogo de vendas atualizado.
              </p>
            </div>
            
            {!showPlantForm && (
              <button
                onClick={handleOpenAddPlant}
                className="bg-brand-orange hover:bg-brand-orange/90 text-white font-extrabold px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider transition flex items-center gap-2 cursor-pointer shadow-xs"
                id="admin_add_plant_btn"
              >
                <Plus className="w-4 h-4" /> Cadastrar Suculenta
              </button>
            )}
          </div>

          {adminActionSuccess && (
            <div className="bg-emerald-950/40 border border-emerald-900/30 p-3.5 rounded-xl text-emerald-400 text-xs font-bold flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{adminActionSuccess}</span>
            </div>
          )}

          {adminActionError && (
            <div className="bg-rose-950/40 border border-rose-900/30 p-3.5 rounded-xl text-rose-400 text-xs font-bold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{adminActionError}</span>
            </div>
          )}

          {/* PLANT FORM (CADASTRO / EDIÇÃO) */}
          {showPlantForm && (
            <form onSubmit={handleSavePlantForm} className="bg-slate-950 border border-slate-800 p-6 rounded-2xl space-y-6 text-left">
              <div className="border-b border-slate-900 pb-3 flex justify-between items-center">
                <h4 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-brand-orange" />
                  {formPlantId ? "Editar Informações da Suculenta" : "Cadastrar Nova Planta no Catálogo"}
                </h4>
                <button
                  type="button"
                  onClick={() => setShowPlantForm(false)}
                  className="text-slate-400 hover:text-white text-xs font-semibold px-2.5 py-1 hover:bg-slate-905 rounded-lg transition"
                >
                  Cancelar
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                {/* Nome e Nome Cientifico */}
                <div className="md:col-span-6">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Nome Comercial da Planta *
                  </label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="Ex: Echeveria Rainbow Variegata"
                    className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-brand-orange text-left"
                  />
                </div>

                <div className="md:col-span-6">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Nome Científico / Descrição Botânica
                  </label>
                  <input
                    type="text"
                    value={formScientificName}
                    onChange={(e) => setFormScientificName(e.target.value)}
                    placeholder="Ex: Echeveria hybrid sp."
                    className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-brand-orange text-left"
                  />
                </div>

                {/* Categoria, Tamanho, Dificuldade */}
                <div className="md:col-span-4">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Categoria Botânica
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-brand-orange cursor-pointer"
                  >
                    <option value="Echeveria">Echeveria</option>
                    <option value="Sedum">Sedum</option>
                    <option value="Haworthia">Haworthia</option>
                    <option value="Crassula">Crassula</option>
                    <option value="Cactos">Cactos</option>
                    <option value="Raras & Coleção">Raras & Coleção</option>
                  </select>
                </div>

                <div className="md:col-span-4">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Tamanho do Pote
                  </label>
                  <select
                    value={formSize}
                    onChange={(e) => setFormSize(e.target.value as any)}
                    className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-brand-orange cursor-pointer"
                  >
                    <option value="P">P - Pote Pequeno (Potes 6 a 9)</option>
                    <option value="M">M - Pote Médio (Pote 11)</option>
                    <option value="G">G - Pote Grande (Pote 13 e superiores)</option>
                  </select>
                </div>

                <div className="md:col-span-4">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Dificuldade de Cultivo
                  </label>
                  <select
                    value={formDifficulty}
                    onChange={(e) => setFormDifficulty(e.target.value as any)}
                    className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-brand-orange cursor-pointer"
                  >
                    <option value="Fácil">Fácil (Iniciantes, resistente)</option>
                    <option value="Médio">Médio (Atenção às regas e luminosidade)</option>
                    <option value="Difícil">Difícil (Umidificação controlada e sensível)</option>
                  </select>
                </div>

                {/* Preco, Estoque, URL Imagem */}
                <div className="md:col-span-3">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Preço Unitário (R$) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="1"
                    required
                    value={formPrice}
                    onChange={(e) => setFormPrice(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-brand-orange font-mono"
                  />
                </div>

                <div className="md:col-span-3">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Estoque Inicial *
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={formStock}
                    onChange={(e) => setFormStock(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-brand-orange font-mono"
                  />
                </div>

                <div className="md:col-span-6">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    URL da Foto da Suculenta *
                  </label>
                  <input
                    type="text"
                    required
                    value={formImageUrl}
                    onChange={(e) => setFormImageUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/photo-..."
                    className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-brand-orange font-mono text-left"
                  />
                </div>

                {/* Descricao */}
                <div className="col-span-12">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Descrição Detalhada e Atrativos da Planta
                  </label>
                  <textarea
                    rows={2}
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    placeholder="Especifique as características visuais, coloraçao sob estresse, variação de sol..."
                    className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-lg p-3 focus:outline-none focus:border-brand-orange font-sans text-left"
                  />
                </div>

                {/* Dicas de Luminosidade e Regas */}
                <div className="md:col-span-6">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Instrução de Luz / Localização Recomendada
                  </label>
                  <input
                    type="text"
                    value={formCareLight}
                    onChange={(e) => setFormCareLight(e.target.value)}
                    placeholder="Ex: Sol direto da manhã, mínimo de 6 horas diárias"
                    className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-brand-orange text-left"
                  />
                </div>

                <div className="md:col-span-6">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Instrução de Irrigação / Necessidade de Água
                  </label>
                  <input
                    type="text"
                    value={formCareWater}
                    onChange={(e) => setFormCareWater(e.target.value)}
                    placeholder="Ex: Regar apenas quando as folhas de baixo mostrarem leve rugosidade"
                    className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-brand-orange text-left"
                  />
                </div>
              </div>

              <div className="border-t border-slate-900 pt-4 flex justify-between items-center bg-slate-950/40 rounded-b-xl gap-3">
                <p className="text-[10px] text-slate-400 italic">
                  * Campos obrigatórios para publicação de estoque.
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowPlantForm(false)}
                    className="px-4 py-2 bg-slate-900 text-slate-300 font-bold hover:text-white hover:bg-slate-850 rounded-xl text-xs transition uppercase tracking-wider cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-brand-orange hover:bg-brand-orange/90 text-white font-black rounded-xl text-xs uppercase tracking-wider transition cursor-pointer"
                    id="save_plant_form_submit_btn"
                  >
                    {formPlantId ? "Salvar Alterações" : "Cadastrar Variedade"}
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* TABLE OF PLANTS */}
          <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-900 border-b border-slate-800 text-slate-400 uppercase tracking-wider font-bold">
                    <th className="p-3">Planta / Variedade</th>
                    <th className="p-3">Categoria</th>
                    <th className="p-3">Tamanho</th>
                    <th className="p-3">Preço Unitário</th>
                    <th className="p-3">Estoque Disponível</th>
                    <th className="p-3 text-right">Ações de Gestão</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900">
                  {succulents.map((suc) => {
                    const isEditingInline = editingPlantId === suc.id;
                    return (
                      <tr key={suc.id} className="hover:bg-slate-900/60 transition duration-150">
                        <td className="p-3">
                          <div className="flex items-center gap-3">
                            <img
                              src={suc.imageUrl}
                              alt={suc.name}
                              referrerPolicy="no-referrer"
                              className="w-10 h-10 rounded-lg object-cover border border-slate-800"
                            />
                            <div>
                              <p className="font-bold text-white text-xs">{suc.name}</p>
                              {suc.scientificName && (
                                <p className="text-[10px] text-slate-400 italic mt-0.5">{suc.scientificName}</p>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="p-3">
                          <span className="bg-slate-900 border border-slate-800 text-[10px] text-slate-300 font-extrabold px-2 py-0.5 rounded-lg uppercase tracking-wider">
                            {suc.category}
                          </span>
                        </td>
                        <td className="p-3">
                          <span className="font-bold text-slate-200">Pote {suc.size}</span>
                        </td>
                        <td className="p-3 font-mono text-xs">
                          {isEditingInline ? (
                            <div className="flex items-center">
                              <span className="mr-1 text-slate-400 font-sans">R$</span>
                              <input
                                type="number"
                                step="0.1"
                                value={tempPrice}
                                onChange={(e) => setTempPrice(Number(e.target.value))}
                                className="bg-slate-900 text-white w-16 p-1.5 rounded font-mono border border-slate-700 focus:outline-none focus:border-brand-orange"
                                id={`temp_price_input_${suc.id}`}
                              />
                            </div>
                          ) : (
                            <span className="font-black text-white">
                              R$ {suc.price.toFixed(2).replace(".", ",")}
                            </span>
                          )}
                        </td>
                        <td className="p-3">
                          {isEditingInline ? (
                            <input
                              type="number"
                              value={tempStock}
                              onChange={(e) => setTempStock(Number(e.target.value))}
                              className="bg-slate-900 text-white w-16 p-1.5 rounded font-mono border border-slate-700 focus:outline-none focus:border-brand-orange"
                              id={`temp_stock_input_${suc.id}`}
                            />
                          ) : (
                            <span className={`font-mono font-black ${
                              suc.stock === 0 ? "text-rose-500" : suc.stock < 10 ? "text-amber-500" : "text-emerald-400"
                            }`}>
                              {suc.stock} un
                            </span>
                          )}
                        </td>
                        <td className="p-3 text-right">
                          <div className="flex items-center justify-end gap-2">
                            {isEditingInline ? (
                              <div className="flex gap-1">
                                <button
                                  onClick={() => handleSavePlantEdits(suc.id)}
                                  className="bg-emerald-700 hover:bg-emerald-600 text-white font-bold px-2 py-1.5 rounded-lg cursor-pointer transition flex items-center justify-center font-sans text-xs"
                                  id={`save_stock_btn_${suc.id}`}
                                >
                                  <Check className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => setEditingPlantId(null)}
                                  className="bg-slate-805 hover:bg-slate-700 text-slate-300 px-2.5 py-1.5 rounded-lg cursor-pointer transition text-[11px] font-bold font-sans"
                                >
                                  Sair
                                </button>
                              </div>
                            ) : (
                              <div className="flex items-center gap-1.5">
                                {/* Quick Stock/Price edit */}
                                <button
                                  onClick={() => {
                                    setEditingPlantId(suc.id);
                                    setTempPrice(suc.price);
                                    setTempStock(suc.stock);
                                  }}
                                  className="bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-300 hover:text-white px-2 py-1.5 rounded-lg transition text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                                  title="Ajuste rápido de Estoque/Preço"
                                >
                                  <RefreshCw className="w-3 h-3" /> Estoque
                                </button>
                                
                                {/* Full Edit */}
                                <button
                                  onClick={() => handleOpenEditPlant(suc)}
                                  className="bg-slate-900 hover:bg-slate-850 border border-slate-800 text-amber-400 hover:text-amber-300 px-2 py-1.5 rounded-lg transition text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                                  id={`edit_plant_full_btn_${suc.id}`}
                                  title="Editar cadastro completo"
                                >
                                  <Edit2 className="w-3 h-3" /> Ficha
                                </button>

                                {/* Delete */}
                                <button
                                  onClick={() => {
                                    if (confirm(`Deseja realmente remover permanentemente a planta "${suc.name}" do seu catálogo de vendas?`)) {
                                      onDeletePlant(suc.id);
                                    }
                                  }}
                                  className="bg-slate-900 hover:bg-red-950/20 border border-slate-800 hover:border-red-900/40 text-rose-500 hover:text-rose-400 px-2 py-1.5 rounded-lg transition flex items-center justify-center cursor-pointer"
                                  title="Remover planta"
                                  id={`delete_plant_btn_${suc.id}`}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* CLIENTS LISTING & LIFE TIME VALUES */}
      {adminSubTab === "clients" && (
        <div className="space-y-4">
          <span className="text-xs text-slate-400 uppercase font-bold tracking-wider block">
            Cadastro Consolidado de Clientes em Assis / Região
          </span>

          <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-900 border-b border-slate-800 text-slate-400 uppercase tracking-wider font-bold">
                    <th className="p-3">Nome do Cliente</th>
                    <th className="p-3">E-mail Cadastrado</th>
                    <th className="p-3">WhatsApp / Telefone</th>
                    <th className="p-3">Pedidos Solicitados</th>
                    <th className="p-3 text-right">Faturamento Consolidado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900">
                  {clientProfiles.map((client, idx) => (
                    <tr key={idx} className="hover:bg-slate-900/60">
                      <td className="p-3 font-bold text-white">{client.name}</td>
                      <td className="p-3 font-mono text-slate-400">{client.email}</td>
                      <td className="p-3 font-mono text-slate-300">{client.phone}</td>
                      <td className="p-3">{client.totalOrders} pedido(s)</td>
                      <td className="p-3 text-right text-emerald-400 font-bold font-mono">
                        R$ {client.totalSpent.toFixed(2).replace(".", ",")}
                      </td>
                    </tr>
                  ))}
                  {clientProfiles.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-slate-500">
                        Nenhum perfil de cliente cadastrado no momento. Envie pedidos no catálogo para salvar os perfis!
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ADMINISTRATORS MANAGEMENT TAB */}
      {adminSubTab === "admins" && (
        <div className="space-y-6" id="admins_management_section">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <span className="text-xs text-slate-400 uppercase font-bold tracking-wider block">
                Gerenciamento de Administradores do Sistema
              </span>
              <p className="text-xs text-slate-400 mt-1 leading-normal">
                {currentAdmin.isMain ? (
                  <span className="text-emerald-400 font-bold">✓ Você é o Administrador Principal. Possui permissão para criar, editar e excluir contas.</span>
                ) : (
                  <span className="text-amber-400 font-bold">⚠️ Permissão de Leitura Apenas. Somente o administrador principal (Bruno Marcos) pode editar administradores.</span>
                )}
              </p>
            </div>
          </div>

          {/* Alert messages */}
          {adminActionError && (
            <div className="bg-amber-950/40 border border-amber-900/60 text-xs text-amber-300 p-3.5 rounded-xl font-bold">
              {adminActionError}
            </div>
          )}
          {adminActionSuccess && (
            <div className="bg-emerald-950/40 border border-emerald-900/60 text-xs text-emerald-300 p-3.5 rounded-xl font-bold">
              {adminActionSuccess}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Administrators Table (2 cols width on large screens) */}
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden">
                <div className="p-4 bg-slate-900 border-b border-slate-850 flex justify-between items-center">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <Shield className="w-4 h-4 text-brand-orange" /> Usuários com Acesso Administrativo
                  </h4>
                  <span className="text-[10px] font-mono bg-slate-950 border border-slate-800 px-2 py-0.5 rounded text-slate-400">
                    {adminUsers.length} cadastrados
                  </span>
                </div>

                <div className="overflow-x-auto text-[11px] sm:text-xs">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-950 border-b border-slate-850 text-slate-400 uppercase tracking-widest font-bold">
                        <th className="p-3">Nome</th>
                        <th className="p-3">Usuário</th>
                        <th className="p-3">Senha</th>
                        <th className="p-3">Nível</th>
                        {currentAdmin.isMain && <th className="p-3 text-right">Ação</th>}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850 bg-slate-950/40">
                      {adminUsers.map((admin) => {
                        const isEditingThisAdmin = editingAdminId === admin.id;

                        return (
                          <tr key={admin.id} className="hover:bg-slate-900/60">
                            <td className="p-3 font-semibold text-white">
                              {isEditingThisAdmin ? (
                                <input
                                  type="text"
                                  value={tempAdminName}
                                  onChange={(e) => setTempAdminName(e.target.value)}
                                  className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white font-sans w-32"
                                  placeholder="Nome"
                                />
                              ) : (
                                admin.name
                              )}
                            </td>
                            <td className="p-3 font-mono text-slate-300">
                              {isEditingThisAdmin ? (
                                <input
                                  type="text"
                                  value={tempAdminUsername}
                                  onChange={(e) => setTempAdminUsername(e.target.value)}
                                  className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white font-mono w-28"
                                  placeholder="Usuário"
                                />
                              ) : (
                                admin.username
                              )}
                            </td>
                            <td className="p-3 font-mono text-slate-400">
                              {isEditingThisAdmin ? (
                                <input
                                  type="text"
                                  value={tempAdminPassword}
                                  onChange={(e) => setTempAdminPassword(e.target.value)}
                                  className="bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white font-mono w-28"
                                  placeholder="Senha"
                                />
                              ) : (
                                <span className="font-semibold select-all bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800 text-slate-300">
                                  {admin.password}
                                </span>
                              )}
                            </td>
                            <td className="p-3">
                              {isEditingThisAdmin ? (
                                <label className="flex items-center gap-1 cursor-pointer">
                                  <input
                                    type="checkbox"
                                    checked={tempAdminIsMain}
                                    onChange={(e) => setTempAdminIsMain(e.target.checked)}
                                    className="accent-brand-orange"
                                  />
                                  <span className="text-[10px] uppercase font-bold text-slate-400 ml-1">Principal</span>
                                </label>
                              ) : admin.isMain ? (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-bold bg-brand-orange/20 text-brand-orange border border-brand-orange/30">
                                  ★ Principal
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-bold bg-slate-800 text-slate-400 border border-slate-700">
                                  Colaborador
                                </span>
                              )}
                            </td>
                            {currentAdmin.isMain && (
                              <td className="p-3 text-right">
                                {isEditingThisAdmin ? (
                                  <div className="flex justify-end gap-1.5">
                                    <button
                                      onClick={() => {
                                        if (!tempAdminName.trim() || !tempAdminUsername.trim() || !tempAdminPassword.trim()) {
                                          setAdminActionError("Todos os campos devem ser preenchidos!");
                                          return;
                                        }
                                        onUpdateAdmin(admin.id, {
                                          name: tempAdminName.trim(),
                                          username: tempAdminUsername.trim().toLowerCase(),
                                          password: tempAdminPassword,
                                          isMain: tempAdminIsMain
                                        });

                                        // If the user updated themselves, refresh current session info
                                        if (admin.id === currentAdmin.id) {
                                          const updatedUserObj = {
                                            ...currentAdmin,
                                            name: tempAdminName.trim(),
                                            username: tempAdminUsername.trim().toLowerCase(),
                                            password: tempAdminPassword,
                                            isMain: tempAdminIsMain
                                          };
                                          setCurrentAdmin(updatedUserObj);
                                          sessionStorage.setItem("gbf_logged_in_admin", JSON.stringify(updatedUserObj));
                                        }

                                        setEditingAdminId(null);
                                        setAdminActionError("");
                                        setAdminActionSuccess("Administrador atualizado com sucesso!");
                                        setTimeout(() => setAdminActionSuccess(""), 4000);
                                      }}
                                      className="bg-emerald-700 hover:bg-emerald-600 text-white font-bold p-1 px-2 rounded-md transition cursor-pointer"
                                      title="Salvar alterações"
                                    >
                                      <Check className="w-3.5 h-3.5 inline" />
                                    </button>
                                    <button
                                      onClick={() => {
                                        setEditingAdminId(null);
                                        setAdminActionError("");
                                      }}
                                      className="bg-slate-800 text-slate-400 p-1 px-2 rounded-md hover:bg-slate-750 transition cursor-pointer"
                                      title="Cancelar"
                                    >
                                      Voltar
                                    </button>
                                  </div>
                                ) : (
                                  <div className="flex justify-end gap-2.5 text-xs">
                                    <button
                                      onClick={() => {
                                        setEditingAdminId(admin.id);
                                        setTempAdminName(admin.name);
                                        setTempAdminUsername(admin.username);
                                        setTempAdminPassword(admin.password || "");
                                        setTempAdminIsMain(admin.isMain);
                                      }}
                                      className="text-amber-400 hover:text-amber-300 font-bold flex items-center gap-0.5 cursor-pointer"
                                      title="Editar credenciais"
                                    >
                                      <Edit2 className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      onClick={() => {
                                        if (admin.id === currentAdmin.id) {
                                          alert("Não é permitido excluir o próprio usuário atualmente logado!");
                                          return;
                                        }
                                        if (confirm(`Tem certeza de que quer excluir o administrador "${admin.name}"?`)) {
                                          onDeleteAdmin(admin.id);
                                          setAdminActionSuccess("Administrador removido com sucesso!");
                                          setTimeout(() => setAdminActionSuccess(""), 4000);
                                        }
                                      }}
                                      className="text-rose-400 hover:text-rose-350 font-bold flex items-center cursor-pointer"
                                      title="Excluir Usuário"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                )}
                              </td>
                            )}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Create Admin Form Section (1 col width, ONLY visible for currentAdmin.isMain === true) */}
            <div className="lg:col-span-1">
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
                <div className="border-b border-slate-850 pb-2.5">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                    <Plus className="w-4 h-4 text-emerald-400" /> Cadastrar Novo Admin
                  </h4>
                </div>

                {currentAdmin.isMain ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setAdminActionError("");

                      if (!newAdminName.trim() || !newAdminUsername.trim() || !newAdminPassword.trim()) {
                        setAdminActionError("Por favor, preencha todos os campos obrigatórios.");
                        return;
                      }

                      // Check for duplicate username
                      const exists = adminUsers.some(u => u.username.toLowerCase() === newAdminUsername.trim().toLowerCase());
                      if (exists) {
                        setAdminActionError("Este nome de usuário já está cadastrado.");
                        return;
                      }

                      onAddAdmin({
                        name: newAdminName.trim(),
                        username: newAdminUsername.trim().toLowerCase(),
                        password: newAdminPassword,
                        isMain: newAdminIsMain
                      });

                      // Reset form states
                      setNewAdminName("");
                      setNewAdminUsername("");
                      setNewAdminPassword("");
                      setNewAdminIsMain(false);
                      setAdminActionSuccess("Novo administrador registrado com sucesso!");
                      setTimeout(() => setAdminActionSuccess(""), 4500);
                    }}
                    className="space-y-3"
                  >
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                        Nome Completo *
                      </label>
                      <input
                        type="text"
                        required
                        value={newAdminName}
                        onChange={(e) => setNewAdminName(e.target.value)}
                        placeholder="Ex: João da Silva"
                        className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-emerald-700 font-sans"
                        id="new_admin_name_input"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                        Nome de Usuário *
                      </label>
                      <input
                        type="text"
                        required
                        value={newAdminUsername}
                        onChange={(e) => setNewAdminUsername(e.target.value)}
                        placeholder="Ex: joao"
                        className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-emerald-700 font-mono"
                        id="new_admin_username_input"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                        Senha de Acesso *
                      </label>
                      <input
                        type="text"
                        required
                        value={newAdminPassword}
                        onChange={(e) => setNewAdminPassword(e.target.value)}
                        placeholder="Senha (mín. 4 dígitos)"
                        className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-emerald-700 font-mono"
                        id="new_admin_password_input"
                      />
                    </div>

                    <div className="flex items-center gap-2 pt-1 pb-2">
                      <input
                        type="checkbox"
                        checked={newAdminIsMain}
                        onChange={(e) => setNewAdminIsMain(e.target.checked)}
                        className="rounded bg-slate-900 border-slate-800 accent-brand-orange cursor-pointer"
                        id="new_admin_ismain_checkbox"
                      />
                      <label htmlFor="new_admin_ismain_checkbox" className="text-[10px] font-bold text-slate-400 cursor-pointer uppercase select-none">
                        Definir como Principal
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-emerald-700 hover:bg-emerald-600 text-white font-extrabold text-[10px] py-2.5 uppercase tracking-wider rounded-xl transition cursor-pointer flex items-center justify-center gap-1.5"
                      id="save_new_admin_btn"
                    >
                      <Check className="w-3.5 h-3.5" /> Registrar do Zero
                    </button>
                  </form>
                ) : (
                  <div className="p-4 border border-slate-800 bg-slate-950 rounded-xl text-center text-xs text-slate-400 italic">
                    Para registrar e cadastrar novas contas, faça login como <strong>Administrador Principal (Bruno Marcos)</strong>.
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* VISUAL & THEME APPEARANCE TAB */}
      {adminSubTab === "appearance" && (
        <div className="space-y-6 text-left" id="appearance_customization_section">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <span className="text-xs text-slate-405 uppercase font-black tracking-wider block">
                Painel do Visual do Garden • Identidade Visual & Estilos
              </span>
              <p className="text-xs text-slate-400 mt-1 leading-normal">
                Modifique a imagem de capa, o plano de fundo do site, as fontes tipográficas e todas as cores da marca em tempo real.
              </p>
            </div>
            <button
              onClick={() => {
                if (confirm("Deseja realmente voltar o design e cores para o padrão original da Garden Beija Flor?")) {
                  const defaultTheme: ThemeConfig = {
                    coverImageUrl: "https://images.unsplash.com/photo-1520302630591-fd1c66edc19d?w=1600&auto=format&fit=crop&q=80",
                    coverTitle: "GARDEN BEIJA FLOR",
                    coverSubtitle: "O seu paraíso das suculentas em Assis e região • Espécies Raras & Estoque Ativo",
                    coverHeight: "medium" as const,
                    bodyBgImageUrl: "",
                    bodyBgType: "color" as const,
                    fontSans: "Inter",
                    fontMono: "JetBrains Mono",
                    colorGreenDark: "#2D4739",
                    colorGreen: "#4A7C59",
                    colorGreenLight: "#E8F0EB",
                    colorOrange: "#E67E22",
                    colorYellow: "#F1C40F",
                    colorBg: "#F9FBFA",
                    colorText: "#1E3329",
                  };
                  onUpdateTheme(defaultTheme);
                  setThemeActionSuccess("Parâmetros do tema original restabelecidos com sucesso!");
                  setTimeout(() => setThemeActionSuccess(""), 4000);
                }
              }}
              className="bg-slate-950 border border-slate-800 text-rose-400 hover:bg-slate-900 font-bold px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider transition cursor-pointer"
            >
              Restaurar Padrão de Fábrica
            </button>
          </div>

          {themeActionSuccess && (
            <div className="bg-emerald-950/40 border border-emerald-950 text-xs text-emerald-300 p-3.5 rounded-xl font-bold animate-pulse">
              ✓ {themeActionSuccess}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left controls column (7 cols wide) */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Cover customization Card */}
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2 border-b border-slate-850 pb-2">
                  <Image className="w-4 h-4 text-emerald-400" /> 1. Customizar Imagem de Capa (Capa da Loja)
                </h4>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                      Título Principal da Capa
                    </label>
                    <input
                      type="text"
                      value={theme.coverTitle || ""}
                      onChange={(e) => onUpdateTheme({ ...theme, coverTitle: e.target.value })}
                      placeholder="Ex: GARDEN BEIJA FLOR"
                      className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-brand-orange font-sans font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                      Subtítulo / Descrição de Destaque
                    </label>
                    <textarea
                      rows={2}
                      value={theme.coverSubtitle || ""}
                      onChange={(e) => onUpdateTheme({ ...theme, coverSubtitle: e.target.value })}
                      placeholder="Ex: O seu paraíso das suculentas..."
                      className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-brand-orange font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                      URL da Imagem de Capa *
                    </label>
                    <input
                      type="text"
                      value={theme.coverImageUrl || ""}
                      onChange={(e) => onUpdateTheme({ ...theme, coverImageUrl: e.target.value })}
                      placeholder="https://exemplo.com/imagem.jpg"
                      className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-brand-orange font-mono"
                    />
                  </div>

                  {/* Thumbnail Cover presets */}
                  <div>
                    <span className="block text-[9px] font-extrabold text-slate-500 uppercase tracking-widest mb-1.5">
                      PRESSETS RÁPIDOS DE CAPA (CLIQUE PARA SELECIONAR)
                    </span>
                    <div className="grid grid-cols-4 gap-2">
                      {[
                        {
                          name: "Vasos Shelf",
                          url: "https://images.unsplash.com/photo-1520302630591-fd1c66edc19d?w=1600&auto=format&fit=crop&q=80"
                        },
                        {
                          name: "Echeveria Campo",
                          url: "https://images.unsplash.com/photo-1463936575829-25148e1db1b8?w=1600&auto=format&fit=crop&q=80"
                        },
                        {
                          name: "Estufa Verde",
                          url: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=1600&auto=format&fit=crop&q=80"
                        },
                        {
                          name: "Cactos Arrepios",
                          url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1600&auto=format&fit=crop&q=80"
                        }
                      ].map((preset, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => {
                            onUpdateTheme({ ...theme, coverImageUrl: preset.url });
                            setThemeActionSuccess("Imagem de capa alterada com sucesso!");
                            setTimeout(() => setThemeActionSuccess(""), 3000);
                          }}
                          className={`group relative h-12 rounded-lg overflow-hidden border-2 cursor-pointer transition ${
                            theme.coverImageUrl === preset.url ? "border-brand-orange" : "border-slate-800 hover:border-slate-700"
                          }`}
                          title={preset.name}
                        >
                          <img src={preset.url} className="w-full h-full object-cover group-hover:scale-105 transition" />
                          <div className="absolute inset-x-0 bottom-0 bg-black/80 text-[8px] text-center text-white py-0.5 truncate font-sans">
                            {preset.name}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Height customizer */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Altura do Banner da Capa
                    </label>
                    <div className="grid grid-cols-3 gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800">
                      {[
                        { value: "small", label: "Compacto" },
                        { value: "medium", label: "Padrão" },
                        { value: "large", label: "Alargado" }
                      ].map((sz) => (
                        <button
                          key={sz.value}
                          type="button"
                          onClick={() => onUpdateTheme({ ...theme, coverHeight: sz.value as any })}
                          className={`py-1.5 rounded-lg text-[10px] font-extrabold uppercase transition-all cursor-pointer ${
                            theme.coverHeight === sz.value
                              ? "bg-brand-orange text-white"
                              : "text-slate-400 hover:text-white"
                          }`}
                        >
                          {sz.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Background Style Card */}
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2 border-b border-slate-850 pb-2">
                  <Maximize className="w-4 h-4 text-emerald-400" /> 2. Plano de Fundo do Site (Fundo)
                </h4>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Formato do Plano de Fundo
                    </label>
                    <div className="grid grid-cols-3 gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800">
                      {[
                        { value: "color", label: "Cor Sólida" },
                        { value: "pattern", label: "Padrão Repetitivo" },
                        { value: "image", label: "Imagem Fixa" }
                      ].map((type) => (
                        <button
                          key={type.value}
                          type="button"
                          onClick={() => onUpdateTheme({ ...theme, bodyBgType: type.value as any })}
                          className={`py-1.5 rounded-lg text-[10px] font-extrabold uppercase transition-all cursor-pointer ${
                            theme.bodyBgType === type.value
                              ? "bg-brand-orange text-white"
                              : "text-slate-400 hover:text-white"
                          }`}
                        >
                          {type.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {theme.bodyBgType !== "color" && (
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                        URL da Imagem / Textura / Pattern do Fundo
                      </label>
                      <input
                        type="text"
                        value={theme.bodyBgImageUrl || ""}
                        onChange={(e) => onUpdateTheme({ ...theme, bodyBgImageUrl: e.target.value })}
                        placeholder="https://exemplo.com/pattern.png"
                        className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-brand-orange font-mono"
                      />
                    </div>
                  )}

                  {/* Pattern Presets */}
                  {theme.bodyBgType === "pattern" && (
                    <div>
                      <span className="block text-[9px] font-extrabold text-slate-500 uppercase tracking-widest mb-1.5">
                        PATTERNS REPETÍVEIS RECOMENDADOS
                      </span>
                      <div className="grid grid-cols-4 gap-2">
                        {[
                          {
                            name: "Papel Craft",
                            url: "https://www.transparenttextures.com/patterns/natural-paper.png"
                          },
                          {
                            name: "Floral Grey",
                            url: "https://www.transparenttextures.com/patterns/always-grey.png"
                          },
                          {
                            name: "Linho Fino",
                            url: "https://www.transparenttextures.com/patterns/white-diamond-dark.png"
                          },
                          {
                            name: "Carbon Black",
                            url: "https://www.transparenttextures.com/patterns/dark-matter.png"
                          }
                        ].map((pattern, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => {
                              onUpdateTheme({ ...theme, bodyBgImageUrl: pattern.url });
                              setThemeActionSuccess(`Textura de fundo '${pattern.name}' aplicada!`);
                              setTimeout(() => setThemeActionSuccess(""), 3000);
                            }}
                            className={`py-2 px-1 rounded-lg border text-[10px] uppercase font-bold cursor-pointer transition ${
                              theme.bodyBgImageUrl === pattern.url ? "bg-brand-orange text-white border-brand-orange" : "bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700"
                            }`}
                          >
                            {pattern.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Typography / Font selectors */}
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2 border-b border-slate-850 pb-2">
                  <Type className="w-4 h-4 text-emerald-400" /> 3. Tipografia & Letras (Google Fonts em Tempo Real)
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Letras Principais (San-serif / Serif)
                    </label>
                    <select
                      value={theme.fontSans || "Inter"}
                      onChange={(e) => onUpdateTheme({ ...theme, fontSans: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-brand-orange cursor-pointer"
                    >
                      <option value="Inter">Inter (Padrão Clean)</option>
                      <option value="Space Grotesk">Space Grotesk (Moderno Tech)</option>
                      <option value="Playfair Display">Playfair Display (Serif Clássico)</option>
                      <option value="Montserrat">Montserrat (Display Negrito)</option>
                      <option value="Nunito">Nunito (Arredondado Amigável)</option>
                      <option value="Sora">Sora (Sofisticado Linhas)</option>
                      <option value="Outfit">Outfit (Geométrico Elegante)</option>
                    </select>
                    <span className="text-[10px] text-slate-505 block mt-1">Isso muda imediatamente os títulos e botões principais do e-commerce.</span>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Letras de Códigos e Status (Monospace)
                    </label>
                    <select
                      value={theme.fontMono || "JetBrains Mono"}
                      onChange={(e) => onUpdateTheme({ ...theme, fontMono: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-brand-orange cursor-pointer"
                    >
                      <option value="JetBrains Mono">JetBrains Mono (Padrão)</option>
                      <option value="Fira Code">Fira Code (Ligas Modernas)</option>
                      <option value="Share Tech Mono">Share Tech Mono (Futurista)</option>
                      <option value="Courier Prime">Courier Prime (Retro Máquina)</option>
                    </select>
                    <span className="text-[10px] text-slate-505 block mt-1">Usado para exibir CEPs, códigos de frete, faturamento e números.</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right color column (5 cols wide) */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* BRAND COLOR PALETTES */}
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2 border-b border-slate-850 pb-2">
                  <Palette className="w-4 h-4 text-emerald-400" /> 4. Paleta de Cores & Cores da Marca
                </h4>

                {/* Preconfigured palettes */}
                <div>
                  <span className="block text-[9px] font-extrabold text-slate-500 uppercase tracking-widest mb-2">
                    PALETAS PRONTAS DA ESTAÇÃO (CLIQUE PARA APLICAR)
                  </span>
                  
                  <div className="space-y-2">
                    {[
                      {
                        name: "Beija Flor (Clássico Original)",
                        colors: {
                          colorGreenDark: "#2D4739",
                          colorGreen: "#4A7C59",
                          colorGreenLight: "#E8F0EB",
                          colorOrange: "#E67E22",
                          colorYellow: "#F1C40F",
                          colorBg: "#F9FBFA",
                          colorText: "#1E3329",
                        }
                      },
                      {
                        name: "Lavanda Provence (Floral Suave)",
                        colors: {
                          colorGreenDark: "#3730A3",
                          colorGreen: "#6D28D9",
                          colorGreenLight: "#F5F3FF",
                          colorOrange: "#8B5CF6",
                          colorYellow: "#F43F5E",
                          colorBg: "#FAF5FF",
                          colorText: "#1E1B4B",
                        }
                      },
                      {
                        name: "Outono Terracota (Quente Rústico)",
                        colors: {
                          colorGreenDark: "#7C2D12",
                          colorGreen: "#C2410C",
                          colorGreenLight: "#FFEDD5",
                          colorOrange: "#EA580C",
                          colorYellow: "#EAB308",
                          colorBg: "#FFFBEB",
                          colorText: "#451A03",
                        }
                      },
                      {
                        name: "Cacto Imperial (Exótico)",
                        colors: {
                          colorGreenDark: "#064E3B",
                          colorGreen: "#059669",
                          colorGreenLight: "#ECFDF5",
                          colorOrange: "#10B981",
                          colorYellow: "#34D399",
                          colorBg: "#F0FDF4",
                          colorText: "#064E3B",
                        }
                      },
                      {
                        name: "Vila de Luxo (Nude Sofisticado)",
                        colors: {
                          colorGreenDark: "#4D4637",
                          colorGreen: "#8A7D63",
                          colorGreenLight: "#F5EFE0",
                          colorOrange: "#C49A45",
                          colorYellow: "#EBE3D5",
                          colorBg: "#FDFBF7",
                          colorText: "#3E382A",
                        }
                      }
                    ].map((palette, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => {
                          onUpdateTheme({ ...theme, ...palette.colors });
                          setThemeActionSuccess(`Paleta '${palette.name}' aplicada em todo o site!`);
                          setTimeout(() => setThemeActionSuccess(""), 4000);
                        }}
                        className="w-full text-left bg-slate-900 border border-slate-800 hover:border-slate-750 p-2.5 rounded-xl transition flex flex-col gap-1.5 cursor-pointer"
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] text-white font-extrabold uppercase">{palette.name}</span>
                          {theme.colorGreen === palette.colors.colorGreen && (
                            <span className="text-[9px] bg-emerald-950 text-emerald-400 px-1.5 py-0.5 rounded-md font-sans">Ativo</span>
                          )}
                        </div>
                        <div className="flex gap-1 h-3.5 w-full rounded overflow-hidden">
                          <div className="flex-1" style={{ backgroundColor: palette.colors.colorGreenDark }} />
                          <div className="flex-1" style={{ backgroundColor: palette.colors.colorGreen }} />
                          <div className="flex-1" style={{ backgroundColor: palette.colors.colorGreenLight }} />
                          <div className="flex-1" style={{ backgroundColor: palette.colors.colorOrange }} />
                          <div className="flex-1" style={{ backgroundColor: palette.colors.colorBg }} />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Individual Color Pickers */}
                <div className="border-t border-slate-850 pt-3 space-y-2.5">
                  <span className="block text-[9px] font-extrabold text-slate-500 uppercase tracking-widest pl-1">
                    AJUSTE FINO MANUAL DE CORES
                  </span>

                  <div className="grid grid-cols-2 gap-3 text-[10px]">
                    {/* Primary Color */}
                    <div className="bg-slate-900 p-2 rounded-xl border border-slate-850 flex items-center justify-between">
                      <div>
                        <span className="font-bold text-white block">Tom Principal</span>
                        <span className="text-slate-400 font-mono text-[9px]">{theme.colorGreen}</span>
                      </div>
                      <input
                        type="color"
                        value={theme.colorGreen}
                        onChange={(e) => onUpdateTheme({ ...theme, colorGreen: e.target.value })}
                        className="w-8 h-8 rounded-lg cursor-pointer border-none bg-transparent"
                      />
                    </div>

                    {/* Dark tone */}
                    <div className="bg-slate-900 p-2 rounded-xl border border-slate-850 flex items-center justify-between">
                      <div>
                        <span className="font-bold text-white block">Tom Escuro</span>
                        <span className="text-slate-400 font-mono text-[9px]">{theme.colorGreenDark}</span>
                      </div>
                      <input
                        type="color"
                        value={theme.colorGreenDark}
                        onChange={(e) => onUpdateTheme({ ...theme, colorGreenDark: e.target.value })}
                        className="w-8 h-8 rounded-lg cursor-pointer border-none bg-transparent"
                      />
                    </div>

                    {/* Light Tone */}
                    <div className="bg-slate-900 p-2 rounded-xl border border-slate-850 flex items-center justify-between">
                      <div>
                        <span className="font-bold text-white block">Tom Claro/Cards</span>
                        <span className="text-slate-400 font-mono text-[9px]">{theme.colorGreenLight}</span>
                      </div>
                      <input
                        type="color"
                        value={theme.colorGreenLight}
                        onChange={(e) => onUpdateTheme({ ...theme, colorGreenLight: e.target.value })}
                        className="w-8 h-8 rounded-lg cursor-pointer border-none bg-transparent"
                      />
                    </div>

                    {/* Accent Orange */}
                    <div className="bg-slate-900 p-2 rounded-xl border border-slate-850 flex items-center justify-between">
                      <div>
                        <span className="font-bold text-white block">Laranja Destaque</span>
                        <span className="text-slate-400 font-mono text-[9px]">{theme.colorOrange}</span>
                      </div>
                      <input
                        type="color"
                        value={theme.colorOrange}
                        onChange={(e) => onUpdateTheme({ ...theme, colorOrange: e.target.value })}
                        className="w-8 h-8 rounded-lg cursor-pointer border-none bg-transparent"
                      />
                    </div>

                    {/* Accent Yellow */}
                    <div className="bg-slate-900 p-2 rounded-xl border border-slate-850 flex items-center justify-between">
                      <div>
                        <span className="font-bold text-white block">Amarelo Brilho</span>
                        <span className="text-slate-400 font-mono text-[9px]">{theme.colorYellow}</span>
                      </div>
                      <input
                        type="color"
                        value={theme.colorYellow}
                        onChange={(e) => onUpdateTheme({ ...theme, colorYellow: e.target.value })}
                        className="w-8 h-8 rounded-lg cursor-pointer border-none bg-transparent"
                      />
                    </div>

                    {/* Body Bg */}
                    <div className="bg-slate-950 p-2 rounded-xl border border-slate-850 flex items-center justify-between">
                      <div>
                        <span className="font-bold text-white block">Fundo de Página</span>
                        <span className="text-slate-400 font-mono text-[9px]">{theme.colorBg}</span>
                      </div>
                      <input
                        type="color"
                        value={theme.colorBg}
                        onChange={(e) => onUpdateTheme({ ...theme, colorBg: e.target.value })}
                        className="w-8 h-8 rounded-lg cursor-pointer border-none bg-transparent"
                      />
                    </div>

                    {/* Body Text */}
                    <div className="bg-slate-900 p-2 rounded-xl border border-slate-850 flex items-center justify-between col-span-2">
                      <div>
                        <span className="font-bold text-white block">Texto Geral do Site</span>
                        <span className="text-slate-400 font-mono text-[9px]">{theme.colorText}</span>
                      </div>
                      <input
                        type="color"
                        value={theme.colorText}
                        onChange={(e) => onUpdateTheme({ ...theme, colorText: e.target.value })}
                        className="w-8 h-8 rounded-lg cursor-pointer border-none bg-transparent"
                      />
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
