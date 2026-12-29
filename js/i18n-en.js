/* ═══════════════════════════════════════════════════════════════
   ARMONY BAKERY — i18n-en.js
   Textos en inglés. Lo usan dos cosas:
     · tools/build-en.mjs  → genera en.html y catalogo-en.html
     · el navegador        → traduce lo que se pinta con JavaScript
                             (catálogo y cotizador)
   Solo cambia lo que se VE. Los valores internos (y lo que recibe la
   pastelería) siguen en español.
   ═══════════════════════════════════════════════════════════════ */
(function (root) {
  'use strict';

  var T = {
    /* Navegación */
    'Pasteles': 'Cakes', 'Colecciones': 'Collections', 'Lo más pedido': 'Best sellers', 'A tu medida': 'Made to order',
    'Catálogo completo': 'Full catalog', 'Cafetería': 'Café', 'Nuestra cafetería': 'Our café', 'Postres': 'Desserts',
    'Menú': 'Menu', 'Nosotras': 'About us', 'Nuestra historia': 'Our story', 'Preguntas frecuentes': 'Frequently asked questions',
    'Visítanos': 'Visit us', 'Cotizar pastel': 'Get a cake quote', 'Catálogo': 'Catalog', 'Historia': 'Our story',
    'Cotizar mi pastel': 'Quote my cake', 'Inicio': 'Home', 'Ver el menú': 'View the menu',
    'Navegación principal': 'Main navigation', 'Armony Bakery — Inicio': 'Armony Bakery — Home', 'Abrir cotizador': 'Open quote builder',
    'Menú móvil': 'Mobile menu', 'Ruta de navegación': 'Breadcrumb',

    /* Portada */
    'Pastelería artesanal · Cafetería · Panamá': 'Artisan bakery · Café · Panama',
    'Los mejores momentos': 'The best moments', 'merecen algo': 'deserve something', 'delicioso.': 'delicious.',
    'Desde el pastel de tus sueños hasta tu café favorito. Creamos momentos especiales para celebrar y disfrutar todos los días.': 'From the cake of your dreams to your favorite coffee. We create special moments to celebrate and enjoy every day.',
    'Descubre nuestra cafetería': 'Discover our café', 'Sunset Strip · Vía Israel · Ciudad de Panamá': 'Sunset Strip · Vía Israel · Panama City',
    'Portada Armony Bakery': 'Armony Bakery home', 'Descubrir Armony': 'Discover Armony', 'Celebra o disfruta con Armony': 'Celebrate or enjoy with Armony',
    'Celebra con Armony': 'Celebrate with Armony', 'Pasteles personalizados para momentos': 'Custom cakes for unforgettable', 'inolvidables.': 'moments.',
    'Explorar pasteles': 'Explore cakes', 'Disfruta Armony': 'Enjoy Armony', 'Café, desayunos y postres para disfrutar': 'Coffee, breakfast and desserts to enjoy',
    'todos los días.': 'every day.', 'Conoce nuestra cafetería': 'Meet our café',

    /* Cafetería */
    'Los pequeños momentos también merecen': 'Little moments deserve to be', 'celebrarse.': 'celebrated too.',
    'En Armony encontrarás mucho más que pasteles. Un buen café, desayunos deliciosos, postres artesanales y un espacio para disfrutar, compartir y hacer una pausa en tu día.': 'At Armony you will find much more than cakes: great coffee, delicious breakfasts, artisan desserts and a place to enjoy, share and take a break.',
    'Tu pausa favorita': 'Your favorite break',
    'Desde el primer café de la mañana hasta una bebida refrescante por la tarde. Siempre hay una buena razón para visitarnos.': 'From your first coffee of the morning to a refreshing afternoon drink. There is always a good reason to visit.',
    'Mañanas con Armony': 'Mornings at Armony',
    'Comienza el día con algo delicioso: servimos desayunos y brunch todos los días.': 'Start the day with something delicious: we serve breakfast and brunch every day.',
    'Un antojo irresistible': 'An irresistible treat',
    'Postres artesanales, sabores que enamoran y pequeños caprichos que hacen cualquier día especial.': 'Artisan desserts, flavors to fall for and small indulgences that make any day special.',
    'Tu nuevo lugar favorito': 'Your new favorite spot',
    'Para encontrarte con amigos, disfrutar de un momento para ti o simplemente dejarte consentir.': 'Meet friends, enjoy a moment to yourself or simply treat yourself.',
    '¿Qué se te antoja': 'What are you craving', 'hoy?': 'today?', 'Descubre todos los sabores que tenemos para ti.': 'Discover all the flavors we have for you.',
    'Café con arte latte y bagel de desayuno en la terraza de Armony': 'Latte art and a breakfast bagel on the Armony terrace',
    'Tostadas francesas con frutos rojos y tocino': 'French toast with berries and bacon',
    'Cuatro manos comparten postres artesanales de Armony': 'Four hands sharing Armony artisan desserts',
    'Terraza de Armony Bakery con mesas entre plantas': 'Armony Bakery terrace with tables among plants',
    'Mesa con bagels, croissant salado y bebidas frías vista desde arriba': 'Table with bagels, a savory croissant and cold drinks seen from above',

    /* Visítanos */
    'Cafetería en Ciudad de Panamá': 'Café in Panama City', 'Tu próxima parada deliciosa en': 'Your next delicious stop in', 'Panamá.': 'Panama.',
    'En el corazón de la ciudad, muy cerca del icónico Tornillo, te espera un espacio donde el buen café, la pastelería artesanal y los pequeños momentos se encuentran.': 'In the heart of the city, close to the iconic F&F Tower (“El Tornillo”), great coffee, artisan baking and little moments come together.',
    'Ubicación': 'Location', 'Sunset Strip, Vía Israel.': 'Sunset Strip, Vía Israel.', 'Planta baja, local 26.': 'Ground floor, unit 26.',
    'Ciudad de Panamá, Panamá.': 'Panama City, Panama.', 'Horarios': 'Opening hours', 'Lunes a sábado': 'Monday to Saturday', 'Domingo': 'Sunday',
    'Cómo llegar': 'Get directions', 'Mira cómo llegar': 'Watch how to get here', 'Escríbenos': 'Message us',
    'Por Vía Israel hasta Sunset Strip Plaza, en 18 segundos.': 'Along Vía Israel to Sunset Strip Plaza, in 18 seconds.',
    'Pastelería artesanal, café y desayunos en Panamá, a pocos pasos de la F&F Tower, conocida como el Tornillo.': 'Artisan bakery, coffee and breakfast in Panama, steps from the F&F Tower, known as El Tornillo.',
    'Armony Bakery · Sunset Strip Plaza, planta baja, local 26': 'Armony Bakery · Sunset Strip Plaza, ground floor, unit 26',
    'Ver mapa': 'Show map', 'Abrir en Google Maps': 'Open in Google Maps', 'Mapa de Armony Bakery en Sunset Strip Plaza': 'Map of Armony Bakery at Sunset Strip Plaza',
    'Dos amigas se toman una foto con la torre F&F, el Tornillo, al fondo': 'Two friends taking a photo with the F&F Tower behind them',
    'Video: cómo llegar a Armony Bakery por Vía Israel': 'Video: how to get to Armony Bakery along Vía Israel',
    'Clientas disfrutan bebidas de Armony en una mesa de la terraza': 'Guests enjoying Armony drinks at a terrace table',

    /* Colecciones y destacados */
    'Nuestras colecciones': 'Our collections', 'Diseñadas para cada historia': 'Designed for every story',
    'Desde cumpleaños hasta eventos especiales, cada colección tiene su propia personalidad.': 'From birthdays to special events, every collection has its own personality.',
    'Cumpleaños': 'Birthday', 'Explorar': 'Explore', 'Infantiles': 'Kids', 'Florales': 'Floral', 'Para ellos': 'For him', 'Dos pisos': 'Two tiers',
    'Rectangulares': 'Sheet cakes', 'Ver todo el catálogo': 'See the full catalog', 'Más de 40 diseños disponibles': 'More than 40 designs available', 'Privacidad': 'Privacy', '. Todos los derechos reservados. ·': '. All rights reserved. ·', '© 2026 Armony Bakery. Todos los derechos reservados. ·': '© 2026 Armony Bakery. All rights reserved. ·',
    'Pastel Talavera Cítrico — Colección Cumpleaños': 'Citrus Talavera Cake — Birthday collection',
    'Colección Vintage': 'Vintage collection', 'Colección Infantiles': 'Kids collection', 'Colección Florales': 'Floral collection',
    'Colección Para ellos': 'For him collection', 'Colección Dos pisos': 'Two-tier collection', 'Colección Rectangulares': 'Sheet cake collection',
    'Pasteles destacados': 'Featured cakes', 'Una selección de nuestros diseños más queridos, listos para inspirar el tuyo.': 'A selection of our most loved designs, ready to inspire yours.',
    'Cotizar': 'Get a quote', 'Ver catálogo completo': 'See the full catalog',

    /* A tu medida */
    'Tu idea,': 'Your idea,', 'nuestra creación': 'our creation',
    '¿Tienes una visión en mente? Cuéntanosla. Trabajamos contigo para dar vida al diseño que siempre imaginaste: colores, figuras, personajes, flores, texturas y más.': 'Do you have a vision in mind? Tell us. We work with you to bring the design you imagined to life: colors, figures, characters, flowers, textures and more.',
    'Consulta de diseño incluida': 'Design consultation included', 'Colores a tu elección': 'Your choice of colors', 'Figuras, letras y detalles 3D': 'Figures, lettering and 3D details',
    'Fotos comestibles disponibles': 'Edible photos available', 'Entrega o recogida coordinada': 'Delivery or pickup by arrangement',
    'Subir foto y cotizar': 'Upload photo', '¿Buscas un diseño diferente? Envíanos una foto de referencia.': 'Looking for a different design? Send us a reference photo.',
    'Consultar mi diseño': 'Ask about my design', 'Qué incluye': 'What is included',
    'Proceso artesanal de elaboración y decoración de un pastel Armony Bakery': 'Artisan baking and decorating of an Armony Bakery cake',

    /* Postres */
    'Más que pasteles': 'More than cakes', 'Postres artesanales': 'Artisan desserts',
    'Complementa tu celebración con postres elaborados artesanalmente. Disponibles en tres presentaciones.': 'Complete your celebration with handmade desserts. Available in three sizes.',
    'Pie de Limón': 'Lemon Pie', 'Pie de Maracuyá': 'Passion Fruit Pie', 'Pie de Manzana': 'Apple Pie', 'Flan Caramelizado': 'Caramel Flan',
    'Cake de Limón con Bluberries': 'Lemon Blueberry Cake', 'Cheesecake de frutos rojos': 'Red Berry Cheesecake', 'Cheesecake de maracuyá': 'Passion Fruit Cheesecake',
    'Cake de zanahoria': 'Carrot Cake', 'Preguntar por postres': 'Ask about desserts',
    'Pie de Limón artesanal Armony Bakery': 'Armony Bakery artisan lemon pie', 'Pie de Maracuyá artesanal Armony Bakery': 'Armony Bakery artisan passion fruit pie',
    'Pie de Manzana artesanal Armony Bakery': 'Armony Bakery artisan apple pie', 'Flan Caramelizado artesanal Armony Bakery': 'Armony Bakery artisan caramel flan',
    'Cake de Limón con Bluberries Armony Bakery': 'Armony Bakery lemon blueberry cake', 'Cheesecake de frutos rojos Armony Bakery': 'Armony Bakery red berry cheesecake',
    'Cheesecake de maracuyá Armony Bakery': 'Armony Bakery passion fruit cheesecake', 'Cake de zanahoria Armony Bakery': 'Armony Bakery carrot cake',

    /* Historia, opiniones, preguntas */
    'Hecho con amor': 'Made with love', 'desde Panamá': 'in Panama', 'Nació de una': 'Born from a', 'pasión genuina': 'genuine passion',
    'Armony Bakery nació de un amor profundo por la repostería y el deseo de hacer que cada celebración sea verdaderamente memorable. Cada pastel es elaborado artesanalmente con ingredientes cuidadosamente seleccionados.': 'Armony Bakery was born from a deep love of baking and the wish to make every celebration truly memorable. Every cake is handmade with carefully selected ingredients.',
    'Creemos que un pastel es mucho más que un postre: es el centro de la mesa, el primer recuerdo que fotografías y el que aparece en tus historias. Por eso ponemos en cada creación todo nuestro corazón.': 'We believe a cake is much more than dessert: it is the center of the table, the first memory you photograph and the one that shows up in your stories. That is why we put our whole heart into each creation.',
    'Ingredientes frescos': 'Fresh ingredients', 'Entrega puntual': 'On-time delivery', 'Calidad garantizada': 'Guaranteed quality',
    'Equipo de Armony Bakery elaborando pasteles artesanales en Panamá': 'The Armony Bakery team making artisan cakes in Panama', 'Nuestros valores': 'Our values',
    'Lo que dicen': 'What people say', 'Clientes que nos eligen': 'Customers who choose us', 'siempre': 'again and again', '5 estrellas': '5 stars',
    '"El pastel de cumpleaños de mi hija quedó increíble. El sabor a vainilla con dulce de leche fue el favorito de todos. ¡Ya pedimos la del año que viene!"': '"My daughter’s birthday cake turned out amazing. Vanilla with dulce de leche was everyone’s favorite. We have already ordered next year’s!"',
    '"Pedí un pastel Red Velvet para la oficina y fue un éxito total. Muy profesionales en la coordinación y la entrega fue perfectamente a tiempo."': '"I ordered a Red Velvet cake for the office and it was a total hit. Very professional coordination and delivery was right on time."',
    '"El diseño personalizado superó mis expectativas. Enviaron foto antes de la entrega y quedé sin palabras. Los recomiendo al 100%."': '"The custom design exceeded my expectations. They sent a photo before delivery and I was speechless. I recommend them 100%."',
    'vía Instagram': 'via Instagram', 'vía WhatsApp': 'via WhatsApp', 'vía Facebook': 'via Facebook',
    'Todo lo que necesitas saber': 'Everything you need to know', '¿Con cuánto tiempo debo hacer mi pedido?': 'How far in advance should I order?',
    'Recomendamos al menos 48 horas de anticipación para pasteles estándar. Para diseños personalizados complejos o eventos grandes, lo ideal es 4–5 días.': 'We recommend at least 48 hours’ notice for standard cakes. For complex custom designs or large events, 4–5 days is ideal.',
    '¿Hacen entregas a domicilio?': 'Do you deliver?',
    'Sí, coordinamos entregas. El costo varía según la zona en Panamá. Puedes consultarlo directamente por WhatsApp cuando hagas tu pedido.': 'Yes, we arrange deliveries. The cost depends on the area in Panama. Ask us on WhatsApp when you order.',
    '¿Cuáles son los sabores de bizcocho disponibles?': 'Which cake flavors are available?',
    'Ofrecemos: Vainilla, Chocolate, Marmoleado, Zanahoria, Limón, Limón con Blueberries, Naranja y Red Velvet. Usa nuestro cotizador para ver todas las combinaciones.': 'We offer: vanilla, chocolate, marble, carrot, lemon, lemon blueberry, orange and red velvet. Use our quote builder to see every combination.',
    '¿Cómo funciona el cotizador?': 'How does the quote builder work?',
    'Seleccionas tu bizcocho, relleno, cobertura y tamaño, y obtienes un precio estimado. Al terminar, te enviamos directamente a WhatsApp con toda la información lista.': 'Choose your cake, filling, frosting and size to get an estimated price. Then we take you straight to WhatsApp with everything ready.',
    '¿Puedo enviar una foto de referencia?': 'Can I send a reference photo?',
    '¡Claro! Puedes enviarnos referencias por WhatsApp: fotos, bocetos o capturas de Instagram y Pinterest. Con eso damos una propuesta más precisa.': 'Of course! Send references on WhatsApp: photos, sketches or screenshots from Instagram and Pinterest. That helps us make a more precise proposal.',
    '¿Qué métodos de pago aceptan?': 'Which payment methods do you accept?',
    'Coordinamos el método de pago directamente por WhatsApp al confirmar tu pedido. Contáctanos y con gusto te indicamos las opciones disponibles.': 'We arrange payment on WhatsApp when we confirm your order. Contact us and we will gladly share the options.',
    '¿Tienes otra pregunta?': 'Have another question?', 'Escribirnos por WhatsApp': 'Message us on WhatsApp',

    /* Pie */
    'Pasteles artesanales que cuentan historias.': 'Artisan cakes that tell stories.', 'Redes sociales': 'Social media', 'Navegación del footer': 'Footer navigation',
    'FAQ': 'FAQ', 'Contacto': 'Contact', 'Sunset Strip, Vía Israel. Planta baja, local 26.': 'Sunset Strip, Vía Israel. Ground floor, unit 26.',
    'Cotizar ahora': 'Get a quote', '© 2024 Armony Bakery. Todos los derechos reservados.': '© 2024 Armony Bakery. All rights reserved.',
    'Contactar por WhatsApp': 'Contact us on WhatsApp',

    /* Catálogo (página) */
    'Nuestros pasteles': 'Our cakes', 'Diseños únicos para celebraciones únicas. Todos los pasteles son 100% artesanales y personalizables.': 'Unique designs for unique celebrations. Every cake is 100% handmade and customizable.',
    'Buscar pasteles': 'Search cakes', 'Filtrar': 'Filter', 'Limpiar': 'Clear', 'Colección': 'Collection', 'Todas': 'All', 'Forma': 'Shape', 'Pisos': 'Tiers', 'Todos': 'All',
    '1 piso': '1 tier', '2 pisos': '2 tiers', 'Precio máximo:': 'Maximum price:', 'Ordenar por': 'Sort by', 'Por defecto': 'Default',
    'Precio: menor a mayor': 'Price: low to high', 'Precio: mayor a menor': 'Price: high to low', 'Nombre A–Z': 'Name A–Z',
    '¿No encuentras lo que buscas?': 'Can’t find what you’re looking for?', 'Cargando…': 'Loading…', 'Cargando catálogo…': 'Loading catalog…',
    '¿No ves exactamente lo que buscas?': 'Don’t see exactly what you want?', 'Todos nuestros diseños son personalizables. Cuéntanos tu idea.': 'All our designs can be customized. Tell us your idea.',
    'Pedir diseño personalizado': 'Request a custom design', 'Cotizar por WhatsApp': 'Ask on WhatsApp', 'Usar cotizador': 'Use quote builder',
    'Buscar por nombre, sabor, ocasión…': 'Search by name, flavor, occasion…', 'Filtros': 'Filters', 'Limpiar todos los filtros': 'Clear all filters',
    'Filtrar por colección': 'Filter by collection', 'Filtrar por forma': 'Filter by shape', 'Filtrar por número de pisos': 'Filter by number of tiers',
    'Precio máximo': 'Maximum price', 'Ordenar resultados': 'Sort results', 'Catálogo de pasteles': 'Cake catalog', 'Detalle del producto': 'Product details', 'Cerrar': 'Close',
    'No encontramos pasteles con esos filtros.': 'No cakes match those filters.', 'Limpiar filtros': 'Clear filters', 'No se pudo cargar el catálogo.': 'The catalog could not be loaded.',
    'Destacado': 'Featured', 'Consultar precio': 'Ask for price', 'Forma:': 'Shape:', 'Pisos:': 'Tiers:', 'Anticipación:': 'Notice:', 'Tamaño / variante': 'Size / option',
    '72 horas mínimo': '72 hours minimum', '5 días mínimo': '5 days minimum',
    /* valores de filtros y etiquetas (formatLabel) */
    'Pastel Vintage con Frambuesas': 'Vintage Raspberry Cake', 'Cumpleanos': 'Birthday', 'Vintage': 'Vintage', 'Hombres': 'For him', 'Dos Pisos': 'Two Tiers', 'Redondo': 'Round', 'Rectangular': 'Rectangular',
    'Corazón': 'Heart', 'Corazon': 'Heart', 'Cuadrado': 'Square',

    /* Cotizador */
    'Cotizador de pasteles': 'Cake quote builder', 'Cerrar cotizador': 'Close quote builder', 'Cotiza tu pastel': 'Quote your cake',
    'Guía de precios. El precio final se confirma por WhatsApp.': 'Price guide. The final price is confirmed on WhatsApp.', 'Pasos del cotizador': 'Quote builder steps',
    'Anterior': 'Back', 'Siguiente': 'Next', 'Enviar por WhatsApp': 'Send on WhatsApp',
    'Sabor': 'Flavor', 'Relleno': 'Filling', 'Resumen': 'Summary', 'Bizcocho': 'Cake', 'Cobertura': 'Frosting', 'Tamaño': 'Size', 'Porciones': 'Servings',
    'Foto de referencia': 'Reference photo', 'Diseño': 'Design',
    'Vainilla': 'Vanilla', 'Chocolate': 'Chocolate', 'Marmoleado': 'Marble', 'Zanahoria': 'Carrot', 'Limón': 'Lemon', 'Limón con blueberries': 'Lemon blueberry',
    'Naranja': 'Orange', 'Guineo caramelizado': 'Caramelized banana', 'Red Velvet': 'Red Velvet',
    'Dulce de leche': 'Dulce de leche', 'Ganache de chocolate': 'Chocolate ganache', 'Frosting de queso crema': 'Cream cheese frosting', 'Crema de avellana': 'Hazelnut cream',
    'Frosting de queso crema con salsa de blueberries': 'Cream cheese frosting with blueberry sauce', 'Brigadeiro de limón': 'Lemon brigadeiro', 'Curd de limón': 'Lemon curd',
    'Chocolate blanco': 'White chocolate', 'Frosting de queso crema con salsa de frutos rojos': 'Cream cheese frosting with red berry sauce',
    'Elige el sabor de tu pastel': 'Choose your cake flavor', 'Sabores estándar — incluidos en el precio': 'Standard flavors — included in the price', 'Incluido': 'Included',
    'Sabores especiales': 'Special flavors', 'Los sabores especiales tienen un recargo de': 'Special flavors have a surcharge of', '(a confirmar)': '(to be confirmed)',
    'a confirmar por WhatsApp': 'to be confirmed on WhatsApp', 'Selecciona un sabor primero.': 'Choose a flavor first.', '¿Con qué relleno?': 'Which filling?',
    'Elige un relleno compatible. Ya está incluido en el recargo especial — no se cobra por separado.': 'Choose a compatible filling. It is included in the special surcharge — no extra charge.',
    'Sabor:': 'Flavor:', '. Rellenos incluidos en el precio:': '. Fillings included in the price:', 'No pudimos calcular el precio': 'We could not calculate the price',
    'No pudimos calcular automáticamente esta combinación. Contáctanos por WhatsApp para confirmar el precio.': 'We could not calculate this combination automatically. Message us on WhatsApp to confirm the price.',
    'Código': 'Code', 'Pastel': 'Cake', 'Variante': 'Option', 'Precio base': 'Base price', 'Precio estimado': 'Estimated price', 'Anticipación': 'Notice',
    'El precio final se confirma por WhatsApp. Puede variar según decoración y detalles adicionales.': 'The final price is confirmed on WhatsApp. It may vary with decoration and extra details.',
    '¿Tienes una idea en mente? Sube una fotografía del diseño que te gustaría cotizar.': 'Have an idea in mind? Upload a photo of the design you would like quoted.',
    'CAMBIAR FOTO': 'CHANGE PHOTO', 'ELIMINAR': 'REMOVE', 'Arrastra una imagen aquí o presiona el botón.': 'Drag an image here or press the button.',
    'JPG · PNG · WebP — máximo 10 MB': 'JPG · PNG · WebP — 10 MB maximum', 'SELECCIONAR FOTO': 'CHOOSE PHOTO',
    'La imagen se utilizará únicamente para preparar tu cotización. No se comparte.': 'The image is used only to prepare your quote. It is not shared.',
    'Continuar sin fotografía →': 'Continue without a photo →', 'Fotografía de referencia seleccionada': 'Selected reference photo',
    'La imagen supera el límite de 10 MB.': 'The image is over the 10 MB limit.', 'Este formato no es compatible. Utiliza JPG, PNG o WebP.': 'This format is not supported. Use JPG, PNG or WebP.',
    'No pudimos procesar esta fotografía. Intenta con otra imagen.': 'We could not process this photo. Try another image.',
    'Este formato (HEIC) no es compatible con tu navegador. Convierte la imagen a JPG o PNG e inténtalo de nuevo.': 'Your browser does not support HEIC. Convert the image to JPG or PNG and try again.',
    '¿Cuántas porciones necesitas?': 'How many servings do you need?', 'Elige el rango aproximado de invitados:': 'Choose the approximate number of guests:',
    'Dos pisos (22 a 75)': 'Two tiers (22 to 75)', 'Varios tamaños': 'Various sizes', '21 a 55 porciones plancha': '21 to 55 servings, sheet cake', '1/4 o 1/2 plancha': '1/4 or 1/2 sheet',
    'Forma del pastel': 'Cake shape', '¿Cuántos pisos?': 'How many tiers?', '⭕ Redondo': '⭕ Round', '▬ Rectangular': '▬ Rectangular', '❤️ Corazón': '❤️ Heart', '⬛ Cuadrado': '⬛ Square',
    '¿Qué cobertura prefieres?': 'Which frosting do you prefer?', 'Crema de chantillí': 'Chantilly cream', 'Suave y ligera': 'Soft and light',
    'Firme y decorativa': 'Firm and decorative', 'Lisa, ideal para detalles': 'Smooth, great for details', 'Lo mejor de ambas': 'The best of both',
    'Cubierta de chocolate': 'Chocolate coating', 'Ganache intenso': 'Rich ganache', 'Otra / No sé': 'Other / Not sure', 'Lo conversamos por WhatsApp': 'We can discuss it on WhatsApp',
    'Cuéntanos tu diseño': 'Tell us about your design', 'Estos datos son opcionales pero nos ayudan a preparar una mejor propuesta.': 'These details are optional but help us prepare a better proposal.',
    'Tema o estilo del pastel': 'Cake theme or style', 'Ej: Jardín floral, Fútbol, Unicornio, Elegante…': 'e.g. Flower garden, Football, Unicorn, Elegant…',
    'Colores principales': 'Main colors', 'Ej: Blanco y dorado, Rosa y beige…': 'e.g. White and gold, Pink and beige…', 'Fecha del evento': 'Event date', 'Notas adicionales': 'Additional notes',
    'Mensaje para el pastel, alergias, referencias de fotos…': 'Message on the cake, allergies, photo references…',
    'Porciones aprox.': 'Approx. servings', 'Tema / estilo': 'Theme / style', 'Colores': 'Colors', 'Notas': 'Notes',
    '✨ Elegiste un sabor especial. Se aplicará un cargo adicional según el tamaño final (confirmado por WhatsApp).': '✨ You chose a special flavor. An extra charge applies depending on the final size (confirmed on WhatsApp).',
    '✅ ¡Tu solicitud está lista!': '✅ Your request is ready!', 'Código de solicitud:': 'Request code:', 'CONTINUAR A WHATSAPP': 'CONTINUE TO WHATSAPP',
    'Ocurrió un error al preparar tu solicitud.': 'Something went wrong while preparing your request.', 'REINTENTAR': 'TRY AGAIN', 'CONTINUAR SIN FOTO': 'CONTINUE WITHOUT PHOTO',
    'Preparando tu solicitud…': 'Preparing your request…', 'Subiendo fotografía…': 'Uploading photo…', 'Finalizando tu solicitud…': 'Finishing your request…', 'Procesando…': 'Processing…',
    'PREPARANDO…': 'PREPARING…', 'PREPARAR SOLICITUD': 'PREPARE REQUEST', 'Solicitud de diseño personalizado': 'Custom design request',
    'El precio se confirma por WhatsApp una vez revisados todos los detalles de diseño.': 'The price is confirmed on WhatsApp once we review all design details.',
    'Los servicios de cotización no están configurados. Contáctanos directamente por WhatsApp.': 'Quoting is not available. Please message us on WhatsApp.',
    'No pudimos crear tu solicitud.': 'We could not create your request.', 'No pudimos crear tu solicitud. Intenta nuevamente o contáctanos por WhatsApp.': 'We could not create your request. Try again or message us on WhatsApp.',
    'No pudimos subir tu fotografía. Puedes reintentar o continuar a WhatsApp y enviarla directamente en el chat.': 'We could not upload your photo. Try again, or continue to WhatsApp and send it in the chat.',
    'La fotografía no llegó al servidor. Puedes reintentar o continuar sin foto.': 'The photo did not reach the server. Try again or continue without it.',
    'No pudimos finalizar tu solicitud.': 'We could not finish your request.', 'No pudimos finalizar tu solicitud. Intenta nuevamente.': 'We could not finish your request. Please try again.',
    'Respuesta inesperada del servidor.': 'Unexpected response from the server.',

    /* Catering corporativo y eventos */
    'Catering y Eventos': 'Catering & Events', 'Explorar mini postres': 'Explore mini desserts',
    'Mini postres para empresas y': 'Mini desserts for companies and', 'eventos.': 'events.',
    'Una selección de mini postres artesanales para reuniones corporativas, celebraciones y ocasiones especiales.': 'A selection of artisan mini desserts for corporate meetings, celebrations and special occasions.',
    'Hechos para compartir': 'Made to share',
    'Los 16 mini postres': 'All 16 mini desserts',
    'por docena': 'per dozen',
    'Mini cheesecake de frutos rojos con fresa, frambuesa y lámina dorada, de Armony Bakery en Panamá': 'Mini red berry cheesecake with strawberry, raspberry and gold leaf, by Armony Bakery in Panama',
    'Mini cake de chocolate con crema, flor comestible y lazos de chocolate, postre para eventos de Armony Bakery': 'Mini chocolate cake with cream, edible flower and chocolate curls, event dessert by Armony Bakery',
    'Mini pie de limón con merengue dorado y lima, postre para catering de Armony Bakery': 'Mini lemon pie with torched meringue and lime, catering dessert by Armony Bakery',
    'Mini pavlova de merengue con kiwi, fresa y arándanos, mini postre de Armony Bakery': 'Mini meringue pavlova with kiwi, strawberry and blueberries, mini dessert by Armony Bakery',
    'Mini tres leches en vaso con fresa, merengue y chocolate, postre para empresas de Armony Bakery': 'Mini tres leches in a glass with strawberry, meringue and chocolate, corporate event dessert by Armony Bakery',
    'Precio por docena': 'Price per dozen',
    'Precio por media docena': 'Price per half dozen',
    'Precios en dólares, sujetos a cambio sin previo aviso.': 'Prices in US dollars, subject to change without notice.',
    'Condiciones de catering': 'Catering terms',
    'Pedido mínimo: US$75.': 'Minimum order: US$75.',
    'Haz tu pedido con una semana de anticipación.': 'Order one week in advance.',
    'Abono del 50% para confirmar.': '50% deposit to confirm.',
    'Delivery disponible con costo adicional según la ubicación.': 'Delivery available at an additional cost, depending on location.',
    'No ofrecemos montaje de mesas.': 'We do not offer table setup.',
    'Si necesitas delivery, en qué zona.': 'If you need delivery, to which area.',
    'Catering corporativo y eventos': 'Corporate & event catering',
    'Catering y eventos': 'Catering & events',
    'En Armony Bakery ofrecemos catering para empresas y eventos, especialmente mini postres. Cuéntanos qué estás planeando y pide tu cotización por WhatsApp.': 'At Armony Bakery we offer catering for companies and events, especially mini desserts. Tell us what you are planning and request your quote on WhatsApp.',
    'Solicitar cotización por WhatsApp': 'Request a quote on WhatsApp',
    'Ver mini postres': 'See mini desserts',
    'Elige los que te gustan y menciónalos al pedir tu cotización.': 'Pick the ones you like and mention them when you request your quote.',
    'Clásicos': 'Classics',
    'Cheesecakes y pies': 'Cheesecakes & pies',
    'Para personalizar': 'To personalize',
    'Mini Flan': 'Mini flan',
    'Mini Cake de Chocolate': 'Mini chocolate cake',
    'Mini Carrot Cake': 'Mini carrot cake',
    'Mini Brownies': 'Mini brownies',
    'Macarons': 'Macarons',
    'Mini Pavlova': 'Mini pavlova',
    'Mini Tres Leches': 'Mini tres leches',
    'Mini Cheesecake de Maracuyá': 'Mini passion fruit cheesecake',
    'Mini Cheesecake de Frutos Rojos': 'Mini red berry cheesecake',
    'Mini Pie de Maracuyá': 'Mini passion fruit pie',
    'Mini Pie de Limón': 'Mini lemon pie',
    'Mini Pecan Pie': 'Mini pecan pie',
    'Cake Pops': 'Cake pops',
    'Paletas de Cake': 'Cake popsicles',
    'Cupcakes Personalizados': 'Personalized cupcakes',
    'Galletas Decoradas': 'Decorated cookies',
    'Pide tu cotización': 'Request your quote',
    'Escríbenos por WhatsApp y cuéntanos:': 'Message us on WhatsApp and tell us:',
    'La fecha de tu evento.': 'The date of your event.',
    'Para cuántas personas es.': 'How many people it is for.',
    'Qué tienes en mente.': 'What you have in mind.',
    'Visítanos en Vía Israel': 'Visit us on Vía Israel',

    /* Desayunos & Brunch y textos SEO */
    'Desayunos & Brunch': 'Breakfast & Brunch',
    'Desayunos & Brunch todos los días': 'Breakfast & Brunch in Panama City, Every Day',
    'Cafetería y pastelería artesanal · Vía Israel, Panamá': 'Café & artisan bakery · Vía Israel, Panama',
    'Cafetería en Vía Israel con terraza': 'Café with a terrace on Vía Israel',
    'Cafetería con terraza en Vía Israel': 'Café with a terrace on Vía Israel',
    'Tostadas francesas con blueberries, fresas y tocino, desayuno en Armony Bakery': 'French toast with blueberries, strawberries and bacon, breakfast at Armony Bakery',
    'Terraza de Armony Bakery, cafetería en Vía Israel, con mesas entre plantas': 'Armony Bakery terrace, a café on Vía Israel, with tables among plants',
    'Ver desayunos y brunch': 'See breakfast & brunch',
    'Postres artesanales y pequeños caprichos, como nuestra tarta vasca de pistacho (Basque cheesecake).': 'Artisan desserts and small indulgences, like our pistachio Basque cheesecake.',
    'Vive la experiencia del desayuno tradicional panameño, disponible todos los días: la Cazuelita Panameña, con bistec picado, mini hojaldre, mini tortilla, mini carimañola, queso blanco y huevos revueltos. Incluye americano, capuchino o latte de 8 oz, sin recargo. Las leches especiales tienen un costo adicional.': 'Experience a traditional Panamanian breakfast, served every day: the Panamanian Breakfast Skillet, with chopped steak, a mini Panamanian fried bread, mini corn tortilla, mini cassava croquette, white cheese and scrambled eggs. Includes an 8 oz Americano, cappuccino or latte at no extra charge. Specialty milks cost extra.',
    'Planifica tu visita': 'Plan your visit',
    'Descubre todos los sabores que tenemos para ti. Nuestro menú digital está en español e inglés.': 'Discover all the flavors we have for you. Our digital menu is in English and Spanish.',
    'En el corazón de la ciudad, cerca de la F&F Tower (El Tornillo), te espera un espacio donde el buen café, la pastelería artesanal y los pequeños momentos se encuentran.': 'In the heart of the city, near the F&F Tower (“El Tornillo”), great coffee, artisan baking and little moments come together.',
    'Video de 18 segundos: por Vía Israel hasta Sunset Strip Plaza.': '18-second video: along Vía Israel to Sunset Strip Plaza.',
    'Pastelería artesanal, café y desayunos en Vía Israel, cerca de la F&F Tower, conocida como el Tornillo.': 'Artisan bakery, coffee and breakfast on Vía Israel, near the F&F Tower, known as El Tornillo.',
    'Pasteles de cumpleaños y personalizados para cada historia': 'Birthday and custom cakes for every story',
    'Pastel de la colección Vintage de Armony Bakery': 'Armony Bakery cake from the Vintage collection',
    'Pastel de la colección Infantiles de Armony Bakery': 'Armony Bakery cake from the Kids collection',
    'Pastel de la colección Florales de Armony Bakery': 'Armony Bakery cake from the Floral collection',
    'Pastel de la colección Para ellos de Armony Bakery': 'Armony Bakery cake from the For him collection',
    'Pastel de la colección Dos pisos de Armony Bakery': 'Armony Bakery cake from the Two-tier collection',
    'Pastel de la colección Rectangulares de Armony Bakery': 'Armony Bakery cake from the Sheet cake collection',
    'Pasteles de cumpleaños y personalizados': 'Birthday and custom cakes',
    'Diseños únicos para celebraciones únicas. Todos los pasteles son 100% artesanales y personalizables. Pastelería y cafetería en Vía Israel, Ciudad de Panamá.': 'Unique designs for unique celebrations. Every cake is 100% handmade and customizable. Bakery and café on Vía Israel, Panama City.',
    'Cafetería en Vía Israel con terraza, en Sunset Strip Plaza, cerca de la F&F Tower (El Tornillo). Vive la experiencia del desayuno tradicional panameño, todos los días, con la Cazuelita Panameña y El Chiricano. Menú en español e inglés y estacionamiento gratis la primera hora.': 'Coffee shop with a terrace on Vía Israel, in Sunset Strip Plaza, near the F&F Tower (“El Tornillo”). Experience a traditional Panamanian breakfast, every day, with the Panamanian Breakfast Skillet and El Chiricano. Menu in Spanish and English, and your first hour of parking is free.',
    'Desayunos tradicionales panameños': 'Traditional Panamanian Breakfasts',
    'Estamos cerca de El Tornillo, con terraza, menú en español e inglés y estacionamiento gratis la primera hora.': 'We are near El Tornillo, with a terrace, a menu in Spanish and English and free parking for the first hour.',
    'Más de nuestra carta de desayunos': 'More from our breakfast menu',
    'Carta de desayunos': 'Breakfast menu',
    'Cazuelita Panameña': 'Panamanian Breakfast Skillet',
    'El Chiricano': 'El Chiricano',
    'Parfait': 'Parfait',
    'Tostadas Francesas Blueberry': 'Blueberry French Toast',
    'Waffles con Huevos y Bacon': 'Waffles with Eggs & Bacon',
    'Croissant de Jamón y Queso con Café': 'Ham & Cheese Croissant with Coffee',
    'Bagel de Desayuno': 'Breakfast Bagel',
    'Tostada de Masa Madre con Aguacate': 'Sourdough Avocado Toast',
    'Desayuno panameño: bistec picado, mini hojaldre, mini tortilla, mini carimañola, queso blanco y huevos revueltos.': 'Panamanian breakfast: chopped steak, a mini Panamanian fried bread, mini corn tortilla, mini cassava croquette, white cheese and scrambled eggs.',
    'Pork belly crujiente, dos huevos revueltos, dos acompañamientos a elegir y queso blanco.': 'Crispy pork belly, two scrambled eggs, two sides of your choice and white cheese.',
    'Tostadas francesas con salsa de blueberries, blueberries frescos, bacon y huevos revueltos.': 'French toast with blueberry sauce, fresh blueberries, bacon and scrambled eggs.',
    'Waffles bañados con salsa de frutos rojos y miel, acompañados de huevos revueltos y bacon.': 'Waffles topped with mixed berry sauce and honey, served with scrambled eggs and bacon.',
    'Croissant de jamón y queso.': 'Ham and cheese croissant.',
    'Huevos revueltos, bacon, queso crema y cebolla caramelizada.': 'Scrambled eggs, bacon, cream cheese and caramelized onion.',
    'Tostada de pan de masa madre con aguacate, huevos revueltos y bacon.': 'Sourdough toast with avocado, scrambled eggs and bacon.',
    'Incluye americano, capuchino o latte de 8 oz, sin recargo. Las leches especiales tienen un costo adicional.': 'Includes an 8 oz Americano, cappuccino or latte at no extra charge. Specialty milks cost extra.',
    'Precios en dólares según el menú vigente.': 'Prices in US dollars, per the current menu.',
    'Café y algo dulce': 'Coffee and something sweet',
    'Acompaña tu visita con un espresso, un capuchino o un latte, y prueba nuestra tarta vasca de pistacho (Basque cheesecake).': 'Enjoy an espresso, cappuccino or latte, and try our pistachio Basque cheesecake.',
    '¿Celebras algo? Diseñamos pasteles de cumpleaños personalizados.': 'Celebrating something? We design custom birthday cakes.',
    'Nuestro menú digital está en español e inglés.': 'Our digital menu is in English and Spanish.',

    /* SEO fase 3 */
    'Café y postres con terraza': 'Coffee and desserts on our terrace',
    'Cafetería en Vía Israel para celebrar los': 'A coffee shop on Vía Israel to celebrate the',
    'pequeños momentos.': 'little moments.',
    'Tarta vasca de pistacho': 'Pistachio Basque cheesecake',
    'Nuestra tarta vasca de pistacho (Basque cheesecake) es uno de los postres artesanales de Armony. Acompáñala con un espresso, un capuchino o un latte en nuestra cafetería con terraza en Vía Israel.': 'Our pistachio Basque cheesecake is one of Armony’s artisan desserts. Enjoy it with an espresso, cappuccino or latte at our coffee shop with a terrace on Vía Israel.',
    'Ver pasteles personalizados en el catálogo': 'See custom cakes in the catalog',
    'Café y tarta vasca de pistacho': 'Coffee and pistachio Basque cheesecake',
    'Preguntas sobre desayunos y brunch': 'Breakfast and brunch questions',
    '¿Qué días hay desayunos y brunch?': 'Which days do you serve breakfast and brunch?',
    'Servimos desayunos y brunch todos los días.': 'We serve breakfast and brunch every day.',
    '¿Tienen terraza?': 'Do you have a terrace?',
    'Sí, nuestra cafetería tiene terraza.': 'Yes, our coffee shop has a terrace.',
    '¿Dónde queda la cafetería?': 'Where is the coffee shop?',
    'En Sunset Strip Plaza, Vía Israel, planta baja, local 26, cerca de la F&F Tower (El Tornillo).': 'At Sunset Strip Plaza, Vía Israel, ground floor, unit 26, near the F&F Tower (“El Tornillo”).',
    '¿El menú está en inglés?': 'Is the menu in English?',
    'Sí, nuestro menú digital está en español e inglés.': 'Yes, our digital menu is in English and Spanish.',
    'Pasteles personalizados por colección': 'Custom cakes by collection',
    'Pasteles de cumpleaños': 'Birthday cakes', 'Pasteles personalizados para celebrar otro año de vida.': 'Custom cakes to celebrate another year.',
    'Pasteles infantiles': 'Kids’ cakes', 'Personajes y colores vibrantes para los más pequeños.': 'Characters and bright colors for little ones.',
    'Pasteles para él': 'Cakes for him', 'Temáticas deportivas, musicales, profesionales y personalizadas.': 'Sports, music, professional and custom themes.',
    'Pasteles rectangulares': 'Sheet cakes', 'Perfectos para grupos grandes con presentación impecable.': 'Perfect for large groups, beautifully presented.',

    /* Catálogo: colecciones */
    'Vintage & Clásicos': 'Vintage & Classics', 'Elegantes & Florales': 'Elegant & Floral', 'Diseños para él': 'Designs for him', 'Postres Artesanales': 'Artisan Desserts'
  };

  /* Nombres y descripciones de los pasteles publicados: [es, en] */
  var P = [
    ['Pastel Talavera Cítrico', 'Citrus Talavera Cake', 'Diseño inspirado en la talavera, con líneas azules pintadas a mano y coronado con fresas y limones frescos.', 'Talavera-inspired design with hand-painted blue lines, topped with fresh strawberries and lemons.'],
    ['Pastel Ondas de Fresa', 'Strawberry Waves Cake', 'Ondas de buttercream rosado con fresas frescas y flores comestibles amarillas.', 'Pink buttercream waves with fresh strawberries and yellow edible flowers.'],
    ['Pastel Lazo Dorado', 'Golden Bow Cake', 'Acabado clásico en crema natural con mensaje "Happy Birthday" en script dorado.', 'Classic natural cream finish with "Happy Birthday" in gold script.'],
    ['Pastel Esmeralda con Moras', 'Emerald Blackberry Cake', 'Pastel en forma de caja de regalo, cubierto en verde esmeralda con moras frescas y mensaje dorado.', 'Gift-box shaped cake in emerald green with fresh blackberries and a gold message.'],
    ['Pastel Béisbol', 'Baseball Cake', 'Diseño deportivo con guante, pelota y gorra de béisbol sobre base de grama de buttercream.', 'Sporty design with glove, ball and cap on a buttercream grass base.'],
    ['Pastel Jardín Floral', 'Flower Garden Cake', 'Pieza escultural decorada con flores frescas multicolor y velas, para una celebración memorable.', 'A sculptural piece with multicolor fresh flowers and candles for a memorable celebration.'],
    ['Pastel Flores Rosadas', 'Pink Flowers Cake', 'Acabado en crema con flores rosadas frescas y mensaje "Happy Birthday" en dorado.', 'Cream finish with fresh pink flowers and "Happy Birthday" in gold.'],
    ['Pastel Balón de Fútbol', 'Soccer Ball Cake', 'Diseño de balón de fútbol en buttercream blanco y negro sobre base de grama verde.', 'Black and white buttercream soccer ball on a green grass base.'],
    ['Pastel Glam Rosas Rojas', 'Red Rose Glam Cake', 'Rosas rojas frescas y silueta de tacón en acabado blanco, para un regalo con estilo.', 'Fresh red roses and a high-heel silhouette on a white finish, a stylish gift.'],
    ['Pastel Abejitas y Margaritas', 'Bees and Daisies Cake', 'Abejitas y margaritas delicadas sobre fondo blanco, tierno y primaveral.', 'Delicate little bees and daisies on white, sweet and springlike.'],
    ['Pastel Rectangular Vintage Rosa', 'Vintage Pink Sheet Cake', 'Pastel rectangular con conchas de buttercream rosado y detalles de estilo vintage.', 'Sheet cake with pink buttercream shells and vintage details.'],
    ['Pastel Cancha de Fútbol', 'Soccer Field Cake', 'Pastel rectangular decorado como una cancha de fútbol completa, con porterías y balón.', 'Sheet cake decorated as a full soccer field with goals and ball.'],
    ['Pastel Naranja y Flores', 'Orange Blossom Cake', 'Acabado rústico tipo "naked cake" con rodajas de naranja y flores frescas.', 'Rustic naked cake with orange slices and fresh flowers.'],
    ['Pastel Cielo Estrellado', 'Starry Sky Cake', 'Fondo azul noche con luna y estrellas doradas, para los que sueñan despiertos.', 'Midnight blue with a golden moon and stars, for daydreamers.'],
    ['Pastel Noche Estrellada (Rectangular)', 'Starry Night Sheet Cake', 'Inspirado en "La noche estrellada", pintado a mano en tonos azules y dorados sobre base rectangular.', 'Inspired by "The Starry Night", hand-painted in blue and gold on a rectangular base.'],
    ['Pastel Corazón Thank You Universe', 'Thank You Universe Heart Cake', 'Pastel en forma de corazón con arte abstracto y mensaje personalizado.', 'Heart-shaped cake with abstract art and a custom message.'],
    ['Pastel Rectangular Velitas', 'Candles Sheet Cake', 'Pastel rectangular decorado con varias velas, ideal para celebraciones en grupo.', 'Sheet cake with many candles, ideal for group celebrations.'],
    ['Pastel Corazón Conchas de Mar', 'Seashell Heart Cake', 'Pastel en forma de corazón con conchas de azúcar y flores rosadas, inspirado en el mar.', 'Sea-inspired heart cake with sugar shells and pink flowers.'],
    ['Pastel Limón y Arándanos', 'Lemon Blueberry Cake Deluxe', 'Rodajas de limón, margaritas y arándanos frescos sobre acabado en crema natural.', 'Lemon slices, daisies and fresh blueberries on a natural cream finish.'],
    ['Pastel Frambuesas Frescas', 'Fresh Raspberry Cake', 'Coronado con un manto de frambuesas frescas sobre acabado clásico en crema.', 'Crowned with fresh raspberries on a classic cream finish.'],
    ['Pastel Gótico Rojo y Negro', 'Red and Black Gothic Cake', 'Acabado rojo intenso con flecos de cuentas negras, dramático y elegante.', 'Deep red with black bead fringe, dramatic and elegant.'],
    ['Pastel Carreras Personalizado', 'Custom Racing Cake', 'Hecho a mano con los mejores ingredientes disponibles en Panamá.', 'Handmade with the finest ingredients available in Panama.'],
    ['Pastel Happy Birthday Cursiva Dorada', 'Gold Script Birthday Cake', 'Acabado en crema natural con textura de líneas doradas y mensaje "Happy Birthday" en script.', 'Natural cream finish with gold line texture and "Happy Birthday" in script.'],
    ['Pastel Ilustrado de Cumpleaños', 'Illustrated Birthday Cake', 'Diseño ilustrado tipo caricatura, con vela de cumpleaños y sprinkles de colores.', 'Cartoon-style design with a birthday candle and colorful sprinkles.'],
    ['Pastel Rectangular Floral (25)', 'Floral Sheet Cake (25)', 'Clásico y delicioso, ideal para cualquier celebración.', 'Classic and delicious, ideal for any celebration.'],
    ['Pastel Rosas y Baby\'s Breath', 'Roses and Baby\'s Breath Cake', 'Pastel alto decorado con rosas y baby\'s breath en cascada.', 'Tall cake with cascading roses and baby\'s breath.'],
    ['Pastel Blanco Encaje Floral', 'White Floral Lace Cake', 'Dos pisos en blanco con encaje de buttercream y flores frescas.', 'Two white tiers with buttercream lace and fresh flowers.'],
    ['Pastel Corona Floral Fresca', 'Fresh Flower Crown Cake', 'Corona de flores frescas en tonos vino y rosado sobre base blanca.', 'A crown of fresh flowers in wine and pink tones on white.'],
    ['Pastel Realeza Roja', 'Royal Red Cake', 'Acabado rojo intenso con corona de cristales y listones, para una celebración de realeza.', 'Deep red with a crystal crown and ribbons for a royal celebration.'],
    ['Pastel Pétalos Rosados Happy Birthday', 'Pink Petals Birthday Cake', 'Pétalos rosados esparcidos con mensaje "Happy Birthday" en dorado.', 'Scattered pink petals with "Happy Birthday" in gold.'],
    ['Pastel Pétalos Carmesí Happy Birthday', 'Crimson Petals Birthday Cake', 'Pétalos en tonos carmesí con mensaje "Happy Birthday" en dorado.', 'Crimson petals with "Happy Birthday" in gold.'],
    ['Pastel Frambuesas Velas Doradas', 'Raspberry Gold Candle Cake', 'Corona de frambuesas frescas y velas doradas sobre encaje de buttercream.', 'Fresh raspberry crown and gold candles on buttercream lace.'],
    ['Pastel Blanco Confeti Pastel', 'Pastel Confetti Cake', 'Acabado blanco con sprinkles de colores pastel y lazo decorativo.', 'White finish with pastel sprinkles and a decorative bow.'],
    ['Pastel Negro Happy Birthday Frutos Rojos', 'Black Berry Birthday Cake', 'Acabado negro elegante con mensaje "Happy Birthday" en dorado y frutos rojos frescos.', 'Elegant black finish with "Happy Birthday" in gold and fresh berries.'],
    ['Pastel Corazón Personalizado (25)', 'Custom Heart Cake (25)', 'Pastel artesanal personalizable para tu celebración.', 'A customizable artisan cake for your celebration.'],
    ['Pastel Flores Silvestres', 'Wildflower Cake', 'Cubierto por completo de flores silvestres frescas de distintos colores.', 'Completely covered in colorful fresh wildflowers.'],
    ['Pastel Corona Negra Realeza', 'Royal Black Crown Cake', 'Acabado negro con corona ornamentada, dramático y sofisticado.', 'Black finish with an ornate crown, dramatic and sophisticated.'],
    ['Pastel Abstracto Personalizado', 'Custom Abstract Cake', null, null],
    ['Pastel Lazos Rosados', 'Pink Bows Cake', 'Acabado en crema con lazos rosados y motas decorativas.', 'Cream finish with pink bows and decorative dots.'],
    ['Pastel Mostaza con Perlas', 'Mustard Pearl Cake', 'Acabado texturizado en tono mostaza con perlas comestibles.', 'Textured mustard finish with edible pearls.'],
    ['Pastel Personaje Licenciado (revisar)', 'Character Cake', null, null],
    ['Pastel Rosa Velas Doradas', 'Pink Gold Candle Cake', 'Encaje de buttercream rosado con velas doradas y mensaje "Happy Birthday".', 'Pink buttercream lace with gold candles and "Happy Birthday".'],
    ['Pastel Rosa Dos Pisos Rosetones', 'Two-Tier Pink Rosette Cake', 'Dos pisos en rosa con rosetones y guirnaldas doradas.', 'Two pink tiers with rosettes and gold garlands.'],
    ['Pastel Rosa Corona de Princesa', 'Pink Princess Crown Cake', 'Acabado rosado con corona de cristales, ideal para fiestas de princesa.', 'Pink finish with a crystal crown, ideal for princess parties.'],
    ['Pastel Turquesa Happy Birthday', 'Turquoise Birthday Cake', 'Flores turquesa frescas con mensaje "Happy Birthday" en dorado.', 'Fresh turquoise flowers with "Happy Birthday" in gold.'],
    ['Pastel Blanco Perlas Cascada', 'White Pearl Cascade Cake', 'Dos pisos en blanco con cascada de perlas comestibles.', 'Two white tiers with a cascade of edible pearls.'],
    ['Pastel Azul Mariposas', 'Blue Butterflies Cake', 'Dos pisos en azul royal con mariposas plateadas y azules.', 'Two royal blue tiers with silver and blue butterflies.']
  ];
  P.forEach(function (p) { T[p[0]] = p[1]; if (p[2]) T[p[2]] = p[3]; });

  function tr(texto) {
    var s = String(texto), limpio = s.replace(/\s+/g, ' ').trim();
    if (!limpio) return s;
    var out = Object.prototype.hasOwnProperty.call(T, limpio) ? T[limpio] : porPatron(limpio);
    if (out === null || out === limpio) return s;
    return s.match(/^\s*/)[0] + out + s.match(/\s*$/)[0];
  }

  var R = [
    [/^Desde (\$[\d.]+)$/, 'From $1'],
    [/^Hasta (\$[\d.]+)$/, 'Up to $1'],
    [/^(\d+) pasteles?$/, function (m, n) { return n + (n === '1' ? ' cake' : ' cakes'); }],
    [/^(\d+) a (\d+) porciones$/, '$1 to $2 servings'],
    [/^(\d+)-(\d+) porciones$/, '$1-$2 servings'],
    [/^Dos pisos \(22-75 porciones\)$/, 'Two tiers (22-75 servings)'],
    [/^1\/([24]) de plancha$/, '1/$1 sheet'],
    [/^Ver detalles de (.+)$/, function (m, n) { return 'View details of ' + tr(n); }],
    [/^Cotizar (.+)$/, function (m, n) { return 'Get a quote for ' + tr(n); }],
    [/^Paso (\d+) de (\d+) — (.+)$/, function (m, a, b, c) { return 'Step ' + a + ' of ' + b + ' — ' + tr(c); }],
    [/^Paso (\d+): (.+)$/, function (m, a, c) { return 'Step ' + a + ': ' + tr(c); }],
    [/^para (.+)\. El recargo incluye uno de los rellenos compatibles\.$/, function (m, t) { return 'for ' + (t === 'este tamaño' ? 'this size' : t === 'el tamaño seleccionado' ? 'the selected size' : t.replace('Chantillí', 'Chantilly')) + '. The surcharge includes one compatible filling.'; }],
    [/^(.+) aprox\.$/, function (m, a) { return /^\$/.test(a) ? 'about ' + a : m; }],
    [/^(.+) — incluido$/, function (m, a) { return tr(a) + ' — included'; }],
    [/^(.+) \(especial\)$/, function (m, a) { return tr(a) + ' (special)'; }],
    [/^Combinación especial ?(.*)$/, function (m, a) { return 'Special combination ' + a; }],
    [/^(7:00 a\. m\. – [38]:00 p\. m\.)$/, function (m) { return m.replace('a. m.', 'a.m.').replace('p. m.', 'p.m.'); }],
    [/^Lun a sáb: (.+)$/, function (m, h) { return 'Mon to Sat: ' + h.replace('a. m.', 'a.m.').replace('p. m.', 'p.m.'); }],
    [/^Domingo: (.+)$/, function (m, h) { return 'Sunday: ' + h.replace('a. m.', 'a.m.').replace('p. m.', 'p.m.'); }],
    [/^(Chantillí|Buttercream|Fondant|BC\+Fondant) (.+)$/, function (m, a, b) { return (a === 'Chantillí' ? 'Chantilly' : a) + ' ' + b; }],
    [/^Chantillí$/, 'Chantilly']
  ];
  function porPatron(s) {
    for (var i = 0; i < R.length; i++) if (R[i][0].test(s)) return s.replace(R[i][0], R[i][1]);
    return null;
  }

  root.AB_I18N = { tr: tr, textos: T };

  /* ── Traducción en el navegador (solo páginas en inglés) ── */
  if (!root.document || root.document.documentElement.lang !== 'en') return;

  var ATRIBUTOS = ['alt', 'aria-label', 'placeholder', 'title'];
  /* .var-size se deja igual: el catálogo lee ese texto para armar el pedido. */
  var IGNORAR = 'script, style, textarea, .var-size, .lang-switch';

  function nodo(n) {
    if (n.nodeType === 3) {
      if (n.parentElement && n.parentElement.closest(IGNORAR)) return;
      var t = tr(n.nodeValue);
      if (t !== n.nodeValue) n.nodeValue = t;
    } else if (n.nodeType === 1) {
      if (n.matches('script, style, .lang-switch')) return;
      ATRIBUTOS.forEach(function (a) {
        if (!n.hasAttribute(a)) return;
        var v = n.getAttribute(a), t = tr(v);
        if (t !== v) n.setAttribute(a, t);
      });
      for (var h = n.firstChild; h; h = h.nextSibling) nodo(h);
    }
  }

  function iniciar() {
    nodo(root.document.body);
    new MutationObserver(function (cambios) {
      cambios.forEach(function (c) {
        if (c.type === 'childList') c.addedNodes.forEach(nodo);
        else nodo(c.target);
      });
    }).observe(root.document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATRIBUTOS });
  }
  if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})(typeof window !== 'undefined' ? window : globalThis);
