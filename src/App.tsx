import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Cpu, Heart, Sparkles, FileText, BarChart3, Lightbulb, Award,
  Palette, Presentation, Bot, SearchCode, Zap, Locate, Smile, Coins,
  Phone, Mail, MessageCircle, MapPin, School, Settings, KeyRound,
  X, Check, Plus, Trash2, RotateCcw, Menu, Lock, Unlock, ExternalLink,
  ChevronRight, CheckCircle, Building, UserCheck, Edit3, Save, Compass
} from 'lucide-react';
import { WebContent, DEFAULT_CONTENT, ServiceItem, GalleryItem, ReasonItem, ProcessStep } from "./types.ts";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Cpu, Heart, Sparkles, FileText, BarChart3, Lightbulb, Award,
  Palette, Presentation, Bot, SearchCode, Zap, Locate, Smile, Coins,
  Phone, Mail, MessageCircle, MapPin, School, Settings, KeyRound,
  X, Check, Plus, Trash2, RotateCcw, Menu, Lock, Unlock, ExternalLink,
  ChevronRight, CheckCircle, Building, UserCheck
};

function DynamicIcon({ name, className }: { name: string; className?: string }) {
  const IconComponent = iconMap[name];
  if (!IconComponent) return <Sparkles className={className} />;
  return <IconComponent className={className} />;
}

