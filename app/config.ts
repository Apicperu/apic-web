// 🚨 CONFIGURACIÓN ÚNICA CENTRALIZADA - SINGLE SOURCE OF TRUTH (SSOT)
// Este archivo contiene TODA la información del sitio web.
// Los clientes NO técnicos solo deben editar este archivo desde GitHub.
// Todos los cambios aquí se reflejan automáticamente en todas las páginas.
// ¡NO EDITAR CÓDIGO JavaScript abajo! Solo modificar los datos aquí.

// ============================================================
// 🎨 MOTOR DE TEMAS ESTACIONALES (THEME_SCHEMES)
// ============================================================
// ¿Qué es esto? Es el "clóset de colores" de toda la tienda. En vez de
// cambiar un color aquí y otro allá —lo cual rompe la armonía visual y
// el contraste entre textos y fondos—, este bloque guarda 3 paletas
// COMPLETAS, ya balanceadas entre sí. Para cambiar la identidad visual de
// TODO el sitio (botones, insignias de oferta, el brillo ambiental de las
// tarjetas "Nosotros", los bordes del pie de página) solo se cambia UNA
// palabra: la variable 'TEMA_ACTIVO', justo debajo de este bloque.
//
// 👉 PARA CAMBIAR DE TEMPORADA: baja hasta la línea que dice
//    "export const TEMA_ACTIVO" y reemplaza el texto entre comillas por
//    una de estas 3 opciones (deben escribirse EXACTAMENTE así, con
//    mayúsculas y guion bajo):
//
//      'PRO_DEFAULT'      → Turquesa corporativo (identidad de siempre)
//      'WARM_SEASON'      → Cobre cálido (campañas de verano / aniversario)
//      'HOLIDAY_PREMIUM'  → Carmín profundo (campañas navideñas / fin de año)
//
// No hace falta tocar nada más: botones, insignias de oferta, brillos
// ambientales y bordes del pie de página se actualizan solos, en todas
// las páginas, al instante.
// ============================================================
export const THEME_SCHEMES = {
  PRO_DEFAULT: {
    nombre_visible: 'Turquesa Corporativo (predeterminado)',
    color_primario: '#039dbf',          // Botones, enlaces, precios destacados, acentos
    color_hover: '#02829e',             // Color al pasar el mouse sobre botones/enlaces
    color_fondo_tarjetas: '#0080ff',    // Uso interno reservado — no es necesario tocarlo
    gradiente_sheen: 'rgba(3, 157, 191, 0.35)',           // Brillo que sigue el cursor (tarjetas "Nosotros")
    gradiente_respirar_borde: 'rgba(3, 157, 191, 0.45)',  // Borde de la animación de "respiración" continua
    gradiente_respirar_sombra: 'rgba(3, 157, 191, 0.18)', // Resplandor/sombra de esa misma animación
    color_badge_oferta: '#0f172a',      // Fondo de la insignia "OFERTA / -15%" en productos en liquidación
  },
  WARM_SEASON: {
    nombre_visible: 'Cobre Cálido (Temporada Verano / Aniversario)',
    color_primario: '#c2703d',          // Cobre cálido — mismo rol que color_primario arriba
    color_hover: '#a85c2e',
    color_fondo_tarjetas: '#c2703d',
    gradiente_sheen: 'rgba(194, 112, 61, 0.35)',
    gradiente_respirar_borde: 'rgba(194, 112, 61, 0.45)',
    gradiente_respirar_sombra: 'rgba(194, 112, 61, 0.18)',
    color_badge_oferta: '#3a2416',
  },
  HOLIDAY_PREMIUM: {
    nombre_visible: 'Carmín Profundo (Temporada Navideña)',
    color_primario: '#9b1b30',          // Carmín profundo, estilo premium — mismo rol que arriba
    color_hover: '#7a1526',
    color_fondo_tarjetas: '#9b1b30',
    gradiente_sheen: 'rgba(155, 27, 48, 0.35)',
    gradiente_respirar_borde: 'rgba(155, 27, 48, 0.45)',
    gradiente_respirar_sombra: 'rgba(155, 27, 48, 0.18)',
    color_badge_oferta: '#2a0a10',
  },
} as const

// ============================================================
// 🔑 INTERRUPTOR MAESTRO DE TEMPORADA — LA ÚNICA LÍNEA QUE IMPORTA
// ============================================================
// Escribe aquí, entre comillas simples, el nombre EXACTO de uno de los
// 3 esquemas definidos arriba. Esta es la única línea que un
// administrador de la tienda necesita tocar para cambiar el color de
// todo el sitio.
export const TEMA_ACTIVO: keyof typeof THEME_SCHEMES = 'PRO_DEFAULT'

// 🎨 THEME_CONFIG: el tema actualmente activo, ya resuelto a partir de
// TEMA_ACTIVO. El resto del código —en todas las páginas— usa siempre
// 'THEME_CONFIG', nunca 'THEME_SCHEMES' directamente. Por eso cambiar
// TEMA_ACTIVO arriba cambia este objeto automáticamente, sin tocar
// ningún otro archivo del proyecto.
export const THEME_CONFIG = THEME_SCHEMES[TEMA_ACTIVO]

