import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useInView,
} from "motion/react";
import {
  Sparkles,
  Shield,
  Clock,
  ChevronRight,
  Star,
  MapPin,
  Phone,
  Instagram,
  Facebook,
  Twitter,
  Menu,
  X,
  ArrowRight,
  Zap,
  Target,
  Flame,
  Waves,
  Award,
  Users,
  CheckCircle2,
  Disc,
  Mail,
  MessageSquare,
  Send,
} from "lucide-react";
import chatLogo from "./assets/logoo.png";
import evidence1 from "./assets/BMW.webp";
import evidence2 from "./assets/lambo.webp";
import evidence3 from "./assets/PORSHE.webp";
import evidence4 from "./assets/rolls.webp";

// --- Translations ---

const translations = {
  de: {
    hero: {
      title1: "F1RST",
      title2: "WASH",
      tagline: "PREMIUM-PFLEGE FÜR AUSSERGEWÖHNLICHE FAHRZEUGE.",
      subTagline: "BERLINS EXKLUSIVE DETAILING-SPEZIALISTEN.",
      cta: "JETZT REINIGEN",
    },
    blueprint: {
      title: "DER BLAUPAUSE",
      subtitle: "Interaktive detaillierte Fahrzeuganalyse",
      annotations: {
        model: "Modell",
        status: "Status",
        analysis: "ANALYSE",
        loc: "Standort",
      },
      parts: [
        {
          title: "KERAMIK-PANZERUNG",
          label: "Exterieur",
          desc: "9H-Härtebeschichtung, die Wasser, Schmutz und chemische Verunreinigungen abweist. Schützt den Originallack.",
          data: "9H HÄRTE",
        },
        {
          title: "HYDRO-GLAS",
          label: "Windschutzscheibe",
          desc: "Fortschrittliche hydrophobe Behandlung für kristallklare Sicht bei Tropenstürmen. Wasser perlt sofort ab.",
          data: "65KM/H ABPERLEN",
        },
        {
          title: "FELGEN-RENAISSANCE",
          label: "Felgen",
          desc: "Säurefreie Dekontamination und Hochtemperatur-Schutzversiegelung für Felgen. Entfernt Bremsstaub.",
          data: "ENT-EISENT",
        },
        {
          title: "INNENRAUM-REINIGUNG",
          label: "Kabine",
          desc: "Tiefendampfreinigung und Ozonbehandlung, um alle Spuren zu beseitigen. Inklusive Lederpflege.",
          data: "O3 GEREINIGT",
        },
      ],
      efficiency: "Effizienz-Status",
      optimal: "Optimal",
    },
    evidence: {
      title1: "DIE",
      title2: "BEWEISE",
      desc: "Wir bieten mehr als nur eine Autowäsche. Wir restaurieren Ihr Fahrzeug in seinen makellosen Originalzustand.",
      features: [
        "Lack- & Schmutzentfernung",
        "Dellen-Instandsetzung",
        "Schutzbeschichtung",
      ],
      label1: "Das Lenkrad-Split",
      label2: "Die Syndikat-Restaurierung",
      dirty: "SCHMUTZIG",
      clean: "SAUBER",
    },
    testimonials: {
      title: "STIMMEN DER STRASSE",
      rumors: [
        {
          name: "Lucia",
          text: "Die Keramikbeschichtung ist wahnsinnig. Regen perlt einfach ab. Beste Reinigung der Stadt.",
          role: "Profifahrerin",
        },
        {
          name: "Jason",
          text: "Sie haben Flecken entfernt, die ich für permanent hielt. Der Innenraum riecht wie neu.",
          role: "Unternehmer",
        },
        {
          name: "Tommy V.",
          text: "Die kontaktlose Wäsche ist wirklich kontaktlos. Keine Kratzer, nur Spiegelglanz.",
          role: "Legende im Ruhestand",
        },
        {
          name: "Mercedes",
          text: "Der Lack meines Cheetahs sieht tiefer aus als am ersten Tag. Magisches Wachs.",
          role: "Socialite",
        },
        {
          name: "Phil Cassidy",
          text: "Hochdruckreinigung, die wirklich funktioniert. Monate an Dreck in Minuten weg.",
          role: "Waffenhändler",
        },
      ],
    },
    map: {
      satellite: "Satelliten-Tracking",
      gps: "GPS-SIGNAL: ERFASST",
      storeIntel: "Standort-Informationen",
      locationLabel: "Standort",
      hoursLabel: "Betriebszeiten",
      directions: "Anfahrt planen",
      status: "Status: Aktiv",
      heartOf: "Im Herzen von",
      addressLabel: "Adresse",
      contactLabel: "Kontakt",
      monSat: "Mo - Sa: 10:00 - 21:00",
      sunday: "Sonntag: Geschlossen",
    },
    footer: {
      tagline:
        "Berlins erstklassiger Detailing-Service. Wir sorgen für makellosen Glanz und langanhaltenden Schutz für Ihr Fahrzeug.",
      intel: "DIE INFOS",
      safehouse: "DAS VERSTECK",
      crew: "Die Crew",
      strip: "Der Strip",
      contact: "Kontakt",
    },
    cta: {
      title1: "ERLEBEN SIE",
      title2: "PERFEKTION",
      button: "JETZT REINIGEN",
    },
    chatbot: {
      title: "KI-ASSISTENT",
      placeholder: "Fragen Sie uns etwas...",
      welcome:
        "Hallo! Wie kann ich Ihnen heute bei Ihrer Fahrzeugpflege helfen?",
      error:
        "Entschuldigung, ich habe gerade technische Probleme. Bitte versuchen Sie es später erneut.",
    },
  },
  en: {
    hero: {
      title1: "F1RST",
      title2: "WASH",
      tagline: "PREMIUM CARE FOR EXTRAORDINARY VEHICLES.",
      subTagline: "BERLIN'S EXCLUSIVE DETAILING SPECIALISTS.",
      cta: "GET CLEANED",
    },
    blueprint: {
      title: "THE BLUEPRINT",
      subtitle: "Interactive Detailed Vehicle Analysis",
      annotations: {
        model: "Model",
        status: "Status",
        analysis: "ANALYSIS",
        loc: "Loc",
      },
      parts: [
        {
          title: "CERAMIC ARMOR",
          label: "Exterior",
          desc: "9H hardness coating that repels water, dirt, and chemical contaminants. Creates a sacrificial layer that protects your factory finish.",
          data: "9H HARDNESS",
        },
        {
          title: "HYDRO-GLASS",
          label: "Windshield",
          desc: "Advanced hydrophobic treatment for crystal clear vision in tropical storms. Water beads off instantly at speeds above 40mph.",
          data: "40MPH BEAD",
        },
        {
          title: "ALLOY REVIVAL",
          label: "Wheels",
          desc: "Acid-free decontamination and high-temp protective sealant for rims. Removes brake dust and prevents future buildup.",
          data: "DE-IRONED",
        },
        {
          title: "INTERIOR PURGE",
          label: "Cabin",
          desc: "Deep steam cleaning and ozone treatment to eliminate all traces of the job. Leather conditioning and UV protection included.",
          data: "O3 PURIFIED",
        },
      ],
      efficiency: "Efficiency Status",
      optimal: "Optimal",
    },
    evidence: {
      title1: "THE",
      title2: "EVIDENCE",
      desc: "We provide more than just a car wash. We restore your vehicle to its pristine original condition.",
      features: ["Paint & Grime Removal", "Dent Repair", "Protective Coating"],
      label1: "The Steering Wheel Split",
      label2: "The Syndicate Restoration",
      dirty: "DIRTY",
      clean: "CLEAN",
    },
    testimonials: {
      title: "WORD ON THE STREET",
      rumors: [
        {
          name: "Lucia",
          text: "The ceramic coating is insane. Rain just slides off like it's scared of the paint. Best detail in the city.",
          role: "Professional Driver",
        },
        {
          name: "Jason",
          text: "They got out stains I thought were permanent. The interior smells like a new car showroom again.",
          role: "Entrepreneur",
        },
        {
          name: "Tommy V.",
          text: "The touchless wash is actually touchless. No swirls, no scratches, just a mirror finish.",
          role: "Retired Legend",
        },
        {
          name: "Mercedes",
          text: "My Cheetah's paint looks deeper than the day I bought it. The wax they use is pure magic.",
          role: "Socialite",
        },
        {
          name: "Phil Cassidy",
          text: "High-pressure cleaning that actually works. They blasted away months of grime in minutes.",
          role: "Arms Dealer",
        },
      ],
    },
    map: {
      satellite: "Satellite Tracking",
      gps: "GPS SIGNAL: ACQUIRED",
      storeIntel: "Store Intelligence",
      locationLabel: "Location",
      hoursLabel: "Operational Hours",
      directions: "Get Directions",
      status: "Status: Active",
      heartOf: "In the heart of",
      addressLabel: "Address",
      contactLabel: "Contact",
      monSat: "Mon - Sat: 10AM - 9PM",
      sunday: "Sunday: Closed",
    },
    footer: {
      tagline:
        "Berlin's premier detailing service. We ensure flawless shine and long-lasting protection for your vehicle.",
      intel: "THE INTEL",
      safehouse: "THE SAFE HOUSE",
      crew: "The Crew",
      strip: "The Strip",
      contact: "Contact",
    },
    cta: {
      title1: "EXPERIENCE",
      title2: "PERFECTION",
      button: "CLEAN NOW",
    },
    chatbot: {
      title: "AI ASSISTANT",
      placeholder: "Ask us anything...",
      welcome: "Hello! How can I help you with your vehicle care today?",
      error:
        "Sorry, I'm having some trouble right now. Please try again later.",
    },
  },
};