export default function App() {
  const [content, setContent] = useState<WebContent>(DEFAULT_CONTENT);
  const [isAdminMode, setIsAdminMode] = useState<boolean>(false);
  const [showLoginModal, setShowLoginModal] = useState<boolean>(false);
  const [adminPassword, setAdminPassword] = useState<string>("");
  const [loginError, setLoginError] = useState<string>("");
  const [showAdminPanel, setShowAdminPanel] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  
  // Gallery active filter
  const [activeCategory, setActiveCategory] = useState<string>("Tất cả");

  // Admin local states for editing
  const [editTab, setEditTab] = useState<"hero" | "about" | "services" | "gallery" | "contact">("hero");
  const [pendingContent, setPendingContent] = useState<WebContent>(DEFAULT_CONTENT);

  // Load from local storage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("tram_anh_edtech_content");
      if (stored) {
        setContent(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load local storage", e);
    }
  }, []);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassword === "nguyennhutanh2104") {
      setIsAdminMode(true);
      setShowLoginModal(false);
      setAdminPassword("");
      setLoginError("");
      setPendingContent(JSON.parse(JSON.stringify(content))); // Deep copy
      setShowAdminPanel(true);
      triggerToast("🔐 Kích hoạt quyền Quản trị tối cao thành công!");
    } else {
      setLoginError("Mật mã chưa chính xác. Vui lòng kiểm tra lại!");
    }
  };

  const saveAdminChanges = () => {
    setContent(pendingContent);
    localStorage.setItem("tram_anh_edtech_content", JSON.stringify(pendingContent));
    setShowAdminPanel(false);
    triggerToast("✨ Đã cập nhật và lưu thay đổi lên hệ thống!");
  };

  const restoreDefaults = () => {
    if (window.confirm("Bạn có thật sự muốn khôi phục toàn bộ giao diện và dữ liệu về mặc định ban đầu?")) {
      setContent(DEFAULT_CONTENT);
      setPendingContent(JSON.parse(JSON.stringify(DEFAULT_CONTENT)));
      localStorage.removeItem("tram_anh_edtech_content");
      triggerToast("🔄 Đã khôi phục dữ liệu gốc!");
    }
  };

  const closeAdmin = () => {
    setIsAdminMode(false);
    setShowAdminPanel(false);
    triggerToast("🔓 Đã thoát chế độ Quản trị viên.");
  };

  // Categories extracted dynamically from gallery
  const categories = ["Tất cả", ...Array.from(new Set(content.gallery.map(item => item.category)))];

  const filteredGallery = activeCategory === "Tất cả" 
    ? content.gallery 
    : content.gallery.filter(item => item.category === activeCategory);

  const handleImageUpload = (
    file: File | undefined, 
    callback: (base64: string) => void
  ) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      triggerToast("⚠️ Định dạng file không hợp lệ! Vui lòng chọn ảnh PNG, JPG hoặc JPEG.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target?.result as string;
      if (base64) {
        callback(base64);
        triggerToast("📸 Tải và cập nhật tài nguyên ảnh thành công!");
      }
    };
    reader.readAsDataURL(file);
  };

  const updatePendingHero = (field: keyof typeof content.hero, value: string) => {
    setPendingContent(prev => ({
      ...prev,
      hero: { ...prev.hero, [field]: value }
    }));
  };

  const updatePendingAbout = (field: keyof typeof content.about, value: string) => {
    setPendingContent(prev => ({
      ...prev,
      about: { ...prev.about, [field]: value }
    }));
  };

  const updatePendingContact = (field: keyof typeof content.contact, value: string) => {
    setPendingContent(prev => ({
      ...prev,
      contact: { ...prev.contact, [field]: value }
    }));
  };

  const updatePendingService = (id: string, field: "title" | "description", value: string) => {
    setPendingContent(prev => ({
      ...prev,
      services: prev.services.map(s => s.id === id ? { ...s, [field]: value } : s)
    }));
  };

  const updatePendingServiceBullet = (srvId: string, bulletIndex: number, value: string) => {
    setPendingContent(prev => ({
      ...prev,
      services: prev.services.map(s => {
        if (s.id === srvId) {
          const newBullets = [...s.bullets];
          newBullets[bulletIndex] = value;
          return { ...s, bullets: newBullets };
        }
        return s;
      })
    }));
  };

  const updatePendingGalleryItem = (id: string, field: "title" | "category" | "imageUrl", value: string) => {
    setPendingContent(prev => ({
      ...prev,
      gallery: prev.gallery.map(g => g.id === id ? { ...g, [field]: value } : g)
    }));
  };

  return (
    <div id="website-root" className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-brand-500 selection:text-white relative overflow-x-hidden">
      
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, scale: 0.9, x: "-50%" }}
            className="fixed top-6 left-1/2 z-50 bg-slate-900 border-2 border-brand-500 text-white px-6 py-4 rounded-2xl shadow-[0_0_30px_rgba(14,165,233,0.3)] flex items-center gap-3 font-semibold text-sm cursor-pointer whitespace-nowrap"
            onClick={() => setToastMessage(null)}
          >
            <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Sparkles & Light Spots in background */}
      <div className="absolute top-[10%] left-[8%] w-[500px] h-[500px] bg-brand-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-[40%] right-[-5%] w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-[15%] left-[-10%] w-[500px] h-[500px] bg-brand-500/10 rounded-full blur-[130px] pointer-events-none"></div>

      {/* Top Notification Bar with modern high-tech visual */}
      <div className="bg-gradient-to-r from-brand-900 via-brand-950 to-slate-950 text-white text-[11px] md:text-xs py-2.5 px-4 text-center font-semibold border-b border-white/5 flex justify-center items-center gap-3 backdrop-blur-md">
        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-brand-500 rounded text-[9px] uppercase font-black tracking-widest animate-pulse">
          PREMIUM SERVICE
        </span>
        <span className="text-slate-300">Nền Tảng Công Nghệ Giáo Dục Hiện Đại Vĩnh Long, nâng tầm chất lượng các kỳ chuyên đề & sáng kiến</span>
      </div>

      {/* Modern Header Navigation */}
      <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.4)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
          
          {/* Logo Brand with Neon Glow */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="relative h-16 flex items-center justify-center transition-all">
              <img 
                src={content.logoUrl || "/logo.png"} 
                alt="Trâm Anh EDTECH" 
                className="h-14 w-auto object-contain drop-shadow-[0_0_15px_rgba(245,158,11,0.25)] group-hover:scale-105 transition-transform duration-300"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const sibling = e.currentTarget.nextElementSibling as HTMLElement;
                  if (sibling) sibling.style.display = 'flex';
                }}
              />
              <div className="hidden flex-col items-center justify-center" style={{ display: 'none' }}>
                <svg viewBox="0 0 100 52" className="w-14 h-9 text-amber-500 fill-none" stroke="currentColor">
                  <path d="M 15,26 C 15,16 18,14 30,14 L 39,14 C 41.5,14 43.5,11 45,9 C 46.5,11 48.5,14 51,14 L 60,14 C 72,14 75,16 75,26 L 75,38 C 75,40 73,42 70,42 L 20,42 C 17,42 15,40 15,38 Z" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M 35,31 C 35,21 55,21 55,31" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round"/>
                  <circle cx="45" cy="31" r="6" stroke="#fbbf24" strokeWidth="1.2"/>
                </svg>
                <span className="text-[9px] font-black tracking-widest text-amber-500 uppercase -mt-1 font-sans">TRÂM ANH</span>
              </div>
            </div>
            <div>
              <span className="font-display font-extrabold text-lg md:text-2xl tracking-tight text-white block group-hover:text-brand-400 transition-colors">
                {content.hero.title}
              </span>
              <span className="text-[10px] font-bold tracking-widest text-slate-400 block -mt-1 uppercase">
                {content.hero.subtitle}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            <a href="#about" className="font-semibold text-slate-300 hover:text-brand-400 transition-colors text-sm">Giới thiệu</a>
            <a href="#services" className="font-semibold text-slate-300 hover:text-brand-400 transition-colors text-sm">Dịch vụ chính</a>
            <a href="#why-us" className="font-semibold text-slate-300 hover:text-brand-400 transition-colors text-sm">Điểm vượt trội</a>
            <a href="#process" className="font-semibold text-slate-300 hover:text-brand-400 transition-colors text-sm">Quy trình</a>
            <a href="#gallery" className="font-semibold text-slate-300 hover:text-brand-400 transition-colors text-sm">Thư viện</a>
            <a href="#contact" className="font-semibold text-slate-300 hover:text-brand-400 transition-colors text-sm">Liên hệ</a>
          </nav>

          {/* Premium Call to Actions */}
          <div className="hidden sm:flex items-center gap-4">
            {isAdminMode ? (
              <button 
                onClick={() => setShowAdminPanel(true)} 
                className="px-4 py-2 bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-extrabold text-xs rounded-xl transition-all flex items-center gap-1.5 hover:shadow-[0_0_15px_rgba(245,158,11,0.5)] cursor-pointer"
              >
                <Settings className="w-4 h-4 animate-spin-slow" />
                <span>BẢNG QUẢN TRỊ VÊN</span>
              </button>
            ) : null}
            <a 
              href={`https://zalo.me/${content.contact.phone.replace(/\D/g, "")}`} 
              target="_blank" 
              referrerPolicy="no-referrer"
              className="flex items-center gap-2 px-4.5 py-2.5 bg-brand-500/10 hover:bg-brand-500/20 text-brand-400 hover:text-brand-300 rounded-xl font-bold text-xs transition-all border border-brand-500/30"
            >
              <MessageCircle className="w-4 h-4 text-brand-400" />
              <span>Zalo hỗ trợ: {content.contact.phone}</span>
            </a>
          </div>

          {/* Mobile hamburger trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            {isAdminMode && (
              <button 
                onClick={() => setShowAdminPanel(true)} 
                className="p-2 sm:p-2.5 bg-amber-500 text-slate-950 rounded-xl font-bold"
                title="Bảng Quản Trị"
              >
                <Settings className="w-5 h-5" />
              </button>
            )}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 text-slate-200 hover:bg-slate-900 rounded-lg transition-colors border border-white/5"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-slate-900 border-b border-slate-800 shadow-2xl px-6 py-6 text-slate-100 z-30 relative"
          >
            <nav className="flex flex-col gap-4">
              <a 
                href="#about" 
                onClick={() => setMobileMenuOpen(false)}
                className="font-bold text-slate-300 hover:text-brand-400 py-2 border-b border-white/5"
              >
                Giới thiệu
              </a>
              <a 
                href="#services" 
                onClick={() => setMobileMenuOpen(false)}
                className="font-bold text-slate-300 hover:text-brand-400 py-2 border-b border-white/5"
              >
                Dịch vụ xuất sắc
              </a>
              <a 
                href="#why-us" 
                onClick={() => setMobileMenuOpen(false)}
                className="font-bold text-slate-300 hover:text-brand-400 py-2 border-b border-white/5"
              >
                Vì sao chọn Trâm Anh EDTECH
              </a>
              <a 
                href="#process" 
                onClick={() => setMobileMenuOpen(false)}
                className="font-bold text-slate-300 hover:text-brand-400 py-2 border-b border-white/5"
              >
                Quy trình làm việc
              </a>
              <a 
                href="#gallery" 
                onClick={() => setMobileMenuOpen(false)}
                className="font-bold text-slate-300 hover:text-brand-400 py-2 border-b border-white/5"
              >
                Thư viện minh họa
              </a>
              <a 
                href="#contact" 
                onClick={() => setMobileMenuOpen(false)}
                className="font-bold text-slate-300 hover:text-brand-400 py-2"
              >
                Liên hệ trực tiếp
              </a>

              <div className="mt-4 pt-4 border-t border-slate-800 grid grid-cols-2 gap-3">
                <a 
                  href={`tel:${content.contact.phone}`} 
                  className="flex items-center justify-center gap-1.5 py-3.5 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl font-extrabold text-xs shadow-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>Gọi {content.contact.phone}</span>
                </a>
                <a 
                  href={`https://zalo.me/${content.contact.phone.replace(/\D/g, "")}`}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="flex items-center justify-center gap-1.5 py-3.5 bg-brand-500 text-white rounded-xl font-extrabold text-xs shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Nhắn Zalo</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section - Phong cách Tương lai, Gradient sâu sắc */}
      <section id="hero" className="relative pt-12 pb-20 md:pt-24 md:pb-36 overflow-hidden">
        {/* Subtle grid background to look technological */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-70"></div>
        <div className="absolute top-[20%] right-[10%] w-[400px] h-[400px] bg-brand-500/10 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column Text details */}
            <div className="lg:col-span-7 space-y-6 md:space-y-8 text-center lg:text-left">
              
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-brand-500/40 text-brand-400 text-xs md:text-sm font-semibold tracking-wide shadow-[0_0_15px_rgba(14,165,233,0.1)]">
                <Sparkles className="w-4.5 h-4.5 text-brand-400 animate-spin-slow" />
                <span>UY TÍN - TIÊN PHONG - SÁNG TẠO</span>
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-none text-white">
                  <span className="block bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                    {content.hero.title}
                  </span>
                  <span className="block mt-2 bg-gradient-to-r from-yellow-400 via-amber-400 to-brand-500 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(245,158,11,0.25)] font-black text-3xl sm:text-4xl md:text-5xl tracking-widest leading-normal">
                    {content.hero.subtitle}
                  </span>
                </h1>
              </div>

              <p className="text-slate-300 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl mx-auto lg:mx-0">
                {content.hero.description}
              </p>

              {/* Action Buttons with high quality designs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                <a 
                  href="#contact" 
                  className="w-full sm:w-auto px-10 py-4.5 bg-gradient-to-r from-brand-600 via-orange-500 to-amber-500 hover:from-brand-500 hover:to-amber-400 text-white font-extrabold rounded-2xl text-center shadow-[0_0_30px_rgba(220,38,38,0.3)] hover:shadow-[0_0_40px_rgba(245,158,11,0.5)] transform hover:-translate-y-1 transition-all flex items-center justify-center gap-2.5 text-sm sm:text-base cursor-pointer"
                >
                  <Phone className="w-5 h-5 text-white animate-pulse" />
                  <span>{content.hero.ctaContact}</span>
                </a>
                <a 
                  href="#services" 
                  className="w-full sm:w-auto px-10 py-4.5 bg-slate-900 hover:bg-slate-800 text-slate-200 font-extrabold rounded-2xl text-center border border-white/10 hover:border-white/20 transition-all flex items-center justify-center gap-1.5 text-sm sm:text-base cursor-pointer"
                >
                  <span>{content.hero.ctaServices}</span>
                  <ChevronRight className="w-4 h-4 text-brand-400" />
                </a>
              </div>

              {/* Verified Trust Badges */}
              <div className="pt-8 border-t border-slate-900 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-400 font-bold">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-brand-500/10 flex items-center justify-center text-brand-400">
                    <Check className="w-4 h-4" />
                  </div>
                  <span>Bảo mật dữ liệu tuyệt đối</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-brand-500/10 flex items-center justify-center text-brand-400">
                    <Check className="w-4 h-4" />
                  </div>
                  <span>Văn phong chuẩn sở địa phương</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-brand-500/10 flex items-center justify-center text-brand-400">
                    <Check className="w-4 h-4" />
                  </div>
                  <span>Chi phí tối ưu sư phạm</span>
                </div>
              </div>

            </div>

            {/* Right Column Custom Glowing Frame and Image */}
            <div className="lg:col-span-5 relative mt-8 lg:mt-0">
              <div className="relative w-full aspect-square max-w-[460px] mx-auto">
                
                {/* Decorative Neon Ring */}
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-500 via-amber-500 to-rose-600 rounded-3xl opacity-30 blur-[15px] animate-pulse-slow"></div>
                
                {/* Image Inner Container */}
                <div className="absolute inset-[3px] bg-slate-950 rounded-[21px] overflow-hidden border border-white/10 shadow-2xl">
                  {/* Backdrop blur shader over picture */}
                  <img 
                    src={content.hero.imageUrl} 
                    alt="Công nghệ Giáo Dục mầm non tiểu học" 
                    className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600";
                    }}
                  />
                  
                  {/* Floating Micro-UI status cards */}
                  <div className="absolute bottom-5 left-5 right-5 bg-slate-950/90 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-lg flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-brand-500/20 flex items-center justify-center text-brand-400">
                      <Cpu className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block font-bold text-xs text-white leading-snug">Chuyển đổi số mầm non & tiểu học</span>
                      <span className="block text-[10px] text-brand-400 font-semibold uppercase tracking-wider">Hỗ trợ nhanh tại Vĩnh Long</span>
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* About Section with background image overlay and blur effect */}
      <section id="about" className="py-20 md:py-32 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5 pointer-events-none bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200')]"></div>
        <div className="absolute bottom-0 right-[20%] w-80 h-80 bg-brand-500/5 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Image Column */}
            <div className="lg:col-span-5 relative order-last lg:order-first">
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.5)] bg-slate-900">
                <img 
                  src={content.about.imageUrl} 
                  alt="Đào tạo và hỗ trợ công nghệ giáo cụ" 
                  className="w-full h-full object-cover opacity-80"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800";
                  }}
                />
                
                {/* Micro Localized Info Tag */}
                <div className="absolute top-4 right-4 bg-slate-950/90 backdrop-blur-md py-2 px-4 rounded-xl border border-white/10 text-[11px] font-bold text-brand-400 flex items-center gap-1.5 shadow">
                  <Locate className="w-3.5 h-3.5 text-brand-500" />
                  <span>Bản địa hóa 100% Vĩnh Long</span>
                </div>
              </div>
            </div>

            {/* Right Information content view */}
            <div className="lg:col-span-7 space-y-6 md:space-y-8">
              
              <div className="space-y-3">
                <span className="text-xs font-black tracking-widest text-brand-400 uppercase bg-brand-500/10 px-3.5 py-1.5 rounded-full inline-block border border-brand-500/20">
                  {content.about.badge}
                </span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
                  {content.about.title}
                </h2>
              </div>

              <p className="text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed">
                {content.about.description}
              </p>

              {/* Compact mini-grid feature layouts */}
              <div className="grid sm:grid-cols-3 gap-4 pt-4">
                {content.about.features.map((feat, i) => (
                  <div key={i} className="p-5 rounded-2xl bg-slate-900/60 border border-white/5 backdrop-blur-sm hover:border-brand-500/20 transition-all flex flex-col justify-between">
                    <div>
                      <div className="w-10 h-10 rounded-lg bg-brand-950 bg-gradient-to-br from-brand-500/20 to-amber-900/40 flex items-center justify-center text-brand-400 mb-4 border border-brand-500/20">
                        <DynamicIcon name={feat.icon} className="w-5 h-5" />
                      </div>
                      <h3 className="font-extrabold text-sm text-slate-100 mb-1 leading-snug">{feat.title}</h3>
                    </div>
                    <p className="text-[11px] sm:text-xs text-slate-400 leading-normal mt-2">{feat.desc}</p>
                  </div>
                ))}
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Main Services (All 7 key professional services with beautiful layout) */}
      <section id="services" className="py-20 md:py-32 bg-slate-950 relative">
        {/* Abstract lights background */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[1px] bg-gradient-to-r from-transparent via-brand-500/50 to-transparent"></div>
        <div className="absolute top-[10%] right-[-10%] w-96 h-96 bg-amber-600/5 rounded-full blur-[110px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Header block details */}
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <span className="text-xs font-black tracking-widest text-brand-400 uppercase bg-brand-500/10 px-3.5 py-1.5 rounded-full border border-brand-500/20">
              CHUYÊN MÔN TOÀN DIỆN
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight bg-gradient-to-b from-white to-slate-300 bg-clip-text text-transparent">
              NHỮNG CÔNG VIỆC CẦN HỖ TRỢ
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Chúng tôi đắc lực hỗ trợ thầy cô vượt qua các rào cản công cụ, tiết kiệm tối đa thời gian để tập trung 100% vào việc phát triển năng lực tư duy cho lớp trẻ thơ.
            </p>
          </div>

          {/* Grid layout with exquisite bento glow cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {content.services.map((srv) => (
              <div 
                key={srv.id}
                id={srv.id}
                className="bg-slate-900/40 rounded-3xl p-6 md:p-8 border border-white/5 backdrop-blur-md shadow-2xl hover:bg-slate-900/90 hover:border-brand-500/40 hover:shadow-[0_0_30px_rgba(14,165,233,0.15)] transition-all flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Small indicator glow top corner */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-brand-500/10 to-transparent rounded-bl-full pointer-events-none"></div>

                <div>
                  
                  {/* Card header elements */}
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500 to-amber-500 text-white flex items-center justify-center shadow-[0_4px_10px_rgba(220,38,38,0.2)] group-hover:scale-110 transition-transform duration-300">
                      <DynamicIcon name={srv.icon} className="w-6 h-6" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-brand-500/10 text-[10px] font-black text-brand-400 uppercase tracking-widest border border-brand-500/20">
                      {srv.tag}
                    </span>
                  </div>

                  {/* Text representation */}
                  <h3 className="text-xl font-extrabold text-white mb-3 group-hover:text-brand-400 transition-colors leading-snug">
                    {srv.title}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                    {srv.description}
                  </p>

                  {/* Bullet specifics details */}
                  <div className="space-y-3 py-4 border-t border-white/5">
                    {srv.bullets.map((bullet, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <div className="w-4 h-4 rounded-full bg-brand-500/10 flex items-center justify-center text-brand-400 shrink-0 mt-0.5">
                          <Check className="w-3 h-3" />
                        </div>
                        <span className="leading-relaxed">{bullet}</span>
                      </div>
                    ))}
                  </div>

                </div>

                {/* Direct Action Link callback */}
                <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[10px] uppercase font-black text-slate-500 tracking-wider">Trâm Anh Edtech</span>
                  <a 
                    href={`https://zalo.me/${content.contact.phone.replace(/\D/g, "")}`}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-brand-400 group-hover:text-brand-300"
                  >
                    <span>Liên hệ yêu cầu</span>
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Why Us Section with high quality details */}
      <section id="why-us" className="py-20 md:py-32 bg-slate-900 border-t border-b border-white/5 relative">
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] bg-[size:24px_24px] opacity-40 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-black tracking-widest text-brand-400 uppercase bg-brand-500/10 px-3.5 py-1.5 rounded-full border border-brand-500/20">
              VÌ SAO CHỌN CHÚNG TÔI
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              LỰA CHỌN TỐI ƯU CỦA THẦY CÔ
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Sở dĩ hàng trăm nhà giáo đã đặt trọn niềm tin lựa chọn Trâm Anh EDTECH đồng hành suốt quá trình giảng dạy.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {content.reasons.map((reason, idx) => (
              <div 
                key={idx}
                className="bg-slate-950/50 p-6 md:p-8 rounded-3xl border border-white/5 hover:border-brand-500/30 transition-all hover:bg-slate-950/80 group"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-900 text-brand-400 group-hover:bg-brand-500 group-hover:text-white flex items-center justify-center mb-6 transition-all border border-white/5">
                  <DynamicIcon name={reason.icon} className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-brand-400 transition-colors">
                  {reason.title}
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  {reason.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Slogan highlight block */}
          <div className="mt-20 bg-gradient-to-r from-brand-900/50 to-indigo-900/50 p-6 sm:p-12 rounded-3xl border border-brand-500/20 text-center max-w-3xl mx-auto shadow-2xl relative overflow-hidden backdrop-blur-md">
            <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-brand-500/5 to-transparent rounded-br-full"></div>
            <p className="text-base sm:text-lg md:text-xl font-medium text-slate-200 leading-relaxed italic relative z-10">
              &ldquo;Chúng tôi thấu hiểu áp lực sổ sách hành chính và đổi mới chuyên môn luôn chiếm trọn thời gian quý báu của quý thầy cô. Hãy giao lại rào cản kỹ thuật số cho Trâm Anh EDTECH!&rdquo;
            </p>
            <div className="mt-6 flex items-center justify-center gap-3 relative z-10">
              <div className="w-11 h-11 rounded-full bg-brand-500 flex items-center justify-center font-black text-slate-950 text-xs sm:text-sm shadow-md">
                TA
              </div>
              <div className="text-left">
                <span className="block font-bold text-sm text-white">{content.contact.name}</span>
                <span className="block text-xs text-brand-400 font-semibold">{content.contact.unit}</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Support Process */}
      <section id="process" className="py-20 md:py-32 bg-slate-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <span className="text-xs font-black tracking-widest text-brand-400 uppercase bg-brand-500/10 px-3.5 py-1.5 rounded-full border border-brand-500/20">
              QUY TRÌNH TINH CHỈNH TỐI GIẢN
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              4 Bước Nhẹ Nhàng Bàn Giao Học Liệu
            </h2>
            <p className="text-slate-400 text-sm">
              Đồng hành thông suốt giúp thầy cô an tâm chuẩn bị tốt nhất cho hội đồng sát hạch chuyên đề.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            <div className="hidden lg:block absolute top-[43px] left-16 right-16 h-0.5 bg-slate-800 z-0"></div>

            {content.process.map((step, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center text-center px-4">
                
                <div className="w-16 h-16 rounded-full bg-slate-900 border-4 border-slate-800 text-brand-400 font-display font-extrabold text-lg flex items-center justify-center mb-6 shadow-xl relative group">
                  <div className="absolute inset-0 bg-brand-500 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300 opacity-10"></div>
                  <span className="relative z-10">{step.step}</span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2 leading-snug">
                  {step.title}
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-[240px]">
                  {step.desc}
                </p>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Showcase Gallery Area */}
      <section id="gallery" className="py-20 md:py-32 bg-slate-900 border-t border-b border-slate-800 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header components */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-3">
              <span className="text-xs font-black tracking-widest text-brand-400 uppercase bg-brand-500/10 px-3.5 py-1.5 rounded-full inline-block border border-brand-500/20">
                SẢN PHẨM KHÔNG GIAN SỐ
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Không Gian Trực Quan & Học Liệu Mẫu
              </h2>
              <p className="text-slate-400 text-sm max-w-xl">
                Chiêm ngưỡng cấu trúc trực quan sắc nét, slide bài giảng điện tử và hoạt động sinh động đã ứng dụng thành công tại các nhà trường trong và ngoài tỉnh.
              </p>
            </div>
            
            {/* Filter buttons in gallery screen */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4.5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                    activeCategory === cat 
                      ? "bg-brand-500 text-slate-950 shadow-md shadow-brand-500/20" 
                      : "bg-slate-950 text-slate-400 border border-slate-800 hover:bg-slate-800"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Target filtered gallery items list */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredGallery.map((item) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={item.id}
                  className="bg-slate-950 rounded-2xl overflow-hidden border border-white/5 shadow-xl hover:border-brand-500/30 hover:shadow-brand-500/5 transition-all group"
                >
                  <div className="relative aspect-[3/2] overflow-hidden bg-slate-850">
                    <img 
                      src={item.imageUrl} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=400";
                      }}
                    />
                    <div className="absolute top-3 left-3 bg-slate-950/90 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/15 shadow-sm">
                      <span className="text-[10px] font-bold text-brand-400 uppercase tracking-wider">{item.category}</span>
                    </div>
                  </div>

                  <div className="p-5 flex items-center justify-between gap-4">
                    <h3 className="font-bold text-slate-200 text-sm sm:text-base leading-snug line-clamp-2">
                      {item.title}
                    </h3>
                  </div>

                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* Contact Section explicitly showcasing Address, representative person etc */}
      <section id="contact" className="py-20 md:py-32 bg-slate-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-gradient-to-br from-slate-900 via-brand-950 to-slate-950 text-white rounded-3xl overflow-hidden shadow-2xl border border-white/10 relative">
            <div className="absolute top-0 right-0 w-80 h-80 bg-brand-500/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="grid lg:grid-cols-12 gap-12 p-8 sm:p-12 lg:p-16 items-center">
              
              {/* Left Column Information */}
              <div className="lg:col-span-6 space-y-6 md:space-y-8">
                
                <div className="space-y-3">
                  <span className="text-xs font-black tracking-widest text-brand-400 uppercase bg-brand-500/10 py-1.5 px-3.5 rounded-full border border-brand-500/20 inline-block">
                    TRỰC TIẾP TRAO ĐỔI
                  </span>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
                    Đồng Hành Cùng Thầy Cô Kiến Tạo Tương Lai Số
                  </h2>
                </div>

                <p className="text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed">
                  Vui lòng gửi lại mọi băn khoăn về hồ sơ nghiệp vụ, ý kiến chuyên đề đột phá của tổ, chuẩn bị đồ dùng bằng cách gọi hoặc click nhắn ngay Zalo để nhận tư vấn thấu đáo.
                </p>

                {/* Explicit Contact Details Card */}
                <div className="space-y-4 pt-4 border-t border-white/5 text-xs sm:text-sm">
                  
                  {/* Unit Name */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-950 flex items-center justify-center text-brand-400 shrink-0 border border-white/5">
                      <Building className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-bold">Đơn vị kinh doanh</span>
                      <span className="block font-bold text-slate-100">{content.contact.unit}</span>
                    </div>
                  </div>

                  {/* Representative person */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-950 flex items-center justify-center text-brand-400 shrink-0 border border-white/5">
                      <UserCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-bold">Kỹ thuật viên Phụ Trách</span>
                      <span className="block font-extrabold text-white text-base">{content.contact.name}</span>
                    </div>
                  </div>

                  {/* Phone number */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-950 flex items-center justify-center text-brand-400 shrink-0 border border-white/5">
                      <Phone className="w-5 h-5 animate-pulse" />
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-bold">Hotline di động / Zalo</span>
                      <span className="block font-extrabold text-brand-400 text-lg sm:text-xl tracking-wider">
                        {content.contact.phone}
                      </span>
                    </div>
                  </div>

                  {/* Mail information */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-950 flex items-center justify-center text-brand-400 shrink-0 border border-white/5">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-bold">Gmail tiếp nhận tài liệu</span>
                      <span className="block font-medium text-slate-300">{content.contact.email}</span>
                    </div>
                  </div>

                  {/* Geographic address location */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-950 flex items-center justify-center text-brand-400 shrink-0 border border-white/5">
                      <MapPin className="w-5 h-5 text-red-400" />
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-bold">Địa bàn hỗ trợ chính</span>
                      <span className="block font-extrabold text-brand-300 text-xs sm:text-sm">
                        {content.contact.location}
                      </span>
                    </div>
                  </div>

                </div>

              </div>

              {/* Right Column Modern Glassmorphic Action Panels */}
              <div className="lg:col-span-6 bg-slate-950/40 p-6 sm:p-10 rounded-2xl border border-white/5 space-y-6 text-center backdrop-blur-md">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white tracking-tight">Kênh Liên Hệ Siêu Tốc</h3>
                  <p className="text-xs text-slate-400">Thầy cô bấm vào nút bên dưới để chuyển tức thời đến cửa sổ chat để được trợ giúp</p>
                </div>

                <div className="flex flex-col gap-4">
                  {/* Zalo Premium CTA */}
                  <a 
                    href={content.contact.zaloLink}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="w-full flex items-center justify-between p-4 bg-sky-500 hover:bg-sky-600 text-slate-950 rounded-xl font-extrabold transition-all duration-200 transform hover:-translate-y-0.5 shadow-lg shadow-sky-500/10 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-lg bg-slate-950/20 flex items-center justify-center text-slate-950 text-xs font-black">ZALO</span>
                      <span className="text-left block text-slate-950">
                        <span className="block text-[10px] font-bold opacity-80 leading-snug">Gửi File & Nhận Tin soạn</span>
                        <span className="block text-sm sm:text-base leading-none">Chát ngay qua Zalo cá nhân</span>
                      </span>
                    </div>
                    <ExternalLink className="w-5 h-5 opacity-90 text-slate-950" />
                  </a>

                  {/* Cell phone call */}
                  <a 
                    href={`tel:${content.contact.phone}`}
                    className="w-full flex items-center justify-between p-4 bg-emerald-500 hover:bg-emerald-600 text-slate-950 rounded-xl font-extrabold transition-all duration-200 transform hover:-translate-y-0.5 shadow-lg shadow-emerald-500/20"
                  >
                    <div className="flex items-center gap-3 text-slate-950">
                      <span className="w-9 h-9 rounded-lg bg-slate-950/20 flex items-center justify-center"><Phone className="w-5 h-5 text-slate-950" /></span>
                      <span className="text-left block">
                        <span className="block text-[10px] font-bold opacity-80 leading-snug">Giao tiếp thảo luận nhanh</span>
                        <span className="block text-sm sm:text-base leading-none">Gọi điện: {content.contact.phone}</span>
                      </span>
                    </div>
                    <Phone className="w-5 h-5 opacity-90 text-slate-950" />
                  </a>

                  {/* Gmail client proxy link */}
                  <a 
                    href={`mailto:${content.contact.email}`}
                    className="w-full flex items-center justify-between p-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-lg bg-slate-950/30 flex items-center justify-center"><Mail className="w-5 h-5" /></span>
                      <span className="text-left block">
                        <span className="block text-[11px] opacity-70 leading-snug">Thư tín phản ánh chính thống</span>
                        <span className="block text-xs sm:text-sm leading-none text-slate-300">{content.contact.email}</span>
                      </span>
                    </div>
                    <Mail className="w-5 h-5 opacity-80" />
                  </a>
                </div>

                <div className="pt-2 text-[10px] text-slate-500">
                  © 2026 Trâm Anh EDTECH • Hỗ trợ tận tâm vì sự nghiệp ươm mầm trẻ Việt!
                </div>

              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Footer copyright and quick admin triggers */}
      <footer className="bg-slate-950 border-t border-slate-900 text-slate-500 text-xs py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            
            <div className="text-center md:text-left space-y-1">
              <span className="font-display font-black text-white text-lg tracking-widest block">TRÂM ANH EDTECH</span>
              <p className="text-slate-600 text-xs">Vận hành đồng bộ giúp thúc đẩy năng lực chuyển đổi số học đường.</p>
            </div>

            <div className="flex flex-wrap justify-center gap-6 font-bold uppercase tracking-wider text-[11px]">
              <a href="#about" className="hover:text-white transition-colors">Giới thiệu</a>
              <a href="#services" className="hover:text-white transition-colors">Dịch vụ chính</a>
              <a href="#why-us" className="hover:text-white transition-colors">Vì sao chọn</a>
              <a href="#process" className="hover:text-white transition-colors">Quy trình</a>
              <a href="#gallery" className="hover:text-white transition-colors">Thư viện</a>
            </div>

          </div>

          <div className="mt-8 pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px]">
            <p>Bản quyền thuộc sở hữu của Trâm Anh EDTECH © 2026. Phổ cập AI thiết thực trong công tác giảng dạy.</p>
            
            {/* Admin Key Access Button */}
            <div className="flex items-center gap-3">
              {isAdminMode ? (
                <button 
                  onClick={closeAdmin}
                  className="px-3.5 py-1.5 bg-red-950 hover:bg-red-900 text-red-400 hover:text-red-300 border border-red-900 rounded-xl flex items-center gap-1 font-bold text-[10px] uppercase cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Thoát Quản trị</span>
                </button>
              ) : (
                <button 
                  onClick={() => {
                    setAdminPassword("");
                    setLoginError("");
                    setShowLoginModal(true);
                  }}
                  className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 rounded-xl flex items-center gap-1.5 text-[11px] font-bold cursor-pointer transition-colors"
                >
                  <Settings className="w-3.5 h-3.5 text-slate-500" />
                  <span>Quản trị hệ thống</span>
                </button>
              )}
            </div>

          </div>
        </div>
      </footer>

      {/* Mobile Floating Action Bar for rapid access */}
      <div className="sm:hidden fixed bottom-4 left-4 right-4 z-40 grid grid-cols-2 gap-3.5 pointer-events-none">
        
        <a 
          href={`tel:${content.contact.phone}`}
          className="pointer-events-auto flex items-center justify-center gap-2 py-4 px-4 bg-emerald-600 text-white rounded-2xl font-extrabold text-center text-sm shadow-xl active:bg-emerald-700 transition-all border border-emerald-500/10"
        >
          <Phone className="w-4.5 h-4.5" />
          <span>Gọi di động</span>
        </a>

        <a 
          href={content.contact.zaloLink}
          target="_blank"
          referrerPolicy="no-referrer"
          className="pointer-events-auto flex items-center justify-center gap-2 py-4 px-4 bg-sky-500 text-slate-950 rounded-2xl font-extrabold text-center text-sm shadow-xl active:bg-sky-600 transition-all border border-sky-450/10"
        >
          <MessageCircle className="w-4.5 h-4.5" />
          <span>Nhắn Zalo</span>
        </a>

      </div>

      <div className="h-16 sm:hidden"></div>


      {/* ----------------- DIALOG MODALS ----------------- */}

      {/* Password validation popup */}
      <AnimatePresence>
        {showLoginModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Blur backdrop overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLoginModal(false)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            ></motion.div>

            {/* Login inner container elements */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 w-full max-w-md shadow-2xl relative z-10"
            >
              <button 
                onClick={() => setShowLoginModal(false)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mt-2 text-center space-y-2 mb-6">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto border border-amber-500/20">
                  <KeyRound className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white tracking-tight">Ký Danh Quản Trị Viên</h3>
                <p className="text-xs text-slate-400">Vui lòng cung cấp mật khẩu chìa khóa cấp quyền chỉnh sửa cấu trúc của Trâm Anh EDTECH</p>
              </div>

              <form onSubmit={handleAdminLogin} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">Mật khẩu khóa:</label>
                  <input 
                    type="password" 
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    placeholder="Nhập mật mật mã quản trị..." 
                    className="w-full px-4 py-3 bg-slate-950 text-white border border-slate-800 rounded-xl focus:outline-none focus:border-brand-500 text-sm"
                    autoFocus
                  />
                  {loginError && (
                    <p className="text-red-400 text-xs font-semibold leading-relaxed mt-1 flex items-center gap-1">
                      <span>⚠️ {loginError}</span>
                    </p>
                  )}
                </div>

                <button 
                  type="submit" 
                  className="w-full py-3.5 bg-gradient-to-r from-brand-600 to-amber-500 hover:from-brand-500 hover:to-amber-400 text-white font-extrabold text-sm rounded-xl transition-all shadow-md shadow-brand-500/15 cursor-pointer"
                >
                  Xác thực danh tính
                </button>
              </form>
            </motion.div>

          </div>
        )}
      </AnimatePresence>

      {/* Admin Panel Modal (Aesthetic configuration options) */}
      <AnimatePresence>
        {showAdminPanel && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
              onClick={() => setShowAdminPanel(false)}
            ></motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-4xl h-[90vh] md:h-[80vh] flex flex-col overflow-hidden shadow-2xl relative z-10 text-xs sm:text-sm"
            >
              
              {/* Header inside Panel */}
              <div className="px-6 py-4.5 bg-slate-950 border-b border-white/5 flex justify-between items-center shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center border border-amber-500/20">
                    <Settings className="w-5 h-5 animate-spin-slow" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-white text-base leading-none">Tổng Đài Quản Trị Trực Tiếp</h3>
                    <span className="text-[10px] text-emerald-400 font-semibold tracking-wider uppercase">Chế độ tùy biến trực quan (Lưu LocalStorage)</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button 
                    onClick={restoreDefaults}
                    className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg border border-slate-800 cursor-pointer"
                    title="Khôi phục mặc định"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => setShowAdminPanel(false)}
                    className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg border border-slate-800 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Navigation Admin internal tabs */}
              <div className="bg-slate-950/50 px-6 py-2.5 border-b border-white/5 flex flex-wrap gap-2 shrink-0">
                {([
                  { key: "hero", name: "Đầu trang (Hero)" },
                  { key: "about", name: "Giới thiệu" },
                  { key: "services", name: "Hạng mục Dịch vụ" },
                  { key: "gallery", name: "Học liệu / Gallery" },
                  { key: "contact", name: "Mối liên hệ" }
                ] as const).map(tab => (
                  <button
                    key={tab.key}
                    onClick={() => setEditTab(tab.key)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      editTab === tab.key 
                        ? "bg-brand-500 text-slate-950 shadow" 
                        : "bg-slate-900 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {tab.name}
                  </button>
                ))}
              </div>

              {/* Main edit scrollarea */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-900 text-slate-300">
                
                {editTab === "hero" && (
                  <div className="space-y-5">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Tiêu đề thương hiệu:</label>
                        <input 
                          type="text" 
                          value={pendingContent.hero.title}
                          onChange={(e) => updatePendingHero("title", e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-950 text-white rounded-xl border border-slate-800 focus:outline-none focus:border-brand-500"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Slogan phụ:</label>
                        <input 
                          type="text" 
                          value={pendingContent.hero.subtitle}
                          onChange={(e) => updatePendingHero("subtitle", e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-950 text-white rounded-xl border border-slate-800 focus:outline-none focus:border-brand-500"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Mô tả tóm lược:</label>
                      <textarea 
                        rows={3}
                        value={pendingContent.hero.description}
                        onChange={(e) => updatePendingHero("description", e.target.value)}
                        className="w-full px-4 py-2.5 bg-slate-950 text-white rounded-xl border border-slate-800 focus:outline-none focus:border-brand-500 text-xs sm:text-sm"
                      ></textarea>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Nút liên hệ liên kết:</label>
                        <input 
                          type="text" 
                          value={pendingContent.hero.ctaContact}
                          onChange={(e) => updatePendingHero("ctaContact", e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-950 text-white rounded-xl border border-slate-800 focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Nút Xem dịch vụ:</label>
                        <input 
                          type="text" 
                          value={pendingContent.hero.ctaServices}
                          onChange={(e) => updatePendingHero("ctaServices", e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-950 text-white rounded-xl border border-slate-800 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-4 pt-2 border-t border-white/5">
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Logo thương hiệu (PNG / URL):</label>
                        <div className="flex gap-2">
                          <input 
                            type="text" 
                            placeholder="Đầy đủ URL hoặc tự động nạp Base64 khi tải file..."
                            value={pendingContent.logoUrl || ""}
                            onChange={(e) => setPendingContent(prev => ({ ...prev, logoUrl: e.target.value }))}
                            className="flex-1 px-4 py-2.5 bg-slate-950 text-white rounded-xl border border-slate-800 focus:outline-none focus:border-brand-500 text-xs"
                          />
                          <label className="shrink-0 px-4 py-2.5 bg-gradient-to-r from-brand-600 to-amber-500 hover:from-brand-500 hover:to-amber-400 text-white font-extrabold text-xs rounded-xl cursor-pointer shadow transition-all flex items-center justify-center">
                            <span>Tải logo PNG</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                handleImageUpload(file, (base64) => setPendingContent(prev => ({ ...prev, logoUrl: base64 })));
                              }}
                            />
                          </label>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest font-sans">Ảnh nền Banner Hero (PNG / URL):</label>
                        <div className="flex gap-2">
                          <input 
                            type="text" 
                            placeholder="Đầy đủ URL hoặc tự động nạp Base64..."
                            value={pendingContent.hero.imageUrl}
                            onChange={(e) => updatePendingHero("imageUrl", e.target.value)}
                            className="flex-1 px-4 py-2.5 bg-slate-950 text-white rounded-xl border border-slate-800 focus:outline-none focus:border-brand-500 text-xs"
                          />
                          <label className="shrink-0 px-4 py-2.5 bg-gradient-to-r from-brand-600 to-amber-500 hover:from-brand-500 hover:to-amber-400 text-white font-extrabold text-xs rounded-xl cursor-pointer shadow transition-all flex items-center justify-center">
                            <span>Tải ảnh Banner</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                handleImageUpload(file, (base64) => updatePendingHero("imageUrl", base64));
                              }}
                            />
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {editTab === "about" && (
                  <div className="space-y-5">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Chữ thẻ badge:</label>
                        <input 
                          type="text" 
                          value={pendingContent.about.badge}
                          onChange={(e) => updatePendingAbout("badge", e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-950 text-white rounded-xl border border-slate-800 focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Tiêu đề Giới thiệu:</label>
                        <input 
                          type="text" 
                          value={pendingContent.about.title}
                          onChange={(e) => updatePendingAbout("title", e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-950 text-white rounded-xl border border-slate-800 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Chi tiết giới thiệu:</label>
                      <textarea 
                        rows={4}
                        value={pendingContent.about.description}
                        onChange={(e) => updatePendingAbout("description", e.target.value)}
                        className="w-full px-4 py-2.5 bg-slate-950 text-white rounded-xl border border-slate-800 focus:outline-none text-xs sm:text-sm"
                      ></textarea>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Hình ảnh Giới thiệu (About Image - PNG / URL):</label>
                      <div className="flex gap-2">
                        <input 
                          type="text" 
                          placeholder="Link ảnh hoặc chọn tải File ảnh..."
                          value={pendingContent.about.imageUrl}
                          onChange={(e) => updatePendingAbout("imageUrl", e.target.value)}
                          className="flex-1 px-4 py-2.5 bg-slate-950 text-white rounded-xl border border-slate-800 text-xs focus:outline-none focus:border-brand-500"
                        />
                        <label className="shrink-0 px-4 py-2.5 bg-gradient-to-r from-brand-600 to-amber-500 hover:from-brand-500 hover:to-amber-400 text-white font-extrabold text-xs rounded-xl cursor-pointer shadow transition-all flex items-center justify-center">
                          <span>Tải ảnh Giới thiệu</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              handleImageUpload(file, (base64) => updatePendingAbout("imageUrl", base64));
                            }}
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                {editTab === "services" && (
                  <div className="space-y-8 divide-y divide-white/5">
                    {pendingContent.services.map((srv, idx) => (
                      <div key={srv.id} className={`pt-6 ${idx === 0 ? "pt-0" : ""}`}>
                        <div className="flex items-center gap-2 mb-3">
                          <span className="w-5 h-5 rounded bg-brand-500 text-slate-950 text-[10px] font-black flex items-center justify-center">
                            {idx + 1}
                          </span>
                          <span className="font-bold text-slate-200">{srv.title}</span>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Tên dịch vụ gốc:</label>
                            <input 
                              type="text" 
                              value={srv.title}
                              onChange={(e) => updatePendingService(srv.id, "title", e.target.value)}
                              className="w-full px-4 py-2 bg-slate-950 text-white rounded-xl border border-slate-800 text-xs sm:text-sm"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Dòng giới thiệu ngắn:</label>
                            <input 
                              type="text" 
                              value={srv.description}
                              onChange={(e) => updatePendingService(srv.id, "description", e.target.value)}
                              className="w-full px-4 py-2 bg-slate-950 text-white rounded-xl border border-slate-800 text-xs sm:text-sm"
                            />
                          </div>
                        </div>

                        {/* Bullets lists */}
                        <div className="mt-3 space-y-2">
                          <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Các dòng cam kết cụ thể:</label>
                          {srv.bullets.map((bullet, bIdx) => (
                            <input 
                              key={bIdx}
                              type="text"
                              value={bullet}
                              onChange={(e) => updatePendingServiceBullet(srv.id, bIdx, e.target.value)}
                              className="w-full px-4 py-2 bg-slate-950 text-white/90 rounded-xl border border-slate-800 text-xs"
                              placeholder={`Cam kết số ${bIdx + 1}`}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {editTab === "gallery" && (
                  <div className="space-y-6">
                    <p className="text-xs text-amber-400 font-semibold uppercase tracking-wider">Tùy chỉnh hình ảnh trực quan tại mục Thư viện mẫu (Tải file PNG hoặc nhập URL):</p>
                    <div className="grid md:grid-cols-2 gap-6">
                      {pendingContent.gallery.map((item) => (
                        <div key={item.id} className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
                          <div className="flex justify-between items-center text-xs">
                            <span className="font-bold text-slate-400">{item.id.toUpperCase()}</span>
                            <input 
                              type="text" 
                              value={item.category}
                              onChange={(e) => updatePendingGalleryItem(item.id, "category", e.target.value)}
                              className="px-2 py-0.5 bg-slate-900 border border-slate-800 text-brand-400 rounded text-[11px] font-bold text-right focus:outline-none"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Mô tả bức ảnh:</label>
                            <input 
                              type="text" 
                              value={item.title}
                              onChange={(e) => updatePendingGalleryItem(item.id, "title", e.target.value)}
                              className="w-full px-3 py-1.5 bg-slate-900 text-white rounded-lg border border-slate-800 text-xs focus:outline-none focus:border-brand-500"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-[10px] text-slate-450 font-bold uppercase tracking-wider block">Hình ảnh (PNG / URL):</label>
                            <div className="flex gap-2">
                              <input 
                                type="text" 
                                value={item.imageUrl}
                                onChange={(e) => updatePendingGalleryItem(item.id, "imageUrl", e.target.value)}
                                className="flex-1 px-3 py-1.5 bg-slate-900 text-white rounded-lg border border-slate-800 text-xs focus:outline-none"
                              />
                              <label className="shrink-0 px-3 py-1 bg-gradient-to-r from-brand-600 to-amber-500 hover:from-brand-500 hover:to-amber-400 text-white font-extrabold text-[11px] rounded-lg cursor-pointer shadow transition-all flex items-center justify-center">
                                <span>Tải lên</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    handleImageUpload(file, (base64) => updatePendingGalleryItem(item.id, "imageUrl", base64));
                                  }}
                                />
                              </label>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {editTab === "contact" && (
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Kỹ thuật viên Phụ Trách:</label>
                        <input 
                          type="text" 
                          value={pendingContent.contact.name}
                          onChange={(e) => updatePendingContact("name", e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-950 text-white rounded-xl border border-slate-800"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Số điện thoại liên hệ:</label>
                        <input 
                          type="text" 
                          value={pendingContent.contact.phone}
                          onChange={(e) => updatePendingContact("phone", e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-950 text-white rounded-xl border border-slate-800"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Đơn vị kinh doanh:</label>
                        <input 
                          type="text" 
                          value={pendingContent.contact.unit}
                          onChange={(e) => updatePendingContact("unit", e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-950 text-white rounded-xl border border-slate-800"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Hộp thư tiếp nhận (Email):</label>
                        <input 
                          type="text" 
                          value={pendingContent.contact.email}
                          onChange={(e) => updatePendingContact("email", e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-950 text-white rounded-xl border border-slate-800"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Địa bàn hỗ trợ chính (Địa chỉ):</label>
                      <input 
                        type="text" 
                        value={pendingContent.contact.location}
                        onChange={(e) => updatePendingContact("location", e.target.value)}
                        className="w-full px-4 py-2.5 bg-slate-950 text-white rounded-xl border border-slate-800"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Cổng chat Zalo (URL):</label>
                        <input 
                          type="text" 
                          value={pendingContent.contact.zaloLink}
                          onChange={(e) => updatePendingContact("zaloLink", e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-950 text-white rounded-xl border border-slate-800 text-xs"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Trang mạng Facebook khác (URL):</label>
                        <input 
                          type="text" 
                          value={pendingContent.contact.facebookLink}
                          onChange={(e) => updatePendingContact("facebookLink", e.target.value)}
                          className="w-full px-4 py-2.5 bg-slate-950 text-white rounded-xl border border-slate-800 text-xs"
                        />
                      </div>
                    </div>
                  </div>
                )}

              </div>

              {/* Lower config save buttons */}
              <div className="px-6 py-4 bg-slate-950 border-t border-white/5 flex flex-wrap justify-between items-center gap-4 shrink-0">
                <button 
                  onClick={restoreDefaults}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white font-bold rounded-xl outline-none border border-slate-800 text-xs cursor-pointer"
                >
                  Khôi phục mặc định
                </button>

                <div className="flex gap-3">
                  <button 
                    onClick={() => setShowAdminPanel(false)}
                    className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold rounded-xl text-xs border border-white/5 cursor-pointer"
                  >
                    Hủy bỏ
                  </button>
                  <button 
                    onClick={saveAdminChanges}
                    className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-slate-950 font-black rounded-xl text-xs flex items-center gap-1.5 shadow cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>Lưu tất cả thay đổi</span>
                  </button>
                </div>
              </div>

            </motion.div>

          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
