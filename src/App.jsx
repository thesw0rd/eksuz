import React, { useState, useEffect, useMemo } from "react";
import {
    ShieldCheck,
    Settings,
    Zap,
    HardHat,
    Network,
    Factory,
    Building2,
    Cpu,
    ChevronRight,
    Menu,
    X,
    Phone,
    Mail,
    MapPin,
    FileText,
    Award,
    BookOpen,
    ArrowRight,
    Globe,
    Truck,
    Flame,
    Lightbulb,
    Search,
    Filter,
    CheckCircle2,
    PackageCheck,
    TrainFront,
    Dna,
    Logs,
    Activity,
    ShieldAlert,
    Wind,
    Fan,
    Plug2,
    Component,
    Construction,
    Package,
    Clock,
    Shield,
    TrendingUp,
    Quote,
    Download
} from "lucide-react";

import p1 from "./partners/1.jpg";
import p2 from "./partners/2.jpg";
import p3 from "./partners/3.jpg";
import p4 from "./partners/4.jpg";
import p5 from "./partners/5.jpg";
import p6 from "./partners/6.jpg";

const partnerLogos = [p1, p2, p3, p4, p5, p6];

// --- DATA STRUCTURES ---
const productsData = [
    {
        id: 1,
        category: "cable",
        title: "Кабель силовой ВВГнг-LS",
        art: "EKS-CBL-001",
        stock: true,
        specs: "3x2.5мм, 0.66кВ",
    },
    {
        id: 2,
        category: "cable",
        title: "Оптический кабель ОКЛ-0.22",
        art: "EKS-CBL-770",
        stock: true,
        specs: "48 волокон, бронированный",
    },
    {
        id: 3,
        category: "automation",
        title: "Шкаф управления двигателем ШУД",
        art: "EKS-AUT-102",
        stock: false,
        specs: "IP65, до 45 кВт",
    },
    {
        id: 4,
        category: "automation",
        title: "Программируемый контроллер EKS-PLC",
        art: "EKS-AUT-550",
        stock: true,
        specs: "24V DC, 16 DI/DO",
    },
    {
        id: 5,
        category: "light",
        title: "Светильник промышленный LED-HB",
        art: "EKS-LGT-99",
        stock: true,
        specs: "150W, 18000Lm, IP66",
    },
    {
        id: 6,
        category: "ventilation",
        title: "Вентилятор радиальный ВР-80",
        art: "EKS-VNT-301",
        stock: true,
        specs: "3000 м3/ч, взрывозащита",
    },
    {
        id: 7,
        category: "ventilation",
        title: "Компрессор винтовой EKS-AIR",
        art: "EKS-VNT-800",
        stock: false,
        specs: "10 Бар, 1.5 м3/мин",
    },
    {
        id: 8,
        category: "light",
        title: "Прожектор взрывозащищенный EX",
        art: "EKS-LGT-EX1",
        stock: true,
        specs: "Zone 1, 2, IIB+H2",
    },
];

const industriesData = [
    {
        id: "energy",
        title: "Энергетика",
        icon: <Zap size={32} />,
        desc: "Обеспечение бесперебойного электроснабжения стратегических объектов и подстанций.",
        supply: [
            "Трансформаторные подстанции",
            "Силовые кабели высокого напряжения",
            "Системы РЗА",
            "Изоляторы и арматура",
        ],
        image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=800",
    },
    {
        id: "oilgas",
        title: "Нефтегазовая отрасль",
        icon: <Flame size={32} />,
        desc: "Комплектация добывающих и перерабатывающих комплексов оборудованием в спец-исполнении.",
        supply: [
            "Взрывозащищенное оборудование",
            "КИПиА для агрессивных сред",
            "Системы мониторинга утечек",
            "Специальные кабели",
        ],
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800",
    },
    {
        id: "construction",
        title: "Гражданское строительство",
        icon: <Building2 size={32} />,
        desc: "Инженерные сети для жилых комплексов, ТРЦ и бизнес-центров премиум-класса.",
        supply: [
            "Осветительные системы",
            "СКС и телекоммуникации",
            "Вентиляция и кондиционирование",
            "Электроустановочные изделия",
        ],
        image: "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=800",
    },
];

