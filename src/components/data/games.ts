// components/data/games.ts - DATOS REALES DE PODERES MÁGICOS
import type { Game } from '../types';
import { gameReviews } from './reviews';

export const games: Game[] = [
  {
    id: 1,
    title: "Bola de Fuego Suprema",
    category: "Poderes Elementales",
    platform: "Fuego",
    price: 59.99,
    trailer: "https://www.youtube.com/embed/QdBZY2fkU-0",
    description: "Domina el elemento fuego con esta poderosa esfera ígnea. Capaz de reducir fortalezas a cenizas y derretir metales preciosos. Perfecta para magos que buscan poder destructivo puro.",
    images: ["/img/fuego1.jpg", "/img/fuego2.jpg", "/img/fuego3.jpg"],
    rating: 5,
    reviews: [
      {
        name: "Pyromancer",
        comment: "¡Increíble poder! Derritió todo a su paso",
        stars: 5,
        date: "2024-01-15"
      }
    ],
    stock: 50,
    isActive: true,
    sku: "FUEGO-001",
    discount: 0,
    featured: true
  },
  {
    id: 2,
    title: "Tsunami Ancestral", 
    category: "Poderes Elementales",
    platform: "Agua",
    price: 49.99,
    trailer: "https://www.youtube.com/embed/TtGDluGvn7I",
    description: "Invoca las profundidades oceánicas con este hechizo de control acuático. Desde suaves lluvias hasta tsunamis devastadores, el agua obedece tu voluntad.",
    images: ["/img/agua1.jpg", "/img/agua2.jpg", "/img/agua3.jpg"],
    rating: 4,
    reviews: [
      {
        name: "AquaMage",
        comment: "Control total sobre el agua, muy versátil",
        stars: 4,
        date: "2024-02-20"
      }
    ],
    stock: 30,
    isActive: true,
    sku: "AGUA-002",
    discount: 10,
    featured: true
  },
  {
    id: 3,
    title: "Tornado Elemental",
    category: "Poderes Elementales",
    platform: "Aire",
    price: 19.99,
    trailer: "https://www.youtube.com/embed/OqUUfwSN-MY",
    description: "Controla los vientos y las tormentas. Este poder te permite volar, crear escudos de viento y convocar tornados que arrasan con todo a su paso.",
    images: ["/img/aire1.jpg", "/img/aire2.jpg", "/img/aire3.jpg"],
    rating: 4,
    reviews: [
      {
        name: "WindMaster",
        comment: "Perfecto para movilidad y defensa",
        stars: 4,
        date: "2024-03-10"
      }
    ],
    stock: 25,
    isActive: true,
    sku: "AIRE-003",
    discount: 5,
    featured: false
  },
  {
    id: 4,
    title: "Terremoto Telúrico",
    category: "Poderes Elementales",
    platform: "Tierra",
    price: 39.99,
    trailer: "https://www.youtube.com/embed/c0i88t0Kacs",
    description: "Conecta con las fuerzas telúricas del planeta. Abre grietas, levanta montañas y controla la roca y el metal con este poder ancestral.",
    images: ["/img/tierra1.jpg", "/img/tierra2.jpg", "/img/tierra3.jpg"],
    rating: 5,
    reviews: [
      {
        name: "GeoLord",
        comment: "Poder absoluto sobre la tierra, impresionante",
        stars: 5,
        date: "2024-01-25"
      }
    ],
    stock: 40,
    isActive: true,
    sku: "TIERRA-004",
    discount: 15,
    featured: true
  },
  {
    id: 5,
    title: "Resurrección Arcana",
    category: "Magia Avanzada",
    platform: "Luz",
    price: 49.99,
    trailer: "https://www.youtube.com/embed/qIcTM8WXFjk",
    description: "El más poderoso hechizo de sanación. Revive a los caídos, cura enfermedades incurables y bendice con protección divina.",
    images: ["/img/luz1.jpg", "/img/luz2.jpg", "/img/luz3.jpg"],
    rating: 4,
    reviews: [
      {
        name: "Healer",
        comment: "Salvó a mi grupo completo en batalla",
        stars: 5,
        date: "2024-02-15"
      }
    ],
    stock: 35,
    isActive: true,
    sku: "LUZ-005",
    discount: 20,
    featured: false
  },
  {
    id: 6,
    title: "Bola de Luz Curativa",
    category: "Hechizos Básicos", 
    platform: "Luz",
    price: 0,
    trailer: "https://www.youtube.com/embed/NSJ4cESNQfE",
    description: "Hechizo gratuito para principiantes. Cura heridas leves, purifica ambientes y proporciona luz en la oscuridad. Perfecto para aprendices.",
    images: ["/img/basico1.jpg", "/img/basico2.jpg", "/img/basico3.jpg"],
    rating: 3,
    reviews: [
      {
        name: "Novice",
        comment: "Buen hechizo para empezar en la magia",
        stars: 3,
        date: "2024-03-05"
      }
    ],
    stock: 999,
    isActive: true,
    sku: "BASICO-006",
    discount: 0,
    featured: true
  },
  {
    id: 7,
    title: "Escudo de Viento Colectivo",
    category: "Conjuros Colectivos",
    platform: "Aire",
    price: 0,
    trailer: "https://www.youtube.com/embed/0E44DClsX5Q",
    description: "Protege a todo tu grupo con este escudo de viento colaborativo. Múltiples magos pueden unir fuerzas para crear un escudo impenetrable.",
    images: ["/img/colectivo1.jpg", "/img/colectivo2.jpg", "/img/colectivo3.jpg"],
    rating: 4,
    reviews: [
      {
        name: "TeamLeader",
        comment: "Esencial para misiones grupales",
        stars: 4,
        date: "2024-01-30"
      }
    ],
    stock: 999,
    isActive: true,
    sku: "COLECTIVO-007",
    discount: 0,
    featured: false
  },
  {
    id: 8,
    title: "Amuleto del Fénix",
    category: "Artefactos Legendarios",
    platform: "Fuego",
    price: 59.99,
    trailer: "https://www.youtube.com/embed/1T22wNvoNiU",
    description: "Artefacto legendario que concede resurrección automática al portador. Una vez por luna llena, te levantarás de tus cenizas más fuerte que antes.",
    images: ["/img/artefacto1.jpg", "/img/artefacto2.jpg", "/img/artefacto3.jpg"],
    rating: 5,
    reviews: [
      {
        name: "Survivor",
        comment: "Me salvó la vida 3 veces ya!",
        stars: 5,
        date: "2024-02-10"
      }
    ],
    stock: 45,
    isActive: true,
    sku: "ARTEFACTO-008",
    discount: 0,
    featured: true
  },
  {
    id: 9,
    title: "Poción de Invisibilidad",
    category: "Pociones Mágicas",
    platform: "Aire",
    price: 24.99,
    trailer: "https://www.youtube.com/embed/91t0ha9x0AE",
    description: "Bebida alquímica que te hace invisible por 30 minutos. Perfecta para espionaje, evasión o simplemente evitar conversaciones indeseadas.",
    images: ["/img/pocion1.jpg", "/img/pocion2.jpg", "/img/pocion3.jpg"],
    rating: 5,
    reviews: [
      {
        name: "Rogue",
        comment: "Perfecta para misiones de infiltración",
        stars: 5,
        date: "2024-03-12"
      }
    ],
    stock: 60,
    isActive: true,
    sku: "POCION-009",
    discount: 10,
    featured: false
  },
  {
    id: 10,
    title: "Hechizo de Teletransportación", 
    category: "Magia Avanzada",
    platform: "Luz",
    price: 14.99,
    trailer: "https://www.youtube.com/embed/ot7uXNQskhs",
    description: "Transportación instantánea a cualquier lugar conocido. Ahorra tiempo de viaje y sorprende a tus enemigos apareciendo donde menos lo esperan.",
    images: ["/img/teleport1.jpg", "/img/teleport2.jpg", "/img/teleport3.jpg"],
    rating: 5,
    reviews: [
      {
        name: "Traveler",
        comment: "Increíble para explorar el reino rápidamente",
        stars: 5,
        date: "2024-01-18"
      }
    ],
    stock: 80,
    isActive: true,
    sku: "TELEPORT-010",
    discount: 5,
    featured: true
  },
  {
    id: 11,
    title: "Orbe de la Verdad",
    category: "Artefactos Legendarios",
    platform: "Luz",
    price: 14.99,
    trailer: "https://www.youtube.com/embed/oSfoK8eSeD8",
    description: "Esfera cristalina que revela verdades ocultas y detecta mentiras. Imprescindible para negociaciones y juicios mágicos.",
    images: ["/img/orbe1.jpg", "/img/orbe2.jpg", "/img/orbe3.jpg"],
    rating: 4,
    reviews: [
      {
        name: "Judge",
        comment: "Fundamental para mis deberes como juez mágico",
        stars: 4,
        date: "2024-02-28"
      }
    ],
    stock: 20,
    isActive: true,
    sku: "ORBE-011",
    discount: 0,
    featured: false
  },
  {
    id: 12,
    title: "Invocación de Golem",
    category: "Magia Avanzada",
    platform: "Tierra",
    price: 39.99,
    trailer: "https://www.youtube.com/embed/JGhIXLO3ul8",
    description: "Da vida a un sirviente de piedra que te protegerá y realizará tareas pesadas. Leal hasta la destrucción.",
    images: ["/img/golem1.jpg", "/img/golem2.jpg", "/img/golem3.jpg"],
    rating: 4,
    reviews: [
      {
        name: "Summoner",
        comment: "Mi golem es mi mejor compañero de aventuras",
        stars: 4,
        date: "2024-03-08"
      }
    ],
    stock: 55,
    isActive: true,
    sku: "GOLEM-012",
    discount: 25,
    featured: true
  },
  {
    id: 13,
    title: "Anillo de Poder Absoluto",
    category: "Artefactos Legendarios",
    platform: "Oscuridad",
    price: 59.99,
    trailer: "https://www.youtube.com/embed/E3Huy2cdih0",
    description: "El artefacto más poderoso jamás creado. Otorga control sobre todos los elementos pero exige un precio terrible a su portador.",
    images: ["/img/anillo1.jpg", "/img/anillo2.jpg", "/img/anillo3.jpg"],
    rating: 5,
    reviews: [],
    stock: 65,
    isActive: true,
    sku: "ANILLO-013",
    discount: 0,
    featured: true
  },
  {
    id: 14,
    title: "Hechizo de Ilusión Básico",
    category: "Hechizos Básicos",
    platform: "Aire",
    price: 26.95,
    trailer: "https://www.youtube.com/embed/MmB9b5njVbA",
    description: "Crea ilusiones simples perfectas para practicar magia. Ideal para principiantes que quieren aprender control mental.",
    images: ["/img/ilusion1.jpg", "/img/ilusion2.jpg", "/img/ilusion3.jpg"],
    rating: 5,
    reviews: [],
    stock: 999,
    isActive: true,
    sku: "ILUSION-014",
    discount: 0,
    featured: true
  },
  {
    id: 15,
    title: "Ritual de Protección Grupal",
    category: "Conjuros Colectivos",
    platform: "Luz",
    price: 0,
    trailer: "https://www.youtube.com/embed/2gUtfBmw86Y",
    description: "Protección mágica gratuita para grupos. Múltiples magos pueden unir fuerzas para crear un escudo impenetrable.",
    images: ["/img/proteccion1.jpg", "/img/proteccion2.jpg", "/img/proteccion3.jpg"],
    rating: 4,
    reviews: [],
    stock: 999,
    isActive: true,
    sku: "PROTECCION-015",
    discount: 0,
    featured: false
  }
];