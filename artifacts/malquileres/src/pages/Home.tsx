import React, { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Bed, Bath, Maximize, MapPin, Users, ChevronLeft, ChevronRight, Menu, X, CalendarDays, Images } from "lucide-react";
import { SiWhatsapp, SiInstagram } from "react-icons/si";
import { temporalProps, anualProps, ventaProps, type Property } from "@/data/properties";
import { useGetBookedDates } from "@workspace/api-client-react";

const WPP_LINK = "https://wa.me/543525301409";
const IG_LINK = "https://www.instagram.com/malquileresprop";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" });
    }
  };

  const navLinks = [
    { name: "Alquiler Temporal", id: "temporal" },
    { name: "Alquiler Anual", id: "anual" },
    { name: "Comprar", id: "comprar" },
    { name: "Publicar Propiedad", id: "publicar" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-4" : "bg-white py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <div className="text-2xl font-serif font-bold tracking-tight cursor-pointer" onClick={() => window.scrollTo({top:0, behavior:"smooth"})}>
          M-Alquileres <span className="font-light text-muted-foreground text-lg ml-1">y Propiedades</span>
        </div>
        
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-muted-foreground">
          {navLinks.map((link) => (
            <button key={link.id} onClick={() => scrollTo(link.id)} className="hover:text-primary transition-colors">
              {link.name}
            </button>
          ))}
          <a href={WPP_LINK} target="_blank" rel="noopener noreferrer" className="bg-primary text-white px-5 py-2.5 rounded-full hover:bg-primary/90 transition-colors flex items-center gap-2 font-medium">
            <SiWhatsapp className="w-4 h-4" />
            Contactar
          </a>
        </div>

        <button className="md:hidden text-primary" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 bg-white shadow-lg py-4 px-6 flex flex-col space-y-4 md:hidden border-t"
          >
            {navLinks.map((link) => (
              <button key={link.id} onClick={() => scrollTo(link.id)} className="text-left py-2 font-medium text-muted-foreground hover:text-primary">
                {link.name}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 text-center lg:text-left z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-serif font-bold text-primary leading-[1.1] mb-6"
          >
            Encontramos el lugar ideal para vos.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed"
          >
            Expertos en bienes raíces en Argentina. Te acompañamos en cada paso con un servicio premium, transparente y personalizado para asegurar tu mejor inversión.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
          >
            <a href={WPP_LINK} target="_blank" rel="noopener noreferrer" className="bg-primary text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-primary/90 transition-all shadow-md hover:shadow-lg flex items-center gap-3 w-full sm:w-auto justify-center">
              <SiWhatsapp className="w-5 h-5" />
              Contactar por WhatsApp
            </a>
            <button onClick={() => {
              const el = document.getElementById("temporal");
              if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" });
            }} className="px-8 py-4 rounded-full text-lg font-medium border border-border hover:bg-secondary transition-all w-full sm:w-auto justify-center">
              Ver Propiedades
            </button>
          </motion.div>
        </div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex-1 w-full"
        >
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
            <img src="/images/hero.png" alt="Interior lujoso" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/10"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Lightbox = ({ images, startIndex, onClose }: { images: string[]; startIndex: number; onClose: () => void }) => {
  const [idx, setIdx] = useState(startIndex);
  const total = images.length;

  const goPrev = useCallback(() => setIdx((i) => (i - 1 + total) % total), [total]);
  const goNext = useCallback(() => setIdx((i) => (i + 1) % total), [total]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, goPrev, goNext]);

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[9999] bg-black/95 flex flex-col"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-6 py-4 shrink-0">
        <span className="text-white/70 text-sm font-medium">{idx + 1} / {total}</span>
        <button onClick={onClose} className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors">
          <X className="w-5 h-5 text-white" />
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center relative px-16 min-h-0" onClick={(e) => e.stopPropagation()}>
        <button onClick={goPrev} className="absolute left-4 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/25 transition-colors z-10">
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>

        <AnimatePresence mode="wait">
          <motion.img
            key={idx}
            src={images[idx]}
            alt={`Foto ${idx + 1}`}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="max-h-full max-w-full object-contain rounded-lg select-none"
            style={{ maxHeight: "calc(100vh - 200px)" }}
          />
        </AnimatePresence>

        <button onClick={goNext} className="absolute right-4 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/25 transition-colors z-10">
          <ChevronRight className="w-6 h-6 text-white" />
        </button>
      </div>

      <div className="shrink-0 px-6 py-4 flex items-center justify-center gap-2 overflow-x-auto" onClick={(e) => e.stopPropagation()}>
        {images.map((src, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            className={`w-14 h-14 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${i === idx ? "border-white scale-110" : "border-transparent opacity-50 hover:opacity-80"}`}
          >
            <img src={src} alt={`Miniatura ${i + 1}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </motion.div>,
    document.body
  );
};

const MONTHS_ES = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
const DAYS_ES = ["Lu","Ma","Mi","Ju","Vi","Sa","Do"];

const AvailabilityCalendar = ({ propertyId }: { propertyId: string }) => {
  const today = new Date();
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const { data, isLoading } = useGetBookedDates(propertyId);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const offset = firstDay === 0 ? 6 : firstDay - 1;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const toKey = (y: number, m: number, d: number) =>
    `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

  const bookedSet = new Set(data?.dates ?? []);

  const prevMonth = () => setViewDate(new Date(year, month - 1, 1));
  const nextMonth = () => setViewDate(new Date(year, month + 1, 1));

  const cells: (number | null)[] = [...Array(offset).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <div className="mt-4 border border-border rounded-xl p-4 bg-[#fafafa]">
      <div className="flex items-center justify-between mb-3">
        <button onClick={prevMonth} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-secondary transition-colors">
          <ChevronLeft className="w-4 h-4 text-muted-foreground" />
        </button>
        <span className="text-sm font-semibold text-primary">{MONTHS_ES[month]} {year}</span>
        <button onClick={nextMonth} className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-secondary transition-colors">
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      <div className="grid grid-cols-7 mb-1">
        {DAYS_ES.map((d) => (
          <div key={d} className="text-center text-[10px] font-medium text-muted-foreground py-1">{d}</div>
        ))}
      </div>

      {isLoading ? (
        <div className="h-28 flex items-center justify-center text-muted-foreground text-xs">Cargando disponibilidad...</div>
      ) : (
        <div className="grid grid-cols-7 gap-y-1">
          {cells.map((day, i) => {
            if (!day) return <div key={i} />;
            const key = toKey(year, month, day);
            const isBooked = bookedSet.has(key);
            const isPast = new Date(year, month, day) < new Date(today.getFullYear(), today.getMonth(), today.getDate());
            const isToday = toKey(today.getFullYear(), today.getMonth(), today.getDate()) === key;
            return (
              <div
                key={key}
                className={`text-center text-xs py-1 rounded-md mx-0.5 font-medium transition-colors
                  ${isPast ? "text-muted-foreground/40" : ""}
                  ${isBooked && !isPast ? "bg-red-100 text-red-500 line-through" : ""}
                  ${!isBooked && !isPast ? "text-primary hover:bg-secondary cursor-default" : ""}
                  ${isToday ? "ring-1 ring-primary font-bold" : ""}
                `}
              >
                {day}
              </div>
            );
          })}
        </div>
      )}

      <div className="flex items-center gap-4 mt-3 pt-3 border-t border-border">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="w-3 h-3 rounded-sm bg-red-100 border border-red-200 inline-block" /> Reservado
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="w-3 h-3 rounded-sm bg-white border border-border inline-block" /> Disponible
        </div>
      </div>
    </div>
  );
};

const PropertyCard = ({ images, name, location, price, beds, baths, sqft, priceSuffix, guests, amenities, description, propertyId }: Property) => {
  const [current, setCurrent] = useState(0);
  const [showCalendar, setShowCalendar] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const total = images.length;

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrent((c) => (c - 1 + total) % total);
  };
  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrent((c) => (c + 1) % total);
  };

  return (
    <>
      <AnimatePresence>
        {lightboxOpen && (
          <Lightbox images={images} startIndex={current} onClose={() => setLightboxOpen(false)} />
        )}
      </AnimatePresence>

      <motion.div
        whileHover={{ y: -6 }}
        className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border/50 group"
      >
        <div
          className="relative aspect-[4/3] overflow-hidden cursor-zoom-in"
          onClick={() => setLightboxOpen(true)}
        >
          <img
            src={images[current]}
            alt={`${name} — foto ${current + 1}`}
            className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
          />
          {total > 1 && (
            <>
              <button onClick={prev} className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow transition-opacity opacity-0 group-hover:opacity-100 z-10">
                <ChevronLeft className="w-4 h-4 text-primary" />
              </button>
              <button onClick={next} className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center shadow transition-opacity opacity-0 group-hover:opacity-100 z-10">
                <ChevronRight className="w-4 h-4 text-primary" />
              </button>
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-10">
                {images.map((_, i) => (
                  <button key={i} onClick={(e) => { e.stopPropagation(); setCurrent(i); }} className={`w-1.5 h-1.5 rounded-full transition-all ${i === current ? "bg-white w-3" : "bg-white/60"}`} />
                ))}
              </div>
            </>
          )}
          {total > 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); setLightboxOpen(true); }}
              className="absolute bottom-2 right-2 flex items-center gap-1.5 bg-black/50 hover:bg-black/70 text-white text-xs font-medium px-2.5 py-1.5 rounded-full transition-colors opacity-0 group-hover:opacity-100 z-10"
              data-testid={`button-galeria-${name}`}
            >
              <Images className="w-3.5 h-3.5" />
              Ver todas las fotos
            </button>
          )}
        </div>

      <div className="p-6">
        <div className="text-primary font-serif text-2xl font-semibold mb-1">
          {price}
          <span className="text-sm font-sans text-muted-foreground font-normal ml-1">{priceSuffix}</span>
        </div>
        <h3 className="font-semibold text-lg mb-1">{name}</h3>
        <div className="flex items-center text-muted-foreground mb-3">
          <MapPin className="w-4 h-4 mr-1.5 shrink-0" />
          <span className="text-sm">{location}</span>
        </div>

        {description && (
          <p className="text-sm text-muted-foreground italic mb-3">{description}</p>
        )}

        {amenities && amenities.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {amenities.map((a) => (
              <span key={a} className="text-xs bg-secondary text-muted-foreground px-2.5 py-1 rounded-full">{a}</span>
            ))}
          </div>
        )}

        <div className="flex items-center gap-4 text-sm font-medium pt-4 border-t border-border">
          <div className="flex items-center gap-1.5">
            <Bed className="w-4 h-4 text-muted-foreground" />
            <span>{beds}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath className="w-4 h-4 text-muted-foreground" />
            <span>{baths}</span>
          </div>
          {guests && (
            <div className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-muted-foreground" />
              <span>{guests} personas</span>
            </div>
          )}
          {sqft && (
            <div className="flex items-center gap-1.5">
              <Maximize className="w-4 h-4 text-muted-foreground" />
              <span>{sqft} m²</span>
            </div>
          )}
        </div>

        {propertyId && (
          <>
            <button
              data-testid={`button-disponibilidad-${name}`}
              onClick={() => setShowCalendar((v) => !v)}
              className="mt-4 w-full flex items-center justify-center gap-2 border border-border text-primary text-sm font-medium py-3 rounded-xl hover:bg-secondary transition-colors"
            >
              <CalendarDays className="w-4 h-4" />
              {showCalendar ? "Ocultar disponibilidad" : "Ver disponibilidad"}
            </button>
            <AnimatePresence>
              {showCalendar && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <AvailabilityCalendar propertyId={propertyId} />
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}

        <a
          href={`https://wa.me/543525301409?text=${encodeURIComponent(`Hola! Me interesa la propiedad "${name}" en ${location}. Quisiera recibir más información.`)}`}
          target="_blank"
          rel="noopener noreferrer"
          data-testid={`button-consultar-${name}`}
          className="mt-4 w-full flex items-center justify-center gap-2 bg-primary text-white text-sm font-medium py-3 rounded-xl hover:bg-primary/90 transition-colors"
        >
          <SiWhatsapp className="w-4 h-4" />
          Consultar por esta propiedad
        </a>
      </div>
    </motion.div>
    </>
  );
};

const TIPOS = ["Casa", "Departamento", "PH", "Local comercial", "Terreno", "Otro"];

const PublicarForm = () => {
  const [form, setForm] = useState({ nombre: "", telefono: "", tipo: "", ubicacion: "", descripcion: "" });
  const [sent, setSent] = useState(false);

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      `Hola! Quiero publicar mi propiedad con M-Alquileres.`,
      `👤 Nombre: ${form.nombre}`,
      `📞 Teléfono: ${form.telefono}`,
      `🏠 Tipo: ${form.tipo || "No especificado"}`,
      `📍 Ubicación: ${form.ubicacion}`,
      form.descripcion ? `📝 Detalles: ${form.descripcion}` : "",
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/543525301409?text=${encodeURIComponent(msg)}`, "_blank");
    setSent(true);
  };

  const inputCls = "w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/50 focus:outline-none focus:border-white/60 focus:bg-white/15 transition-colors text-sm";

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center text-center py-8 gap-4"
      >
        <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center">
          <SiWhatsapp className="w-8 h-8 text-white" />
        </div>
        <h4 className="text-xl font-serif font-semibold">¡Gracias, {form.nombre.split(" ")[0]}!</h4>
        <p className="text-white/70 text-sm max-w-xs">
          Se abrió WhatsApp con tu consulta. Un asesor se comunicará con vos a la brevedad.
        </p>
        <button onClick={() => { setSent(false); setForm({ nombre: "", telefono: "", tipo: "", ubicacion: "", descripcion: "" }); }} className="text-white/50 hover:text-white text-xs underline transition-colors mt-2">
          Enviar otra consulta
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <input required value={form.nombre} onChange={set("nombre")} type="text" placeholder="Nombre completo" className={inputCls} />
        <input required value={form.telefono} onChange={set("telefono")} type="tel" placeholder="Teléfono" className={inputCls} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <select required value={form.tipo} onChange={set("tipo")} className={`${inputCls} appearance-none`}>
          <option value="" disabled className="text-gray-800">Tipo de propiedad</option>
          {TIPOS.map((t) => <option key={t} value={t} className="text-gray-800">{t}</option>)}
        </select>
        <input required value={form.ubicacion} onChange={set("ubicacion")} type="text" placeholder="Barrio / Ciudad" className={inputCls} />
      </div>
      <textarea value={form.descripcion} onChange={set("descripcion")} placeholder="Descripción breve (opcional): ambientes, m², estado..." rows={3} className={`${inputCls} resize-none`} />
      <button type="submit" className="w-full bg-white text-primary font-semibold px-4 py-3.5 rounded-xl hover:bg-gray-100 active:scale-95 transition-all flex items-center justify-center gap-2 mt-1">
        <SiWhatsapp className="w-4 h-4" />
        Enviar por WhatsApp
      </button>
    </form>
  );
};

const SectionHeading = ({ title, subtitle }: { title: string, subtitle: string }) => (
  <div className="mb-12 text-center md:text-left">
    <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">{title}</h2>
    <p className="text-muted-foreground text-lg max-w-2xl">{subtitle}</p>
  </div>
);

const Home = () => {
  return (
    <div className="bg-white min-h-screen">
      <Navbar />
      <Hero />

      <div className="bg-[#f8f7f5] py-24 px-6" id="temporal">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="Alquiler Temporal" subtitle="Descubrí propiedades listas para habitar. Flexibilidad y confort para tus estadías cortas." />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {temporalProps.map((p, i) => (
              <PropertyCard key={i} {...p} />
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white py-24 px-6" id="anual">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="Alquiler Anual" subtitle="Tu próximo hogar a largo plazo. Encontramos el espacio perfecto para tu estilo de vida." />
          {anualProps.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {anualProps.map((p, i) => (
                <PropertyCard key={i} {...p} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 border border-dashed border-border rounded-2xl">
              <p className="text-muted-foreground text-lg font-serif italic">Nuevas propiedades disponibles proximamente.</p>
              <a href="https://wa.me/543525301409" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-4 text-sm text-primary font-medium hover:underline">
                <SiWhatsapp className="w-4 h-4" /> Consultar disponibilidad
              </a>
            </div>
          )}
        </div>
      </div>

      <div className="bg-[#f8f7f5] py-24 px-6" id="comprar">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="Quiero Comprar mi Casa" subtitle="Inversiones seguras y propiedades exclusivas. Te asesoramos para que tomes la mejor decisión." />
          {ventaProps.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {ventaProps.map((p, i) => (
                <PropertyCard key={i} {...p} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 border border-dashed border-border rounded-2xl">
              <p className="text-muted-foreground text-lg font-serif italic">Nuevas propiedades disponibles proximamente.</p>
              <a href="https://wa.me/543525301409" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-4 text-sm text-primary font-medium hover:underline">
                <SiWhatsapp className="w-4 h-4" /> Consultar disponibilidad
              </a>
            </div>
          )}
        </div>
      </div>

      <div className="bg-primary text-white py-24 px-6 relative overflow-hidden" id="publicar">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Quiero Poner mi Propiedad en Alquiler/Venta</h2>
          <p className="text-lg text-primary-foreground/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            Confiá en M-Alquileres y Propiedades para gestionar tu inmueble. Nos encargamos de la tasación, promoción y selección de inquilinos o compradores ideales.
          </p>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl text-left shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-serif font-semibold mb-4">Escribinos y un asesor se comunicará con vos hoy mismo.</h3>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-white rounded-full"></span> Tasación profesional y realista</li>
                  <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-white rounded-full"></span> Marketing en plataformas premium</li>
                  <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-white rounded-full"></span> Análisis de perfil de clientes</li>
                </ul>
                <a href={WPP_LINK} target="_blank" rel="noopener noreferrer" className="bg-white text-primary px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-100 transition-colors inline-flex items-center gap-3">
                  <SiWhatsapp className="w-5 h-5" />
                  Contactar Asesor
                </a>
              </div>
              <PublicarForm />
            </div>
          </div>
        </div>
      </div>

      <footer className="bg-white py-16 px-6 border-t border-border">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <div className="text-2xl font-serif font-bold tracking-tight mb-2">M-Alquileres <span className="font-light text-muted-foreground text-lg">y Propiedades</span></div>
            <p className="text-muted-foreground text-sm max-w-xs">Encontramos el lugar ideal para vos. Experiencia premium en bienes raíces.</p>
          </div>
          <div className="flex gap-6">
            <a href={WPP_LINK} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
              <SiWhatsapp className="w-5 h-5" />
            </a>
            <a href={IG_LINK} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
              <SiInstagram className="w-5 h-5" />
            </a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} M-Alquileres y Propiedades. Todos los derechos reservados.
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href={WPP_LINK} 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform z-50"
        aria-label="Contactar por WhatsApp"
      >
        <SiWhatsapp className="w-7 h-7" />
      </a>
    </div>
  );
};

export default Home;