export const WEBSITE_CONFIG = {
  numero_whatsapp: '51994942994',
  numero_whatsapp_m: '51 994 942 994',
  correo_contacto: 'info@apicperu.com',

  temporadas_carrusel: [
    // 🎄 TEMPORADA NAVIDEÑA — slider tipo flyer (lo primero que se ve en la web).
    // Cada diapositiva es un "flyer":
    //   • etiqueta          → etiqueta pequeña con copo de nieve (p. ej. 'Temporada navideña 2026')
    //   • titulo_carrusel   → titular grande en blanco
    //   • titulo_destacado  → final del titular, en el color de la marca
    //   • subtitulo_carrusel→ texto de apoyo
    //   • familias          → 'id_seccion' de las familias que promociona: se usan
    //                         para los botones de equipos y para calcular solo el
    //                         texto "Combos desde S/ ..." (el precio más bajo entre ellas).
    //   • imagen_url        → foto de fondo (en /public/slider/)
    // Para volver a la portada de siempre, deja una sola diapositiva sin 'etiqueta'.
    {
      evento_id: 1,
      nombre_evento: 'Navidad APIC — Plataformas 360',
      etiqueta: 'Temporada navideña 2026',
      titulo_carrusel: 'Esta Navidad, tu evento gira en',
      titulo_destacado: '360°',
      subtitulo_carrusel: 'Plataforma 360, Plataforma Infinito e Infinito Holograma: combos con aro de luz, luces LED y vinil personalizado con tu marca. Fabricación peruana para que tus fiestas se vuelvan virales.',
      familias: ['plataforma-360', 'plataforma-infinito', 'plataforma-infinito-holograma'],
      imagen_carrusel: 'linear-gradient(135deg, #0b0f19 0%, #1f2937 100%)',
      imagen_url: '/slider/apic-navidad-plataformas-360.jpg',
      nombre_pack: 'Plataformas 360',
      descripcion_pack: 'Plataforma 360, Plataforma Infinito e Infinito Holograma para fiestas de fin de año.',
      equipos_incluidos: [],
    },
    {
      evento_id: 2,
      nombre_evento: 'Navidad APIC — Cabinas fotográficas',
      etiqueta: 'Fiestas de fin de año',
      titulo_carrusel: 'Cabinas de fotos para tus',
      titulo_destacado: 'fiestas navideñas',
      subtitulo_carrusel: 'Foto Cabina, Glass Booth y Cabina Espejada: recuerdos instantáneos con la marca de tu evento que tus invitados se llevan a casa.',
      familias: ['foto-cabina', 'glass-booth', 'cabina-espejada'],
      imagen_carrusel: 'linear-gradient(135deg, #0b0f19 0%, #1f2937 100%)',
      imagen_url: '/slider/apic-navidad-cabinas.jpg',
      nombre_pack: 'Cabinas fotográficas',
      descripcion_pack: 'Foto Cabina, Glass Booth y Cabina Espejada para fiestas navideñas y corporativas.',
      equipos_incluidos: [],
    },
    {
      evento_id: 3,
      nombre_evento: 'Navidad APIC — Domos y túneles',
      etiqueta: 'Navidad y Año Nuevo',
      titulo_carrusel: 'Ilumina tus fiestas con',
      titulo_destacado: 'luces LED',
      subtitulo_carrusel: 'Domos geodésicos y Túnel Pixel con barras LED RGB programables que transforman cualquier espacio en una experiencia.',
      familias: ['domos', 'tunel-pixel'],
      imagen_carrusel: 'linear-gradient(135deg, #0b0f19 0%, #1f2937 100%)',
      imagen_url: '/slider/apic-navidad-domos-tunel.jpg',
      nombre_pack: 'Domos y túneles',
      descripcion_pack: 'Domos geodésicos y Túnel Pixel para ambientación de eventos.',
      equipos_incluidos: [],
    },
  ] as Array<{
    evento_id: number
    nombre_evento: string
    etiqueta?: string
    titulo_carrusel: string
    titulo_destacado?: string
    subtitulo_carrusel: string
    familias?: string[]
    imagen_carrusel: string
    imagen_url: string
    nombre_pack: string
    descripcion_pack: string
    equipos_incluidos: string[]
  }>,

  // ============================================================
  // 🗂️ CATÁLOGO DE PRODUCTOS — GUÍA RÁPIDA PARA EDITAR SIN PROGRAMAR
  // ============================================================
  // Cómo está organizado:
  //   'secciones_catalogo' es una lista de FAMILIAS (p. ej. "Plataforma
  //   360", "Domos"). Cada familia tiene un nombre y una lista interna
  //   de 'productos': uno por cada Combo/nivel (Combo 1, Combo 2, ...).
  //   Cada Combo es una tarjeta independiente en la tienda, con su
  //   propio precio, fotos y ficha técnica.
  //
  // Tareas comunes:
  //   • Cambiar un precio → busca la línea que empieza con "Costo:" o
  //     "Precio:" dentro de 'especificaciones' DEL COMBO QUE QUIERES
  //     EDITAR. Esa misma lista alimenta tanto las tarjetas del catálogo
  //     como la pestaña "Ficha Técnica" del producto — se edita UNA SOLA
  //     VEZ y se actualiza en toda la web automáticamente.
  //   • Poner un producto en oferta → cambia 'en_oferta' a 'true' y
  //     escribe el precio anterior en 'precio_antes' (ej: 'Precio Antes:
  //     2600 soles'). Para quitarlo de oferta, 'en_oferta' a 'false' y
  //     'precio_antes' a 'null'.
  //   • Cambiar fotos → reemplaza las rutas dentro de 'imagenes_galeria'
  //     por las tuyas (deben existir en la carpeta /public del proyecto).
  //   • Agregar un Combo nuevo a una familia existente → copia un
  //     producto completo (desde la '{' hasta la '}' que lo cierra),
  //     pégalo dentro del mismo 'productos: [ ... ]', y dale un 'id'
  //     número que no se repita con ningún otro producto del catálogo.
  //   • Agregar una familia nueva → copia un bloque completo de familia
  //     (desde 'id_seccion' hasta el ']' que cierra sus 'productos'),
  //     pégalo al final de la lista 'secciones_catalogo', cámbiale el
  //     nombre y los productos. Aparece solo en el Mega Menu y el Home.
  //
  // ⚠️ Cuidado al editar: respeta las comillas ('...') y las comas al
  // final de cada línea — si borras una coma o una comilla, el sitio
  // puede dejar de funcionar. Ante la duda, copia un producto que ya
  // funcione como plantilla en vez de escribir uno desde cero.
  //
  // 👇 El primer producto de abajo (Plataforma 360 — Combo 1) está
  // comentado campo por campo, a modo de ejemplo. El resto del catálogo
  // sigue exactamente el mismo patrón, solo que sin repetir cada
  // comentario (para no triplicar el tamaño de este archivo).
  secciones_catalogo: [
    {
      id_seccion: 'plataforma-360', // Identificador interno (minúsculas, sin espacios) — se usa en la URL /combos/plataforma-360
      titulo_seccion: 'Plataforma 360', // Nombre visible en el Mega Menu, el sidebar de combos y el encabezado de la familia
      productos: [
        {
          id: 1, // Único en TODO el catálogo (ningún otro producto debe repetir este número)
          nombre: 'Plataforma 360 — Combo 1', // Nombre visible de la tarjeta. El texto tras el "—" se muestra como insignia (badge) en la esquina de la foto
          sku: 'P360-EVT-001-C1',
          categoria: 'Plataforma 360', // Debe coincidir con 'titulo_seccion' de su familia — se usa en migas de pan (breadcrumbs)
          especificaciones: [ // Viñetas cortas 'Clave: Valor' que se ven en las tarjetas del catálogo y en la vista previa
            'Peso: 25 kg',
            'Medida: 1 metro de diámetro',
            'Capacidad: 4-5 personas',
            'Color: Negro',
            'Garantía: 1 año',
            'Material: Metal',
            'Características: Caja de control de velocidad, control inalámbrico de 50 mts de alcance, transformador de 20v, soporte para celular',
            'Costo: 2200 soles', // 👈 PRECIO ACTUAL — este es el único lugar donde se edita
          ],
          descripcion: 'Plataforma 360 — Combo 1. Peso: 25 kg. Costo: 2200 soles.', // Resumen corto, no se ve mucho en pantalla — puedes dejarlo simple
          descripcion_larga: 'Convierte cualquier celebración en contenido viral: tus invitados suben a la plataforma, extienden los brazos, y la cámara gira 360° capturando cada expresión en un solo video que todos querrán compartir.', // Texto comercial/emocional que se ve en la página de detalle del producto
          imagenes_galeria: ['/equipos/PLATAFORMA-360º/COMBO 1/PLATAFORMA 360_IMG 1 PLATT 01.jpg', '/equipos/PLATAFORMA-360º/COMBO 1/PLATAFORMA 360_IMG 2 PLAT 01.jpg', '/equipos/PLATAFORMA-360º/COMBO 1/PLATAFORMA 360_IMG 3 PLAT 01.jpg'], // Rutas a fotos dentro de la carpeta /public del proyecto
          sobre_la_marca: 'APIC es fabricante líder en soluciones audiovisuales con más de 10 años de experiencia en eventos de alto impacto.',
          garantias: [ // Preguntas y respuestas ('SÍ' / 'NO') que se ven en la pestaña "Garantías" del producto
            { pregunta: 'Garantía de fábrica APIC (1 año)', respuesta: 'SÍ' },
            { pregunta: 'Cobertura por defectos de fabricación', respuesta: 'SÍ' },           
            { pregunta: 'Reemplazo por daño de uso indebido', respuesta: 'NO' },
          ],
          en_oferta: false, // 'true' = aparece en la sección "Liquidación de Stock" del Home. 'false' = producto normal
          precio_antes: null, // Solo se usa si 'en_oferta' es 'true' — se muestra tachado junto al precio actual. Si 'en_oferta' es 'false', este valor debe ser 'null'
          // ⚠️ NOTA: este producto y otros 5 más quedaron marcados como ejemplo ilustrativo de la
          // función "oferta" en una sesión de trabajo anterior — revisa qué productos quieres
          // poner realmente en oferta y con qué precio anterior antes de publicar el sitio.
        },
        {
          id: 2,
          nombre: 'Plataforma 360 — Combo 2',
          sku: 'P360-EVT-001-C2',
          categoria: 'Plataforma 360',
          especificaciones: [
            'Peso: 25 kg',
            'Medida: 1 metro de diámetro',
            'Capacidad: 4-5 personas',
            'Color: Negro',
            'Garantía: 1 año',
            'Material: Metal',
            'Características: Caja de control de velocidad, control inalámbrico de 50 mts de alcance, transformador de 20v, soporte para celular, aro LED RGB, LED decorativa, vinil con el logo de su empresa personalizado',
            'Costo: 2300 soles',
          ],
          descripcion: 'Plataforma 360 — Combo 2. Peso: 25 kg. Costo: 2300 soles.',
          descripcion_larga: 'La misma magia del giro, ahora con el brillo del aro LED RGB y tu marca personalizada en vinil — cada clip sale listo para redes sociales, con la identidad de tu evento en cada fotograma.',
          imagenes_galeria: ['/equipos/PLATAFORMA-360º/COMBO 2/PLATAFORMA 360_IMG 1 PLAT 02.jpg', '/equipos/PLATAFORMA-360º/COMBO 2/PLATAFORMA 360_IMG 2 PLAT 02.jpg', '/equipos/PLATAFORMA-360º/COMBO 2/PLATAFORMA 360_IMG 3 PLAT 02.jpg', '/equipos/PLATAFORMA-360º/COMBO 2/PLATAFORMA 360_IMG 4 PLAT 02.jpg', '/equipos/PLATAFORMA-360º/COMBO 2/PLATAFORMA 360_IMG 5 PLAT 02.jpg'],
          sobre_la_marca: 'APIC es fabricante líder en soluciones audiovisuales con más de 10 años de experiencia en eventos de alto impacto.',
          garantias: [
            { pregunta: 'Garantía de fábrica APIC (1 año)', respuesta: 'SÍ' },
            { pregunta: 'Cobertura por defectos de fabricación', respuesta: 'SÍ' },
            { pregunta: 'Reemplazo por daño de uso indebido', respuesta: 'NO' },
          ],
          en_oferta: false,
          precio_antes: null,
        },
        {
          id: 3,
          nombre: 'Plataforma 360 — Combo 3',
          sku: 'P360-EVT-001-C3',
          categoria: 'Plataforma 360',
          especificaciones: [
            'Peso: 25 kg',
            'Medida: 1 metro de diámetro',
            'Capacidad: 4-5 personas',
            'Color: Negro',
            'Garantía: 1 año',
            'Material: Metal',
            'Características: Caja de control de velocidad, control inalámbrico de 50 mts de alcance, transformador de 20v, soporte para celular, aro LED RGB, LED decorativa, vinil con el logo de su empresa personalizado, 4 barras LED blancas con enchufe y cable de 2 mts (75w c/u), 4 trípodes para soporte de barras',
            'Costo: 2500 soles',
          ],
          descripcion: 'Plataforma 360 — Combo 3. Peso: 25 kg. Costo: 2500 soles.',
          descripcion_larga: 'Iluminación profesional de barras LED que elimina cualquier sombra: el resultado luce con calidad de producción audiovisual, no de video casero.',
          imagenes_galeria: ['/equipos/PLATAFORMA-360º/COMBO 3/PLATAFORMA 360_IMG 1 PLAT 03.jpg', '/equipos/PLATAFORMA-360º/COMBO 3/PLATAFORMA 360_IMG 2 PLAT 03.jpg', '/equipos/PLATAFORMA-360º/COMBO 3/PLATAFORMA 360_IMG 3 PLAT 03.jpg', '/equipos/PLATAFORMA-360º/COMBO 3/PLATAFORMA 360_IMG 4 PLAT 03.jpg', '/equipos/PLATAFORMA-360º/COMBO 3/PLATAFORMA 360_IMG 5 PLAT 03.jpg', '/equipos/PLATAFORMA-360º/COMBO 3/PLATAFORMA 360_IMG 6 PLAT 03.jpg'],
          sobre_la_marca: 'APIC es fabricante líder en soluciones audiovisuales con más de 10 años de experiencia en eventos de alto impacto.',
          garantias: [
            { pregunta: 'Garantía de fábrica APIC (1 año)', respuesta: 'SÍ' },
            { pregunta: 'Cobertura por defectos de fabricación', respuesta: 'SÍ' },
            { pregunta: 'Reemplazo por daño de uso indebido', respuesta: 'NO' },
          ],
          en_oferta: false,
          precio_antes: null,
        },
        {
          id: 4,
          nombre: 'Plataforma 360 — Combo 4',
          sku: 'P360-EVT-001-C4',
          categoria: 'Plataforma 360',
          especificaciones: [
            'Peso: 25 kg',
            'Medida: 1 metro de diámetro',
            'Capacidad: 4-5 personas',
            'Color: Negro',
            'Garantía: 1 año',
            'Material: Metal',
            'Características: Caja de control de velocidad, control inalámbrico de 50 mts de alcance, transformador de 20v, soporte para celular, aro LED RGB, LED decorativa, vinil con el logo de su empresa personalizado, 4 barras LED blancas con enchufe y cable de 2 mts (75w c/u), 4 trípodes para soporte de barras, máquina de humo (control inalámbrico), máquina de burbuja, 500ml de líquido para humo, 500ml de líquido de burbuja',
            'Costo: 3100 soles',
          ],
          descripcion: 'Plataforma 360 — Combo 4. Peso: 25 kg. Costo: 3100 soles.',
          descripcion_larga: 'Niebla y burbujas convierten cada toma en una escena cinematográfica — el efecto sorpresa está garantizado desde el primer segundo de grabación.',
          imagenes_galeria: ['/equipos/PLATAFORMA-360º/COMBO 4/PLATAFORMA 360_IMG 1 PLAT 04.jpg', '/equipos/PLATAFORMA-360º/COMBO 4/PLATAFORMA 360_IMG 2 PLAT 04.jpg', '/equipos/PLATAFORMA-360º/COMBO 4/PLATAFORMA 360_IMG 3 PLAT 04.jpg', '/equipos/PLATAFORMA-360º/COMBO 4/PLATAFORMA 360_IMG 4 PLAT 04.jpg', '/equipos/PLATAFORMA-360º/COMBO 4/PLATAFORMA 360_IMG 5 PLAT 04-13.jpg', '/equipos/PLATAFORMA-360º/COMBO 4/PLATAFORMA 360_IMG 6 PLAT 04-21.jpg'],
          sobre_la_marca: 'APIC es fabricante líder en soluciones audiovisuales con más de 10 años de experiencia en eventos de alto impacto.',
          garantias: [
            { pregunta: 'Garantía de fábrica APIC (1 año)', respuesta: 'SÍ' },
            { pregunta: 'Cobertura por defectos de fabricación', respuesta: 'SÍ' },
            { pregunta: 'Reemplazo por daño de uso indebido', respuesta: 'NO' },
          ],
          en_oferta: false,
          precio_antes: null,
        },
        {
          id: 5,
          nombre: 'Plataforma 360 — Combo 5',
          sku: 'P360-EVT-001-C5',
          categoria: 'Plataforma 360',
          especificaciones: [
            'Peso: 25 kg',
            'Medida: 1 metro de diámetro',
            'Capacidad: 4-5 personas',
            'Color: Negro',
            'Garantía: 1 año',
            'Material: Metal',
            'Características: Caja de control de velocidad, control inalámbrico de 50 mts de alcance, transformador de 20v, soporte para celular, aro LED RGB, LED decorativa, vinil con el logo de su empresa personalizado, 4 barras LED blancas con enchufe y cable de 2 mts (75w c/u), 4 trípodes para soporte de barras, máquina de humo (control inalámbrico), máquina de burbuja, 500ml de líquido para humo, 500ml de líquido de burbuja, estuche de lona acolchado de 1 mt, carrito de fierro con 4 ruedas para transportar la plataforma, power bank',
            'Costo: 3600 soles',
          ],
          descripcion: 'Plataforma 360 — Combo 5. Peso: 25 kg. Costo: 3600 soles.',
          descripcion_larga: 'La experiencia completa, lista para viajar: power bank, carrito de transporte y estuche acolchado para que el espectáculo esté listo en cualquier locación, sin depender de un tomacorriente.',
          imagenes_galeria: ['/equipos/PLATAFORMA-360º/COMBO 5/PLATAFORMA 360_IMG 1 PLAT 05.jpg', '/equipos/PLATAFORMA-360º/COMBO 5/PLATAFORMA 360_IMG 2 PLAT 05.jpg', '/equipos/PLATAFORMA-360º/COMBO 5/PLATAFORMA 360_IMG 3 PLAT 05.jpg', '/equipos/PLATAFORMA-360º/COMBO 5/PLATAFORMA 360_IMG 4 PLAT 05.jpg', '/equipos/PLATAFORMA-360º/COMBO 5/PLATAFORMA 360_IMG 5 PLAT 05.jpg', '/equipos/PLATAFORMA-360º/COMBO 5/PLATAFORMA 360_IMG 6 PLAT 05-18.jpg', '/equipos/PLATAFORMA-360º/COMBO 5/PLATAFORMA 360_IMG 6 PLAT 05-22.jpg'],
          sobre_la_marca: 'APIC es fabricante líder en soluciones audiovisuales con más de 10 años de experiencia en eventos de alto impacto.',
          garantias: [
            { pregunta: 'Garantía de fábrica APIC (1 año)', respuesta: 'SÍ' },
            { pregunta: 'Cobertura por defectos de fabricación', respuesta: 'SÍ' },
            { pregunta: 'Reemplazo por daño de uso indebido', respuesta: 'NO' },
          ],
          en_oferta: false,
          precio_antes: null,
        },
      ],
    },// Fin de la familia "Plataforma 360"
    {
      id_seccion: 'plataforma-infinito',
      titulo_seccion: 'Plataforma Infinito',
      productos: [
        {
          id: 6,
          nombre: 'Plataforma Infinito — Combo 1',
          sku: 'PINF-EVT-002-C1',
          categoria: 'Plataforma Infinito',
          especificaciones: [
            'Peso: 35 kg',
            'Medida: 1 metro de diámetro',
            'Capacidad: 4-5 personas',
            'Color: Negro',
            'Garantía: 1 año',
            'Material: Metal',
            'Vidrio: Templado de 10mm',
            'Características: Caja de control de velocidad, control inalámbrico de 50 mts de alcance, transformador de 20v, soporte para celular, power bank, 1 aro LED RGB blanco y cálido',
            'Costo: 3050 soles',
          ],
          descripcion: 'Plataforma Infinito — Combo 1. Peso: 35 kg. Costo: 3050 soles.',
          descripcion_larga: 'El piso de vidrio templado añade una dimensión de profundidad que transforma el giro clásico en una experiencia visualmente hipnótica — como flotar en el aire.',
          imagenes_galeria: ['/equipos/INFINITA/COMBO 1/INFINITA_INFINITO COMBO 1 IMG1.jpg', '/equipos/INFINITA/COMBO 1/INFINITA_INFINITO COMBO 1 IMG2.jpg'],
          sobre_la_marca: 'APIC es fabricante líder en soluciones audiovisuales con más de 10 años de experiencia en eventos de alto impacto.',
          garantias: [
            { pregunta: 'Garantía de fábrica APIC (1 año)', respuesta: 'SÍ' },
            { pregunta: 'Cobertura por defectos de fabricación', respuesta: 'SÍ' },
            { pregunta: 'Reemplazo por daño de uso indebido', respuesta: 'NO' },
          ],
          en_oferta: false,
          precio_antes: null,
        },
        {
          id: 7,
          nombre: 'Plataforma Infinito — Combo 2',
          sku: 'PINF-EVT-002-C2',
          categoria: 'Plataforma Infinito',
          especificaciones: [
            'Peso: 35 kg',
            'Medida: 1 metro de diámetro',
            'Capacidad: 4-5 personas',
            'Color: Negro',
            'Garantía: 1 año',
            'Material: Metal',
            'Vidrio: Templado de 10mm',
            'Características: Caja de control de velocidad, control inalámbrico de 50 mts de alcance, transformador de 20v, soporte para celular, power bank, 1 aro LED RGB blanco y cálido, 4 trípodes para LED, 4 barras LED blancas netamente para iluminación',
            'Costo: 3450 soles',
          ],
          descripcion: 'Plataforma Infinito — Combo 2. Peso: 35 kg. Costo: 3450 soles.',
          descripcion_larga: 'Con iluminación adicional perfectamente distribuida, cada video luce un acabado profesional que hace que los invitados quieran repetir la toma una y otra vez.',
          imagenes_galeria: ['/equipos/INFINITA/COMBO 2/INFINITA_INFINITO COMBO 2 IMG1.jpg', '/equipos/INFINITA/COMBO 2/INFINITA_INFINITO COMBO 2 IMG2.jpg', '/equipos/INFINITA/COMBO 2/INFINITA_INFINITO COMBO 2 IMG3.jpg'],
          sobre_la_marca: 'APIC es fabricante líder en soluciones audiovisuales con más de 10 años de experiencia en eventos de alto impacto.',
          garantias: [
            { pregunta: 'Garantía de fábrica APIC (1 año)', respuesta: 'SÍ' },
            { pregunta: 'Cobertura por defectos de fabricación', respuesta: 'SÍ' },
            { pregunta: 'Reemplazo por daño de uso indebido', respuesta: 'NO' },
          ],
          en_oferta: false,
          precio_antes: null,
        },
        {
          id: 8,
          nombre: 'Plataforma Infinito — Combo 3',
          sku: 'PINF-EVT-002-C3',
          categoria: 'Plataforma Infinito',
          especificaciones: [
            'Peso: 35 kg',
            'Medida: 1 metro de diámetro',
            'Capacidad: 4-5 personas',
            'Color: Negro',
            'Garantía: 1 año',
            'Material: Metal',
            'Vidrio: Templado de 10mm',
            'Características: Caja de control de velocidad, control inalámbrico de 50 mts de alcance, transformador de 20v, soporte para celular, power bank, 1 aro LED RGB blanco y cálido, 4 trípodes para LED, 4 barras LED blancas netamente para iluminación, máquina de humo, máquina de burbuja',
            'Costo: 3750 soles',
          ],
          descripcion: 'Plataforma Infinito — Combo 3. Peso: 35 kg. Costo: 3750 soles.',
          descripcion_larga: 'La niebla se desliza sobre el vidrio iluminado creando un efecto casi etéreo — el momento más fotografiado de la noche, garantizado.',
          imagenes_galeria: ['/equipos/INFINITA/COMBO 3/INFINITA_INFINITO COMBO 3 IMG1.jpg', '/equipos/INFINITA/COMBO 3/INFINITA_INFINITO COMBO 3 IMG2.jpg', '/equipos/INFINITA/COMBO 3/INFINITA_INFINITO COMBO 3 IMG3.jpg'],
          sobre_la_marca: 'APIC es fabricante líder en soluciones audiovisuales con más de 10 años de experiencia en eventos de alto impacto.',
          garantias: [
            { pregunta: 'Garantía de fábrica APIC (1 año)', respuesta: 'SÍ' },
            { pregunta: 'Cobertura por defectos de fabricación', respuesta: 'SÍ' },
            { pregunta: 'Reemplazo por daño de uso indebido', respuesta: 'NO' },
          ],
          en_oferta: false,
          precio_antes: null,
        },
      ],
    },// Fin de la familia "Plataforma Infinito"
    {
      id_seccion: 'plataforma-infinito-holograma',
      titulo_seccion: 'Plataforma Infinito Holograma',
      productos: [
        {
          id: 9,
          nombre: 'Plataforma Infinito Holograma — Combo 1',
          sku: 'PINFH-EVT-003-C1',
          categoria: 'Plataforma Infinito Holograma',
          especificaciones: [
            'Peso: 35 kg',
            'Medida: 1 metro de diámetro',
            'Capacidad: 4-5 personas',
            'Color: Negro',
            'Garantía: 1 año',
            'Material: Metal',
            'Vidrio: Templado de 10mm',
            'Características: Caja de control de velocidad, control inalámbrico de 50 mts de alcance, transformador de 20v, control para holograma, transformador de 12v para holograma, holograma de 40 cm, soporte para celular, power bank, 1 aro LED RGB blanco y cálido',
            'Costo: 3600 soles',
          ],
          descripcion: 'Plataforma Infinito Holograma — Combo 1. Peso: 35 kg. Costo: 3600 soles.',
          descripcion_larga: 'Un holograma flotante de 40cm eleva el efecto giratorio a otro nivel: no solo se ve, se vive como un pequeño espectáculo de ciencia ficción en medio del evento.',
          imagenes_galeria: ['/imagenes/plataforma-infinito-holograma-combo-1-1.jpg', '/imagenes/plataforma-infinito-holograma-combo-1-2.jpg', '/imagenes/plataforma-infinito-holograma-combo-1-3.jpg', '/imagenes/plataforma-infinito-holograma-combo-1-4.jpg'],
          sobre_la_marca: 'APIC es fabricante líder en soluciones audiovisuales con más de 10 años de experiencia en eventos de alto impacto.',
          garantias: [
            { pregunta: 'Garantía de fábrica APIC (1 año)', respuesta: 'SÍ' },
            { pregunta: 'Cobertura por defectos de fabricación', respuesta: 'SÍ' },
            { pregunta: 'Reemplazo por daño de uso indebido', respuesta: 'NO' },
          ],
          en_oferta: false,
          precio_antes: null,
        },
        {
          id: 10,
          nombre: 'Plataforma Infinito Holograma — Combo 2',
          sku: 'PINFH-EVT-003-C2',
          categoria: 'Plataforma Infinito Holograma',
          especificaciones: [
            'Peso: 35 kg',
            'Medida: 1 metro de diámetro',
            'Capacidad: 4-5 personas',
            'Color: Negro',
            'Garantía: 1 año',
            'Material: Metal',
            'Vidrio: Templado de 10mm',
            'Características: Caja de control de velocidad, control inalámbrico de 50 mts de alcance, transformador de 20v, control para holograma, transformador de 12v para holograma, holograma de 40 cm, soporte para celular, power bank, 1 aro LED RGB blanco y cálido, 4 trípodes para iluminación, 4 barras LED netamente blancas para iluminación',
            'Costo: 4000 soles',
          ],
          descripcion: 'Plataforma Infinito Holograma — Combo 2. Peso: 35 kg. Costo: 4000 soles.',
          descripcion_larga: 'Más luz, más presencia: la iluminación adicional envuelve el holograma y el piso de vidrio en un solo momento inolvidable para tus invitados.',
          imagenes_galeria: ['/imagenes/plataforma-infinito-holograma-combo-2-1.jpg', '/imagenes/plataforma-infinito-holograma-combo-2-2.jpg', '/imagenes/plataforma-infinito-holograma-combo-2-3.jpg', '/imagenes/plataforma-infinito-holograma-combo-2-4.jpg'],
          sobre_la_marca: 'APIC es fabricante líder en soluciones audiovisuales con más de 10 años de experiencia en eventos de alto impacto.',
          garantias: [
            { pregunta: 'Garantía de fábrica APIC (1 año)', respuesta: 'SÍ' },
            { pregunta: 'Cobertura por defectos de fabricación', respuesta: 'SÍ' },
            { pregunta: 'Reemplazo por daño de uso indebido', respuesta: 'NO' },
          ],
          en_oferta: false,
          precio_antes: null,
        },
        {
          id: 11,
          nombre: 'Plataforma Infinito Holograma — Combo 3',
          sku: 'PINFH-EVT-003-C3',
          categoria: 'Plataforma Infinito Holograma',
          especificaciones: [
            'Peso: 35 kg',
            'Medida: 1 metro de diámetro',
            'Capacidad: 4-5 personas',
            'Color: Negro',
            'Garantía: 1 año',
            'Material: Metal',
            'Vidrio: Templado de 10mm',
            'Características: Caja de control de velocidad, control inalámbrico de 50 mts de alcance, transformador de 20v, control para holograma, transformador de 12v para holograma, holograma de 40 cm, soporte para celular, power bank, 1 aro LED RGB blanco y cálido, 4 trípodes para iluminación, 4 barras LED netamente blancas para iluminación, máquina de humo, máquina de burbuja',
            'Costo: 4300 soles',
          ],
          descripcion: 'Plataforma Infinito Holograma — Combo 3. Peso: 35 kg. Costo: 4300 soles.',
          descripcion_larga: 'El nivel más alto de nuestro catálogo: holograma, niebla y burbujas trabajando juntos para el cierre de evento más memorable que puedas ofrecer.',
          imagenes_galeria: ['/imagenes/plataforma-infinito-holograma-combo-3-1.jpg', '/imagenes/plataforma-infinito-holograma-combo-3-2.jpg', '/imagenes/plataforma-infinito-holograma-combo-3-3.jpg', '/imagenes/plataforma-infinito-holograma-combo-3-4.jpg'],
          sobre_la_marca: 'APIC es fabricante líder en soluciones audiovisuales con más de 10 años de experiencia en eventos de alto impacto.',
          garantias: [
            { pregunta: 'Garantía de fábrica APIC (1 año)', respuesta: 'SÍ' },
            { pregunta: 'Cobertura por defectos de fabricación', respuesta: 'SÍ' },
            { pregunta: 'Reemplazo por daño de uso indebido', respuesta: 'NO' },
          ],
          en_oferta: false,
          precio_antes: null,
        },
      ],
    },// Fin de la familia "Plataforma Infinito Holograma"
    {
      id_seccion: 'glass-booth',
      titulo_seccion: 'Glass Booth',
      productos: [
        {
          id: 12,
          nombre: 'Glass Booth',
          sku: 'GBTH-EVT-004',
          categoria: 'Glass Booth',
          especificaciones: [
            'Estructura: Desarmable, cuadrada, de 1.22 x 1.22 mt',
            'Altura: 2 metros',
            'Plancha: Negra para branding',
            'Barras: Blancas para iluminación',
            'Forro: Tela negra',
            'Mica: Transparente de 60cm x 1.22cm, efecto espejo de 3mm de espesor',
            'Costo: 1500 soles',
          ],
          descripcion: 'Glass Booth. Estructura: desarmable, cuadrada, de 1.22 x 1.22 mt. Costo: 1500 soles.',
          descripcion_larga: 'Un punto de branding que se convierte en la fotografía más compartida del evento: estructura minimalista y mica espejada, diseñada para que cada invitado se detenga a capturar el momento.',
          imagenes_galeria: ['/equipos/GLASS-BOOTH/INFINITY_GLASS IMG1.jpg'],
          sobre_la_marca: 'APIC es fabricante líder en soluciones audiovisuales con más de 10 años de experiencia en eventos de alto impacto.',
          garantias: [
            { pregunta: 'Garantía de fábrica APIC (1 año)', respuesta: 'SÍ' },
            { pregunta: 'Cobertura por defectos de fabricación', respuesta: 'SÍ' },
            { pregunta: 'Reemplazo por daño de uso indebido', respuesta: 'NO' },
          ],
          en_oferta: false,
          precio_antes: null,
        },
      ],
    }, // Fin de la familia "Glass Booth"
    {
      id_seccion: 'tunel-pixel',
      titulo_seccion: 'Túnel Pixel',
      productos: [
        {
          id: 13,
          nombre: 'Túnel Pixel — Combo 1',
          sku: 'TPIX-EVT-005-C1',
          categoria: 'Túnel Pixel',
          especificaciones: [
            'Estructura: Completamente desarmable',
            'Medidas: 2.37 mt ancho x 2.10 mt alto x 5 mts de profundidad',
            'Material: Acero cuadrado',
            'Color: Negro',
            'Arcos: 6 arcos hexagonales',
            'Costo: 950 soles',
          ],
          descripcion: 'Túnel Pixel — Combo 1. Medidas: 2.37 mt ancho x 2.10 mt alto x 5 mts de profundidad. Costo: 950 soles.',
          descripcion_larga: 'Una entrada que marca el tono del evento desde el primer paso: arcos hexagonales que convierten el simple hecho de caminar en una experiencia memorable.',
          imagenes_galeria: ['/equipos/TUNEL/COMBO 1/TUNEL_TÚNEL COMBO 1 IMG1.jpg', '/equipos/TUNEL/COMBO 1/TUNEL_TÚNEL COMBO 1 IMG2.jpg'],
          sobre_la_marca: 'APIC es fabricante líder en soluciones audiovisuales con más de 10 años de experiencia en eventos de alto impacto.',
          garantias: [
            { pregunta: 'Garantía de fábrica APIC (1 año)', respuesta: 'SÍ' },
            { pregunta: 'Cobertura por defectos de fabricación', respuesta: 'SÍ' },
            { pregunta: 'Reemplazo por daño de uso indebido', respuesta: 'NO' },
          ],
          en_oferta: false,
          precio_antes: null,
        },
        {
          id: 14,
          nombre: 'Túnel Pixel — Combo 2',
          sku: 'TPIX-EVT-005-C2',
          categoria: 'Túnel Pixel',
          especificaciones: [
            'Estructura: Completamente desarmable',
            'Medidas: 2.37 mt ancho x 2.10 mt alto x 5 mts de profundidad',
            'Material: Acero cuadrado',
            'Color: Negro',
            'Arcos: 6 arcos hexagonales',
            'Iluminación: 30 barras pixel con enchufe en cada arco',
            'Costo: 2250 soles',
          ],
          descripcion: 'Túnel Pixel — Combo 2. Medidas: 2.37 mt ancho x 2.10 mt alto x 5 mts de profundidad. Costo: 2250 soles.',
          descripcion_larga: 'Con iluminación pixel en cada arco, el recorrido se vuelve una postal luminosa perfecta para las primeras fotos de la noche.',
          imagenes_galeria: ['/equipos/TUNEL/COMBO 2/TUNEL_TÚNEL COMBO 2 IMG1.jpg', '/equipos/TUNEL/COMBO 2/TUNEL_TÚNEL COMBO 2 IMG2.jpg', '/equipos/TUNEL/COMBO 2/TUNEL_TÚNEL COMBO 2 IMG3.jpg'],
          sobre_la_marca: 'APIC es fabricante líder en soluciones audiovisuales con más de 10 años de experiencia en eventos de alto impacto.',
          garantias: [
            { pregunta: 'Garantía de fábrica APIC (1 año)', respuesta: 'SÍ' },
            { pregunta: 'Cobertura por defectos de fabricación', respuesta: 'SÍ' },
            { pregunta: 'Reemplazo por daño de uso indebido', respuesta: 'NO' },
          ],
          en_oferta: false,
          precio_antes: null,
        },
        {
          id: 15,
          nombre: 'Túnel Pixel — Combo 3',
          sku: 'TPIX-EVT-005-C3',
          categoria: 'Túnel Pixel',
          especificaciones: [
            'Estructura: Completamente desarmable',
            'Medidas: 2.37 mt ancho x 2.10 mt alto x 5 mts de profundidad',
            'Material: Acero cuadrado',
            'Color: Negro',
            'Arcos: 6 arcos hexagonales',
            'Iluminación: 30 barras pixel',
            'Transformadores: 6 transformadores de 12v',
            'Cableado: 5 cables de empalme',
            'Control: 1 controlador rítmico, controlable por app',
            'Costo: 2650 soles',
          ],
          descripcion: 'Túnel Pixel — Combo 3. Medidas: 2.37 mt ancho x 2.10 mt alto x 5 mts de profundidad. Costo: 2650 soles.',
          descripcion_larga: 'Sincronizado al ritmo de la música vía app, el túnel respira con el evento — cada beat se convierte en luz en tiempo real.',
          imagenes_galeria: ['/equipos/TUNEL/COMBO 3/TUNEL_TÚNEL COMBO 3 IMG1.jpg', '/equipos/TUNEL/COMBO 3/TUNEL_TÚNEL COMBO 3 IMG2.jpg', '/equipos/TUNEL/COMBO 3/TUNEL_TÚNEL COMBO 3 IMG3.jpg'],
          sobre_la_marca: 'APIC es fabricante líder en soluciones audiovisuales con más de 10 años de experiencia en eventos de alto impacto.',
          garantias: [
            { pregunta: 'Garantía de fábrica APIC (1 año)', respuesta: 'SÍ' },
            { pregunta: 'Cobertura por defectos de fabricación', respuesta: 'SÍ' },
            { pregunta: 'Reemplazo por daño de uso indebido', respuesta: 'NO' },
          ],
          en_oferta: false,
          precio_antes: null,
        },
      ],
    },// Fin de la familia "Túnel Pixel"
    {
      id_seccion: 'domos',
      titulo_seccion: 'Domos',
      productos: [
        {
          id: 16,
          nombre: 'Domos — Combo 1',
          sku: 'DOMO-EVT-006-C1',
          categoria: 'Domos',
          especificaciones: [
            'Variante: Domo Básico',
            'Medida armado: 2.25 mt alto x 3.40 mt ancho',
            'Iluminación: 35 barras LED blancas',
            'Piezas: 16 piezas',
            'Cableado: Incluido con empalmes',
            'Material: Metal, fierro, tubo cuadrado',
            'Precio: 2350 soles',
          ],
          descripcion: 'Domos — Combo 1. Medida armado: 2.25 mt alto x 3.40 mt ancho. Precio: 2350 soles.',
          descripcion_larga: 'Una estructura geodésica que redefine el espacio del evento: elegante, imponente, y lista para convertirse en el punto de encuentro de la noche.',
          imagenes_galeria: ['/equipos/DOMOS/DOMO 1/DOMOS_DOMO COMBO 1 - IMG1.jpg', '/equipos/DOMOS/DOMO 1/DOMOS_DOMO COMBO 1 - IMG2.jpg'],
          sobre_la_marca: 'APIC es fabricante líder en soluciones audiovisuales con más de 10 años de experiencia en eventos de alto impacto.',
          garantias: [
            { pregunta: 'Garantía de fábrica APIC (1 año)', respuesta: 'SÍ' },
            { pregunta: 'Cobertura por defectos de fabricación', respuesta: 'SÍ' },
            { pregunta: 'Reemplazo por daño de uso indebido', respuesta: 'NO' },
          ],
          en_oferta: false,
          precio_antes: null,
        },
        {
          id: 17,
          nombre: 'Domos — Combo 2',
          sku: 'DOMO-EVT-006-C2',
          categoria: 'Domos',
          especificaciones: [
            'Variante: Domo Premium',
            'Medida armado: 3 mt alto x 3.40 mt ancho',
            'Iluminación: 65 barras LED blancas',
            'Piezas: 21 piezas',
            'Cableado: Incluido con empalmes',
            'Material: Metal, fierro, tubo cuadrado',
            'Precio: 3150 soles',
          ],
          descripcion: 'Domos — Combo 2. Medida armado: 3 mt alto x 3.40 mt ancho. Precio: 3150 soles.',
          descripcion_larga: 'Con el doble de iluminación LED, el domo se convierte en un santuario luminoso que envuelve a tus invitados desde el primer momento.',
          imagenes_galeria: ['/equipos/DOMOS/DOMO 2/DOMOS_DOMO COMBO 2 - IMG1.jpg', '/equipos/DOMOS/DOMO 2/DOMOS_DOMO COMBO 2 - IMG2.jpg'],
          sobre_la_marca: 'APIC es fabricante líder en soluciones audiovisuales con más de 10 años de experiencia en eventos de alto impacto.',
          garantias: [
            { pregunta: 'Garantía de fábrica APIC (1 año)', respuesta: 'SÍ' },
            { pregunta: 'Cobertura por defectos de fabricación', respuesta: 'SÍ' },
            { pregunta: 'Reemplazo por daño de uso indebido', respuesta: 'NO' },
          ],
          en_oferta: false,
          precio_antes: null,
        },
        {
          id: 18,
          nombre: 'Domos — Combo 3',
          sku: 'DOMO-EVT-006-C3',
          categoria: 'Domos',
          especificaciones: [
            'Variante: Domo Premium Pixel',
            'Medida armado: 3 mt alto x 3.40 mt ancho',
            'Iluminación: 65 barras LED blancas + 51 barras pixel',
            'Control: 1 controlador',
            'Transformadores: 5 transformadores de 12v',
            'Piezas: 21 piezas',
            'Cableado: Incluido con empalmes',
            'Material: Metal, fierro, tubo cuadrado',
            'Precio: 5199 soles',
          ],
          descripcion: 'Domos — Combo 3. Medida armado: 3 mt alto x 3.40 mt ancho. Precio: 5199 soles.',
          descripcion_larga: 'Barras pixel programables transforman el domo en un lienzo dinámico de luz y color, sincronizado a la energía del evento.',
          imagenes_galeria: ['/equipos/DOMOS/DOMO 3/DOMOS_DOMO COMBO 3 - IMG1.jpg', '/equipos/DOMOS/DOMO 3/DOMOS_DOMO COMBO 3 - IMG2.jpg'],
          sobre_la_marca: 'APIC es fabricante líder en soluciones audiovisuales con más de 10 años de experiencia en eventos de alto impacto.',
          garantias: [
            { pregunta: 'Garantía de fábrica APIC (1 año)', respuesta: 'SÍ' },
            { pregunta: 'Cobertura por defectos de fabricación', respuesta: 'SÍ' },
            { pregunta: 'Reemplazo por daño de uso indebido', respuesta: 'NO' },
          ],
          en_oferta: false,
          precio_antes: null,
        },
        {
          id: 19,
          nombre: 'Domos — Combo 4',
          sku: 'DOMO-EVT-006-C4',
          categoria: 'Domos',
          especificaciones: [
            'Variante: Domo Aéreo',
            'Medida armado: 3 mt alto x 3.40 mt ancho',
            'Iluminación: 65 barras LED blancas',
            'Piezas: 21 piezas',
            'Cableado: Incluido con empalmes',
            'Material: Metal, fierro, tubo cuadrado',
            'Brazo: Extendible',
            'Control: Caja de control de velocidad, inalámbrico',
            'Transformador: 20v',
            'Cable: 6 mts',
            'Soporte: Para celular',
            'Precio: 4350 soles',
          ],
          descripcion: 'Domos — Combo 4. Medida armado: 3 mt alto x 3.40 mt ancho. Precio: 4350 soles.',
          descripcion_larga: 'El brazo extendible añade una perspectiva aérea que documenta el evento como nunca antes se había visto — desde arriba, desde adentro del domo.',
          imagenes_galeria: ['/equipos/DOMOS/DOMO 4/DOMOS_DOMO COMBO 4 - IMG1.jpg', '/equipos/DOMOS/DOMO 4/DOMOS_DOMO COMBO 4 - IMG2.jpg', '/equipos/DOMOS/DOMO 4/DOMOS_DOMO COMBO 4 - IMG3.jpg', '/equipos/DOMOS/DOMO 4/DOMOS_DOMO COMBO 4 - IMG4.jpg'],
          sobre_la_marca: 'APIC es fabricante líder en soluciones audiovisuales con más de 10 años de experiencia en eventos de alto impacto.',
          garantias: [
            { pregunta: 'Garantía de fábrica APIC (1 año)', respuesta: 'SÍ' },
            { pregunta: 'Cobertura por defectos de fabricación', respuesta: 'SÍ' },
            { pregunta: 'Reemplazo por daño de uso indebido', respuesta: 'NO' },
          ],
          en_oferta: false,
          precio_antes: null,
        },
        {
          id: 20,
          nombre: 'Domos — Combo 5',
          sku: 'DOMO-EVT-006-C5',
          categoria: 'Domos',
          especificaciones: [
            'Variante: Domo Aéreo Premium Pixel',
            'Iluminación: 65 barras LED blancas + 51 barras pixel',
            'Piezas: 21 piezas',
            'Cableado: Incluido con empalmes',
            'Material: Metal, fierro, tubo cuadrado',
            'Brazo: Extendible',
            'Control: Caja de control de velocidad, inalámbrico, 1 controlador para pixel',
            'Transformadores: 20v (brazo) + 5 transformadores de 12v (pixel)',
            'Cable: RCA de 6 mts',
            'Soporte: Para celular',
            'Precio: 6550 soles',
          ],
          descripcion: 'Domos — Combo 5. Precio: 6550 soles.',
          descripcion_larga: 'La versión definitiva: altura, luz programable y captura aérea trabajando en conjunto para el montaje más ambicioso de nuestro catálogo.',
          imagenes_galeria: ['/equipos/DOMOS/DOMO 5/DOMOS_DOMO COMBO 5 - IMG1.jpg', '/equipos/DOMOS/DOMO 5/DOMOS_DOMO COMBO 5 - IMG2.jpg', '/equipos/DOMOS/DOMO 5/DOMOS_DOMO COMBO 5 - IMG3.jpg', '/equipos/DOMOS/DOMO 5/DOMOS_DOMO COMBO 5 - IMG4.jpg'],
          sobre_la_marca: 'APIC es fabricante líder en soluciones audiovisuales con más de 10 años de experiencia en eventos de alto impacto.',
          garantias: [
            { pregunta: 'Garantía de fábrica APIC (1 año)', respuesta: 'SÍ' },
            { pregunta: 'Cobertura por defectos de fabricación', respuesta: 'SÍ' },
            { pregunta: 'Reemplazo por daño de uso indebido', respuesta: 'NO' },
          ],
          en_oferta: false,
          precio_antes: null,
        },
      ],
    }, // Fin de la familia "Domos"
    {
      id_seccion: 'foto-cabina',
      titulo_seccion: 'Foto Cabina',
      productos: [
        {
          id: 21,
          nombre: 'Foto Cabina — Combo 1',
          sku: 'FCAB-EVT-007-C1',
          categoria: 'Foto Cabina',
          especificaciones: [
            'Estructura: 1.20 mt alto x 30 cm ancho x 15 cm profundidad',
            'Mesa: Para impresora, 40x40 cm',
            'Tambor: 45 cm',
            'Aro LED: 45 cm',
            'Controles: 1 control para LED RGB, 1 control para el aro LED',
            'Transformadores: 2 transformadores de 12v',
            'Vinil: Personalizado — foto cabina, mesa y tambor',
            'Soporte: Para iPad',
            'Costo: 2100 soles',
          ],
          descripcion: 'Foto Cabina — Combo 1. Estructura: 1.20 mt alto x 30 cm ancho x 15 cm profundidad. Costo: 2100 soles.',
          descripcion_larga: 'Recuerdos físicos en segundos: cada invitado se lleva una fotografía impresa al instante, personalizada con la identidad de tu marca o evento.',
          imagenes_galeria: ['/equipos/FOTOCABINA/COMBO 1/FOTOCABINA_FOTO COMBO 1 IMG1.jpg', '/equipos/FOTOCABINA/COMBO 1/FOTOCABINA_FOTO COMBO 1 IMG2.jpg', '/equipos/FOTOCABINA/COMBO 1/FOTOCABINA_FOTO COMBO 1 IMG3.jpg', '/equipos/FOTOCABINA/COMBO 1/FOTOCABINA_FOTO COMBO 1 IMG4.jpg'],
          sobre_la_marca: 'APIC es fabricante líder en soluciones audiovisuales con más de 10 años de experiencia en eventos de alto impacto.',
          garantias: [
            { pregunta: 'Garantía de fábrica APIC (1 año)', respuesta: 'SÍ' },
            { pregunta: 'Cobertura por defectos de fabricación', respuesta: 'SÍ' },
            { pregunta: 'Reemplazo por daño de uso indebido', respuesta: 'NO' },
          ],
          en_oferta: false,
          precio_antes: null,
        },
        {
          id: 22,
          nombre: 'Foto Cabina — Combo 2',
          sku: 'FCAB-EVT-007-C2',
          categoria: 'Foto Cabina',
          especificaciones: [
            'Estructura: 1.20 mt alto x 30 cm ancho x 15 cm profundidad',
            'Mesa: Para impresora, 40x40 cm',
            'Tambor: 45 cm',
            'Aro LED: 45 cm',
            'Controles: 1 control para LED RGB, 1 control para el aro LED',
            'Transformadores: 2 transformadores de 12v',
            'Vinil: Personalizado — foto cabina, mesa y tambor',
            'Soporte: Para iPad',
            'Accesorios adicionales: Guillotina incluida',
            'Impresora: Epson L1250 WiFi',
            'Costo: 3500 soles',
          ],
          descripcion: 'Foto Cabina — Combo 2. Estructura: 1.20 mt alto x 30 cm ancho x 15 cm profundidad. Costo: 3500 soles.',
          descripcion_larga: 'Con impresora profesional Epson WiFi y corte automático, el flujo de impresión es tan rápido como la fila de invitados esperando su turno.',
          imagenes_galeria: ['/equipos/FOTOCABINA/COMBO 2/FOTOCABINA_FOTO COMBO 2 IMG1-05.jpg', '/equipos/FOTOCABINA/COMBO 2/FOTOCABINA_FOTO COMBO 2 IMG1-06.jpg', '/equipos/FOTOCABINA/COMBO 2/FOTOCABINA_FOTO COMBO 2 IMG1-07.jpg', '/equipos/FOTOCABINA/COMBO 2/FOTOCABINA_FOTO COMBO 2 IMG1-08.jpg', '/equipos/FOTOCABINA/COMBO 2/FOTOCABINA_FOTO COMBO 2 IMG1-09.jpg'],
          sobre_la_marca: 'APIC es fabricante líder en soluciones audiovisuales con más de 10 años de experiencia en eventos de alto impacto.',
          garantias: [
            { pregunta: 'Garantía de fábrica APIC (1 año)', respuesta: 'SÍ' },
            { pregunta: 'Cobertura por defectos de fabricación', respuesta: 'SÍ' },
            { pregunta: 'Reemplazo por daño de uso indebido', respuesta: 'NO' },
          ],
          en_oferta: false,
          precio_antes: null,
        },
      ],
    }, // Fin de la familia "Foto Cabina"
    {
      id_seccion: 'aereo-360',
      titulo_seccion: 'Aéreo 360',
      productos: [
        {
          id: 23,
          nombre: 'Aéreo 360',
          sku: 'A360-EVT-008',
          categoria: 'Aéreo 360',
          especificaciones: [
            'Estructura: Desarmable en 6 piezas',
            'Medidas: 2.40 mt alto x 3 mts ancho',
            'Forro: Color negro',
            'Brazo: Regulable',
            'Control: Caja de control de velocidad, inalámbrico',
            'Transformador: 20v',
            'Soporte: Para celular',
            'Costo: 3200 soles',
          ],
          descripcion: 'Aéreo 360. Medidas: 2.40 mt alto x 3 mts ancho. Costo: 3200 soles.',
          descripcion_larga: 'Perspectiva elevada, impacto garantizado: el brazo regulable capta ángulos que ninguna cámara de mano puede lograr, dando a cada video un acabado de producción profesional.',
          imagenes_galeria: ['/equipos/AÉREO-360º/INFINITY_AÉREO 360 IMG1.jpg', '/equipos/AÉREO-360º/INFINITY_AÉREO 360 IMG2.jpg', '/equipos/AÉREO-360º/INFINITY_AÉREO 360 IMG3.jpg'],
          sobre_la_marca: 'APIC es fabricante líder en soluciones audiovisuales con más de 10 años de experiencia en eventos de alto impacto.',
          garantias: [
            { pregunta: 'Garantía de fábrica APIC (1 año)', respuesta: 'SÍ' },
            { pregunta: 'Cobertura por defectos de fabricación', respuesta: 'SÍ' },
            { pregunta: 'Reemplazo por daño de uso indebido', respuesta: 'NO' },
          ],
          en_oferta: false,
          precio_antes: null,
        },
      ],
    },
    {
      id_seccion: 'balaustres',
      titulo_seccion: 'Balaustres',
      productos: [
        {
          id: 24,
          nombre: 'Balaustres',
          sku: 'BALU-EVT-009',
          categoria: 'Balaustres',
          especificaciones: [
            'Balaustre: Color dorado, 1 mt',
            'Cordón: Color rojo, 1.50 mts',
            'Disco: De pesa, para base',
            'Estructura: Desarmable, 6 piezas',
            'Costo: 210 soles',
          ],
          descripcion: 'Balaustres. Estructura: desarmable, 6 piezas. Costo: 210 soles.',
          descripcion_larga: 'El detalle que distingue un evento premium de uno común: cordón rojo y acabado dorado que delimitan con elegancia cualquier acceso VIP o alfombra roja.',
          imagenes_galeria: ['/imagenes/balaustres-1.jpg', '/imagenes/balaustres-2.jpg', '/imagenes/balaustres-3.jpg', '/imagenes/balaustres-4.jpg'],
          sobre_la_marca: 'APIC es fabricante líder en soluciones audiovisuales con más de 10 años de experiencia en eventos de alto impacto.',
          garantias: [
            { pregunta: 'Garantía de fábrica APIC (1 año)', respuesta: 'SÍ' },
            { pregunta: 'Cobertura por defectos de fabricación', respuesta: 'SÍ' },
            { pregunta: 'Reemplazo por daño de uso indebido', respuesta: 'NO' },
          ],
          en_oferta: false,
          precio_antes: null,
        },
      ],
    }, // Fin de la familia "Balaustres"
    {
      id_seccion: 'cabina-espejada',
      titulo_seccion: 'Cabina Espejada',
      productos: [
        {
          id: 25,
          nombre: 'Cabina Espejada — Combo 1',
          sku: 'CESP-EVT-010-C1',
          categoria: 'Cabina Espejada',
          especificaciones: [
            'Medidas: 2.20 mt alto x 2.44 mt ancho x 1.22 mt profundidad',
            'Material: Tubo cuadrado, acero y fierro',
            'Color: Negro',
            'Costo: 650 soles',
          ],
          descripcion: 'Cabina Espejada — Combo 1. Medidas: 2.20 mt alto x 2.44 mt ancho x 1.22 mt profundidad. Costo: 650 soles.',
          descripcion_larga: 'Una silueta minimalista en acero que se adapta con versatilidad a cualquier ambientación de marca o temática de evento.',
          imagenes_galeria: ['/equipos/CABINA-ESPEJADA/COMBO 1/CABINA ESPEJADA_CABINA ESP COMBO 1 IMG1.jpg', '/equipos/CABINA-ESPEJADA/COMBO 1/CABINA ESPEJADA_CABINA ESP COMBO 1 IMG2.jpg'],
          sobre_la_marca: 'APIC es fabricante líder en soluciones audiovisuales con más de 10 años de experiencia en eventos de alto impacto.',
          garantias: [
            { pregunta: 'Garantía de fábrica APIC (1 año)', respuesta: 'SÍ' },
            { pregunta: 'Cobertura por defectos de fabricación', respuesta: 'SÍ' },
            { pregunta: 'Reemplazo por daño de uso indebido', respuesta: 'NO' },
          ],
          en_oferta: false,
          precio_antes: null,
        },
        {
          id: 26,
          nombre: 'Cabina Espejada — Combo 2',
          sku: 'CESP-EVT-010-C2',
          categoria: 'Cabina Espejada',
          especificaciones: [
            'Medidas: 2.20 mt alto x 2.44 mt ancho x 1.22 mt profundidad',
            'Material: Tubo cuadrado, acero y fierro',
            'Color: Negro',
            'Acabado: 6 planchas tipo espejo plateado de 8mm de espesor',
            'Ensamblaje: Con pernos',
            'Precio: 2250 soles',
          ],
          descripcion: 'Cabina Espejada — Combo 2. Medidas: 2.20 mt alto x 2.44 mt ancho x 1.22 mt profundidad. Precio: 2250 soles.',
          descripcion_larga: 'Recubierta en planchas espejadas, la cabina se convierte en una instalación envolvente: cada ángulo refleja luz, color y a los propios invitados, creando el rincón fotográfico más buscado del evento.',
          imagenes_galeria: ['/equipos/CABINA-ESPEJADA/COMBO 2/CABINA ESPEJADA_CABINA ESP COMBO 2 IMG1.jpg', '/equipos/CABINA-ESPEJADA/COMBO 2/CABINA ESPEJADA_CABINA ESP COMBO 2 IMG2.jpg', '/equipos/CABINA-ESPEJADA/COMBO 2/CABINA ESPEJADA_CABINA ESP COMBO 2 IMG3.jpg'],
          sobre_la_marca: 'APIC es fabricante líder en soluciones audiovisuales con más de 10 años de experiencia en eventos de alto impacto.',
          garantias: [
            { pregunta: 'Garantía de fábrica APIC (1 año)', respuesta: 'SÍ' },
            { pregunta: 'Cobertura por defectos de fabricación', respuesta: 'SÍ' },
            { pregunta: 'Reemplazo por daño de uso indebido', respuesta: 'NO' },
          ],
          en_oferta: false,
          precio_antes: null,
        },
      ],
    }, // Fin de la familia "Cabina Espejada"
    {
      id_seccion: 'cabina-180-pro',
      titulo_seccion: 'Cabina 180 Pro',
      productos: [
        {
          id: 27,
          nombre: 'Cabina 180 Pro — Combo 1',
          sku: 'C180-EVT-011-C1',
          categoria: 'Cabina 180 Pro',
          especificaciones: [
            'Estructura: 1.20 mt alto x 30 cm ancho',
            'Brazo: 2.40 mts alto',
            'Soporte: Para celular',
            'Transformador: 12v',
            'Control: Caja de control de velocidad',
            'Mando: Joystick',
            'Cable: RCA de 6 mts',
            'Costo: 2900 soles',
          ],
          descripcion: 'Cabina 180 Pro — Combo 1. Estructura: 1.20 mt alto x 30 cm ancho. Costo: 2900 soles.',
          descripcion_larga: 'Video panorámico en 180°, controlado con precisión de joystick: cada toma se siente coreografiada, como si un director estuviera detrás de cámara.',
          imagenes_galeria: ['/equipos/CABINA-180º/COMBO 1/CABINA 180_CABINA 180 COMBO 1 - IMG1.jpg', '/equipos/CABINA-180º/COMBO 1/CABINA 180_CABINA 180 COMBO 1 - IMG2.jpg', '/equipos/CABINA-180º/COMBO 1/CABINA 180_CABINA 180 COMBO 1 - IMG3.jpg'],
          sobre_la_marca: 'APIC es fabricante líder en soluciones audiovisuales con más de 10 años de experiencia en eventos de alto impacto.',
          garantias: [
            { pregunta: 'Garantía de fábrica APIC (1 año)', respuesta: 'SÍ' },
            { pregunta: 'Cobertura por defectos de fabricación', respuesta: 'SÍ' },
            { pregunta: 'Reemplazo por daño de uso indebido', respuesta: 'NO' },
          ],
          en_oferta: false,
          precio_antes: null,
        },
        {
          id: 28,
          nombre: 'Cabina 180 Pro — Combo 2',
          sku: 'C180-EVT-011-C2',
          categoria: 'Cabina 180 Pro',
          especificaciones: [
            'Estructura: 1.20 mt alto x 30 cm ancho',
            'Brazo: 2.40 mts alto',
            'Soporte: Para celular',
            'Transformador: 12v',
            'Control: Caja de control de velocidad',
            'Mando: Joystick',
            'Cable: RCA de 6 mts',
            'Iluminación: LED decorativo en la estructura',
            'Personalización: Brandeado en la estructura',
            'Costo: 3050 soles',
          ],
          descripcion: 'Cabina 180 Pro — Combo 2. Estructura: 1.20 mt alto x 30 cm ancho. Costo: 3050 soles.',
          descripcion_larga: 'Con iluminación LED decorativa y tu marca integrada en la estructura, el resultado se siente tan cuidado como una producción de estudio.',
          imagenes_galeria: ['/equipos/CABINA-180º/COMBO 2/CABINA 180_CABINA 180 COMBO 2 - IMG1.jpg', '/equipos/CABINA-180º/COMBO 2/CABINA 180_CABINA 180 COMBO 2 - IMG2.jpg', '/equipos/CABINA-180º/COMBO 2/CABINA 180_CABINA 180 COMBO 2 - IMG3.jpg', '/equipos/CABINA-180º/COMBO 2/CABINA 180_CABINA 180 COMBO 2 - IMG4.jpg'],
          sobre_la_marca: 'APIC es fabricante líder en soluciones audiovisuales con más de 10 años de experiencia en eventos de alto impacto.',
          garantias: [
            { pregunta: 'Garantía de fábrica APIC (1 año)', respuesta: 'SÍ' },
            { pregunta: 'Cobertura por defectos de fabricación', respuesta: 'SÍ' },
            { pregunta: 'Reemplazo por daño de uso indebido', respuesta: 'NO' },
          ],
          en_oferta: false,
          precio_antes: null,
        },
        {
          id: 29,
          nombre: 'Cabina 180 Pro — Combo 3',
          sku: 'C180-EVT-011-C3',
          categoria: 'Cabina 180 Pro',
          especificaciones: [
            'Estructura: 1.20 mt alto x 30 cm ancho',
            'Brazo: 2.40 mts alto',
            'Soporte: Para celular',
            'Transformador: 12v',
            'Control: Caja de control de velocidad',
            'Mando: Joystick',
            'Cable: RCA de 6 mts',
            'Iluminación: LED decorativo en la estructura + 4 barras LED blancas netamente para iluminación',
            'Personalización: Brandeado en la estructura',
            'Disco de pesas: 21 kg',
            'Costo: 3200 soles',
          ],
          descripcion: 'Cabina 180 Pro — Combo 3. Estructura: 1.20 mt alto x 30 cm ancho. Costo: 3200 soles.',
          descripcion_larga: 'La configuración más robusta de la familia: iluminación adicional y mayor estabilidad para tomas impecables incluso en los eventos más exigentes.',
          imagenes_galeria: ['/equipos/CABINA-180º/COMBO 3/CABINA 180_CABINA 180 COMBO 3 - IMG1.jpg', '/equipos/CABINA-180º/COMBO 3/CABINA 180_CABINA 180 COMBO 3 - IMG2.jpg', '/equipos/CABINA-180º/COMBO 3/CABINA 180_CABINA 180 COMBO 3 - IMG3.jpg', '/equipos/CABINA-180º/COMBO 3/CABINA 180_CABINA 180 COMBO 3 - IMG4.jpg', '/equipos/CABINA-180º/COMBO 3/CABINA 180_CABINA 180 COMBO 3 - IMG5.jpg'],
          sobre_la_marca: 'APIC es fabricante líder en soluciones audiovisuales con más de 10 años de experiencia en eventos de alto impacto.',
          garantias: [
            { pregunta: 'Garantía de fábrica APIC (1 año)', respuesta: 'SÍ' },
            { pregunta: 'Cobertura por defectos de fabricación', respuesta: 'SÍ' },
            { pregunta: 'Reemplazo por daño de uso indebido', respuesta: 'NO' },
          ],
          en_oferta: false,
          precio_antes: null,
        },
      ],
    },// Fin de la familia "Cabina 180 Pro"
  ],



  // 📊 MÉTRICAS NOSOTROS - DASHBOARD DE AUTORIDAD
  metricas_nosotros: [
    {
      numero: '+10 Años',
      subtitulo: 'Experiencia en el rubro audiovisual peruano',
    },
    {
      numero: '1 Año Garantía',
      subtitulo: 'En todos nuestros equipos',
    },
    {
      numero: '100% Nacional',
      subtitulo: 'Equipos de alta resistencia con soporte inmediato',
    },
  ],

  // 🌐 REDES SOCIALES - ENLACES DINÁMICOS
  redes_sociales: {
    tiktok: 'https://www.tiktok.com/@apicperu',
    instagram: 'https://www.instagram.com/api_cperu',
    facebook: 'https://www.facebook.com/apic2018',
  },

  // 📦 CATÁLOGO GENERAL - TODOS LOS PRODUCTOS COMBINADOS (flujo unificado)
  // Utilizado por app/productos/[id]/page.tsx y app/combos/[id]/page.tsx
  // para la búsqueda de productos sin depender de arreglos separados.
  CATALOGO_GENERAL: [] as any, // Se rellena dinámicamente abajo — no escribir nada aquí a mano
}

// ============================================================
// ⚠️ ZONA TÉCNICA — NO EDITAR A PARTIR DE AQUÍ
// ============================================================
// Lo de abajo es lógica de programación, no datos de catálogo. Combina
// automáticamente todas las familias de 'secciones_catalogo' en una sola
// lista plana ('CATALOGO_GENERAL') que usan las páginas de producto y de
// combos para buscar cualquier artículo. Es dinámico: agregar una familia
// o un producto arriba se refleja aquí solo, sin tocar esta línea.
// Si esta sección se borra o se modifica, el sitio deja de funcionar.
// ============================================================
WEBSITE_CONFIG.CATALOGO_GENERAL = WEBSITE_CONFIG.secciones_catalogo.flatMap(
  (seccion) => seccion.productos
)