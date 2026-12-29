places.push(...[
  {
    "base": "gotemba",
    "id": "G1-0",
    "day": "gotemba1",
    "shortName": "Salida Shinjuku",
    "title": "Tren directo de Shinjuku a Gotemba",
    "jp": "新宿駅・ロマンスカー ふじさん",
    "lat": 35.6908,
    "lng": 139.7003,
    "city": "Tokio",
    "time": "Mañana",
    "price": "Billete con reserva",
    "activity": "Traslado directo desde el OMO5 Tokyo Otsuka hasta Shinjuku (unos 12 min en línea Yamanote) y salida en el Romancecar Fujisan, directo hasta Gotemba.",
    "desc": "Todos los asientos son reservados y hay pocas salidas al día.",
    "tip": "Enviad las maletas grandes de Tokio al hotel de Nagoya y viajad con equipaje para una noche.",
    "type": "start",
    "sourceUrl": "https://www.odakyu.jp/english/",
    "sourceLabel": "Odakyu"
  },
  {
    "base": "gotemba",
    "id": "G1-1",
    "day": "gotemba1",
    "shortName": "Santuario Sengen",
    "title": "Santuario Niihashi Sengen",
    "jp": "新橋浅間神社",
    "lat": 35.3006,
    "lng": 138.9305,
    "city": "Gotemba",
    "time": "Mediodía · 30 min",
    "price": "Gratis",
    "activity": "Parada corta en un santuario dedicado al Fuji, muy cerca de la estación.",
    "desc": "Uno de los santuarios ligados al culto a la montaña.",
    "tip": "Dejad antes las mochilas en el hotel o en una taquilla de la estación.",
    "photo": {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Niihashi-sengen-jinja%2002.jpg?width=900",
      "alt": "Santuario Niihashi Sengen en Gotemba",
      "source": "https://commons.wikimedia.org/wiki/File:Niihashi-sengen-jinja_02.jpg",
      "credit": "Suikotei · CC BY-SA 4.0 · Wikimedia Commons"
    },
    "type": "attraction"
  },
  {
    "base": "gotemba",
    "id": "G1-2",
    "day": "gotemba1",
    "shortName": "Premium Outlets",
    "title": "Gotemba Premium Outlets con vistas al Fuji",
    "jp": "御殿場プレミアム・アウトレット",
    "lat": 35.3083,
    "lng": 138.9639,
    "city": "Gotemba",
    "time": "13:30 - 19:00",
    "price": "Entrada libre / compras",
    "activity": "Tarde de compras en el outlet más popular de Japón, con unas 300 tiendas y restaurantes y el Fuji de fondo si está despejado.",
    "desc": "Hay autobús gratuito desde la estación de Gotemba, unos 15-20 minutos.",
    "tip": "En verano el Fuji suele taparse: las mejores opciones de verlo son a primera hora de la mañana.",
    "photo": {
      "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Gotemba%20premium%20outlets1.jpg?width=900",
      "alt": "Gotemba Premium Outlets",
      "source": "https://commons.wikimedia.org/wiki/File:Gotemba_premium_outlets1.jpg",
      "credit": "CC BY-SA 3.0 · Wikimedia Commons"
    },
    "type": "attraction",
    "sourceUrl": "https://www.japan-guide.com/e/e5213.html",
    "sourceLabel": "japan-guide"
  },
  {
    "base": "gotemba",
    "id": "G1-3",
    "day": "gotemba1",
    "shortName": "Onsen y noche",
    "title": "Onsen Konohana no Yu y noche junto al outlet",
    "jp": "木の花の湯・HOTEL CLAD",
    "lat": 35.3096,
    "lng": 138.966,
    "city": "Gotemba",
    "time": "19:30",
    "price": "Alojamiento pendiente",
    "activity": "Baño termal y noche en el Hotel Clad, dentro del propio complejo del outlet.",
    "desc": "Es la opción más cómoda para una sola noche; el onsen también admite visitas de día.",
    "tip": "Pedid habitación con vistas al Fuji. En agosto conviene reservar con mucha antelación.",
    "type": "attraction"
  }
]);

Object.assign(routesData, {
 "gotemba1": [
  {
   "from": [35.6908, 139.7003],
   "to": [35.3006, 138.9305],
   "type": "rail",
   "duration": "Romancecar, alrededor de 1 h 40"
  },
  {
   "from": [35.3006, 138.9305],
   "to": [35.3083, 138.9639],
   "type": "bus",
   "duration": "bus gratuito desde la estación, 15-20 min"
  },
  {
   "from": [35.3083, 138.9639],
   "to": [35.3096, 138.966],
   "type": "walk",
   "duration": "a pie, mismo complejo"
  }
 ]
});
