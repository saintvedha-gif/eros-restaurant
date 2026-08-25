// ============================================================
// PRODUCTOS DEL MENÚ
// Estructura pensada para poder migrar fácilmente a una API/BD.
// category: 'breakfast' | 'lunch' | 'fastFood'
// ============================================================

export const PRODUCTS = [
  // ---------- DESAYUNOS ----------
  {
    id: 'br-01',
    category: 'breakfast',
    name: 'Desayuno Eros',
    description: 'Huevos al gusto, arepa, queso, café y acompañamiento.',
    price: 15000,
    image:
      'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?q=80&w=800&auto=format&fit=crop',
    available: true,
    featured: true,
  },
  {
    id: 'br-02',
    category: 'breakfast',
    name: 'Calentado Tradicional',
    description: 'Arroz, fríjoles, huevo, chorizo, arepa y chocolate caliente.',
    price: 16000,
    image:
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=800&auto=format&fit=crop',
    available: true,
  },
  {
    id: 'br-03',
    category: 'breakfast',
    name: 'Huevos Pericos con Tostadas',
    description: 'Huevos revueltos con tomate y cebolla, tostadas artesanales y jugo natural.',
    price: 13000,
    image:
      'https://images.unsplash.com/photo-1525351326368-efbb5cb6814d?q=80&w=800&auto=format&fit=crop',
    available: true,
  },
  {
    id: 'br-04',
    category: 'breakfast',
    name: 'Bowl de Fruta y Yogurt',
    description: 'Mezcla de frutas frescas de temporada, yogurt natural y granola casera.',
    price: 11000,
    image:
      'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?q=80&w=800&auto=format&fit=crop',
    available: true,
  },

  // ---------- ALMUERZOS ----------
  {
    id: 'ln-01',
    category: 'lunch',
    name: 'Bandeja Eros',
    description: 'Carne asada, arroz, fríjoles, plátano, aguacate, ensalada y arepa.',
    price: 24000,
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop',
    available: true,
    featured: true,
  },
  {
    id: 'ln-02',
    category: 'lunch',
    name: 'Pechuga a la Plancha',
    description: 'Pechuga de pollo a la plancha con arroz, ensalada fresca y patacón.',
    price: 20000,
    image:
      'https://images.unsplash.com/photo-1532550907401-a500c9a57435?q=80&w=800&auto=format&fit=crop',
    available: true,
  },
  {
    id: 'ln-03',
    category: 'lunch',
    name: 'Sudado de Res',
    description: 'Carne de res guisada con papa, arroz, ensalada y jugo natural.',
    price: 21000,
    image:
      'https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=800&auto=format&fit=crop',
    available: true,
  },
  {
    id: 'ln-04',
    category: 'lunch',
    name: 'Filete de Pescado',
    description: 'Filete de pescado en salsa criolla, arroz de coco, patacón y ensalada.',
    price: 26000,
    image:
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=800&auto=format&fit=crop',
    available: true,
  },

  // ---------- COMIDAS RÁPIDAS ----------
  {
    id: 'ff-01',
    category: 'fastFood',
    name: 'Hamburguesa Eros',
    description: 'Hamburguesa artesanal con carne, queso, vegetales y salsa especial de la casa.',
    price: 22000,
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop',
    available: true,
    featured: true,
  },
  {
    id: 'ff-02',
    category: 'fastFood',
    name: 'Papas Fritas',
    description: 'Porción de papas fritas crocantes con salsas a elección.',
    price: 8000,
    image:
      'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=800&auto=format&fit=crop',
    available: true,
  },
  {
    id: 'ff-03',
    category: 'fastFood',
    name: 'Perro Eros',
    description: 'Salchicha, papas ripio, queso fundido, salsas y tocineta.',
    price: 14000,
    image:
      'https://images.unsplash.com/photo-1612392062798-2dd8e3d84c30?q=80&w=800&auto=format&fit=crop',
    available: true,
  },
  {
    id: 'ff-04',
    category: 'fastFood',
    name: 'Alitas BBQ',
    description: '8 alitas bañadas en salsa BBQ de la casa, acompañadas de papas.',
    price: 23000,
    image:
      'https://images.unsplash.com/photo-1608039755401-742074f0548d?q=80&w=800&auto=format&fit=crop',
    available: true,
  },
]

export function getProductsByCategory(category) {
  return PRODUCTS.filter((p) => p.category === category)
}

export function getFeaturedProducts() {
  return PRODUCTS.filter((p) => p.featured)
}