const Header = ({ currentPage, scrolled, navigate, isMenuOpen, setIsMenuOpen }) => {
    const isHome = currentPage === "home";
    const headerBgClass = isHome
        ? scrolled
            ? "bg-[#0a192f] shadow-xl py-3"
            : "bg-[#0a192f]/40 backdrop-blur-sm py-5"
        : "bg-[#0a192f] shadow-xl py-3";

    return (
        <header className={`fixed w-full z-50 transition-all duration-300 ${headerBgClass}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                <div
                    className="flex items-center gap-2 cursor-pointer"
                    onClick={() => navigate("home")}
                >
                    <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center font-bold text-white text-xl">
                        EKS
                    </div>
                    <div className="hidden md:block">
                        <h1 className="text-white font-bold leading-none tracking-tight">
                            ELEKTRO KOMPLEKT
                        </h1>
                        <p className="text-blue-400 text-[10px] tracking-[0.2em] uppercase">
                            SERVIS
                        </p>
                    </div>
                </div>

                <nav className="hidden lg:flex items-center gap-8">
                    {[
                        { id: "home", label: "Главная" },
                        { id: "about", label: "О компании" },
                        { id: "products", label: "Продукция" },
                        { id: "industries", label: "Отрасли" },
                        { id: "knowledge", label: "База знаний" },
                        { id: "contacts", label: "Контакты" },
                    ].map((item) => (
                        <button
                            key={item.id}
                            onClick={() => navigate(item.id)}
                            className={`text-sm font-medium uppercase tracking-wider transition-colors ${
                                currentPage === item.id
                                    ? "text-blue-400"
                                    : "text-gray-300 hover:text-white"
                            }`}
                        >
                            {item.label}
                        </button>
                    ))}
                    <button
                        onClick={() => navigate("contacts")}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded text-sm font-bold transition-all uppercase"
                    >
                        Запрос КП
                    </button>
                </nav>

                <button className="lg:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {isMenuOpen && (
                <div className="lg:hidden absolute top-full left-0 w-full bg-[#0a192f] border-t border-gray-800 p-6 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
                    {["home", "about", "products", "industries", "knowledge", "contacts"].map(
                        (page) => (
                            <button
                                key={page}
                                onClick={() => navigate(page)}
                                className="text-left text-lg text-gray-300 hover:text-blue-400 py-2 border-b border-gray-800"
                            >
                                {page === "home"
                                    ? "Главная"
                                    : page === "about"
                                    ? "О компании"
                                    : page === "products"
                                    ? "Продукция"
                                    : page === "industries"
                                    ? "Отрасли"
                                    : page === "knowledge"
                                    ? "База знаний"
                                    : "Контакты"}
                            </button>
                        )
                    )}
                </div>
            )}
        </header>
    );
};

const Footer = ({ navigate }) => (
    <footer className="bg-[#050c1a] text-gray-400 py-16 border-t border-gray-800">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div>
                <div
                    className="flex items-center gap-2 mb-6 cursor-pointer"
                    onClick={() => navigate("home")}
                >
                    <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-white">
                        E
                    </div>
                    <span className="text-white font-bold text-xl uppercase tracking-tighter">
                        EKS Service
                    </span>
                </div>
                <p className="text-sm leading-relaxed mb-6">
                    Ведущий B2B-поставщик инженерных решений в Узбекистане. Обеспечиваем полный цикл
                    комплектации объектов промышленным оборудованием.
                </p>
                <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 transition-all cursor-pointer">
                        <Globe size={18} />
                    </div>
                    <div className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 transition-all cursor-pointer">
                        <Mail size={18} />
                    </div>
                </div>
            </div>

            <div>
                <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">
                    Продукция
                </h4>
                <ul className="space-y-3 text-sm">
                    <li
                        className="hover:text-blue-400 cursor-pointer"
                        onClick={() => navigate("products")}
                    >
                        Кабельная продукция
                    </li>
                    <li
                        className="hover:text-blue-400 cursor-pointer"
                        onClick={() => navigate("products")}
                    >
                        Телекоммуникации
                    </li>
                    <li
                        className="hover:text-blue-400 cursor-pointer"
                        onClick={() => navigate("products")}
                    >
                        Системы вентиляции
                    </li>
                    <li
                        className="hover:text-blue-400 cursor-pointer"
                        onClick={() => navigate("products")}
                    >
                        Взрывозащита
                    </li>
                    <li
                        className="hover:text-blue-400 cursor-pointer"
                        onClick={() => navigate("products")}
                    >
                        Автоматизация
                    </li>
                </ul>
            </div>

            <div>
                <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">
                    Компания
                </h4>
                <ul className="space-y-3 text-sm">
                    <li
                        className="hover:text-blue-400 cursor-pointer"
                        onClick={() => navigate("about")}
                    >
                        О компании
                    </li>
                    <li
                        className="hover:text-blue-400 cursor-pointer"
                        onClick={() => navigate("industries")}
                    >
                        Отрасли
                    </li>
                    <li
                        className="hover:text-blue-400 cursor-pointer"
                        onClick={() => navigate("knowledge")}
                    >
                        База знаний
                    </li>
                    <li
                        className="hover:text-blue-400 cursor-pointer"
                        onClick={() => navigate("contacts")}
                    >
                        Контакты
                    </li>
                </ul>
            </div>

            <div>
                <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">
                    Контакты
                </h4>
                <ul className="space-y-4 text-sm text-gray-400">
                    <li className="flex gap-3">
                        <MapPin size={18} className="text-blue-500 shrink-0" />
                        <span>Узбекистан, г. Ташкент, Мирабадский р-н, ул. Инженерная, 42</span>
                    </li>
                    <li className="flex gap-3">
                        <Phone size={18} className="text-blue-500 shrink-0" />
                        <span>+998 (71) 234-56-78</span>
                    </li>
                    <li className="flex gap-3">
                        <Mail size={18} className="text-blue-500 shrink-0" />
                        <span>info@eks.uz</span>
                    </li>
                </ul>
            </div>
        </div>
        <div className="container mx-auto px-6 mt-16 pt-8 border-t border-gray-800 text-center text-xs">
            © {new Date().getFullYear()} OOO «ELEKTRO KOMPLEKT SERVIS». Все права защищены.
        </div>
    </footer>
);

const HomePage = ({ navigate, displayedCategories, showAll, setShowAll }) => {
    const quickStats = [
        { icon: Package, label: "5000+ позиций", sublabel: "в каталоге" },
        { icon: Clock, label: "24-48 часов", sublabel: "оформление КП" },
        { icon: Award, label: "12+ лет", sublabel: "на рынке" },
    ];

    const heroCategories = [
        {
            title: "Электрооборудование",
            items: ["Трансформаторы", "Распределительные устройства", "Кабельная продукция"],
            icon: Zap,
            color: "from-blue-500 to-cyan-500",
        },
        {
            title: "Промышленное",
            items: ["Компрессоры", "Насосы", "КИПиА"],
            icon: Shield,
            color: "from-purple-500 to-pink-500",
        },
        {
            title: "Телеком",
            items: ["Оптоволокно", "Коммутаторы", "Серверное оборудование"],
            icon: TrendingUp,
            color: "from-orange-500 to-red-500",
        },
    ];

    return (
        <div className="animate-in fade-in duration-700">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center pt-20 pb-12 overflow-hidden bg-[#0a192f]">
                {/* Background layers */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0a192f] via-[#0a192f]/80 to-transparent z-10" />
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay" />
                    <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
                </div>

                <div className="container mx-auto px-6 relative z-20">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Left: Text content */}
                        <div className="max-w-2xl">
                            <div className="inline-block px-4 py-2 border border-blue-500/30 bg-blue-500/10 text-blue-400 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                                <span className="inline-block w-2 h-2 bg-blue-400 rounded-full mr-2 animate-pulse" />
                                Поставки промышленного оборудования
                            </div>

                            <h1 className="text-4xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-[1.1]">
                                Обеспечиваем инженерные проекты{" "}
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                                    мировыми технологиями
                                </span>
                            </h1>

                            <p className="text-lg lg:text-xl text-gray-300 mb-8 leading-relaxed">
                                EKS — надежный B2B-поставщик электротехнического,
                                телекоммуникационного и промышленного оборудования.
                            </p>

                            {/* Quick stats */}
                            <div className="grid grid-cols-3 gap-4 mb-10 p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10">
                                {quickStats.map((stat, idx) => (
                                    <div key={idx} className="text-center">
                                        <stat.icon className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                                        <div className="text-white font-bold text-sm lg:text-base">
                                            {stat.label}
                                        </div>
                                        <div className="text-gray-400 text-xs">{stat.sublabel}</div>
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-wrap gap-4">
                                <button
                                    onClick={() => navigate("contacts")}
                                    className="group bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 flex items-center gap-2"
                                >
                                    Запросить предложение
                                    <ArrowRight
                                        size={20}
                                        className="group-hover:translate-x-1 transition-transform"
                                    />
                                </button>
                                <button
                                    onClick={() => navigate("products")}
                                    className="bg-white/5 hover:bg-white/10 text-white backdrop-blur-md px-8 py-4 rounded-lg font-bold transition-all border border-white/20 hover:border-white/30"
                                >
                                    Каталог продукции
                                </button>
                            </div>
                        </div>

                        {/* Right: Product categories cards */}
                        <div className="hidden lg:block space-y-4">
                            {heroCategories.map((category, idx) => (
                                <div
                                    key={idx}
                                    className="group p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer"
                                    style={{
                                        animationDelay: `${idx * 0.15}s`,
                                        animationFillMode: "both",
                                    }}
                                    onClick={() => navigate("products")}
                                >
                                    <div className="flex items-start gap-4">
                                        <div
                                            className={`p-3 rounded-xl bg-gradient-to-br ${category.color}`}
                                        >
                                            <category.icon className="w-6 h-6 text-white" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-white font-bold text-lg mb-2 group-hover:text-blue-400 transition-colors">
                                                {category.title}
                                            </h3>
                                            <div className="flex flex-wrap gap-2">
                                                {category.items.map((item, i) => (
                                                    <span
                                                        key={i}
                                                        className="text-xs px-3 py-1 bg-white/5 text-gray-300 rounded-full border border-white/10"
                                                    >
                                                        {item}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                        <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                                    </div>
                                </div>
                            ))}

                            {/* Trust badges */}
                            <div className="flex items-center justify-between p-6 bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-md border border-blue-500/20 rounded-2xl">
                                <div className="flex items-center gap-3">
                                    <Shield className="w-8 h-8 text-blue-400" />
                                    <div>
                                        <div className="text-white font-bold text-sm">
                                            Официальный дистрибьютор
                                        </div>
                                        <div className="text-gray-400 text-xs">
                                            Прямые контракты с производителями
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Product Categories */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-4xl font-bold text-[#0a192f] mb-4 uppercase tracking-tight">
                            Категории оборудования
                        </h2>
                        <div className="w-20 h-1 bg-blue-600 mx-auto" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {displayedCategories.map((cat, i) => (
                            <div
                                key={i}
                                className="group p-8 border border-gray-100 bg-gray-50 rounded-xl hover:bg-[#0a192f] hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
                            >
                                <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                    {cat.icon}
                                </div>
                                <h3 className="text-xl font-bold text-[#0a192f] group-hover:text-white mb-3">
                                    {cat.title}
                                </h3>
                                <p className="text-gray-600 group-hover:text-gray-400 mb-6">
                                    {cat.desc}
                                </p>
                                <button
                                    onClick={() => navigate("products")}
                                    className="text-blue-600 font-bold group-hover:text-blue-400 flex items-center gap-1 text-sm uppercase"
                                >
                                    Подробнее <ChevronRight size={16} />
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Кнопка "Смотреть все" */}
                    <div className="text-center mt-16">
                        <button
                            onClick={() => setShowAll(!showAll)}
                            className="inline-flex items-center gap-2 bg-[#0a192f] text-white px-8 py-4 rounded-lg font-bold hover:bg-blue-600 transition-all shadow-lg active:scale-95"
                        >
                            {showAll ? "Скрыть часть" : "Смотреть все категории"}
                            <ChevronRight
                                className={`transition-transform duration-300 ${
                                    showAll ? "rotate-90" : ""
                                }`}
                                size={20}
                            />
                        </button>
                    </div>
                </div>
            </section>

            {/* Industries Section */}
            <section className="py-24 bg-[#0a192f] text-white">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-6">
                        <div className="max-w-xl">
                            <h2 className="text-3xl lg:text-4xl font-bold mb-4 uppercase">
                                Отраслевые решения
                            </h2>
                            <p className="text-gray-400 text-lg">
                                Мы понимаем специфику каждого сектора и предлагаем оборудование,
                                отвечающее международным стандартам безопасности.
                            </p>
                        </div>
                        <button
                            onClick={() => navigate("industries")}
                            className="text-blue-400 font-bold flex items-center gap-2 hover:gap-3 transition-all"
                        >
                            Все отрасли <ArrowRight size={20} />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {[
                            {
                                name: "Энергетика",
                                img: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=600",
                            },
                            {
                                name: "Строительство",
                                img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=600",
                            },
                            {
                                name: "Телеком",
                                img: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=600",
                            },
                            {
                                name: "Нефтегаз",
                                img: "https://images.unsplash.com/photo-1622322977884-6e76ff00fa44?w=500&auto=format&fit=crop&q=60",
                            },
                        ].map((ind, i) => (
                            <div
                                key={i}
                                className="relative h-80 rounded-lg overflow-hidden group cursor-pointer"
                            >
                                <img
                                    src={ind.img}
                                    alt={ind.name}
                                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                                <div className="absolute bottom-6 left-6">
                                    <h4 className="text-xl font-bold">{ind.name}</h4>
                                    <div className="w-0 group-hover:w-full h-0.5 bg-blue-500 transition-all duration-300 mt-2" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Us / Partners */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl lg:text-4xl font-bold text-[#0a192f] mb-8 uppercase">
                                Преимущества работы с EKS
                            </h2>
                            <div className="space-y-8">
                                {[
                                    {
                                        title: "Глобальная логистика",
                                        desc: "Прямые контракты с производителями из Европы, Азии и стран СНГ.",
                                        icon: <Truck className="text-blue-600" />,
                                    },
                                    {
                                        title: "Сертификация качества",
                                        desc: "Все поставляемое оборудование имеет сертификаты соответствия ISO и ГОСТ.",
                                        icon: <Award className="text-blue-600" />,
                                    },
                                    {
                                        title: "Инженерная поддержка",
                                        desc: "Помогаем с техническим подбором аналогов и расчетом проектов.",
                                        icon: <HardHat className="text-blue-600" />,
                                    },
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-6">
                                        <div className="w-12 h-12 shrink-0 bg-blue-100 rounded-full flex items-center justify-center">
                                            {item.icon}
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold text-[#0a192f] mb-2">
                                                {item.title}
                                            </h4>
                                            <p className="text-gray-600">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {" "}
                            {/* Уменьшил gap, чтобы блоки были плотнее */}
                            {partnerLogos.map((logo, i) => (
                                <div
                                    key={i}
                                    className="h-28 bg-gray-50 rounded-xl flex items-center justify-center overflow-hidden grayscale hover:grayscale-0 transition-all duration-300 cursor-pointer border border-transparent hover:border-blue-100 hover:bg-white"
                                >
                                    <img
                                        src={logo}
                                        alt={`Partner ${i + 1}`}
                                        className="w-full h-full object-contain mix-blend-multiply scale-[1.8] transition-transform duration-300 hover:scale-[2.0]"
                                        /* scale-[1.8] — принудительно увеличивает логотип, игнорируя пустые поля в файле */
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-20">
                <div className="container mx-auto px-6">
                    <div className="bg-blue-600 rounded-3xl p-12 relative overflow-hidden text-center">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
                        <div className="relative z-10">
                            <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
                                Готовы обсудить ваш проект?
                            </h2>
                            <p className="text-blue-100 text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
                                Получите подробную спецификацию и коммерческое предложение в течение
                                24 часов.
                            </p>
                            <button
                                onClick={() => navigate("contacts")}
                                className="bg-white text-blue-600 px-10 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all shadow-xl"
                            >
                                Связаться с отделом продаж
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

const AboutPage = () => {
    // Данные сертификатов на основе официальной информации
    const certificates = [
        {
            title: "Сертификат дилера. ВиброАкустические Системы и Технологии",
            size: "228,59 kB",
            date: "19.10.15",
            type: "PDF",
        },
        {
            title: "Государственная лицензия на осуществление деятельности",
            size: "289,15 kB",
            date: "30.09.15",
            type: "DOC",
        },
        {
            title: "Государственный сертификат (гувохнома)",
            size: "224,20 kB",
            date: "30.09.15",
            type: "PDF",
        },
        {
            title: "Сертификат соответствия — Муфты соединительные",
            size: "263,70 kB",
            date: "30.09.15",
            type: "PDF",
            note: "Группа товаров: Муфты соединительные",
        },
        {
            title: "Казцентрэлектропровод. Эксклюзивный дилер в Узбекистане и Афганистане",
            size: "243,77 kB",
            date: "16.10.15",
            type: "PDF",
        },
    ];

    return (
        <div className="pt-32 pb-24 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="container mx-auto px-6">
                <div className="max-w-5xl mx-auto">
                    {/* Заголовок и вводная часть */}
                    <section className="mb-20">
                        <div className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs font-bold uppercase tracking-widest mb-4">
                            Надежность и опыт
                        </div>
                        <h1 className="text-4xl lg:text-6xl font-black text-[#0a192f] mb-8 uppercase tracking-tighter">
                            О компании <span className="text-blue-600">EKS</span>
                        </h1>

                        <div className="grid md:grid-cols-2 gap-12 items-start">
                            <div className="space-y-6">
                                <p className="text-xl text-gray-800 leading-relaxed font-medium">
                                    ООО «ELEKTRO KOMPLEKT SERVIS» (EKS) — эксперт в области
                                    комплексного снабжения промышленных объектов Узбекистана.
                                </p>
                                <p className="text-gray-600 leading-relaxed">
                                    Мы выступаем стратегическим партнером для крупнейших предприятий
                                    энергетического, нефтегазового и транспортного секторов. Наша
                                    задача — не просто поставка оборудования, а внедрение передовых
                                    инженерных решений, соответствующих международным стандартам
                                    качества.
                                </p>
                            </div>
                            <div className="bg-[#0a192f] rounded-2xl p-8 text-white relative overflow-hidden shadow-2xl">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/20 rounded-full -mr-16 -mt-16 blur-2xl" />
                                <Quote className="text-blue-500 mb-4" size={40} />
                                <h3 className="text-xl font-bold mb-4 italic">Наша миссия</h3>
                                <p className="text-blue-100 leading-relaxed italic">
                                    «Обеспечивать энергетическую безопасность и технологический
                                    прогресс Узбекистана через поставку высококачественного
                                    оборудования мирового уровня».
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Ключевые показатели */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-24">
                        {[
                            { val: "12+", lab: "Лет на рынке" },
                            { val: "500+", lab: "Крупных проектов" },
                            { val: "45", lab: "Брендов-партнеров" },
                            { val: "24/7", lab: "Поддержка" },
                        ].map((stat, i) => (
                            <div
                                key={i}
                                className="p-6 bg-white border border-gray-100 rounded-2xl text-center shadow-sm hover:shadow-md transition-shadow"
                            >
                                <div className="text-3xl font-black text-blue-600 mb-1">
                                    {stat.val}
                                </div>
                                <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                                    {stat.lab}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Секция сертификатов (на основе твоих данных) */}
                    <section className="mb-20">
                        <div className="flex items-end justify-between mb-10">
                            <div>
                                <h2 className="text-3xl font-bold text-[#0a192f] uppercase tracking-tight">
                                    Лицензии и сертификаты
                                </h2>
                                <div className="w-20 h-1.5 bg-blue-600 mt-4" />
                            </div>
                            <div className="hidden md:block text-sm text-gray-400 font-medium italic">
                                Документация обновлена: {new Date().toLocaleDateString()}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-3">
                            {certificates.map((doc, i) => (
                                <div
                                    key={i}
                                    className="group flex flex-col md:flex-row md:items-center justify-between p-5 bg-white border border-gray-100 rounded-xl hover:border-blue-300 hover:shadow-lg transition-all cursor-pointer"
                                >
                                    <div className="flex items-start gap-5">
                                        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                            <FileText size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-[#0a192f] group-hover:text-blue-600 transition-colors leading-tight mb-1">
                                                {doc.title}
                                            </h4>
                                            {doc.note && (
                                                <span className="text-[10px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-bold uppercase mb-2 inline-block">
                                                    {doc.note}
                                                </span>
                                            )}
                                            <div className="flex flex-wrap gap-4 text-[11px] text-gray-400 font-bold uppercase tracking-wider">
                                                <span className="flex items-center gap-1">
                                                    <HardHat size={12} /> {doc.type}
                                                </span>
                                                <span>{doc.size}</span>
                                                <span>Дата: {doc.date}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <button className="mt-4 md:mt-0 flex items-center justify-center gap-2 bg-gray-50 group-hover:bg-blue-600 group-hover:text-white text-gray-600 px-6 py-3 rounded-lg font-bold text-xs transition-all border border-transparent">
                                        СКАЧАТЬ <Download size={16} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Блок: Почему выбирают нас */}
                    <section className="p-12 bg-gray-50 rounded-3xl border border-gray-100">
                        <h2 className="text-2xl font-bold text-[#0a192f] mb-10 text-center uppercase">
                            Принципы нашей работы
                        </h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                {
                                    t: "Прямые поставки",
                                    d: "Работаем без посредников с заводами Европы и СНГ.",
                                },
                                {
                                    t: "Технический аудит",
                                    d: "Помогаем подобрать оборудование под ТЗ любой сложности.",
                                },
                                {
                                    t: "Логистика",
                                    d: "Собственная служба доставки и таможенной очистки в Ташкенте.",
                                },
                            ].map((item, i) => (
                                <div key={i} className="space-y-3">
                                    <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                                        {i + 1}
                                    </div>
                                    <h4 className="font-bold text-[#0a192f]">{item.t}</h4>
                                    <p className="text-sm text-gray-500 leading-relaxed">
                                        {item.d}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

const ProductsPage = ({ activeCategory, setActiveCategory, filteredProducts, navigate }) => (
    <div className="pt-32 pb-24 animate-in fade-in duration-500">
        <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                <div>
                    <h1 className="text-4xl font-bold text-[#0a192f] mb-2 uppercase">
                        Продукция и решения
                    </h1>
                    <p className="text-gray-500 uppercase tracking-widest text-sm">
                        Комплексные поставки оборудования
                    </p>
                </div>
                <div className="flex bg-gray-100 p-1 rounded-lg">
                    {["all", "cable", "automation", "ventilation", "light"].map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-4 py-2 rounded-md text-sm font-bold transition-all ${
                                activeCategory === cat
                                    ? "bg-white text-blue-600 shadow-sm"
                                    : "text-gray-500 hover:text-gray-800"
                            }`}
                        >
                            {cat === "all"
                                ? "Все"
                                : cat === "cable"
                                ? "Кабель"
                                : cat === "automation"
                                ? "КИПиА"
                                : cat === "ventilation"
                                ? "Вентиляция"
                                : "Свет"}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                    <div
                        key={product.id}
                        className="bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-xl transition-all group"
                    >
                        <div className="h-48 bg-gray-50 flex items-center justify-center p-8 relative">
                            <PackageCheck
                                size={64}
                                className="text-gray-200 group-hover:text-blue-100 transition-colors"
                            />
                            {product.stock && (
                                <span className="absolute top-4 left-4 bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
                                    В наличии
                                </span>
                            )}
                        </div>
                        <div className="p-6">
                            <span className="text-blue-600 text-[10px] font-bold uppercase tracking-widest mb-2 block">
                                {product.art}
                            </span>
                            <h3 className="font-bold text-[#0a192f] mb-2 group-hover:text-blue-600 transition-colors">
                                {product.title}
                            </h3>
                            <p className="text-gray-500 text-sm mb-6">{product.specs}</p>
                            <button
                                onClick={() => navigate("contacts")}
                                className="w-full py-3 border border-gray-200 rounded-lg text-sm font-bold text-[#0a192f] hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all"
                            >
                                Запросить цену
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

const IndustriesPage = ({ navigate }) => (
    <div className="pt-32 pb-24 animate-in slide-in-from-bottom-10 duration-500">
        <div className="container mx-auto px-6">
            <div className="text-center mb-16">
                <h1 className="text-5xl font-bold text-[#0a192f] mb-4 uppercase">
                    Отраслевая экспертиза
                </h1>
                <p className="text-gray-500 max-w-2xl mx-auto">
                    Мы понимаем специфику каждого сектора и предлагаем оборудование, отвечающее
                    международным стандартам безопасности.
                </p>
            </div>

            <div className="space-y-24">
                {industriesData.map((ind, i) => (
                    <div
                        key={ind.id}
                        className={`flex flex-col ${
                            i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                        } gap-12 items-center`}
                    >
                        <div className="flex-1">
                            <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-200">
                                {ind.icon}
                            </div>
                            <h2 className="text-4xl font-bold text-[#0a192f] mb-6">{ind.title}</h2>
                            <p className="text-gray-600 text-lg mb-8 leading-relaxed">{ind.desc}</p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {ind.supply.map((item, idx) => (
                                    <div
                                        key={idx}
                                        className="flex items-center gap-3 text-gray-700 font-medium"
                                    >
                                        <CheckCircle2 size={18} className="text-blue-600" />
                                        {item}
                                    </div>
                                ))}
                            </div>
                            <button
                                onClick={() => navigate("contacts")}
                                className="mt-10 bg-[#0a192f] text-white px-8 py-4 rounded-lg font-bold flex items-center gap-2 hover:bg-blue-600 transition-all"
                            >
                                Обсудить проект <ArrowRight size={20} />
                            </button>
                        </div>
                        <div className="flex-1 w-full h-[400px] rounded-3xl overflow-hidden shadow-2xl">
                            <img
                                src={ind.image}
                                alt={ind.title}
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

const KnowledgeBasePage = () => (
    <div className="pt-32 pb-24 animate-in slide-in-from-bottom-10 duration-500">
        <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-bold text-[#0a192f] mb-6 uppercase">
                        База знаний
                    </h1>
                    <p className="text-gray-600 text-lg">
                        Техническая документация, каталоги и обучающие материалы для инженеров.
                    </p>
                </div>

                <div className="grid gap-6">
                    {[
                        { title: "Каталог силовых кабелей 2024", size: "12.4 MB", type: "PDF" },
                        {
                            title: "Инструкция по монтажу муфт взрывозащищенных",
                            size: "4.8 MB",
                            type: "PDF",
                        },
                        {
                            title: "Сертификаты соответствия EKS 2023-2025",
                            size: "25.1 MB",
                            type: "ZIP",
                        },
                        {
                            title: "Таблица подбора вентиляционного оборудования",
                            size: "1.2 MB",
                            type: "XLSX",
                        },
                    ].map((file, i) => (
                        <div
                            key={i}
                            className="flex items-center justify-between p-6 bg-white border rounded-xl hover:shadow-md transition-all group cursor-pointer"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center text-gray-400 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                                    <BookOpen />
                                </div>
                                <div>
                                    <h4 className="font-bold text-[#0a192f]">{file.title}</h4>
                                    <span className="text-xs text-gray-400 font-bold uppercase">
                                        {file.type} • {file.size}
                                    </span>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-blue-600 font-bold text-sm uppercase">
                                Скачать <ChevronRight size={18} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
);

const ContactPage = () => (
    <div className="pt-32 pb-24 animate-in slide-in-from-bottom-10 duration-500">
        <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-20">
                <div>
                    <h1 className="text-5xl font-bold text-[#0a192f] mb-8 uppercase tracking-tight">
                        Контакты
                    </h1>
                    <p className="text-gray-600 text-lg mb-12">
                        Наш головной офис в Ташкенте открыт для партнеров и заказчиков по будням с
                        9:00 до 18:00.
                    </p>

                    <div className="space-y-8">
                        <div className="flex gap-6">
                            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 shrink-0">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-lg text-[#0a192f]">Адрес офиса</h4>
                                <p className="text-gray-600">
                                    г. Ташкент, Мирабадский р-н, ул. Инженерная, 42
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-6">
                            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 shrink-0">
                                <Phone size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-lg text-[#0a192f]">
                                    Телефон отдела продаж
                                </h4>
                                <p className="text-gray-600">+998 (71) 234-56-78</p>
                            </div>
                        </div>
                        <div className="flex gap-6">
                            <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 shrink-0">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-lg text-[#0a192f]">
                                    Email для запросов
                                </h4>
                                <p className="text-gray-600">info@eks.uz</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-[#0a192f] p-10 rounded-2xl shadow-2xl text-white">
                    <h3 className="text-2xl font-bold mb-6">Запрос на КП</h3>
                    <form className="space-y-6">
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">
                                Компания
                            </label>
                            <input
                                type="text"
                                className="w-full bg-white/5 border border-white/10 rounded-lg p-4 focus:border-blue-500 outline-none transition-all"
                                placeholder="Название организации"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">
                                    Телефон
                                </label>
                                <input
                                    type="tel"
                                    className="w-full bg-white/5 border border-white/10 rounded-lg p-4 focus:border-blue-500 outline-none transition-all"
                                    placeholder="+998"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    className="w-full bg-white/5 border border-white/10 rounded-lg p-4 focus:border-blue-500 outline-none transition-all"
                                    placeholder="name@email.com"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">
                                Сообщение
                            </label>
                            <textarea
                                className="w-full bg-white/5 border border-white/10 rounded-lg p-4 h-32 focus:border-blue-500 outline-none transition-all"
                                placeholder="Опишите ваши требования к оборудованию..."
                            ></textarea>
                        </div>
                        <button
                            type="button"
                            className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-lg font-bold text-lg transition-all shadow-xl shadow-blue-600/20"
                        >
                            Отправить запрос
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>
);

const App = () => {
    const [currentPage, setCurrentPage] = useState("home");
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeCategory, setActiveCategory] = useState("all");
    const [showAll, setShowAll] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navigate = (page) => {
        setCurrentPage(page);
        setIsMenuOpen(false);
        window.scrollTo(0, 0);
    };

    const filteredProducts = useMemo(() => {
        if (activeCategory === "all") return productsData;
        return productsData.filter((p) => p.category === activeCategory);
    }, [activeCategory]);

    const allCategories = [
        {
            title: "Железнодорожная продукция",
            icon: <TrainFront />,
            desc: "Комплектующие для подвижного состава и путевое оборудование.",
        },
        {
            title: "Электростанции",
            icon: <Zap />,
            desc: "Дизельные, газопоршневые и стационарные источники энергии.",
        },
        {
            title: "Резинотехнические изделия",
            icon: <Dna />,
            desc: "Промышленные рукава, ленты и уплотнительные элементы.",
        },
        {
            title: "Деревянные столбы и шпалы",
            icon: <Logs />,
            desc: "Пропитанные опоры ЛЭП и шпальная продукция высокого качества.",
        },
        {
            title: "Приборы для вибродиагностики",
            icon: <Activity />,
            desc: "Системы мониторинга состояния и виброналадки оборудования.",
        },
        {
            title: "Грузоподъемное оборудование",
            icon: <Construction />,
            desc: "Тельферы, краны и механизмы для складских и цеховых работ.",
        },
    ];

    const displayedCategories = showAll ? allCategories : allCategories.slice(0, 6);

    return (
        <div className="min-h-screen bg-gray-50 font-sans text-[#0a192f]">
            <Header
                currentPage={currentPage}
                scrolled={scrolled}
                navigate={navigate}
                isMenuOpen={isMenuOpen}
                setIsMenuOpen={setIsMenuOpen}
            />
            <main>
                {currentPage === "home" && (
                    <HomePage
                        navigate={navigate}
                        displayedCategories={displayedCategories}
                        showAll={showAll}
                        setShowAll={setShowAll}
                    />
                )}
                {currentPage === "about" && <AboutPage />}
                {currentPage === "products" && (
                    <ProductsPage
                        activeCategory={activeCategory}
                        setActiveCategory={setActiveCategory}
                        filteredProducts={filteredProducts}
                        navigate={navigate}
                    />
                )}
                {currentPage === "industries" && <IndustriesPage navigate={navigate} />}
                {currentPage === "knowledge" && <KnowledgeBasePage />}
                {currentPage === "contacts" && <ContactPage />}
            </main>
            <Footer navigate={navigate} />
        </div>
    );
};

export default App;
