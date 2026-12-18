/* =========================================================
   CarlinShops - script.js (JavaScript vanilla, sin librerías)
   ---------------------------------------------------------
   EDITAR AQUÍ:
   1) WHATSAPP / INSTAGRAM / EMAIL si cambias tus datos.
   2) PRODUCTOS: añade, quita o modifica productos (precio, foto, textos).
   3) CATEGORIAS: cambia los nombres de las etiquetas.
   4) I18N: todos los textos de la interfaz en español e inglés.
   5) FAQ / TESTIMONIOS: textos de ejemplo a reemplazar.
   Las fotos están en /img. Sustituye esos JPG por tus fotos reales,
   manteniendo el mismo nombre de archivo (o cambia la ruta en PRODUCTOS).
   ========================================================= */

(function () {
  'use strict';

  document.documentElement.classList.add('js');

  /* ---------- 1. DATOS DEL NEGOCIO ---------- */
  var WHATSAPP = '5352547380';
  var INSTAGRAM = 'https://www.instagram.com/alej.andro8340/';
  var EMAIL = 'ale2006elpalmar@gmail.com';
  var WA_BASE = 'https://wa.me/' + WHATSAPP + '?text=';
  var CLAVE_IDIOMA = 'carlinshops_idioma_v1';
  var CLAVE_PEDIDO = 'carlinshops_pedido_v1';

  var ICONO_WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.5 2 2 6.5 2 12.04c0 1.76.46 3.48 1.34 5L2 22l5.1-1.34A10 10 0 1 0 12.04 2Zm0 18.2a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.02.79.81-2.95-.2-.31a8.14 8.14 0 1 1 6.84 3.78Zm4.46-6.09c-.24-.12-1.44-.71-1.66-.79-.22-.08-.38-.12-.54.12s-.62.79-.76.95c-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.19a7.2 7.2 0 0 1-1.33-1.65c-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.46-.39-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.19 1.11.16 1.53.1.47-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z"/></svg>';

  /* ---------- 2. PRODUCTOS (editable) ----------
     id: único, sin espacios. Se usa en producto.html?id=xxx
     nombre/desc: objeto con es y en.
     precio: número orientativo; se muestra con la moneda de I18N.
     categoria: debe coincidir con un id de CATEGORIAS.
     imagen y galeria: rutas de /img. */
  var PRODUCTOS = [
    {
      id: 'camiseta-nombre',
      nombre: { es: 'Camiseta con nombre', en: 'Name T-shirt' },
      desc: { es: 'Camiseta cómoda con tu nombre, frase o diseño favorito.', en: 'Comfortable T-shirt with your name, quote or favorite design.' },
      precio: 12,
      categoria: 'camisetas',
      imagen: 'img/producto-1.jpg',
      galeria: ['img/producto-1.jpg', 'img/producto-1-b.jpg'],
      opciones: {
        es: ['Nombre o frase', 'Color de la prenda', 'Talla', 'Color del diseño'],
        en: ['Name or quote', 'Shirt color', 'Size', 'Design color']
      }
    },
    {
      id: 'camiseta-parejas',
      nombre: { es: 'Set de camisetas a juego', en: 'Matching T-shirt set' },
      desc: { es: 'Dos camisetas personalizadas para parejas, amigos o familia.', en: 'Two personalized tees for couples, friends or family.' },
      precio: 22,
      categoria: 'camisetas',
      imagen: 'img/producto-2.jpg',
      galeria: ['img/producto-2.jpg', 'img/producto-2-b.jpg'],
      opciones: {
        es: ['Textos a juego', 'Tallas', 'Colores', 'Fecha o detalle'],
        en: ['Matching texts', 'Sizes', 'Colors', 'Date or detail']
      }
    },
    {
      id: 'taza-nombre',
      nombre: { es: 'Taza con nombre', en: 'Personalized mug' },
      desc: { es: 'Taza de cerámica con nombre, iniciales o mensaje.', en: 'Ceramic mug with a name, initials or message.' },
      precio: 8,
      categoria: 'tazas',
      imagen: 'img/producto-3.jpg',
      galeria: ['img/producto-3.jpg', 'img/producto-3-b.jpg'],
      opciones: {
        es: ['Texto', 'Tipografía', 'Color del diseño', 'Color de la taza'],
        en: ['Text', 'Font style', 'Design color', 'Mug color']
      }
    },
    {
      id: 'taza-foto',
      nombre: { es: 'Taza con foto', en: 'Photo mug' },
      desc: { es: 'Tu foto favorita impresa en una taza lista para regalar.', en: 'Your favorite photo printed on a gift-ready mug.' },
      precio: 10,
      categoria: 'tazas',
      imagen: 'img/producto-4.jpg',
      galeria: ['img/producto-4.jpg', 'img/producto-4-b.jpg'],
      opciones: {
        es: ['Foto', 'Texto opcional', 'Color de fondo', 'Presentación'],
        en: ['Photo', 'Optional text', 'Background color', 'Packaging']
      }
    },
    {
      id: 'llavero-foto',
      nombre: { es: 'Llavero personalizado', en: 'Custom keychain' },
      desc: { es: 'Llavero pequeño con nombre, foto o símbolo.', en: 'Small keychain with a name, photo or symbol.' },
      precio: 5,
      categoria: 'accesorios',
      imagen: 'img/producto-5.jpg',
      galeria: ['img/producto-5.jpg', 'img/producto-5-b.jpg'],
      opciones: {
        es: ['Nombre o inicial', 'Foto', 'Color', 'Forma'],
        en: ['Name or initial', 'Photo', 'Color', 'Shape']
      }
    },
    {
      id: 'libreta-nombre',
      nombre: { es: 'Libreta personalizada', en: 'Personalized notebook' },
      desc: { es: 'Libreta con portada a tu gusto: ideal para regalo o uso diario.', en: 'Notebook with a cover made your way: great as a gift or for daily use.' },
      precio: 9,
      categoria: 'papeleria',
      imagen: 'img/producto-6.jpg',
      galeria: ['img/producto-6.jpg', 'img/producto-6-b.jpg'],
      opciones: {
        es: ['Nombre', 'Frase', 'Color de portada', 'Dedicatoria'],
        en: ['Name', 'Quote', 'Cover color', 'Dedication']
      }
    },
    {
      id: 'poster-diseno',
      nombre: { es: 'Lámina decorativa', en: 'Custom print' },
      desc: { es: 'Lámina con diseño, frase o colores elegidos por ti.', en: 'Print with your chosen design, quote and colors.' },
      precio: 11,
      categoria: 'regalos',
      imagen: 'img/producto-7.jpg',
      galeria: ['img/producto-7.jpg', 'img/producto-7-b.jpg'],
      opciones: {
        es: ['Diseño', 'Frase', 'Tamaño', 'Paleta de colores'],
        en: ['Design', 'Quote', 'Size', 'Color palette']
      }
    },
    {
      id: 'pack-stickers',
      nombre: { es: 'Pack de pegatinas', en: 'Sticker pack' },
      desc: { es: 'Set de pegatinas con tus nombres, colores o motivos.', en: 'Set of stickers with your names, colors or motifs.' },
      precio: 6,
      categoria: 'papeleria',
      imagen: 'img/producto-8.jpg',
      galeria: ['img/producto-8.jpg', 'img/producto-8-b.jpg'],
      opciones: {
        es: ['Cantidad', 'Temática', 'Colores', 'Textos'],
        en: ['Quantity', 'Theme', 'Colors', 'Texts']
      }
    },
    {
      id: 'set-regalo',
      nombre: { es: 'Set de regalo personalizado', en: 'Personalized gift set' },
      desc: { es: 'Combinación de artículos personalizados para una ocasión especial.', en: 'A combination of custom pieces for a special occasion.' },
      precio: 25,
      categoria: 'regalos',
      imagen: 'img/producto-9.jpg',
      galeria: ['img/producto-9.jpg', 'img/producto-9-b.jpg'],
      opciones: {
        es: ['Artículos incluidos', 'Nombres', 'Colores', 'Mensaje'],
        en: ['Included items', 'Names', 'Colors', 'Message']
      }
    }
  ];

  /* ---------- 3. CATEGORÍAS ---------- */
  var CATEGORIAS = [
    { id: 'todo', nombre: { es: 'Todo', en: 'All' } },
    { id: 'camisetas', nombre: { es: 'Camisetas', en: 'T-shirts' } },
    { id: 'tazas', nombre: { es: 'Tazas', en: 'Mugs' } },
    { id: 'regalos', nombre: { es: 'Regalos', en: 'Gifts' } },
    { id: 'accesorios', nombre: { es: 'Accesorios', en: 'Accessories' } },
    { id: 'papeleria', nombre: { es: 'Papelería', en: 'Stationery' } }
  ];

  /* ---------- 4. DICCIONARIO DE IDIOMAS ---------- */
  var I18N = {
    es: {
      skip: 'Saltar al contenido',
      'nav.inicio': 'Inicio', 'nav.catalogo': 'Catálogo', 'nav.nosotros': 'Nosotros', 'nav.contacto': 'Contacto', 'nav.cta': 'Pedir por WhatsApp',
      'header.menu.open': 'Abrir menú', 'header.menu.close': 'Cerrar menú', 'header.cart.aria': 'Ver lista de pedido', 'header.lang.aria': 'Seleccionar idioma',
      'wa.float.aria': 'Escribir por WhatsApp',
      'cart.title': 'Tu pedido', 'cart.empty': 'Todavía no has añadido productos. Toca «Añadir a mi pedido» en cualquier producto.',
      'cart.close': 'Cerrar lista de pedido', 'cart.productos': 'Productos:', 'cart.clear': 'Vaciar lista', 'cart.checkout': 'Enviar pedido por WhatsApp',
      'cart.continue': 'Seguir viendo productos', 'cart.remove.aria': 'Quitar producto', 'cart.menos.aria': 'Restar una unidad', 'cart.mas.aria': 'Sumar una unidad',
      'toast.added': 'Producto añadido a tu pedido', moneda: 'CUP',
      'hero.eyebrow': 'Hecho a tu medida', 'hero.title': 'Productos que hablan de ti',
      'hero.subtitle': 'Artículos personalizados con nombres, diseños, colores o tus fotos. Atención directa y pedido rápido por WhatsApp.',
      'hero.cta': 'Pedir por WhatsApp', 'hero.secondary': 'Ver catálogo',
      'hero.alt': 'Ejemplo de productos personalizados CarlinShops', 'hero.sello': 'Personalización total',
      'hero.trust1': 'Diseños únicos', 'hero.trust2': 'Atención directa', 'hero.trust3': 'Pedido por WhatsApp',
      'cats.title': 'Explora por categoría', 'cats.subtitle': 'Elige lo que buscas y cuéntanos cómo lo quieres.',
      'featured.title': 'Los más pedidos', 'featured.subtitle': 'Ideas que suelen gustar y que puedes adaptar a tu estilo.', 'featured.all': 'Ver todo el catálogo',
      'how.title': 'Así de fácil', 'how.subtitle': 'Tres pasos, sin complicaciones y sin pagos online.',
      'how.s1t': 'Elige tu producto', 'how.s1d': 'Mira el catálogo y Decide qué quieres personalizar.',
      'how.s2t': 'Escríbenos por WhatsApp', 'how.s2d': 'Cuéntanos nombre, colores, cantidad y envíanos tus fotos.',
      'how.s3t': 'Recibe tu pedido', 'how.s3d': 'Confirmamos los detalles y lo preparamos para ti.',
      'test.title': 'Lo que dicen nuestros clientes', 'test.subtitle': 'Espacio preparado para tus reseñas reales.',
      'faq.title': 'Preguntas frecuentes', 'faq.subtitle': 'Respuestas rápidas antes de escribirnos.',
      'cta.title': '¿Ya tienes una idea?', 'cta.subtitle': 'Escríbenos y la convertimos en un producto hecho para ti.', 'cta.button': 'Empezar pedido',
      'card.desde': 'Desde', 'card.ver': 'Ver detalle', 'card.pedir': 'Pedir por WhatsApp', 'card.alt': 'Producto personalizado',
      'catalogo.title': 'Catálogo completo', 'catalogo.subtitle': 'Todos nuestros artículos personalizables. El precio es orientativo: se confirma por WhatsApp.',
      'catalogo.resultados': '{n} productos',
      'producto.personaliza': 'Opciones de personalización', 'producto.precio': 'Precio orientativo desde',
      'producto.cta': 'Pedir este producto por WhatsApp', 'producto.cantidad': 'Cantidad',
      'producto.notas': 'Detalles de tu personalización', 'producto.notas.ph': 'Ej.: nombre, colores, frase o foto que quieres usar',
      'producto.add': 'Añadir a mi pedido', 'producto.relacionados': 'También te puede gustar',
      'producto.noEncontrado': 'Producto no encontrado', 'producto.noEncontrado.desc': 'Es posible que el enlace haya cambiado. Mira todo el catálogo para seguir explorando.',
      'producto.volver': 'Volver al catálogo',
      'nosotros.title': 'Sobre CarlinShops',
      'nosotros.lead': 'Personalización cercana, hecha con calma y con atención directa desde Pinar del Río, Cuba.',
      'nosotros.historia.t': 'Nuestra historia',
      'nosotros.historia.p': 'CarlinShops nace para ofrecer artículos con personalidad: piezas sencillas que llevan tu nombre, tus colores o una foto importante. Trabajamos contigo directamente por WhatsApp, sin intermediarios.',
      'nosotros.como.t': 'Cómo trabajo',
      'nosotros.como.p': 'Escucho tu idea, revisamos juntos la personalización y preparo el producto. Te muestro los detalles antes de hacerlo para que estés segura o seguro del resultado.',
      'nosotros.materiales.t': 'Materiales',
      'nosotros.materiales.p': 'Selecciono materiales resistentes y de buen acabado para que el resultado se vea bien y dure. Si necesitas un material concreto, dímelo en el mensaje.',
      'nosotros.tiempos.t': 'Tiempos de entrega',
      'nosotros.tiempos.p': 'Los plazos dependen del producto y de la cantidad. Al escribirnos te confirmo el tiempo disponible y cómo coordinala entrega en Pinar del Río o por la vía que acordemos.',
      'nosotros.cta': 'Hablemos de tu idea',
      'contacto.title': 'Hablemos', 'contacto.subtitle': 'Escríbenos por WhatsApp para pedir o resolver dudas. Respondemos directamente.',
      'contacto.form.t': 'Envíame un mensaje', 'contacto.nombre': 'Tu nombre', 'contacto.email': 'Tu correo',
      'contacto.mensaje': 'Tu mensaje', 'contacto.mensaje.ph': 'Cuéntame qué quieres personalizar…', 'contacto.enviar': 'Abrir mi correo',
      'contacto.demo': 'Aviso: este formulario abre tu aplicación de correo con el mensaje ya redactado; no envía nada automáticamente. Para pedir, usa el botón de WhatsApp.',
      'contacto.wa.t': 'WhatsApp', 'contacto.wa.d': 'La vía más rápida para hacer tu pedido.',
      'contacto.ig.t': 'Instagram', 'contacto.ig.d': 'Encuéntranos y descubre nuevas ideas.',
      'contacto.mail.t': 'Correo', 'contacto.loc.t': 'Ubicación',
      'legal.title': 'Aviso legal y privacidad',
      'legal.intro': 'Información básica sobre el uso de esta web.',
      'legal.note': 'TEXTO DE PLANTILLA PARA REVISAR: sustituye estos párrafos por tus textos legales definitivos antes de publicar.',
      'legal.s1t': 'Titular', 'legal.s1p': 'Esta web pertenece a CarlinShops, Pinar del Río, Cuba. Correo de contacto: ale2006elpalmar@gmail.com.',
      'legal.s2t': 'Finalidad', 'legal.s2p': 'La web muestra productos personalizados y sirve para iniciar conversaciones comerciales por WhatsApp. No se realizan pagos online.',
      'legal.s3t': 'Datos que introduces', 'legal.s3p': 'Los datos que escribes en el formulario se usan solo para responderte. La lista de pedido se guarda en tu navegador (localStorage) y no se envía a ningún servidor.',
      'legal.s4t': 'Enlaces externos', 'legal.s4p': 'Los enlaces a WhatsApp e Instagram pertenecen a terceros y tienen sus propias políticas de privacidad.',
      'legal.s5t': 'Propiedad intelectual', 'legal.s5p': 'Los textos, nombres y diseños mostrados son propiedad de CarlinShops o se usan con fines ilustrativos. Revisa este texto según tu caso.',
      'footer.desc': 'Artículos personalizados, hechos a medida y con atención directa.',
      'footer.location': 'Pinar del Río, Cuba', 'footer.tienda': 'Tienda', 'footer.ayuda': 'Ayuda', 'footer.contacto': 'Contacto',
      'footer.derechos': '© CarlinShops. Todos los derechos reservados.', 'footer.legal': 'Aviso legal', 'footer.privacidad': 'Privacidad',
      'footer.ig': 'Instagram', 'footer.wa': 'WhatsApp',
      'wa.header': 'Hola CarlinShops, quiero información sobre sus productos personalizados.',
      'wa.float': 'Hola CarlinShops, tengo una pregunta sobre un producto personalizado.',
      'wa.general': 'Hola CarlinShops, me interesa hacer un pedido personalizado. ¿Podrían ayudarme?',
      'wa.footer': 'Hola CarlinShops, me gustaría saber más sobre sus productos.',
      'wa.contacto': 'Hola CarlinShops, tengo una pregunta. ¿Podrían ayudarme?'
    },
    en: {
      skip: 'Skip to content',
      'nav.inicio': 'Home', 'nav.catalogo': 'Catalog', 'nav.nosotros': 'About', 'nav.contacto': 'Contact', 'nav.cta': 'Order on WhatsApp',
      'header.menu.open': 'Open menu', 'header.menu.close': 'Close menu', 'header.cart.aria': 'View order list', 'header.lang.aria': 'Select language',
      'wa.float.aria': 'Message us on WhatsApp',
      'cart.title': 'Your order', 'cart.empty': 'No products added yet. Tap “Add to my order” on any product.',
      'cart.close': 'Close order list', 'cart.productos': 'Products:', 'cart.clear': 'Clear list', 'cart.checkout': 'Send order on WhatsApp',
      'cart.continue': 'Keep browsing', 'cart.remove.aria': 'Remove product', 'cart.menos.aria': 'Decrease quantity', 'cart.mas.aria': 'Increase quantity',
      'toast.added': 'Product added to your order', moneda: 'CUP',
      'hero.eyebrow': 'Made for you', 'hero.title': 'Products that speak about you',
      'hero.subtitle': 'Custom items with names, designs, colors or your own photos. Direct support and fast ordering on WhatsApp.',
      'hero.cta': 'Order on WhatsApp', 'hero.secondary': 'View catalog',
      'hero.alt': 'Example of CarlinShops personalized products', 'hero.sello': 'Fully customizable',
      'hero.trust1': 'Unique designs', 'hero.trust2': 'Direct support', 'hero.trust3': 'WhatsApp ordering',
      'cats.title': 'Browse by category', 'cats.subtitle': 'Pick what you need and tell us how you want it.',
      'featured.title': 'Most requested', 'featured.subtitle': 'Popular ideas you can adapt to your own style.', 'featured.all': 'See the full catalog',
      'how.title': 'How it works', 'how.subtitle': 'Three easy steps, no complications and no online payments.',
      'how.s1t': 'Choose your product', 'how.s1d': 'Browse the catalog and decide what to personalize.',
      'how.s2t': 'Message us on WhatsApp', 'how.s2d': 'Send the name, colors, quantity and your photos.',
      'how.s3t': 'Get your order', 'how.s3d': 'We confirm the details and prepare it for you.',
      'test.title': 'What our customers say', 'test.subtitle': 'Space reserved for your real reviews.',
      'faq.title': 'Frequently asked questions', 'faq.subtitle': 'Quick answers before you message us.',
      'cta.title': 'Have an idea?', 'cta.subtitle': 'Message us and we will turn it into something made for you.', 'cta.button': 'Start your order',
      'card.desde': 'From', 'card.ver': 'View details', 'card.pedir': 'Order on WhatsApp', 'card.alt': 'Personalized product',
      'catalogo.title': 'Full catalog', 'catalogo.subtitle': 'All our customizable items. Prices are indicative and confirmed on WhatsApp.',
      'catalogo.resultados': '{n} products',
      'producto.personaliza': 'Personalization options', 'producto.precio': 'Indicative price from',
      'producto.cta': 'Order this product on WhatsApp', 'producto.cantidad': 'Quantity',
      'producto.notas': 'Your personalization details', 'producto.notas.ph': 'E.g.: name, colors, quote or photo you want to use',
      'producto.add': 'Add to my order', 'producto.relacionados': 'You may also like',
      'producto.noEncontrado': 'Product not found', 'producto.noEncontrado.desc': 'The link may have changed. Browse the full catalog to keep exploring.',
      'producto.volver': 'Back to catalog',
      'nosotros.title': 'About CarlinShops',
      'nosotros.lead': 'Close, carefully made customization with direct support from Pinar del Río, Cuba.',
      'nosotros.historia.t': 'Our story',
      'nosotros.historia.p': 'CarlinShops was created to offer items with personality: simple pieces carrying your name, your colors or a meaningful photo. We work with you directly on WhatsApp, with no middlemen.',
      'nosotros.como.t': 'How I work',
      'nosotros.como.p': 'I listen to your idea, we review the personalization together and I prepare the product. You get to see the details before it is made so you are sure about the result.',
      'nosotros.materiales.t': 'Materials',
      'nosotros.materiales.p': 'I choose durable materials with a good finish so the result looks great and lasts. If you need a specific material, tell me in your message.',
      'nosotros.tiempos.t': 'Delivery times',
      'nosotros.tiempos.p': 'Timing depends on the product and quantity. Message me and I will confirm the available time and how to arrange delivery in Pinar del Río or any agreed method.',
      'nosotros.cta': 'Let us talk about your idea',
      'contacto.title': 'Get in touch', 'contacto.subtitle': 'Message us on WhatsApp to order or ask a question. We reply directly.',
      'contacto.form.t': 'Send a message', 'contacto.nombre': 'Your name', 'contacto.email': 'Your email',
      'contacto.mensaje': 'Your message', 'contacto.mensaje.ph': 'Tell me what you would like to customize…', 'contacto.enviar': 'Open my email app',
      'contacto.demo': 'Notice: this form opens your email app with the message ready; it does not send anything automatically. To order, use the WhatsApp button.',
      'contacto.wa.t': 'WhatsApp', 'contacto.wa.d': 'The fastest way to place your order.',
      'contacto.ig.t': 'Instagram', 'contacto.ig.d': 'Find us and discover new ideas.',
      'contacto.mail.t': 'Email', 'contacto.loc.t': 'Location',
      'legal.title': 'Legal notice and privacy',
      'legal.intro': 'Basic information about the use of this website.',
      'legal.note': 'TEMPLATE TEXT TO REVIEW: replace these paragraphs with your final legal texts before publishing.',
      'legal.s1t': 'Owner', 'legal.s1p': 'This website belongs to CarlinShops, Pinar del Río, Cuba. Contact email: ale2006elpalmar@gmail.com.',
      'legal.s2t': 'Purpose', 'legal.s2p': 'The website showcases custom products and starts commercial conversations on WhatsApp. No online payments are processed.',
      'legal.s3t': 'Data you enter', 'legal.s3p': 'The data you type in the form is only used to reply to you. The order list is stored in your browser (localStorage) and is not sent to any server.',
      'legal.s4t': 'External links', 'legal.s4p': 'Links to WhatsApp and Instagram belong to third parties and follow their own privacy policies.',
      'legal.s5t': 'Intellectual property', 'legal.s5p': 'Texts, names and designs shown belong to CarlinShops or are used for illustrative purposes. Review this text for your case.',
      'footer.desc': 'Custom products, made to measure with direct support.',
      'footer.location': 'Pinar del Río, Cuba', 'footer.tienda': 'Shop', 'footer.ayuda': 'Help', 'footer.contacto': 'Contact',
      'footer.derechos': '© CarlinShops. All rights reserved.', 'footer.legal': 'Legal notice', 'footer.privacidad': 'Privacy',
      'footer.ig': 'Instagram', 'footer.wa': 'WhatsApp',
      'wa.header': 'Hi CarlinShops, I would like information about your custom products.',
      'wa.float': 'Hi CarlinShops, I have a question about a custom product.',
      'wa.general': 'Hi CarlinShops, I would like to place a custom order. Could you help me?',
      'wa.footer': 'Hi CarlinShops, I would like to know more about your products.',
      'wa.contacto': 'Hi CarlinShops, I have a question. Could you help me?'
    }
  };

  /* ---------- 5. CONTENIDO DE EJEMPLO (reemplazar) ---------- */
  var FAQ = [
    { q: { es: '¿Puedo personalizar los colores?', en: 'Can I customize the colors?' }, a: { es: 'Sí. Dinos los colores que quieres en el mensaje de WhatsApp y los adaptamos al producto.', en: 'Yes. Tell us the colors you want in the WhatsApp message and we will adapt them to the product.' } },
    { q: { es: '¿Cómo envío mi foto o diseño?', en: 'How do I send my photo or design?' }, a: { es: 'Adjunta la imagen directamente en el chat de WhatsApp junto con el mensaje del producto.', en: 'Attach the image directly in the WhatsApp chat together with the product message.' } },
    { q: { es: '¿Se paga por internet?', en: 'Do I pay online?' }, a: { es: 'No. No hay pasarela de pago online: los detalles y la forma de pago se acuerdan por WhatsApp.', en: 'No. There is no online payment gateway: details and payment method are agreed on WhatsApp.' } },
    { q: { es: '¿Cuánto tarda el pedido?', en: 'How long does an order take?' }, a: { es: 'Depende del producto y la cantidad. Te confirmamos el plazo exacto al escribirnos.', en: 'It depends on the product and quantity. We confirm the exact timing when you message us.' } },
    { q: { es: '¿Puedo pedir varios artículos a la vez?', en: 'Can I order several items at once?' }, a: { es: 'Sí. Usa el icono de la bolsa para añadir productos y enviar el resumen completo por WhatsApp.', en: 'Yes. Use the bag icon to add products and send the full summary on WhatsApp.' } }
  ];

  var TESTIMONIOS = [
    { texto: { es: '[TESTIMONIO PLACEHOLDER] Escribe aquí una reseña real de un cliente.', en: '[PLACEHOLDER TESTIMONIAL] Write a real customer review here.' }, autor: { es: '[Nombre del cliente]', en: '[Customer name]' } },
    { texto: { es: '[TESTIMONIO PLACEHOLDER] Añade otra experiencia con el producto.', en: '[PLACEHOLDER TESTIMONIAL] Add another experience with the product.' }, autor: { es: '[Nombre del cliente]', en: '[Customer name]' } },
    { texto: { es: '[TESTIMONIO PLACEHOLDER] Tercera reseña pendiente de sustituir.', en: '[PLACEHOLDER TESTIMONIAL] Third review to replace.' }, autor: { es: '[Nombre del cliente]', en: '[Customer name]' } }
  ];

  /* ---------- 6. ESTADO ---------- */
  var idioma = 'es';
  var pedido = [];
  var pagina = document.body.getAttribute('data-page') || 'inicio';
  var observador = null;

  try { idioma = localStorage.getItem(CLAVE_IDIOMA) === 'en' ? 'en' : 'es'; } catch (e) { idioma = 'es'; }
  try {
    var guardado = JSON.parse(localStorage.getItem(CLAVE_PEDIDO) || '[]');
    pedido = Array.isArray(guardado) ? guardado.filter(function (i) { return i && i.id && Number(i.cantidad) > 0; }) : [];
  } catch (e) { pedido = []; }

  /* ---------- 7. UTILIDADES ---------- */
  function t(clave) { return (I18N[idioma] && I18N[idioma][clave]) || I18N.es[clave] || clave; }
  function tx(obj) { return obj && obj[idioma] ? obj[idioma] : (obj && obj.es ? obj.es : ''); }
  function esc(texto) {
    return String(texto).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function buscarProducto(id) {
    for (var i = 0; i < PRODUCTOS.length; i++) { if (PRODUCTOS[i].id === id) return PRODUCTOS[i]; }
    return null;
  }
  function nombreCategoria(id) {
    for (var i = 0; i < CATEGORIAS.length; i++) { if (CATEGORIAS[i].id === id) return tx(CATEGORIAS[i].nombre); }
    return id;
  }
  function precio(valor) { return valor + ' ' + t('moneda'); }
  function urlProducto(id) { return new URL('producto.html?id=' + encodeURIComponent(id), location.href).href; }
  function linkWA(mensaje) { return WA_BASE + encodeURIComponent(mensaje); }

  function mensajeProducto(producto, cantidad, notas) {
    var nombre = tx(producto.nombre);
    var url = urlProducto(producto.id);
    var extra = notas ? '\n' + (idioma === 'en' ? 'Customization details: ' : 'Detalles de personalización: ') + notas : '';
    if (idioma === 'en') {
      return 'Hi CarlinShops,\n\nI would like to order: ' + nombre + '\nQuantity: ' + cantidad + '\nProduct link: ' + url + extra + '\n\nCould you confirm the price and delivery time?';
    }
    return 'Hola CarlinShops,\n\nQuiero pedir: ' + nombre + '\nCantidad: ' + cantidad + '\nEnlace del producto: ' + url + extra + '\n\n¿Me confirmas el precio y el plazo de entrega?';
  }

  function mensajePedido() {
    if (!pedido.length) return t('wa.general');
    var lineas = [];
    pedido.forEach(function (item, indice) {
      var p = buscarProducto(item.id);
      if (!p) return;
      lineas.push((indice + 1) + '. ' + tx(p.nombre) + ' x' + item.cantidad + '\n   ' + urlProducto(p.id));
    });
    var total = pedido.reduce(function (suma, item) { return suma + Number(item.cantidad); }, 0);
    if (idioma === 'en') {
      return 'Hi CarlinShops,\n\nI would like to place this order:\n\n' + lineas.join('\n\n') + '\n\nTotal items: ' + total + '\n\nCould you confirm the price and delivery time?';
    }
    return 'Hola CarlinShops,\n\nQuiero hacer este pedido:\n\n' + lineas.join('\n\n') + '\n\nTotal de artículos: ' + total + '\n\n¿Me confirmas el precio y el plazo de entrega?';
  }

  /* ---------- 8. IDIOMA ---------- */
  function aplicarIdioma() {
    document.documentElement.lang = idioma;
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) { el.placeholder = t(el.getAttribute('data-i18n-placeholder')); });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) { el.alt = t(el.getAttribute('data-i18n-alt')); });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    document.querySelectorAll('[data-lang]').forEach(function (boton) {
      boton.setAttribute('aria-pressed', String(boton.getAttribute('data-lang') === idioma));
    });
    var hamburguesa = document.getElementById('menu-toggle');
    if (hamburguesa) hamburguesa.setAttribute('aria-label', t(hamburguesa.getAttribute('aria-expanded') === 'true' ? 'header.menu.close' : 'header.menu.open'));
    renderSegunPagina();
    renderCarrito();
    actualizarEnlacesWA();
  }

  function cambiarIdioma(nuevo) {
    if (nuevo !== 'es' && nuevo !== 'en') return;
    idioma = nuevo;
    try { localStorage.setItem(CLAVE_IDIOMA, idioma); } catch (e) {}
    aplicarIdioma();
  }

  /* ---------- 9. RENDER DE PÁGINAS ---------- */
  function tarjetaProducto(producto) {
    var nombre = esc(tx(producto.nombre));
    return '<article class="tarjeta reveal">' +
      '<div class="tarjeta-imagen"><img src="' + esc(producto.imagen) + '" alt="' + esc(nombre + ' - ' + t('card.alt')) + '" loading="lazy">' +
      '<span class="etiqueta">' + esc(nombreCategoria(producto.categoria)) + '</span></div>' +
      '<div class="tarjeta-cuerpo"><h3>' + nombre + '</h3><p>' + esc(tx(producto.desc)) + '</p>' +
      '<p class="precio"><small>' + esc(t('card.desde')) + '</small>' + esc(precio(producto.precio)) + '</p>' +
      '<div class="tarjeta-acciones">' +
      '<a class="btn btn-outline btn-sm" href="' + esc(urlProducto(producto.id)) + '">' + esc(t('card.ver')) + '</a>' +
      '<a class="btn btn-wa btn-sm" data-wa="producto" data-id="' + esc(producto.id) + '" href="#" target="_blank" rel="noopener">' + ICONO_WA + esc(t('card.pedir')) + '</a>' +
      '</div></div></article>';
  }

  function renderInicio() {
    var cats = document.getElementById('categories-grid');
    if (cats) {
      cats.innerHTML = CATEGORIAS.filter(function (c) { return c.id !== 'todo'; }).map(function (c) {
        return '<a class="reveal" href="catalogo.html?categoria=' + encodeURIComponent(c.id) + '">' + esc(tx(c.nombre)) + '</a>';
      }).join('');
    }
    var destacados = document.getElementById('featured-grid');
    if (destacados) destacados.innerHTML = PRODUCTOS.slice(0, 3).map(tarjetaProducto).join('');

    var testimonios = document.getElementById('testimonials-grid');
    if (testimonios) {
      testimonios.innerHTML = TESTIMONIOS.map(function (item) {
        return '<figure class="testimonio reveal"><blockquote>"' + esc(tx(item.texto)) + '"</blockquote><figcaption><cite>' + esc(tx(item.autor)) + '</cite></figcaption></figure>';
      }).join('');
    }
    var faq = document.getElementById('faq-list');
    if (faq) {
      faq.innerHTML = FAQ.map(function (item) {
        return '<details class="reveal"><summary>' + esc(tx(item.q)) + '</summary><p>' + esc(tx(item.a)) + '</p></details>';
      }).join('');
    }
  }

  function renderCatalogo() {
    var filtros = document.getElementById('filter-bar');
    var grilla = document.getElementById('catalog-grid');
    if (!filtros || !grilla) return;
    var activo = new URLSearchParams(location.search).get('categoria') || 'todo';
    if (!buscarCategoria(activo)) activo = 'todo';
    filtros.innerHTML = CATEGORIAS.map(function (c) {
      return '<button class="filtro" type="button" data-filter="' + esc(c.id) + '" aria-pressed="' + String(c.id === activo) + '">' + esc(tx(c.nombre)) + '</button>';
    }).join('');
    var lista = PRODUCTOS.filter(function (p) { return activo === 'todo' || p.categoria === activo; });
    grilla.innerHTML = lista.map(tarjetaProducto).join('');
    var conteo = document.getElementById('catalog-count');
    if (conteo) conteo.textContent = t('catalogo.resultados').replace('{n}', lista.length);
  }

  function buscarCategoria(id) {
    for (var i = 0; i < CATEGORIAS.length; i++) { if (CATEGORIAS[i].id === id) return CATEGORIAS[i]; }
    return null;
  }

  function renderProducto() {
    var contenedor = document.getElementById('product-detail');
    if (!contenedor) return;
    var id = new URLSearchParams(location.search).get('id');
    var producto = buscarProducto(id);
    if (!producto) {
      contenedor.innerHTML = '<section class="no-encontrado"><h1>' + esc(t('producto.noEncontrado')) + '</h1><p class="lead">' + esc(t('producto.noEncontrado.desc')) + '</p><a class="btn btn-primary" href="catalogo.html">' + esc(t('producto.volver')) + '</a></section>';
      return;
    }
    var nombre = esc(tx(producto.nombre));
    var opciones = (producto.opciones[idioma] || producto.opciones.es || []).map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('');
    var miniaturas = producto.galeria.map(function (src, i) {
      return '<button class="miniatura" type="button" data-gallery-src="' + esc(src) + '" aria-pressed="' + String(i === 0) + '" aria-label="' + esc(nombre + ' ' + (i + 1)) + '"><img src="' + esc(src) + '" alt="' + esc(nombre + ' - ' + t('card.alt') + ' ' + (i + 1)) + '" loading="lazy"></button>';
    }).join('');

    contenedor.innerHTML =
      '<section class="producto-grid">' +
      '<div><div class="galeria-principal"><img id="galeria-principal-img" src="' + esc(producto.imagen) + '" alt="' + esc(nombre + ' - ' + t('card.alt')) + '"></div>' +
      '<div class="miniaturas" aria-label="' + esc(t('card.alt')) + '">' + miniaturas + '</div></div>' +
      '<div><p class="eyebrow">' + esc(nombreCategoria(producto.categoria)) + '</p><h1>' + nombre + '</h1>' +
      '<p class="lead">' + esc(tx(producto.desc)) + '</p>' +
      '<h2>' + esc(t('producto.personaliza')) + '</h2><ul class="opciones">' + opciones + '</ul>' +
      '<p class="precio-grande"><small>' + esc(t('producto.precio')) + '</small>' + esc(precio(producto.precio)) + '</p>' +
      '<label class="campo"><span>' + esc(t('producto.cantidad')) + '</span><input class="cantidad" id="producto-cantidad" type="number" min="1" max="99" value="1"></label>' +
      '<label class="campo"><span>' + esc(t('producto.notas')) + '</span><textarea id="producto-notas" placeholder="' + esc(t('producto.notas.ph')) + '"></textarea></label>' +
      '<div class="btn-group">' +
      '<a class="btn btn-wa" data-wa="producto" data-id="' + esc(producto.id) + '" data-main="true" href="#" target="_blank" rel="noopener">' + ICONO_WA + esc(t('producto.cta')) + '</a>' +
      '<button class="btn btn-outline" type="button" data-add="' + esc(producto.id) + '">' + esc(t('producto.add')) + '</button>' +
      '</div></div></section>' +
      '<section class="seccion"><h2>' + esc(t('producto.relacionados')) + '</h2><div class="rejilla rejilla-3" id="related-grid"></div></section>';

    var relacionados = PRODUCTOS.filter(function (p) { return p.id !== producto.id && p.categoria === producto.categoria; }).slice(0, 3);
    if (!relacionados.length) relacionados = PRODUCTOS.filter(function (p) { return p.id !== producto.id; }).slice(0, 3);
    var grilla = document.getElementById('related-grid');
    if (grilla) grilla.innerHTML = relacionados.map(tarjetaProducto).join('');

    document.title = nombre + ' | CarlinShops';
    setMeta('description', tx(producto.desc));
    setMeta('og:title', nombre + ' | CarlinShops');
    setMeta('og:description', tx(producto.desc));
  }

  function setMeta(propiedad, contenido) {
    var esPropiedad = propiedad.indexOf('og:') === 0;
    var selector = esPropiedad ? 'meta[property="' + propiedad + '"]' : 'meta[name="' + propiedad + '"]';
    var meta = document.head.querySelector(selector);
    if (!meta) {
      meta = document.createElement('meta');
      if (esPropiedad) meta.setAttribute('property', propiedad); else meta.setAttribute('name', propiedad);
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', contenido);
  }

  function renderSegunPagina() {
    if (pagina === 'inicio') renderInicio();
    else if (pagina === 'catalogo') renderCatalogo();
    else if (pagina === 'producto') renderProducto();
    observarReveals();
  }

  /* ---------- 10. LISTA DE PEDIDO ---------- */
  function guardarPedido() { try { localStorage.setItem(CLAVE_PEDIDO, JSON.stringify(pedido)); } catch (e) {} }
  function totalUnidades() { return pedido.reduce(function (s, i) { return s + Number(i.cantidad); }, 0); }

  function anadirProducto(id) {
    if (!buscarProducto(id)) return;
    var encontrado = false;
    pedido.forEach(function (item) { if (item.id === id) { item.cantidad = Math.min(99, Number(item.cantidad) + 1); encontrado = true; } });
    if (!encontrado) pedido.push({ id: id, cantidad: 1 });
    guardarPedido(); renderCarrito(); actualizarEnlacesWA(); mostrarAviso(t('toast.added'));
  }

  function cambiarCantidad(id, delta) {
    pedido.forEach(function (item) { if (item.id === id) item.cantidad = Number(item.cantidad) + delta; });
    pedido = pedido.filter(function (item) { return item.cantidad > 0 && item.cantidad <= 99; });
    guardarPedido(); renderCarrito(); actualizarEnlacesWA();
  }

  function renderCarrito() {
    var lista = document.getElementById('cart-items');
    var vacio = document.getElementById('cart-empty');
    var pie = document.getElementById('cart-pie');
    var contador = document.getElementById('cart-count');
    var totalPie = document.getElementById('cart-total-count');
    var total = totalUnidades();
    if (contador) { contador.textContent = String(total); contador.hidden = total === 0; }
    if (totalPie) totalPie.textContent = String(total);
    if (!lista) return;

    if (!pedido.length) {
      lista.innerHTML = '';
      if (vacio) vacio.hidden = false;
      if (pie) pie.hidden = true;
      return;
    }
    if (vacio) vacio.hidden = true;
    if (pie) pie.hidden = false;
    lista.innerHTML = pedido.map(function (item) {
      var p = buscarProducto(item.id);
      if (!p) return '';
      return '<div class="cart-item"><strong>' + esc(tx(p.nombre)) + '</strong>' +
        '<a href="' + esc(urlProducto(p.id)) + '">' + esc(t('card.ver')) + '</a>' +
        '<div class="cart-item-fila">' +
        '<button type="button" data-step="' + esc(p.id) + '" data-delta="-1" aria-label="' + esc(t('cart.menos.aria')) + '">−</button>' +
        '<span class="cantidad-valor">' + item.cantidad + '</span>' +
        '<button type="button" data-step="' + esc(p.id) + '" data-delta="1" aria-label="' + esc(t('cart.mas.aria')) + '">+</button>' +
        '<button type="button" class="quitar" data-remove="' + esc(p.id) + '" aria-label="' + esc(t('cart.remove.aria')) + '">' + esc(t('cart.clear')) + '</button>' +
        '</div></div>';
    }).join('');
  }

  function abrirCarrito(abrir) {
    var drawer = document.getElementById('cart-drawer');
    var overlay = document.getElementById('cart-overlay');
    var toggle = document.getElementById('cart-toggle');
    if (!drawer) return;
    drawer.classList.toggle('abierto', abrir);
    drawer.setAttribute('aria-hidden', String(!abrir));
    if (overlay) overlay.hidden = !abrir;
    if (toggle) toggle.setAttribute('aria-expanded', String(abrir));
    document.body.style.overflow = abrir ? 'hidden' : '';
  }

  function mostrarAviso(mensaje) {
    var toast = document.getElementById('aviso-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'aviso-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = mensaje;
    toast.classList.add('visible');
    window.clearTimeout(mostrarAviso.timer);
    mostrarAviso.timer = window.setTimeout(function () { toast.classList.remove('visible'); }, 2400);
  }

  /* ---------- 11. ENLACES DE WHATSAPP ---------- */
  function actualizarEnlacesWA() {
    document.querySelectorAll('[data-wa]').forEach(function (enlace) {
      var tipo = enlace.getAttribute('data-wa');
      var mensaje;
      if (tipo === 'producto') {
        var p = buscarProducto(enlace.getAttribute('data-id'));
        if (!p) return;
        var cantidad = 1;
        var esPrincipal = enlace.hasAttribute('data-main');
        var campoCantidad = document.getElementById('producto-cantidad');
        if (esPrincipal && campoCantidad) cantidad = Math.max(1, Number(campoCantidad.value) || 1);
        var notas = '';
        var campoNotas = document.getElementById('producto-notas');
        if (esPrincipal && campoNotas) notas = campoNotas.value.trim();
        mensaje = mensajeProducto(p, cantidad, notas);
      } else if (tipo === 'pedido') {
        mensaje = mensajePedido();
      } else {
        mensaje = t('wa.' + tipo);
      }
      enlace.href = linkWA(mensaje);
    });
  }

  /* ---------- 12. EVENTOS ---------- */
  document.addEventListener('click', function (evento) {
    var objetivo = evento.target;
    if (!objetivo || !objetivo.closest) return;

    var lang = objetivo.closest('[data-lang]');
    if (lang) { cambiarIdioma(lang.getAttribute('data-lang')); return; }

    var menu = objetivo.closest('#menu-toggle');
    if (menu) {
      var abierto = menu.getAttribute('aria-expanded') === 'true';
      menu.setAttribute('aria-expanded', String(!abierto));
      menu.setAttribute('aria-label', t(!abierto ? 'header.menu.close' : 'header.menu.open'));
      var nav = document.getElementById('main-nav');
      if (nav) nav.classList.toggle('abierto', !abierto);
      return;
    }

    if (objetivo.closest('#cart-toggle')) { abrirCarrito(true); return; }
    if (objetivo.closest('#cart-overlay') || objetivo.closest('#cart-close') || objetivo.closest('#cart-continue')) { abrirCarrito(false); return; }

    var filtro = objetivo.closest('[data-filter]');
    if (filtro) {
      var idFiltro = filtro.getAttribute('data-filter');
      var url = new URL(location.href);
      if (idFiltro === 'todo') url.searchParams.delete('categoria'); else url.searchParams.set('categoria', idFiltro);
      try { history.replaceState(null, '', url.href); } catch (e) {}
      renderCatalogo(); observarReveals(); actualizarEnlacesWA();
      return;
    }

    var anadir = objetivo.closest('[data-add]');
    if (anadir) { anadirProducto(anadir.getAttribute('data-add')); return; }

    var paso = objetivo.closest('[data-step]');
    if (paso) { cambiarCantidad(paso.getAttribute('data-step'), Number(paso.getAttribute('data-delta'))); return; }

    var quitar = objetivo.closest('[data-remove]');
    if (quitar) {
      var idQuitar = quitar.getAttribute('data-remove');
      pedido = pedido.filter(function (i) { return i.id !== idQuitar; });
      guardarPedido(); renderCarrito(); actualizarEnlacesWA();
      return;
    }

    var vaciar = objetivo.closest('#cart-clear');
    if (vaciar) { pedido = []; guardarPedido(); renderCarrito(); actualizarEnlacesWA(); return; }

    var miniatura = objetivo.closest('[data-gallery-src]');
    if (miniatura) {
      var principal = document.getElementById('galeria-principal-img');
      if (principal) principal.src = miniatura.getAttribute('data-gallery-src');
      document.querySelectorAll('[data-gallery-src]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === miniatura)); });
      return;
    }

    if (objetivo.closest('.main-nav a')) {
      var navAbierto = document.getElementById('main-nav');
      var botonMenu = document.getElementById('menu-toggle');
      if (navAbierto && navAbierto.classList.contains('abierto')) navAbierto.classList.remove('abierto');
      if (botonMenu) { botonMenu.setAttribute('aria-expanded', 'false'); botonMenu.setAttribute('aria-label', t('header.menu.open')); }
    }
  });

  document.addEventListener('input', function (evento) {
    if (evento.target && (evento.target.id === 'producto-notas' || evento.target.id === 'producto-cantidad')) actualizarEnlacesWA();
  });

  document.addEventListener('keydown', function (evento) {
    if (evento.key === 'Escape') abrirCarrito(false);
  });

  document.addEventListener('submit', function (evento) {
    if (!evento.target || evento.target.id !== 'contact-form') return;
    evento.preventDefault();
    var datos = new FormData(evento.target);
    var nombre = String(datos.get('nombre') || '');
    var correo = String(datos.get('email') || '');
    var mensaje = String(datos.get('mensaje') || '');
    var asunto = idioma === 'en' ? 'Website message from ' + nombre : 'Mensaje desde la web de ' + nombre;
    var cuerpo = nombre + ' (' + correo + ')\n\n' + mensaje;
    location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(asunto) + '&body=' + encodeURIComponent(cuerpo);
  });

  /* ---------- 13. ANIMACIONES Y ARRANQUE ---------- */
  function observarReveals() {
    var elementos = document.querySelectorAll('.reveal:not(.is-visible)');
    if (!('IntersectionObserver' in window)) {
      elementos.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    if (!observador) {
      observador = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
          if (entrada.isIntersecting) { entrada.target.classList.add('is-visible'); observador.unobserve(entrada.target); }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    }
    elementos.forEach(function (el) { observador.observe(el); });
  }

  function marcarNavegacion() {
    var actual = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.main-nav a').forEach(function (enlace) {
      if (enlace.getAttribute('href') === actual) enlace.setAttribute('aria-current', 'page');
    });
  }

  marcarNavegacion();
  aplicarIdioma();
})();
