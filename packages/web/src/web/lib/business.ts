export const business = {
  name: "El Paisa Marisquerías",
  tagline: "Mariscos frescos con sabor paisa en el corazón de Tapachula",
  rating: 4.5,
  reviewCount: 298,
  priceRange: "$200–$400 MXN por persona",
  phone: "9641381421",
  phoneDisplay: "964 138 1421",
  street: "4a. Av. Nte. 376, Los Naranjos, 5 de Febrero",
  postalCode: "30710",
  city: "Tapachula de Córdova y Ordóñez",
  state: "Chiapas",
  plusCode: "WPGV+7P Tapachula, Chiapas",
  hours: "Lun a Dom · 10:00 a 20:00 h",
  services: ["Consumo en el lugar", "Para llevar"],
} as const;

export const fullAddress = `${business.street}, C.P. ${business.postalCode}, ${business.city}, ${business.state}`;

export const whatsappUrl = `https://wa.me/52${business.phone}?text=${encodeURIComponent(
  "Hola, quiero hacer un pedido",
)}`;

export const mapsQuery = encodeURIComponent(`${business.name}, ${fullAddress}`);
export const mapsEmbedUrl = `https://www.google.com/maps?q=${mapsQuery}&output=embed`;
export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;

export type Dish = {
  name: string;
  description: string;
  price: number;
  tag?: string;
};

export type MenuCategory = {
  id: string;
  label: string;
  blurb: string;
  dishes: Dish[];
};