// --- Components ---

const Navbar = ({
  lang,
  setLang,
}: {
  lang: "de" | "en";
  setLang: (l: "de" | "en") => void;
}) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-black/95 py-3 border-b-2 border-vice-pink shadow-[0_0_20px_rgba(255,45,85,0.5)]" : "bg-transparent py-6 md:py-8"}`}
    >
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 flex justify-end items-center gap-6">
        <button
          onClick={() => setLang(lang === "de" ? "en" : "de")}
          className="px-4 py-1.5 border border-white/20 text-white font-mono text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all skew-x-[-12deg]"
        >
          <span className="inline-block skew-x-[12deg]">
            {lang === "de" ? "EN" : "DE"}
          </span>
        </button>
        {/* Navigation content removed */}
      </div>
    </nav>
  );
};

const Hero = ({ t }: { t: typeof translations.de }) => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const rotate = useTransform(scrollY, [0, 500], [0, 10]);

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-black perspective-1000">
      <div className="scanline" />

      {/* Floating Neon Elements */}
      <motion.div
        style={{ y: useTransform(scrollY, [0, 1000], [0, -200]) }}
        animate={{
          rotate: [0, 360],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/4 right-1/4 w-32 h-32 border-4 border-vice-pink/30 rounded-full blur-xl z-10"
      />
      <motion.div
        style={{ y: useTransform(scrollY, [0, 1000], [0, 200]) }}
        animate={{
          rotate: [0, -360],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-1/4 left-1/4 w-48 h-48 border-4 border-vice-cyan/20 rounded-full blur-2xl z-10"
      />

      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?auto=format&fit=crop&q=80&w=1920"
          alt="Vice City Sunset"
          className="w-full h-full object-cover opacity-60 scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-8 w-full flex-grow flex flex-col justify-center py-20 md:py-32">
        <motion.div
          initial={{ opacity: 0, x: -100, rotateY: 30 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-left"
        >
          <h1 className="text-5xl sm:text-7xl md:text-[10vw] font-display leading-[0.9] mb-6 md:mb-8 gta-text-shadow slam-in">
            <span className="glitch-text" data-text={t.hero.title1}>
              {t.hero.title1}
            </span>{" "}
            <br />
            <span
              className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 glitch-text"
              data-text={t.hero.title2}
            >
              {t.hero.title2}
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, z: -50 }}
            animate={{ opacity: 1, z: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-lg sm:text-xl md:text-3xl font-gta text-gray-300 max-w-3xl mb-8 md:mb-12 tracking-wide leading-tight uppercase"
          >
            {t.hero.tagline} <br />
            <span className="text-vice-pink drop-shadow-[0_0_8px_rgba(255,45,85,0.5)]">
              {t.hero.subTagline}
            </span>
          </motion.p>

          <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
            <button className="group relative px-6 md:px-8 py-3 md:py-4 bg-vice-pink text-white font-black text-lg md:text-xl skew-x-[-12deg] hover:bg-white hover:text-black transition-all overflow-hidden shadow-[0_0_30px_rgba(255,45,85,0.4)]">
              <span className="relative z-10 inline-block skew-x-[12deg]">
                {t.hero.cta}
              </span>
              <div className="absolute inset-0 bg-white translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Moving Sponsors Marquee */}
      <div className="relative z-20 w-full overflow-hidden bg-black/40 backdrop-blur-sm py-4 border-y border-white/5 mb-8 md:mb-12">
        <div className="marquee-container">
          <div className="marquee-track flex items-center gap-12 md:gap-24">
            {[
              "SUNSHINE AUTOS",
              "PAY 'N' SPRAY",
              "KAUFMAN CABS",
              "BENNY'S MOTOR WORKS",
              "LOS SANTOS CUSTOMS",
              "TRANSFENDER",
              "WHEEL ARCH ANGELS",
              "FASTEST AUTO",
              "BJ'S USED CARS",
              "CAPITAL AUTOS",
              "LITTLE HAITI CARS",
              "VICE CITY SPEEDWAY",
            ].map((sponsor, i) => (
              <div
                key={i}
                className="flex items-center gap-4 text-white/40 font-gta text-2xl md:text-4xl tracking-[0.2em] whitespace-nowrap hover:text-vice-pink transition-colors cursor-default"
              >
                <span className="text-vice-pink">★</span> {sponsor}
              </div>
            ))}
            {/* Duplicate for seamless loop */}
            {[
              "SUNSHINE AUTOS",
              "PAY 'N' SPRAY",
              "KAUFMAN CABS",
              "BENNY'S MOTOR WORKS",
              "LOS SANTOS CUSTOMS",
              "TRANSFENDER",
              "WHEEL ARCH ANGELS",
              "FASTEST AUTO",
              "BJ'S USED CARS",
              "CAPITAL AUTOS",
              "LITTLE HAITI CARS",
              "VICE CITY SPEEDWAY",
            ].map((sponsor, i) => (
              <div
                key={`dup-${i}`}
                className="flex items-center gap-4 text-white/40 font-gta text-2xl md:text-4xl tracking-[0.2em] whitespace-nowrap hover:text-vice-pink transition-colors cursor-default"
              >
                <span className="text-vice-pink">★</span> {sponsor}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const SyndicateBlueprint = ({ t }: { t: typeof translations.de }) => {
  const [selectedPart, setSelectedPart] = useState(0);

  const parts = [
    {
      title: t.blueprint.parts[0].title,
      label: t.blueprint.parts[0].label,
      desc: t.blueprint.parts[0].desc,
      icon: <Shield size={16} />,
      x: "50%",
      y: "12%",
      data: t.blueprint.parts[0].data,
      color: "text-vice-cyan",
      glow: "shadow-[0_0_20px_#00F2FF]",
    },
    {
      title: t.blueprint.parts[1].title,
      label: t.blueprint.parts[1].label,
      desc: t.blueprint.parts[1].desc,
      icon: <Waves size={16} />,
      x: "50%",
      y: "35%",
      data: t.blueprint.parts[1].data,
      color: "text-blue-400",
      glow: "shadow-[0_0_20px_#60A5FA]",
    },
    {
      title: t.blueprint.parts[2].title,
      label: t.blueprint.parts[2].label,
      desc: t.blueprint.parts[2].desc,
      icon: <Disc size={16} />,
      x: "12%",
      y: "70%",
      data: t.blueprint.parts[2].data,
      color: "text-vice-pink",
      glow: "shadow-[0_0_20px_#FF2D55]",
    },
    {
      title: t.blueprint.parts[3].title,
      label: t.blueprint.parts[3].label,
      desc: t.blueprint.parts[3].desc,
      icon: <Zap size={16} />,
      x: "50%",
      y: "58%",
      data: t.blueprint.parts[3].data,
      color: "text-yellow-400",
      glow: "shadow-[0_0_20px_#FACC15]",
    },
  ];

  return (
    <section className="py-24 bg-zinc-950 relative overflow-hidden border-y border-white/5 will-change-transform">
      <div
        className="absolute inset-0 opacity-5 pointer-events-none will-change-transform"
        style={{
          backgroundImage: "radial-gradient(#FF2D55 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-8xl font-display italic uppercase tracking-tighter text-white mb-4 gta-text-shadow">
              {t.blueprint.title.split(" ")[0]}{" "}
              <span className="text-vice-pink">
                {t.blueprint.title.split(" ")[1]}
              </span>
            </h2>
            <p className="text-vice-cyan font-mono text-xs md:text-sm uppercase tracking-[0.4em]">
              {t.blueprint.subtitle}
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Graphic Side */}
          <div className="relative aspect-[1/2] max-w-[220px] md:max-w-[300px] mx-auto w-full group">
            {/* HUD Elements */}
            <div className="absolute -top-10 -left-10 w-32 h-32 border-t border-l border-vice-cyan/20 pointer-events-none" />
            <div className="absolute -bottom-10 -right-10 w-32 h-32 border-b border-r border-vice-pink/20 pointer-events-none" />

            {/* Scanning Line */}
            <motion.div
              className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-vice-cyan to-transparent z-10 opacity-50"
              animate={{ top: ["0%", "100%", "0%"] }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />

            {/* Stylized Car SVG - Top View (non-interactive so overlay receives clicks) */}
            <svg
              viewBox="0 0 200 400"
              className="w-full h-full opacity-80 fill-none stroke-vice-cyan stroke-[0.75] pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="carGradient"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#00F2FF" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#FF2D55" stopOpacity="0.1" />
                </linearGradient>
              </defs>

              {/* Main Body Silhouette - Aggressive Sports Car */}
              <path
                d="M100,10 
                        C125,10 145,20 155,45 
                        L165,80 
                        L175,120 
                        L185,180 
                        L185,260 
                        L175,320 
                        L165,360 
                        C155,385 130,395 100,395 
                        C70,395 45,385 35,360 
                        L25,320 
                        L15,260 
                        L15,180 
                        L25,120 
                        L35,80 
                        L45,45 
                        C55,20 75,10 100,10 Z"
                fill="url(#carGradient)"
                className={`transition-all duration-700 ${selectedPart === 0 ? "stroke-vice-pink stroke-[1.5]" : "group-hover:stroke-vice-pink"}`}
              />

              {/* Side Intakes */}
              <path
                d="M15,200 L30,210 L30,250 L15,260"
                className="opacity-40"
              />
              <path
                d="M185,200 L170,210 L170,250 L185,260"
                className="opacity-40"
              />

              {/* Hood Lines & Vents */}
              <path d="M70,50 Q100,40 130,50" className="opacity-30" />
              <path
                d="M80,65 L120,65 M85,75 L115,75"
                className={`transition-all duration-500 ${selectedPart === 0 ? "stroke-vice-pink opacity-100" : "opacity-40"}`}
              />

              {/* Part 0: Exterior Dot Marker - Hood */}
              <circle
                cx="100"
                cy="50"
                r="3"
                className={`transition-all duration-500 ${selectedPart === 0 ? "fill-vice-cyan stroke-vice-cyan stroke-[1.5]" : "fill-vice-cyan/60 stroke-vice-cyan/40"}`}
              >
                <animate
                  attributeName="r"
                  values="3;5;3"
                  dur="2s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="1;0.5;1"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </circle>

              {/* Headlights */}
              <path
                d="M45,45 L60,35 L65,55 Z"
                className="fill-vice-cyan/20 opacity-60"
              />
              <path
                d="M155,45 L140,35 L135,55 Z"
                className="fill-vice-cyan/20 opacity-60"
              />

              {/* Windshield */}
              <path
                d="M50,110 C80,90 120,90 150,110 L140,180 C100,170 100,170 60,180 Z"
                className={`transition-all duration-500 ${selectedPart === 1 ? "stroke-blue-400 stroke-[1.5]" : "stroke-vice-cyan"}`}
              />

              {/* Part 1: Windshield Dot Marker */}
              <circle
                cx="100"
                cy="145"
                r="3"
                className={`transition-all duration-500 ${selectedPart === 1 ? "fill-blue-400 stroke-blue-400 stroke-[1.5]" : "fill-blue-400/60 stroke-blue-400/40"}`}
              >
                <animate
                  attributeName="r"
                  values="3;5;3"
                  dur="2s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="1;0.5;1"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </circle>

              {/* Cockpit / Interior Details */}
              <g
                className={`transition-all duration-500 ${selectedPart === 3 ? "opacity-100" : "opacity-20"}`}
              >
                <rect
                  x="65"
                  y="200"
                  width="25"
                  height="40"
                  rx="4"
                  className="stroke-yellow-400/50"
                />
                <rect
                  x="110"
                  y="200"
                  width="25"
                  height="40"
                  rx="4"
                  className="stroke-yellow-400/50"
                />
                <circle
                  cx="77"
                  cy="155"
                  r="8"
                  className="stroke-yellow-400/50"
                />
                <rect
                  x="95"
                  y="190"
                  width="10"
                  height="60"
                  className="stroke-yellow-400/30"
                />
              </g>

              {/* Part 3: Interior Dot Marker - Cabin */}
              <circle
                cx="100"
                cy="225"
                r="3"
                className={`transition-all duration-500 ${selectedPart === 3 ? "fill-yellow-400 stroke-yellow-400 stroke-[1.5]" : "fill-yellow-400/60 stroke-yellow-400/40"}`}
              >
                <animate
                  attributeName="r"
                  values="3;5;3"
                  dur="2s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="1;0.5;1"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </circle>

              {/* Roof Line */}
              <path
                d="M60,180 L140,180 L130,270 L70,270 Z"
                className={`transition-all duration-500 ${selectedPart === 3 ? "stroke-yellow-400 stroke-[1.5] opacity-100" : "opacity-30 stroke-vice-pink"}`}
              />

              {/* Rear Window */}
              <path
                d="M70,270 C100,285 100,285 130,270 L125,320 C100,335 100,335 75,320 Z"
                className={`transition-all duration-500 ${selectedPart === 3 ? "stroke-yellow-400 opacity-100" : "opacity-60"}`}
              />

              {/* Rear Spoiler & Diffuser */}
              <path
                d="M25,355 L175,355"
                className="stroke-vice-pink opacity-50 stroke-[2]"
              />
              <path
                d="M80,395 L80,375 M100,395 L100,375 M120,395 L120,375"
                className="stroke-vice-pink opacity-40"
              />

              {/* Side Mirrors */}
              <path
                d="M35,130 L15,135 M165,130 L185,135"
                className="opacity-40"
              />

              {/* Center Line */}
              <line
                x1="100"
                y1="10"
                x2="100"
                y2="395"
                className="stroke-vice-pink/10 stroke-[0.2]"
              />

              {/* Wheel Arches/Tires - Visual only (clicks handled by overlay) */}
              <g
                className={`transition-all duration-500 ${selectedPart === 2 ? "stroke-vice-pink stroke-[1.5]" : "stroke-vice-cyan/30"}`}
              >
                <rect
                  x="18"
                  y="75"
                  width="14"
                  height="45"
                  rx="3"
                  className={
                    selectedPart === 2 ? "fill-vice-pink/20" : "fill-none"
                  }
                />
                <rect
                  x="168"
                  y="75"
                  width="14"
                  height="45"
                  rx="3"
                  className={
                    selectedPart === 2 ? "fill-vice-pink/20" : "fill-none"
                  }
                />
                <rect
                  x="18"
                  y="280"
                  width="14"
                  height="50"
                  rx="3"
                  className={
                    selectedPart === 2 ? "fill-vice-pink/20" : "fill-none"
                  }
                />
                <rect
                  x="168"
                  y="280"
                  width="14"
                  height="50"
                  rx="3"
                  className={
                    selectedPart === 2 ? "fill-vice-pink/20" : "fill-none"
                  }
                />

                {/* Part 2: Wheel Dot Markers - one on each wheel */}
                <circle
                  cx="25"
                  cy="97"
                  r="2.5"
                  className={`transition-all duration-500 ${selectedPart === 2 ? "fill-vice-pink stroke-vice-pink stroke-[1.5]" : "fill-vice-pink/60 stroke-vice-pink/40"}`}
                >
                  <animate
                    attributeName="r"
                    values="2.5;4;2.5"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="1;0.5;1"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle
                  cx="175"
                  cy="97"
                  r="2.5"
                  className={`transition-all duration-500 ${selectedPart === 2 ? "fill-vice-pink stroke-vice-pink stroke-[1.5]" : "fill-vice-pink/60 stroke-vice-pink/40"}`}
                >
                  <animate
                    attributeName="r"
                    values="2.5;4;2.5"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="1;0.5;1"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle
                  cx="25"
                  cy="305"
                  r="2.5"
                  className={`transition-all duration-500 ${selectedPart === 2 ? "fill-vice-pink stroke-vice-pink stroke-[1.5]" : "fill-vice-pink/60 stroke-vice-pink/40"}`}
                >
                  <animate
                    attributeName="r"
                    values="2.5;4;2.5"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="1;0.5;1"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle
                  cx="175"
                  cy="305"
                  r="2.5"
                  className={`transition-all duration-500 ${selectedPart === 2 ? "fill-vice-pink stroke-vice-pink stroke-[1.5]" : "fill-vice-pink/60 stroke-vice-pink/40"}`}
                >
                  <animate
                    attributeName="r"
                    values="2.5;4;2.5"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="1;0.5;1"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                </circle>
              </g>

              {/* Blueprint Annotations */}
              <g className="text-[6px] font-mono fill-vice-cyan/40 uppercase tracking-tighter">
                <text x="10" y="30">
                  {t.blueprint.annotations.model}: SYNDICATE-X
                </text>
                <text x="10" y="40">
                  {t.blueprint.annotations.status}:{" "}
                  {t.blueprint.annotations.analysis}
                </text>
                <text x="150" y="30">
                  Ver: 2.0.4
                </text>
                <text x="150" y="40">
                  {t.blueprint.annotations.loc}: MIAMI
                </text>
              </g>

              {/* Leader Lines - SVG viewBox is 0 0 200 400, so convert % to numbers */}
              {parts.map((part, i) => {
                const px = (parseFloat(part.x) / 100) * 200;
                const py = (parseFloat(part.y) / 100) * 400;
                const endX = parseFloat(part.x) > 50 ? 180 : 20;
                return (
                  <motion.path
                    key={`line-${i}`}
                    d={`M${px},${py} L${endX},${py}`}
                    className={`stroke-[0.5] transition-opacity duration-500 ${selectedPart === i ? "opacity-100 stroke-vice-pink" : "opacity-0"}`}
                  />
                );
              })}
            </svg>

            {/* Clickable overlay zones - so every car part is tappable */}
            <div className="absolute inset-0 z-[15]" aria-hidden="true">
              {/* Part 0: Exterior / Hood */}
              <button
                type="button"
                onClick={() => {
                  setSelectedPart(0);
                  document
                    .getElementById("blueprint-info")
                    ?.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
                className="absolute left-[10%] top-0 w-[80%] h-[25%] cursor-pointer opacity-0 hover:opacity-0 focus:opacity-0 focus:outline-none focus:ring-2 focus:ring-vice-pink focus:ring-inset"
                title={parts[0].title}
              />
              {/* Part 1: Windshield */}
              <button
                type="button"
                onClick={() => {
                  setSelectedPart(1);
                  document
                    .getElementById("blueprint-info")
                    ?.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
                className="absolute left-[22%] top-[25%] w-[56%] h-[22%] cursor-pointer opacity-0 hover:opacity-0 focus:opacity-0 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-inset"
                title={parts[1].title}
              />
              {/* Part 2: Wheels - left and right strips */}
              <button
                type="button"
                onClick={() => {
                  setSelectedPart(2);
                  document
                    .getElementById("blueprint-info")
                    ?.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
                className="absolute left-0 top-[15%] w-[22%] h-[70%] cursor-pointer opacity-0 hover:opacity-0 focus:opacity-0 focus:outline-none focus:ring-2 focus:ring-vice-pink focus:ring-inset"
                title={parts[2].title}
              />
              <button
                type="button"
                onClick={() => {
                  setSelectedPart(2);
                  document
                    .getElementById("blueprint-info")
                    ?.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
                className="absolute right-0 top-[15%] w-[22%] h-[70%] cursor-pointer opacity-0 hover:opacity-0 focus:opacity-0 focus:outline-none focus:ring-2 focus:ring-vice-pink focus:ring-inset"
                title={parts[2].title}
              />
              {/* Part 3: Interior / Cabin */}
              <button
                type="button"
                onClick={() => {
                  setSelectedPart(3);
                  document
                    .getElementById("blueprint-info")
                    ?.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
                className="absolute left-[28%] top-[47%] w-[44%] h-[38%] cursor-pointer opacity-0 hover:opacity-0 focus:opacity-0 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-inset"
                title={parts[3].title}
              />
            </div>

            {/* Interactive Nodes - always on top and clickable */}
            {parts.map((part, i) => (
              <div
                key={i}
                style={{ left: part.x, top: part.y }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-[25]"
              >
                <motion.button
                  type="button"
                  onClick={() => {
                    setSelectedPart(i);
                    document
                      .getElementById("blueprint-info")
                      ?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                  className={`relative w-11 h-11 md:w-12 md:h-12 min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center transition-all duration-500
                    ${selectedPart === i ? `bg-zinc-900 border-2 border-white ${part.glow} scale-110` : "bg-zinc-900/90 backdrop-blur-sm border border-white/20 hover:border-white/50"}
                    ${i === 0 ? "border-vice-cyan/50 hover:border-vice-cyan" : ""}
                    ${i === 1 ? "border-blue-400/50 hover:border-blue-400" : ""}
                    ${i === 2 ? "border-vice-pink/50 hover:border-vice-pink" : ""}
                    ${i === 3 ? "border-yellow-400/50 hover:border-yellow-400" : ""}`}
                  whileHover={{ scale: 1.15 }}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.08, duration: 0.3 }}
                  title={part.title}
                >
                  <div
                    className={`${selectedPart === i ? "text-white" : part.color}`}
                  >
                    {part.icon}
                  </div>
                  {selectedPart === i && (
                    <motion.div
                      layoutId="node-glow"
                      className="absolute inset-0 rounded-full border-2 border-white/50"
                      animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                    />
                  )}
                </motion.button>

                {/* Floating Data Label */}
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{
                    opacity: selectedPart === i ? 1 : 0,
                    x: selectedPart === i ? 20 : 10,
                  }}
                  className={`absolute top-1/2 -translate-y-1/2 whitespace-nowrap pointer-events-none
                    ${parseInt(part.x) > 50 ? "left-full" : "right-full mr-10"}`}
                >
                  <span className="text-[10px] font-mono text-vice-cyan bg-black/80 px-2 py-1 border border-vice-cyan/30">
                    {part.data}
                  </span>
                </motion.div>
              </div>
            ))}
          </div>

          {/* Info Side */}
          <div id="blueprint-info" className="flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedPart}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="bg-black/60 backdrop-blur-md border border-white/10 p-8 md:p-12 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-vice-pink/5 blur-3xl -z-10" />
                <div className="absolute -top-1 -left-1 w-16 h-16 border-t border-l border-vice-pink/50" />
                <div className="absolute -bottom-1 -right-1 w-16 h-16 border-b border-r border-vice-cyan/50" />

                <div className="flex items-center gap-6 mb-8">
                  <div className="w-16 h-16 bg-zinc-900 border border-white/10 flex items-center justify-center text-vice-pink">
                    {parts[selectedPart].icon}
                  </div>
                  <div>
                    <div className="text-xs font-mono text-vice-cyan uppercase tracking-[0.3em] mb-2">
                      {parts[selectedPart].label}
                    </div>
                    <h3 className="text-3xl md:text-4xl font-display text-white uppercase tracking-tight">
                      {parts[selectedPart].title}
                    </h3>
                  </div>
                </div>

                <p className="text-gray-400 font-gta text-lg md:text-xl leading-relaxed mb-10">
                  {parts[selectedPart].desc}
                </p>

                <div className="space-y-4">
                  <div className="flex justify-between text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                    <span>{t.blueprint.efficiency}</span>
                    <span className="text-vice-pink">
                      {t.blueprint.optimal}
                    </span>
                  </div>
                  <div className="h-1 w-full bg-zinc-900">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 1.5, ease: "circOut" }}
                      className="h-full bg-gradient-to-r from-vice-pink to-vice-cyan"
                    />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex gap-3 mt-12">
              {parts.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setSelectedPart(i);
                    document
                      .getElementById("blueprint-info")
                      ?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                  className={`h-1.5 transition-all duration-700 rounded-full ${selectedPart === i ? "bg-vice-pink w-16" : "bg-zinc-800 w-8 hover:bg-zinc-700"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const EvidenceGallery = ({ t }: { t: typeof translations.de }) => {
  const examples = [
    { id: 1, image: evidence1 },
    { id: 2, image: evidence2 },
    { id: 3, image: evidence3 },
    { id: 4, image: evidence4 },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-3xl mx-auto px-4">
      {examples.map((example) => (
        <motion.div
          key={example.id}
          className="group max-w-xs mx-auto md:max-w-none w-full"
          initial={{ opacity: 0, rotateY: 45, z: -100 }}
          whileInView={{ opacity: 1, rotateY: 0, z: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="relative aspect-[3/4] overflow-hidden border-4 border-white shadow-[10px_10px_0px_#FF2D55] transition-transform duration-500 group-hover:scale-[1.02] group-hover:rotate-1">
            <img
              src={example.image}
              alt="Evidence"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
};

const Testimonials = ({ t }: { t: typeof translations.de }) => {
  return (
    <section
      id="testimonials"
      className="py-16 md:py-32 bg-zinc-900 border-y-8 border-vice-pink/20 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 mb-12 md:mb-24">
        <h2 className="text-4xl sm:text-6xl md:text-8xl font-display text-center gta-text-shadow">
          {t.testimonials.title}
        </h2>
      </div>

      <div className="marquee-container">
        <div className="marquee-track-slow flex gap-6 md:gap-12 px-4">
          {[...t.testimonials.rumors, ...t.testimonials.rumors].map(
            (rumor, i) => (
              <div
                key={i}
                className="relative w-[260px] sm:w-[400px] md:w-[500px] flex-shrink-0 p-5 md:p-12 bg-black border-t-4 border-vice-pink shadow-[6px_6px_0px_#5856D6] whitespace-normal"
              >
                <div className="absolute -top-3 md:-top-6 -left-3 md:-left-6 text-4xl md:text-8xl font-display text-vice-pink/20">
                  "
                </div>
                <p className="text-sm sm:text-lg md:text-2xl font-gta text-gray-300 mb-4 md:mb-8 italic uppercase tracking-wider leading-snug">
                  {rumor.text}
                </p>
                <div>
                  <div className="text-lg md:text-3xl font-display text-white">
                    {rumor.name}
                  </div>
                </div>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
};

const MapSection = ({ t }: { t: typeof translations.de }) => {
  return (
    <section id="location" className="py-24 bg-black relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 md:px-8 relative z-10">
        {/* Headline: Im Herzen von Berlin */}
        <div className="mb-20 text-center">
          <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white uppercase leading-[0.9] tracking-tighter">
            {t.map.heartOf}
            <br />
            <span className="text-vice-pink">Berlin.</span>
          </h2>
        </div>

        {/* Location Info Section */}
        <div className="max-w-3xl mx-auto md:mx-0 px-4">
          <div className="mb-8 md:mb-8 text-center md:text-left">
            <div className="text-[10px] md:text-xs font-mono text-gray-600 uppercase tracking-[0.4em] mb-2">
              {t.map.locationLabel}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 md:gap-y-6 gap-x-12">
            {/* Address */}
            <div className="flex flex-col md:flex-row items-center md:items-center gap-4 md:gap-6 text-center md:text-left">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-zinc-950 border border-white/5 flex items-center justify-center flex-shrink-0 shadow-2xl">
                <MapPin className="text-white" size={20} md:size={24} />
              </div>
              <div>
                <div className="text-[8px] md:text-[9px] font-mono text-gray-600 uppercase tracking-[0.4em] mb-1 md:mb-2">
                  {t.map.addressLabel}
                </div>
                <p className="text-lg md:text-3xl font-display text-white uppercase tracking-tighter leading-none mb-0.5 md:mb-1">
                  Leipziger Pl. 12
                </p>
                <p className="text-base md:text-2xl font-display text-gray-600 uppercase tracking-tighter leading-none mb-3">
                  10117 Berlin
                </p>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=Mall+of+Berlin+Leipziger+Pl.+12+10117+Berlin+Germany"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[10px] md:text-xs font-mono text-vice-pink uppercase tracking-[0.2em] hover:text-white transition-colors group"
                >
                  {t.map.directions}
                  <ArrowRight
                    size={12}
                    md:size={14}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </a>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="flex flex-col md:flex-row items-center md:items-center gap-4 md:gap-6 text-center md:text-left">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-zinc-950 border border-white/5 flex items-center justify-center flex-shrink-0 shadow-2xl">
                <Clock className="text-white" size={20} md:size={24} />
              </div>
              <div>
                <div className="text-[8px] md:text-[9px] font-mono text-gray-600 uppercase tracking-[0.4em] mb-1 md:mb-2">
                  {t.map.hoursLabel}
                </div>
                <p className="text-lg md:text-3xl font-display text-white uppercase tracking-tighter leading-none mb-0.5 md:mb-1">
                  {t.map.monSat}
                </p>
                <p className="text-base md:text-2xl font-display text-vice-pink uppercase tracking-tighter leading-none">
                  {t.map.sunday}
                </p>
              </div>
            </div>

            {/* Contact */}
            <div className="flex flex-col md:flex-row items-center md:items-center gap-4 md:gap-6 text-center md:text-left">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-zinc-950 border border-white/5 flex items-center justify-center flex-shrink-0 shadow-2xl">
                <Phone className="text-white" size={20} md:size={24} />
              </div>
              <div>
                <div className="text-[8px] md:text-[9px] font-mono text-gray-600 uppercase tracking-[0.4em] mb-1 md:mb-2">
                  {t.map.contactLabel}
                </div>
                <p className="text-lg md:text-3xl font-display text-white uppercase tracking-tighter leading-none mb-0.5 md:mb-1">
                  <a
                    href="tel:01787477771"
                    className="hover:text-vice-pink transition-colors"
                  >
                    01787477771
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = ({ t }: { t: typeof translations.de }) => {
  return (
    <footer className="pt-20 md:pt-32 pb-12 bg-black border-t-8 border-vice-pink">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16 mb-16 md:mb-24">
          <div className="sm:col-span-2">
            {/* Logo removed */}
            <p className="text-xl md:text-2xl font-gta text-gray-500 max-w-md mb-8 md:mb-12 uppercase tracking-widest leading-relaxed">
              {t.footer.tagline}
            </p>
            <div className="flex gap-4 md:gap-6">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-12 h-12 md:w-14 md:h-14 bg-zinc-900 flex items-center justify-center hover:bg-vice-pink transition-all transform hover:scale-110"
                >
                  <Icon size={24} md:size={28} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xl md:text-2xl font-display mb-6 md:mb-8 text-vice-pink">
              {t.footer.intel}
            </h4>
            <ul className="space-y-4 md:space-y-6 text-lg md:text-xl font-gta text-gray-500 uppercase tracking-widest">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  {t.footer.crew}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  {t.footer.strip}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  {t.footer.contact}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl md:text-2xl font-display mb-6 md:mb-8 text-vice-pink">
              {t.footer.safehouse}
            </h4>
            <ul className="space-y-4 md:space-y-6 text-lg md:text-xl font-gta text-gray-500 uppercase tracking-widest">
              <li className="flex items-center gap-4">
                <MapPin size={18} md:size={20} className="text-vice-pink" />{" "}
                Ocean Drive, Vice City
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar removed */}
      </div>
    </footer>
  );
};

const AIChatbot = ({ t }: { t: typeof translations.de }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<
    { role: "user" | "model"; text: string }[]
  >([{ role: "model", text: t.chatbot.welcome }]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: userMessage }]);
    setIsLoading(true);

    try {
      const { GoogleGenAI } = await import("@google/genai");
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

      const chat = ai.chats.create({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: `You are a professional AI assistant for "F1RST WASH", a premium car detailing service in Berlin. 
          Your tone is formal, helpful, and expert. 
          You know about:
          - Ceramic Armor (9H hardness protection)
          - Hydro-Glass treatment
          - Alloy Revival (wheel detailing)
          - Interior Purge (steam cleaning and ozone treatment)
          - Location: Mall of Berlin, Leipziger Pl. 12, 10117 Berlin
          - Hours: Mon-Sat 10AM-9PM, Sunday Closed
          - Contact: 01787477771
          Answer in the same language as the user (${t === translations.de ? "German" : "English"}). Keep responses concise and professional.`,
        },
      });

      const response = await chat.sendMessage({ message: userMessage });
      setMessages((prev) => [
        ...prev,
        { role: "model", text: response.text || t.chatbot.error },
      ]);
    } catch (error) {
      console.error("Chatbot Error:", error);
      setMessages((prev) => [
        ...prev,
        { role: "model", text: t.chatbot.error },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-10 right-6 z-[10002]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="absolute bottom-16 right-0 w-[280px] sm:w-[320px] h-[420px] bg-zinc-950 border border-white/10 shadow-2xl flex flex-col overflow-hidden rounded-xl"
          >
            {/* Header */}
            <div className="p-4 bg-vice-pink flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center overflow-hidden">
                  <img
                    src={chatLogo}
                    alt=""
                    className="w-5 h-5 object-contain"
                  />
                </div>
                <span className="font-display text-white uppercase tracking-widest text-sm">
                  {t.chatbot.title}
                </span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/70 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-grow overflow-y-auto p-4 space-y-4 scrollbar-hide"
            >
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-lg text-sm font-gta tracking-wide leading-relaxed ${
                      msg.role === "user"
                        ? "bg-vice-pink text-white rounded-br-none"
                        : "bg-zinc-900 text-gray-300 border border-white/5 rounded-bl-none"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-zinc-900 p-3 rounded-lg rounded-bl-none border border-white/5">
                    <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 bg-vice-pink rounded-full animate-bounce" />
                      <div className="w-1.5 h-1.5 bg-vice-pink rounded-full animate-bounce [animation-delay:0.2s]" />
                      <div className="w-1.5 h-1.5 bg-vice-pink rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/5 bg-black">
              <div className="relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder={t.chatbot.placeholder}
                  className="w-full bg-zinc-900 border border-white/10 rounded-full py-2 pl-4 pr-12 text-sm text-white focus:outline-none focus:border-vice-pink transition-colors font-gta"
                />
                <button
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-vice-pink rounded-full flex items-center justify-center text-white disabled:opacity-50 disabled:cursor-not-allowed hover:scale-110 transition-transform"
                >
                  <Send size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className={`w-12 h-12 rounded-full flex items-center justify-center overflow-hidden relative group shadow-[0_0_20px_rgba(255,45,85,0.4)] ${isOpen ? "bg-vice-pink text-white" : "bg-white"}`}
      >
        {!isOpen && (
          <img
            src={chatLogo}
            alt="Chat"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        {isOpen && (
          <>
            <div className="absolute inset-0 rounded-full bg-vice-pink animate-ping opacity-20 group-hover:opacity-40" />
            <X size={20} className="relative z-10" />
          </>
        )}
      </motion.button>
    </div>
  );
};

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState<{ x: number; y: number }[]>([]);
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      setPosition({ x: clientX, y: clientY });
      setTrail((prev) => [{ x: clientX, y: clientY }, ...prev.slice(0, 10)]);

      const target = document.elementFromPoint(clientX, clientY);
      if (target) {
        setIsPointer(window.getComputedStyle(target).cursor === "pointer");
      }
    };

    const handleScroll = () => {
      const target = document.elementFromPoint(position.x, position.y);
      if (target) {
        setIsPointer(window.getComputedStyle(target).cursor === "pointer");
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [position]);

  return (
    <>
      {trail.map((p, i) => (
        <div
          key={i}
          className="fixed w-2 h-2 bg-vice-pink rounded-full pointer-events-none z-[10000]"
          style={{
            left: p.x - 4,
            top: p.y - 4,
            opacity: (10 - i) / 20,
            transform: `scale(${(10 - i) / 10})`,
          }}
        />
      ))}
      <div
        className="cursor-dot z-[10001]"
        style={{
          transform: `translate(${position.x - 4}px, ${position.y - 4}px)`,
        }}
      />
      <div
        className="cursor-outline z-[10001]"
        style={{
          transform: `translate(${position.x - 20}px, ${position.y - 20}px) scale(${isPointer ? 1.5 : 1})`,
          borderColor: isPointer ? "#FF2D55" : "rgba(255, 45, 85, 0.5)",
        }}
      />
    </>
  );
};

export default function App() {
  const [lang, setLang] = useState<"de" | "en">("de");
  const t = translations[lang];
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [0, 5]);

  return (
    <div className="min-h-screen selection:bg-vice-pink selection:text-white bg-black">
      <div className="vhs-noise" />
      <div className="scanline fixed inset-0 pointer-events-none z-[1000]" />
      <Navbar lang={lang} setLang={setLang} />
      <div className="perspective-1000">
        <motion.main style={{ scale, rotateX, transformOrigin: "top center" }}>
          <Hero t={t} />

          <SyndicateBlueprint t={t} />

          {/* Evidence Section */}
          <section
            id="evidence"
            className="py-20 md:py-32 bg-zinc-900 overflow-hidden relative"
          >
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "linear-gradient(#FF2D55 1px, transparent 1px), linear-gradient(90deg, #FF2D55 1px, transparent 1px)",
                backgroundSize: "50px 50px",
              }}
            />
            <div className="max-w-[1400px] mx-auto px-4 md:px-8 relative z-10">
              <div className="flex flex-col gap-12 lg:gap-24">
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="max-w-4xl"
                >
                  <h2 className="text-4xl sm:text-6xl md:text-9xl font-display leading-none mb-8 md:mb-12 gta-text-shadow">
                    {t.evidence.title1} <br />{" "}
                    <span className="text-vice-pink">{t.evidence.title2}</span>
                  </h2>
                  <p className="text-base sm:text-lg md:text-2xl font-gta text-gray-400 mb-8 md:mb-12 uppercase tracking-widest leading-relaxed">
                    {t.evidence.desc}
                  </p>
                  <div className="flex flex-wrap gap-4 md:gap-12">
                    {t.evidence.features.map((item, i) => (
                      <div key={i} className="flex items-center gap-3 md:gap-4">
                        <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-vice-pink/20 flex items-center justify-center">
                          <CheckCircle2 className="text-vice-pink" size={14} />
                        </div>
                        <span className="text-base md:text-xl font-gta text-white uppercase tracking-widest">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                >
                  <EvidenceGallery t={t} />
                </motion.div>
              </div>
            </div>
          </section>

          <Testimonials t={t} />
          <MapSection t={t} />

          {/* CTA Section */}
          <section className="py-20 md:py-32 relative overflow-hidden bg-vice-pink">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
            <div className="max-w-[1400px] mx-auto px-4 md:px-8 relative z-10 text-center">
              <h2 className="text-3xl sm:text-5xl md:text-8xl font-display leading-none mb-8 md:mb-10 gta-text-shadow slam-in">
                <span className="glitch-text" data-text={t.cta.title1}>
                  {t.cta.title1}
                </span>{" "}
                <br />
                <span className="glitch-text" data-text={t.cta.title2}>
                  {t.cta.title2}
                </span>
              </h2>
              <button className="px-6 md:px-10 py-3 md:py-4 bg-white text-black font-black text-base md:text-xl skew-x-[-12deg] hover:scale-110 transition-transform shadow-[4px_4px_0px_rgba(0,0,0,0.5)] active:scale-95">
                <span className="inline-block skew-x-[12deg]">
                  {t.cta.button}
                </span>
              </button>
            </div>
          </section>
        </motion.main>
      </div>
      <Footer t={t} />
      <AIChatbot t={t} />
      <CustomCursor />
    </div>
  );
}
