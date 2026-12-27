// =========================================================
// CONFIGURACIÓN DE WHATSAPP (Cambiar por los números reales)
// =========================================================
const CONFIG_RESTAURANTE = {
  nombre: "Zona Parrilla",
  whatsappLocal: "573000000001",     // Número 1: Atención en mesa / caja
  whatsappDomicilio: "573000000002"  // Número 2: Domicilios (en carta sale 573054430056)
};

// =========================================================
// CATÁLOGO DE PLATOS (12 Categorías)
// =========================================================
const MENU_DATA = [
  {
    categoria: "Recomendados de la Casa",
    items: [
      { id: 1, nombre: "Chuzopan Masivo Full", precio: 29000, desc: "Salchicha ranchera, suiza, trozos de pollo, maíz, tocineta, verduras salteadas, queso costeño, chongo y papitas." },
      { id: 2, nombre: "Parrillada Zona (1/2 Personas)", precio: 35000, desc: "Lomo de cerdo y pechuga al carbón, chorizo santarrosano, chorizo premium, papita criolla, papita francesa y ensalada." },
      { id: 3, nombre: "Chuzito Especial (1/2 Personas)", precio: 32000, desc: "Bollito de maíz, suiza, trozos de pollo al carbón, verduras salteadas, queso costeño, maíz y chongo." }
    ]
  },
  {
    categoria: "Pinchos al Carbón",
    items: [
      { id: 4, nombre: "Pincho de Pollo", precio: 18000, desc: "Pincho de pechuga al carbón con trocitos de cebolla y pimentón, bollo de maíz o papitas, queso y salsas." },
      { id: 5, nombre: "Pincho Mixto", precio: 18000, desc: "Pincho de pechuga y cerdo al carbón con trocitos de cebolla y pimentón, bollo de maíz o papitas, queso y salsas." },
      { id: 6, nombre: "Pincho Combinado", precio: 18000, desc: "Pincho de pechuga, chorizo y butifarra con cebolla y pimentón, bollo de maíz o papitas, queso y salsas." }
    ]
  },
  {
    categoria: "Picadas",
    items: [
      { id: 7, nombre: "Picada Personal", precio: 10000, desc: "Papas a la francesa, chorizo, butifarra, cerdo, lechuga, queso, salsas, tocineta, maíz y chimichurri de la casa." },
      { id: 8, nombre: "Picada Mediana", precio: 15000, desc: "Papas a la francesa, chorizo, butifarra, cerdo, lechuga, queso, salsas, tocineta, maíz y chimichurri de la casa." },
      { id: 9, nombre: "Picada Grande", precio: 20000, desc: "Papas a la francesa, chorizo, butifarra, cerdo, lechuga, queso, salsas, tocineta, maíz y chimichurri de la casa." },
      { id: 10, nombre: "Picada Extrema x2", precio: 28000, desc: "Papas a la francesa, chorizo, butifarra, cerdo, lechuga, queso, salsas, tocineta, maíz y chimichurri de la casa." },
      { id: 11, nombre: "Picada Mampana x3", precio: 50000, desc: "Papas a la francesa, chorizo, butifarra, cerdo, lechuga, queso, salsas, tocineta, maíz y chimichurri de la casa." }
    ]
  },
  {
    categoria: "Burgers",
    items: [
      { id: 12, nombre: "Burger Clásica", precio: 20000, desc: "Carne artesanal o pollo al carbón, mozzarella, verduras, cebolla caramelizada, salsas, chimichurri y papitas en pan brioche premium." },
      { id: 13, nombre: "Burger Doble Carne", precio: 24000, desc: "Doble carne de hamburguesa, mozzarella, verduras, cebolla caramelizada, salsas, chimichurri y papitas." },
      { id: 14, nombre: "Burger Mixta", precio: 24000, desc: "Carne de res y pollo al carbón, mozzarella, verduras, cebolla caramelizada, salsas, chimichurri y papitas." },
      { id: 15, nombre: "Burger Zona", precio: 25000, desc: "Carne, mozzarella, maíz, tocineta, queso asado, verduras, cebolla caramelizada, salsas, chimichurri y papitas." },
      { id: 16, nombre: "Burger Del Rancho", precio: 28000, desc: "Carne, salchicha ranchera, salchicha suiza, queso asado al carbón, tocineta, mozzarella, maíz, verduras, cebolla caramelizada, salsas, chimichurri y papitas." },
      { id: 17, nombre: "Burger Triple Bacon", precio: 25000, desc: "Carne, mozzarella, full tocineta, verduras, cebolla caramelizada, salsas, chimichurri y papitas." },
      { id: 18, nombre: "Burger Extrema", precio: 28000, desc: "Doble carne, doble pollo, mozzarella, tocineta, verduras, cebolla caramelizada, salsas y chimichurri." }
    ]
  },
  {
    categoria: "Mazorcas",
    items: [
      { id: 19, nombre: "Mazorca Combinada", precio: 20000, desc: "Maíz, chorizo, butifarra, cerdo, chongo, queso, salsas y chimichurri de la casa." },
      { id: 20, nombre: "Mazorca de Pollo", precio: 22000, desc: "Maíz, trozos de pollo al carbón, chongo, queso, salsas y chimichurri de la casa." },
      { id: 21, nombre: "Mazorca Suiza Pollo", precio: 22000, desc: "Maíz, suiza y trozos de pollo al carbón, queso, salsas y chimichurri de la casa." },
      { id: 22, nombre: "Mazorca Ranchera", precio: 20000, desc: "Maíz, salchicha ranchera, chongo, queso, salsas y chimichurri de la casa." },
      { id: 23, nombre: "Mazorca Ranchipollo", precio: 22000, desc: "Maíz, ranchera y trozos de pollo al carbón, queso, salsas y chimichurri de la casa." },
      { id: 24, nombre: "Mazorca Zona", precio: 23000, desc: "Maíz, chorizo, pollo, cerdo, chongo, queso, salsas, mozzarella, tocineta y chimichurri de la casa." }
    ]
  },
  {
    categoria: "Hot Dogs",
    items: [
      { id: 25, nombre: "Hot Dog Sencillo", precio: 10000, desc: "Salchicha, chongo, lechuga, queso y salsas." },
      { id: 26, nombre: "Hot Dog Ranchero", precio: 14000, desc: "Salchicha ranchera, chongo, lechuga, queso y salsas." },
      { id: 27, nombre: "Hot Dog Suizo", precio: 19000, desc: "Salchicha suiza, chongo, lechuga, queso y salsas." },
      { id: 28, nombre: "Hot Dog Zona", precio: 24000, desc: "Chorizo, butifarra, cerdo, maíz, tocineta, lechuga, salsas, queso mozzarella y papitas." }
    ]
  },

  {
    categoria: "Burritos",
    items: [
      { id: 29, nombre: "Burrito de Pollo", precio: 24000, desc: "Trozos de pollo al carbón, verduras salteadas (pimentón y cebolla), chongo, lechuga, salsas, queso y papitas." },
      { id: 30, nombre: "Burrito Mixto", precio: 24000, desc: "Trozos de pollo y cerdo al carbón, verduras salteadas (pimentón y cebolla), chongo, lechuga, salsas, queso y papitas." },
      { id: 31, nombre: "Burrito Ranchipollo", precio: 24000, desc: "Ranchera y pollo al carbón, verduras salteadas (pimentón y cebolla), chongo, lechuga, salsas, queso y papitas." },
      { id: 32, nombre: "Burrito Suizo Pollo", precio: 24000, desc: "Salchicha suiza, trozos de pollo al carbón, verduras salteadas (pimentón y cebolla), chongo, lechuga, salsas y papitas." },
      { id: 33, nombre: "Burrito Zona", precio: 24000, desc: "Chorizo, butifarra, cerdo, maíz, tocineta, verduras salteadas (pimentón y cebolla), lechuga, chongo, salsas y papitas." }
    ]
  },
  {
    categoria: "Chuzopanes",
    items: [
      { id: 34, nombre: "Chuzopan Trifásico", precio: 20000, desc: "Chorizo, butifarra, cerdo, chongo, salsas, queso y pan de la casa." },
      { id: 35, nombre: "Chuzopan Ranchero", precio: 20000, desc: "Salchicha ranchera, chongo, salsas de la casa, queso costeño." },
      { id: 36, nombre: "Chuzopan Ranchipollo", precio: 21000, desc: "Ranchera y trozos de pollo al carbón, chongo, salsas, queso y pan artesanal." },
      { id: 37, nombre: "Chuzopan de Pollo", precio: 21000, desc: "Trozos de pollo al carbón, chongo, salsas, queso y pan artesanal." },
      { id: 38, nombre: "Chuzopan Suizo Pollo", precio: 21000, desc: "Salchicha suiza y trozos de pollo al carbón, chongo, salsas y queso." },
      { id: 39, nombre: "Chuzopan Mixto", precio: 21000, desc: "Trozos de pollo y cerdo al carbón, chongo, salsas de la casa y queso." },
      { id: 40, nombre: "Chuzopan Zona", precio: 26000, desc: "Chorizo, butifarra, cerdo, tocineta, maíz, chongo, salsas, queso y papitas." }
    ]
  },
  {
    categoria: "Sándwich",
    items: [
      { id: 41, nombre: "Sándwich de Pollo", precio: 22000, desc: "Pechuga de pollo al carbón, mozzarella, jamón y papas a la francesa." },
      { id: 42, nombre: "Sándwich Mixto", precio: 22000, desc: "Lomo de cerdo y pechuga al carbón, mozzarella, tocineta y papas." },
      { id: 43, nombre: "Sándwich Clásico", precio: 18000, desc: "Tocineta, mozzarella y papas." }
    ]
  },
  {
    categoria: "Asados",
    items: [
      { id: 44, nombre: "Lomo de Cerdo", precio: 22000, desc: "Acompañado con papas a la francesa o bollo de maíz (opcional), ensalada y chimichurri de la casa." },
      { id: 45, nombre: "Pechuga al Carbón", precio: 22000, desc: "Acompañado con papas a la francesa o bollo de maíz (opcional), ensalada y chimichurri de la casa." },
      { id: 46, nombre: "Asado Mixto", precio: 24000, desc: "Acompañado con papas a la francesa o bollo de maíz (opcional), ensalada y chimichurri de la casa." },
      { id: 47, nombre: "Pechuga Gratinada", precio: 28000, desc: "Acompañado con papas a la francesa o bollo de maíz (opcional), ensalada y chimichurri de la casa." },
      { id: 48, nombre: "Cerdo Gratinado", precio: 28000, desc: "Acompañado con papas a la francesa o bollo de maíz (opcional), ensalada y chimichurri de la casa." }
    ]
  },
  {
    categoria: "Salchipapas",
    items: [
      { id: 49, nombre: "Salchipapa Sencilla", precio: 14000, desc: "Salchicha, lechuga, chongo, queso, salsas y chimichurri." },
      { id: 50, nombre: "Salchipapa Ranchera", precio: 19000, desc: "Salchicha ranchera, lechuga, chongo, queso, salsas y chimichurri." },
      { id: 51, nombre: "Salchipapa Americana", precio: 18000, desc: "Salchicha, maíz, tocineta, lechuga, chongo, queso, salsas y chimichurri." },
      { id: 52, nombre: "Salchipapa Solo Pollo", precio: 22000, desc: "Trozos de pollo al carbón, lechuga, chongo, queso, salsas y chimichurri." },
      { id: 53, nombre: "Salchipapa Ranchipollo", precio: 22000, desc: "Ranchera y trozos de pollo al carbón, lechuga, chongo, queso, salsas y chimichurri." },
      { id: 54, nombre: "Salchipapa Suiza", precio: 22000, desc: "Salchicha suiza, lechuga, chongo, queso, salsas y chimichurri." },
      { id: 55, nombre: "Salchipapa Suiza Pollo", precio: 22000, desc: "Salchicha suiza y trozos de pollo al carbón, lechuga, chongo, queso, salsas y chimichurri." },
      { id: 56, nombre: "Salchipapa Mixta", precio: 22000, desc: "Trozos de pollo y cerdo al carbón, lechuga, chongo, queso, salsas y chimichurri." },
      { id: 57, nombre: "Salchipapa Zona", precio: 24000, desc: "Chorizo, butifarra, cerdo, maíz, tocineta, queso gratinado, queso costeño, lechuga, chongo, salsas y chimichurri." }
    ]
  },
  {
    categoria: "Chuzitos",
    items: [
      { id: 58, nombre: "Chuzito Trifásico", precio: 22000, desc: "Chorizo, butifarra, cerdo, bollito de maíz, chongo, queso, salsas y chimichurri." },
      { id: 59, nombre: "Chuzito de Pollo", precio: 22000, desc: "Trozos de pollo al carbón, bollito de maíz, chongo, queso, salsas y chimichurri." },
      { id: 60, nombre: "Chuzito Mixto", precio: 22000, desc: "Trozos de pollo y cerdo al carbón, bollito de maíz, maíz, chongo, queso, salsas y chimichurri." },
      { id: 61, nombre: "Chuzito Ranchipollo", precio: 22000, desc: "Ranchera y trozos de pollo al carbón, bollito de maíz, maíz, chongo, queso, salsas y chimichurri." },
      { id: 62, nombre: "Chuzito Suizo Pollo", precio: 22000, desc: "Suiza y trozos de pollo al carbón, bollito de maíz, maíz, chongo, queso, salsas y chimichurri." },
      { id: 63, nombre: "Chuzito Zona", precio: 24000, desc: "Chorizo, butifarra, cerdo, maíz, tocineta, queso gratinado, bollito de maíz, chongo, queso, salsas y chimichurri." }
    ]
  },
  {
    categoria: "Adicionales y Bebidas",
    items: [
      { id: 64, nombre: "Adicional Mozzarella", precio: 5000, desc: "Porción adicional de queso mozzarella." },
      { id: 65, nombre: "Adicional Maíz", precio: 5000, desc: "Porción adicional de maíz tierno." },
      { id: 66, nombre: "Porción de Papas", precio: 7000, desc: "Papas a la francesa adicionales." },
      { id: 67, nombre: "Coca-Cola Personal", precio: 5000, desc: "Bebida refrescante personal." },
      { id: 68, nombre: "Coca-Cola Litro", precio: 8000, desc: "Botella 1 Litro." },
      { id: 69, nombre: "Jugo del Valle", precio: 4000, desc: "Jugo embotellado." },
      { id: 70, nombre: "Jugo Hit", precio: 5000, desc: "Jugo de frutas." },
      { id: 71, nombre: "Agua", precio: 4000, desc: "Botella de agua." },
      { id: 72, nombre: "Canada Dry", precio: 6000, desc: "Ginger ale." },
      { id: 73, nombre: "Hatsu", precio: 6000, desc: "Té Hatsu." },
      { id: 74, nombre: "Coronita", precio: 5000, desc: "Cerveza Coronita." },
      { id: 75, nombre: "Stella Artois", precio: 6000, desc: "Cerveza Stella Artois." }
    ]
  }
];