export const menu: MenuCategory[] = [
  {
    id: "cocteles",
    label: "Cócteles y ceviches",
    blurb: "Lo más pedido de la casa: camarón fresco, limón del día y salsa secreta.",
    dishes: [
      {
        name: "Cóctel de camarón El Paisa",
        description:
          "Camarón cocido al punto, caldillo de tomate con clamato, pepino, aguacate y cilantro. Se sirve bien frío.",
        price: 165,
        tag: "El más pedido",
      },
      {
        name: "Cóctel campechano",
        description: "Camarón, pulpo y caracol en el mismo vaso, con cebolla morada y limón.",
        price: 195,
      },
      {
        name: "Ceviche de camarón",
        description: "Camarón picado curtido en limón con jitomate, cebolla y chile serrano. Va con tostadas.",
        price: 145,
      },
      {
        name: "Ceviche de pescado del día",
        description: "Filete fresco de la costa chiapaneca, curtido al momento y bien limoneado.",
        price: 135,
      },
      {
        name: "Aguachile rojo",
        description: "Camarón crudo en chile chiltepín molido, pepino y cebolla. Pica bonito.",
        price: 185,
        tag: "Picoso",
      },
      {
        name: "Aguachile negro",
        description: "Camarón en salsa negra de soya con chile de árbol, ajonjolí y limón.",
        price: 195,
      },
      {
        name: "Tostada de ceviche",
        description: "Tostada crujiente con ceviche de camarón, aguacate y salsa de la casa.",
        price: 95,
      },
      {
        name: "Vuelve a la vida",
        description: "Camarón, pulpo, ostión y caracol en caldillo picosito. Levanta a cualquiera.",
        price: 215,
      },
    ],
  },
  {
    id: "camarones",
    label: "Camarones",
    blurb: "De la plancha directo a la mesa, con arroz, ensalada y tortillas hechas a mano.",
    dishes: [
      {
        name: "Camarones al mojo de ajo",
        description: "Bañados en mantequilla con ajo dorado. Van con arroz blanco y ensalada fresca.",
        price: 235,
        tag: "Favorito",
      },
      {
        name: "Camarones a la diabla",
        description: "En salsa de chile guajillo y chiltepín, para los que aguantan el picor.",
        price: 245,
      },
      {
        name: "Camarones empanizados",
        description: "Capeados crujientes, con papas gajo y aderezo chipotle de la casa.",
        price: 225,
      },
      {
        name: "Camarones a la plancha",
        description: "Solo mantequilla, sal de mar y limón. Para probar el camarón de verdad.",
        price: 230,
      },
      {
        name: "Camarones al coco",
        description: "Empanizados en coco rallado con mermelada de piña y chile.",
        price: 255,
      },
      {
        name: "Brocheta de camarón y tocino",
        description: "Camarones envueltos en tocino a la parrilla con pimientos y cebolla.",
        price: 265,
      },
    ],
  },
  {
    id: "pescados",
    label: "Pescados",
    blurb: "Mojarra y robalo que llegan frescos cada mañana del Soconusco.",
    dishes: [
      {
        name: "Mojarra frita entera",
        description: "Dorada y crujiente por fuera, jugosa por dentro. Con arroz, ensalada y tortillas.",
        price: 210,
        tag: "Clásico",
      },
      {
        name: "Pescado zarandeado",
        description: "Abierto a la parrilla con adobo de chiles y mantequilla. Ideal para compartir.",
        price: 320,
        tag: "Para 2",
      },
      {
        name: "Filete al mojo de ajo",
        description: "Filete de robalo sellado en mantequilla con ajo y perejil.",
        price: 225,
      },
      {
        name: "Filete empapelado",
        description: "Al vapor con verduras, hierbas y limón. La opción más ligera de la carta.",
        price: 235,
      },
      {
        name: "Filete relleno de mariscos",
        description: "Relleno de camarón y queso, gratinado al horno.",
        price: 285,
      },
      {
        name: "Pescado a la talla",
        description: "Con adobo rojo y ajo, a las brasas, servido con arroz y frijoles.",
        price: 310,
      },
    ],
  },
  {
    id: "torres",
    label: "Torres y botanas del mar",
    blurb: "Para la mesa completa, con cervezas bien frías de por medio.",
    dishes: [
      {
        name: "Torre de mariscos El Paisa",
        description: "Capas de camarón, pulpo, caracol, aguacate y cebolla morada. Nuestra pieza estrella.",
        price: 420,
        tag: "Para compartir",
      },
      {
        name: "Botana de mariscos",
        description: "Platón surtido: camarón, pulpo, empanizados, aros y tostadas para toda la mesa.",
        price: 450,
      },
      {
        name: "Molcajete del mar",
        description: "Camarón, pulpo y filete en salsa de chile morita, servido burbujeante.",
        price: 395,
      },
      {
        name: "Ostiones en su concha",
        description: "Media docena de ostiones frescos con limón y salsa negra.",
        price: 185,
      },
      {
        name: "Pulpo a las brasas",
        description: "Pulpo suave con aceite de oliva, ajo y papas al carbón.",
        price: 310,
      },
      {
        name: "Dedos de pescado",
        description: "Tiras de filete empanizadas con papas y aderezos. Los niños los piden siempre.",
        price: 165,
      },
    ],
  },
  {
    id: "caldos",
    label: "Caldos y sopas",
    blurb: "Caldos hechos con cabezas de camarón y pescado, nunca de polvo.",
    dishes: [
      {
        name: "Caldo de camarón",
        description: "Caldo rojo con camarón, zanahoria, papa y chile. Sirve para cualquier cruda.",
        price: 175,
        tag: "Levanta muertos",
      },
      {
        name: "Caldo de pescado",
        description: "Trozos de filete y verduras en caldo claro con epazote.",
        price: 155,
      },
      {
        name: "Caldo siete mares",
        description: "Camarón, pulpo, jaiba, almeja, caracol, ostión y pescado en un solo plato.",
        price: 265,
      },
      {
        name: "Sopa de mariscos gratinada",
        description: "Cremosa, con queso gratinado y pan de ajo.",
        price: 195,
      },
      {
        name: "Consomé de camarón chico",
        description: "Porción individual para abrir el apetito.",
        price: 95,
      },
    ],
  },
  {
    id: "bebidas",
    label: "Bebidas y micheladas",
    blurb: "Todo bien frío, como se toma en la costa.",
    dishes: [
      {
        name: "Michelada preparada",
        description: "Chelada con clamato, salsas, chamoy y escarchado de tamarindo.",
        price: 120,
        tag: "Bien fría",
      },
      {
        name: "Ojo rojo",
        description: "Cerveza con clamato, limón y su toque de salsa.",
        price: 110,
      },
      {
        name: "Cerveza nacional",
        description: "Clara u oscura, servida a temperatura de hielera.",
        price: 45,
      },
      {
        name: "Agua fresca del día",
        description: "Horchata, jamaica o limón con chía. Vaso de un litro.",
        price: 55,
      },
      {
        name: "Limonada mineral",
        description: "Limón recién exprimido con agua mineral y mucho hielo.",
        price: 60,
      },
      {
        name: "Refresco o agua embotellada",
        description: "Línea completa de refrescos y agua natural.",
        price: 35,
      },
    ],
  },
];

