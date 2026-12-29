// ESTE ES EL ARCHIVO QUE PUEDES CAMBIAR. Guarda y recarga la página.

// WhatsApp del negocio (de tu imagen informativa: +1 809-319-0250)
const WHATSAPP = "18093190250";

// Productos: n = nombre, c = categoría, f = nombre exacto del archivo en fotos/,
// precios = precio según tamaño en RD$ (luego los modificas cuando quieras).
const P = [
  // Shampoos
  { n: "Shampoo Encerado (con Cera Carnauba)", c: "Shampoos", f: "fotos/WhatsApp Image 2026-12-28 at 11.42.55 PM.jpeg",
    precios: { "Pequeño": 250, "Mediano": 450, "Grande": 850 } },
  { n: "Shampoo Concentrado Poder Rojo Fuego (1 Galón)", c: "Shampoos", f: "fotos/WhatsApp Image 2026-12-28 at 11.43.50 PM (3).jpeg",
    precios: { "Pequeño": 300, "Mediano": 550, "Grande": 950 } },
  { n: "Combo Shampoo Encerado + Silicón 7 Días", c: "Shampoos", f: "fotos/WhatsApp Image 2026-12-28 at 11.21.11 PM (6).jpeg",
    precios: { "Pequeño": 450, "Mediano": 800, "Grande": 1400 } },
  { n: "Kit Shampoo Detailing + Shampoo Encerado + Amorall Colágen", c: "Shampoos", f: "fotos/WhatsApp Image 2026-12-28 at 11.43.49 PM (1).jpeg",
    precios: { "Pequeño": 750, "Mediano": 1200, "Grande": 1950 } },
  { n: "Shampoo Encerado Fórmula Golden + Desengrasante El Megatón", c: "Shampoos", f: "fotos/WhatsApp Image 2026-12-28 at 11.43.49 PM (3).jpeg",
    precios: { "Pequeño": 600, "Mediano": 950, "Grande": 1600 } },

  // Abrillantadores
  { n: "Gel de Llantas Golden", c: "Abrillantadores", f: "fotos/WhatsApp Image 2026-12-28 at 11.21.09 PM.jpeg",
    precios: { "Pequeño": 250, "Mediano": 450, "Grande": 850 } },
  { n: "Silicón 7 Días", c: "Abrillantadores", f: "fotos/WhatsApp Image 2026-12-28 at 11.21.10 PM (6).jpeg",
    precios: { "Pequeño": 300, "Mediano": 500, "Grande": 900 } },
  { n: "Silicón 7 Días (Brillo Profesional)", c: "Abrillantadores", f: "fotos/WhatsApp Image 2026-12-28 at 11.21.11 PM (5).jpeg",
    precios: { "Pequeño": 300, "Mediano": 550, "Grande": 950 } },
  { n: "Silicón Fórmula Golden (Alto Brillo)", c: "Abrillantadores", f: "fotos/WhatsApp Image 2026-12-28 at 11.37.38 PM (1).jpeg",
    precios: { "Pequeño": 350, "Mediano": 600, "Grande": 1100 } },
  { n: "Silicón Concentrado Fórmula Golden (Uso Externo)", c: "Abrillantadores", f: "fotos/WhatsApp Image 2026-12-28 at 11.43.50 PM.jpeg",
    precios: { "Pequeño": 350, "Mediano": 650, "Grande": 1150 } },

  // Cremas Leather
  { n: "Crema Leather (Acabado Premium)", c: "Cremas Leather", f: "fotos/WhatsApp Image 2026-12-28 at 11.21.09 PM.jpeg",
    precios: { "Pequeño": 350, "Mediano": 650, "Grande": 1200 } },
  { n: "Crema para Interior (Cuero, Vinil y Piel - 250 ml)", c: "Cremas Leather", f: "fotos/WhatsApp Image 2026-12-28 at 11.43.49 PM.jpeg",
    precios: { "Pequeño": 300, "Mediano": 550, "Grande": 950 } },
  { n: "Combo Desengrasante Multiuso + Crema para Interior", c: "Cremas Leather", f: "fotos/WhatsApp Image 2026-12-28 at 11.37.38 PM (3).jpeg",
    precios: { "Pequeño": 550, "Mediano": 950, "Grande": 1650 } },

  // Herramientas y Equipos
  { n: "Guante de Microfibra (Lavado)", c: "Herramientas", f: "fotos/WhatsApp Image 2026-12-28 at 11.31.45 PM.jpeg",
    p: 300 },
  { n: "Kit de Guantes y Esponjas de Microfibra (Autodetallado)", c: "Herramientas", f: "fotos/WhatsApp Image 2026-12-28 at 11.43.51 PM (1).jpeg",
    p: 600 },
  { n: "Kit Detailing Profesional (Toallas, Brochas y Pulidora)", c: "Herramientas", f: "fotos/WhatsApp Image 2026-12-28 at 11.32.50 PM.jpeg",
    p: 3800 },
  { n: "Pistola de Alta Presión (Protector Rojo)", c: "Herramientas", f: "fotos/WhatsApp Image 2026-12-28 at 11.21.10 PM (1).jpeg",
    p: 1500 },
  { n: "Pistola de Alta Presión G19 Limited Edition", c: "Herramientas", f: "fotos/WhatsApp Image 2026-12-28 at 11.21.10 PM (2).jpeg",
    p: 1700 },
  { n: "Pistola de Alta Presión LOVHO (Azul)", c: "Herramientas", f: "fotos/WhatsApp Image 2026-12-28 at 11.21.11 PM (3).jpeg",
    p: 1600 },
  { n: "Pistola de Alta Presión (Edición Grafiti + Boquillas)", c: "Herramientas", f: "fotos/WhatsApp Image 2026-12-28 at 11.37.38 PM (2).jpeg",
    p: 1950 },
  { n: "Pistola de Alta Presión Lutian Camuflaje (Verde/Rosa)", c: "Herramientas", f: "fotos/WhatsApp Image 2026-12-28 at 11.43.50 PM (4).jpeg",
    p: 2050 },
  { n: "Pistola de Alta Presión Edición Skull / Grafiti", c: "Herramientas", f: "fotos/WhatsApp Image 2026-12-28 at 11.43.50 PM (5).jpeg",
    p: 2050 },
  { n: "Foam Cannon Lutian (Boquilla Verde)", c: "Herramientas", f: "fotos/WhatsApp Image 2026-12-28 at 11.21.10 PM (5).jpeg",
    p: 1350 },
  { n: "Foam Cannon Lutian (Boquilla Verde Oliva)", c: "Herramientas", f: "fotos/WhatsApp Image 2026-12-28 at 11.43.50 PM (1).jpeg",
    p: 1400 },
  { n: "Kit Lutian Foam Cannon + Pistola Camuflaje", c: "Herramientas", f: "fotos/WhatsApp Image 2026-12-28 at 11.43.49 PM (2).jpeg",
    p: 2650 },
  { n: "Foam Cannon (Espuma Activa Roja)", c: "Herramientas", f: "fotos/WhatsApp Image 2026-12-28 at 11.21.10 PM.jpeg",
    p: 1250 },
  { n: "Foam Cannon Lutian C19 (Transparente)", c: "Herramientas", f: "fotos/WhatsApp Image 2026-12-28 at 11.21.11 PM (4).jpeg",
    p: 1450 },
  { n: "Cepillos para Llantas / Aros", c: "Herramientas", f: "fotos/WhatsApp Image 2026-12-28 at 11.21.11 PM (1).jpeg",
    p: 400 },
  { n: "Aspiradora Profesional (Líquidos y Sólidos)", c: "Herramientas", f: "fotos/WhatsApp Image 2026-12-28 at 11.21.10 PM (3).jpeg",
    p: 6500 },
  { n: "Aspiradora Seco-Húmedo Vacmaster VOC809PF (8 Gal)", c: "Herramientas", f: "fotos/WhatsApp Image 2026-12-28 at 11.37.38 PM.jpeg",
    p: 7500 },
  { n: "Aspiradora Vacmaster (12 Gal / 5 Peak HP)", c: "Herramientas", f: "fotos/WhatsApp Image 2026-12-28 at 11.43.50 PM (2).jpeg",
    p: 8800 },
  { n: "Hidrolavadora A-POWER 2700 PSI / 2.3 GPM", c: "Herramientas", f: "fotos/WhatsApp Image 2026-12-28 at 11.21.10 PM (4).jpeg",
    p: 16500 }
];

// Productos del combo: escribe los nombres igual que arriba.
const COMBO = [
  "Shampoo Encerado (con Cera Carnauba)",
  "Gel de Llantas Golden",
  "Silicón Fórmula Golden (Alto Brillo)"
];

// Formas de envío que ofrece el negocio. Cambia, borra o agrega las que quieras.
const ENVIOS = ["Mensajero a domicilio", "Metro Pac", "Caribe Pack", "Vimenpaq"];