export type Specialty = {
  name: string;
  description: string;
  price: number;
  image: string;
  alt: string;
};

export const specialties: Specialty[] = [
  {
    name: "Torre de mariscos El Paisa",
    description:
      "Camarón, pulpo, caracol y aguacate en capas, con nuestra salsa de la casa. La pedimos para el centro de la mesa y desaparece en minutos.",
    price: 420,
    image: "/images/torre-mariscos.jpg",
    alt: "Torre de mariscos con pulpo, camarón y aguacate servida en plato azul",
  },
  {
    name: "Cóctel de camarón El Paisa",
    description:
      "Camarón fresco del día en caldillo bien sazonado, con pepino y aguacate. El que nos dio fama en Tapachula.",
    price: 165,
    image: "/images/coctel-camaron.jpg",
    alt: "Cóctel de camarón mexicano con aguacate y cilantro en copa de vidrio",
  },
  {
    name: "Pescado zarandeado",
    description:
      "Abierto a la parrilla con adobo de chiles y mantequilla, ahumadito. Rinde para dos y se come con tortilla hecha a mano.",
    price: 320,
    image: "/images/pescado-zarandeado.jpg",
    alt: "Pescado zarandeado abierto a la parrilla con salsa roja y limones",
  },
];

export const dishImages: Record<string, { image: string; alt: string }> = {
  cocteles: {
    image: "/images/tostada-ceviche.jpg",
    alt: "Tostadas de ceviche de camarón con aguacate",
  },
  camarones: {
    image: "/images/camarones-mojo-ajo.jpg",
    alt: "Camarones al mojo de ajo en sartén de mantequilla y ajo",
  },
  pescados: {
    image: "/images/pescado-frito.jpg",
    alt: "Mojarra frita entera y crujiente servida con limones",
  },
  torres: {
    image: "/images/botana-mariscos.jpg",
    alt: "Platón botanero de mariscos surtidos para compartir",
  },
  caldos: {
    image: "/images/caldo-camaron.jpg",
    alt: "Caldo de camarón rojo humeante con verduras",
  },
  bebidas: {
    image: "/images/michelada.jpg",
    alt: "Michelada preparada con escarchado y limón",
  },
};

export type Review = {
  author: string;
  initials: string;
  time: string;
  rating: number;
  text: string;
};

export const reviews: Review[] = [
  {
    author: "Karla Méndez",
    initials: "KM",
    time: "Hace 2 semanas",
    rating: 5,
    text:
      "El cóctel de camarón es el mejor que he probado en Tapachula, y eso ya es decir mucho. El camarón se siente fresco, no aguado. Nos atendieron rapidísimo y el lugar está limpio y fresco.",
  },
  {
    author: "Jorge A. Villalobos",
    initials: "JV",
    time: "Hace 1 mes",
    rating: 5,
    text:
      "Pedimos la torre de mariscos para cuatro y salió mejor de lo que esperábamos. Buen precio para la cantidad que traen. Las micheladas bien frías y el trato muy amable con la familia.",
  },
  {
    author: "Diana Ruiz",
    initials: "DR",
    time: "Hace 2 meses",
    rating: 4,
    text:
      "Vine con mi pareja y nos sentimos totalmente bienvenidas, algo que se agradece. El pescado zarandeado está para repetir y el caldo de camarón te revive. Volvemos seguro.",
  },
];
