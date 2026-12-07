import './style.css'

const WA = 'https://wa.me/5491140549177'
const IG = 'https://instagram.com/losgigantesdelapizza'
const img = (name: string) => `/images/${name}`
const video = (name: string) => `/videos/${name}`

const pizzas: [string, string?][] = [
  ['Muzzarella','Muzzarella y salsa de tomate'],
  ['Anchoas','Salsa y anchoas'],
  ['Mixta','1/2 muzzarella, 1/2 anchoas'],
  ['Morrones','Muzzarella, salsa de tomate y morrones'],
  ['Jamón','Jamón, muzzarella y salsa de tomate'],
  ['Verdura','Verduras, salsa blanca gratinada y provolone'],
  ['Napolitana','Muzza, salsa, rodajas de tomate y ajo picado'],
  ['Calabresa','Muzza, salsa, longaniza y ají molido'],
  ['Provolone','Muzza, salsa de tomate y provolone'],
  ['Roquefort','Queso roquefort y salsa de tomate'],
  ['Jamón y Morrones','Jamón, muzza, salsa de tomate y morrón'],
  ['Ananá','Ananá y jamón'],
  ['Jamón al Roquefort','Salsa, roquefort y jamón'],
  ['Los Gigantes','Muzza, salsa, tomate, morrón, huevo duro, jamón, palmitos y salsa golf'],
  ['Palmitos','Salsa, palmitos, salsa golf, muzzarella y jamón'],
  ['Palmitos al Roquefort','Salsa, palmitos, roquefort y jamón'],
  ['Pizzaiola','Salsa, ajo picado y rodajas de tomate'],
  ['Pizzaiola al Roquefort','Salsa de tomate, ajo, roquefort y rodajas de tomate'],
  ['Venesiana','Rodajas de tomate, jamón y queso'],
  ['Primavera','Jamón, muzza, tomate y huevo'],
  ['Romana','Jamón, muzza, morrones y anchoas'],
  ['Rellena','Longaniza, jamón, rodajas de tomate, morrón y ajo'],
  ['Jamón Crudo','Jamón crudo, muzza y salsa'],
  ['Capresse','Muzza, salsa de tomate, rodajas de tomate y albahaca'],
  ['Champignon','Muzza, salsa y champignon'],
  ['Vegetales','Muzza, jamón crudo y rúcula'],
  ['Panceta','Muzza, salsa, panceta y huevo frito'],
  ['Humita','Choclo, provolone y salsa blanca'],
  ['Pollo','Muzza, huevo y pollo'],
  ['Gran Pizza Bolognesa',''],
  ['Peperoni','Muzza, salsa y peperoni'],
  ['Tres Quesos','Muzza, roquefort y provolone'],
  ['Pizza Lomo','Muzza, salsa, lomito y huevo frito']
]

const especiales: [string, string?][] = [
  ['Napolitana','Muzza, jamón, provolone, salsa, rodajas de tomate y queso cheddar'],
  ['Palmitos','Muzza, jamón, morrones, palmitos, salsa golf y queso cheddar'],
  ['Al Roquefort','Muzza, jamón, roquefort, salsa de tomate y queso cheddar'],
  ['Milán','Muzza, jamón, provolone y salsa de tomate'],
  ['Los Gigantes','Muzza, jamón, morrón, longaniza, tomate, huevo y queso cheddar'],
  ['Calabresa','Muzza, calabresa, salsa de tomate y queso cheddar'],
  ['Champignones','Muzza, champignon, salsa de tomate y queso cheddar'],
  ['Jamón y Morrón','Jamón, morrón, salsa de tomate, muzza y queso cheddar'],
  ['Ananá','Jamón, muzza, ananá y queso cheddar'],
  ['Provolone','Muzza, salsa de tomate, provolone y queso cheddar'],
  ['Jamón Crudo','Muzza, salsa de tomate, jamón crudo, orégano y queso cheddar'],
  ['Jamón','Jamón, muzza, salsa de tomate, orégano y queso cheddar'],
  ['Anchoas','Salsa de tomate, rodajas de tomate, anchoas y queso cheddar'],
  ['Verdura','Verdura, salsa blanca, provolone y cheddar'],
  ['Especial de panceta, cheddar y huevo frito','']
]

const calzones: [string, string?][] = [
  ['Napolitano','Muzza, jamón, provolone, salsa y rodajas de tomate'],
  ['Palmitos','Muzza, jamón, morrones, palmitos y salsa golf'],
  ['Al Roquefort','Muzza, jamón, roquefort y salsa de tomate'],
  ['Milán','Muzza, jamón, provolone y salsa de tomate'],
  ['Los Gigantes','Muzza, jamón, morrón, longaniza, tomate y huevo'],
  ['Calabresa','Muzza, calabresa y salsa de tomate'],
  ['Champignones','Muzza, champignon y salsa de tomate'],
  ['Jamón y Morrón','Jamón, morrón, salsa de tomate y muzza'],
  ['Ananá','Jamón, muzza y ananá'],
  ['Provolone','Muzza, salsa de tomate y provolone'],
  ['Jamón Crudo','Muzza, salsa de tomate, jamón crudo y orégano'],
  ['Jamón','Jamón, muzza, salsa de tomate y orégano'],
  ['Anchoas','Salsa de tomate, rodajas de tomate y anchoas'],
  ['Verdura','Verdura, salsa blanca y provolone']
]

const menus: Record<string, [string,string?][]> = {
  'Fugazzetas': [
    ['Fugazza'],['Fugazza Italiana'],['Fugazza Española'],
    ['Fugazza Americana'],['Fugazza al Roquefort'],['Fugazzeta'],
    ['Fugazzeta con jamón'],['Fugazzeta Calabresa'],
    ['Fugazzeta Roquefort'],['Fugazzeta Especial']
  ],
  'Empanadas': [
    ['Jamón y Queso'],['Roquefort y Apio'],['Queso y Cebolla'],
    ['Capresse'],['Carne'],['Carne cortada a cuchillo'],
    ['Humita'],['Pollo'],['Verdura']
  ],
  'Porciones': [
    ['Fainá'],['Fugazzeta'],['Fainazzeta'],
    ['Fainazzeta con jamón'],['Fugazzeta con jamón']
  ],
  'Minutas': [
    ['Milanesa de ternera con guarnición'],['Milanesa de ternera sola'],
    ['Milanesa de ternera Napolitana con guarnición'],
    ['Milanesa de ternera Napolitana sola'],
    ['Milanesa a la Suiza con guarnición'],
    ['Suprema con guarnición'],['Suprema Napolitana con guarnición'],
    ['Suprema grille con guarnición'],['Bife con guarnición'],
    ['Costilla de cerdo con guarnición'],['Omelette jamón y queso'],
    ['Tortilla de papa o verdura'],['Revuelto gramajo'],
    ['Filet de merluza con guarnición'],
    ['Matambre a la pizza con guarnición'],['Escalope con guarnición'],
    ['Porción de fritas grande o chica'],
    ['Porción de fritas con cheddar grande o chica']
  ],
  'Pastas': [
    ['Tallarines'],['Ñoquis'],['Ravioles','Ricota, pollo o verdura'],
    ['Canelones'],['Sorrentinos']
  ],
  'Salsas': [
    ['Rosa'],['Tricolor'],['A la crema'],['Mixta'],
    ['Salsa blanca'],['Fileto'],['Bolognesa']
  ],
  'Tartas': [
    ['Jamón, queso y tomate / Pascualina'],
    ['Calabaza y muzzarella'],['Tarta de pollo']
  ],
  'Ensaladas': [
    ['Mixta','Lechuga, tomate y cebolla'],
    ['Lechuga, zanahoria y huevo'],
    ['Completa','Jamón, palmitos, queso, choclo, zanahoria, lechuga, tomate y huevo']
  ],
  'Tostados en pan de pizza': [
    ['Jamón y queso'],
    ['Completo Gigante','Jamón, queso, lechuga, tomate y huevo'],
    ['Crudo y queso'],['Crudo y queso completo'],
    ['Matambre a la pizza tostado'],['Panceta']
  ],
  'Bebidas': [
    ['Coca-Cola'],['Coca / Naranja / Pomelo / 7up'],
    ['Agua con o sin gas'],['Agua saborizada'],
    ['Cerveza Brahma'],['Cerveza Quilmes'],
    ['Cerveza Stella Artois'],['Cerveza Heineken'],
    ['Porrón Quilmes']
  ]
}

const combos = [
  '2 Muzza',
  'Napo + Muzza (con 2 porciones de fainá)',
  'Calabresa + Muzza (con 2 porciones de fainá)',
  'Morrones + Muzza (con 2 porciones de fainá)',
  '6 Empanadas + Muzza (con 2 porciones de fainá)',
  'Fugazzeta + Muzza (con 2 porciones de fainá)',
  'Nuevo Gusto para 4 personas: jamón, muzza, ketchup, tomate, lomito, lechuga y huevo frito'
]

const cardList = (items: [string, string?][]) => `
  <div class="food-grid">
    ${items.map(([name,desc]) => `
      <article class="food-card">
        <span class="food-dot">✦</span>
        <div><h3>${name}</h3>${desc ? `<p>${desc}</p>` : ''}</div>
      </article>`).join('')}
  </div>`

const photoCards = (files: string[], alt: string) => `
  <div class="photo-grid">
    ${files.map(file => `<a class="photo-card" href="${img(file)}" data-lightbox>
      <img src="${img(file)}" alt="${alt}" loading="lazy"></a>`).join('')}
  </div>`

const section = (id: string, eyebrow: string, title: string, subtitle: string, content: string) => `
  <section class="section" id="${id}">
    <div class="section-heading">
      <span class="eyebrow">${eyebrow}</span>
      <h2>${title}</h2><p>${subtitle}</p>
      <span class="heading-line"></span>
    </div>
    ${content}
  </section>`

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <header class="top">
    <a class="brand" href="#inicio" aria-label="Los Gigantes de la Pizza">
      <img src="${img('logo.jpg')}" alt="Los Gigantes de la Pizza">
    </a>
    <nav class="nav">
      <a href="#inicio">Inicio</a><a href="#especialidades">Especialidades</a>
      <a href="#pizzas">Pizzas</a><a href="#hamburguesas">Hamburguesas</a>
      <a href="#sandwiches">Sándwiches</a><a href="#menu">Menú completo</a>
      <a href="#negocio">Nuestro negocio</a><a href="#contacto">Contacto</a>
    </nav>
  </header>

  <main>
    <section class="intro" id="inicio">
      <span class="eyebrow">PIZZERÍA · HORNO A LEÑA · DELIVERY</span>
      <h1>¡SABORES GIGANTES,<br><em>momentos inolvidables!</em></h1>
      <p>El sabor que te reúne. Pizzas, sándwiches gigantes, hamburguesas, empanadas y mucho más para disfrutar como más te gusta.</p>
      <div class="hero-actions">
        <a class="btn btn-gold" href="${WA}" target="_blank" rel="noopener">PEDÍ POR WHATSAPP</a>
        <a class="btn btn-outline" href="#menu">DESCUBRÍ EL MENÚ</a>
      </div>
      <div class="intro-points"><span>🔥 Horno a leña</span><span>🍕 Grandes sabores</span><span>🛵 Delivery</span></div>
    </section>

    <figure class="facade">
      <img src="${img('portada-negocio.jpg')}" alt="Fachada de Los Gigantes de la Pizza">
      <figcaption>TE ESPERAMOS EN AV. ASAMBLEA 199 · CABA</figcaption>
    </figure>

    <section class="oven-feature">
      <div class="oven-copy">
        <span class="eyebrow">EL FUEGO, EL SABOR, LA TRADICIÓN</span>
        <h2>¡CONOCÉ NUESTRO<br><em>HORNO A LEÑA!</em></h2>
        <p>Hay sabores que se disfrutan desde el primer momento. Descubrí nuestro horno, el fuego y la pasión que forman parte de la experiencia de Los Gigantes.</p>
        <a class="btn btn-gold" href="#video-horno">MIRÁ EL VIDEO</a>
      </div>
      <div class="oven-poster">
        <img src="${img('horno-portada.jpg')}" alt="Nuestro horno a leña" loading="lazy">
        <span>🔥 HECHO CON PASIÓN</span>
      </div>
    </section>
    <div class="video-wrap" id="video-horno">
      <video controls playsinline preload="metadata" poster="${img('horno-portada.jpg')}">
        <source src="${video('video-horno-principal.mp4')}" type="video/mp4">
      </video>
      <p>Conocé nuestro horno a leña. ¡Una experiencia que tenés que descubrir!</p>
    </div>

    <section class="stars section" id="hamburguesas">
      <div class="section-heading">
        <span class="eyebrow">LA FAVORITA DE NUESTROS CLIENTES</span>
        <h2>¡LA MÁS PEDIDA, <em>LA MÁS GIGANTE!</em></h2>
        <p>Una hamburguesa que se ganó su lugar entre las favoritas.</p>
      </div>
      <div class="star-product">
        <img src="${img('superhamburguesadeasadoconfritas.jpg')}" alt="Súper hamburguesa de asado con fritas" loading="lazy">
        <div class="star-copy">
          <span class="ribbon">⭐ LA MÁS VENDIDA</span>
          <h3>SÚPER HAMBURGUESA<br>DE ASADO CON FRITAS</h3>
          <p>¡La elegida por nuestros clientes! Si todavía no la probaste, esta es tu oportunidad. Vení a descubrir por qué es uno de los sabores más buscados de Los Gigantes.</p>
          <a class="btn btn-gold" href="${WA}" target="_blank" rel="noopener">¡QUIERO PROBARLA!</a>
        </div>
      </div>
    </section>

    <section class="section sandwich-feature" id="sandwiches">
      <div class="section-heading">
        <span class="eyebrow">GRANDES, ABUNDANTES Y PARA DISFRUTAR</span>
        <h2>¡LOS GIGANTES EN <em>PAN DE PIZZA!</em></h2>
        <p>Mucho más que un sándwich: una de las propuestas favoritas de la casa.</p>
      </div>
      <div class="feature-layout">
        <div class="feature-main">
          <img src="${img('sandwich-principal.jpg')}" alt="Sándwich gigante en pan de pizza" loading="lazy">
          <div><h3>¡UN SÁNDWICH QUE SE HACE NOTAR!</h3><p>Suprema Gigante, Hamburguesa Gigante y Milanesa Gigante. Con jamón, queso, lechuga y tomate. Elegilo solo o con guarnición.</p></div>
        </div>
        <div class="feature-side">${photoCards(['Sandwich-1.jpg','sandwich-2.jpg','sandwich-3.jpg'],'Sándwich en pan de pizza')}</div>
      </div>
      <a class="btn btn-gold" href="${WA}" target="_blank" rel="noopener">PEDÍ TU GIGANTE</a>
    </section>

    ${section('combos','PARA COMPARTIR Y DISFRUTAR','PROMOCIONES QUE TIENTAN','Elegí tu combinación favorita y preparate para disfrutar.',`
      <div class="combo-grid">${combos.map((c,i)=>`<article class="combo-card"><span>COMBO ${String(i+1).padStart(2,'0')}</span><h3>${c}</h3><a href="${WA}" target="_blank" rel="noopener">CONSULTAR Y PEDIR ↗</a></article>`).join('')}</div>`)}

    ${section('especialidades','NUESTRAS CREACIONES','PIZZAS ESPECIALES LOS GIGANTES','¡Nuestras especiales tienen un detalle que las hace únicas: borde relleno de queso cheddar!',`
      <div class="special-banner">🧀 BORDE RELLENO DE QUESO CHEDDAR · EXCLUSIVO DE ESTA LÍNEA</div>
      ${cardList(especiales)}
      <p class="menu-note">La característica del borde relleno de cheddar corresponde exclusivamente a las Pizzas Especiales Los Gigantes.</p>`)}

    ${section('pizzas','UN CLÁSICO QUE NUNCA FALLA','CONOCÉ NUESTRAS PIZZAS','Descubrí todos nuestros gustos y encontrá tu próxima favorita.',`
      <div class="photo-feature">
        <img src="${img('pizza-principal.jpg')}" alt="Pizza principal de Los Gigantes" loading="lazy">
        <div><span class="eyebrow">EL SABOR QUE NOS IDENTIFICA</span><h3>¡NUESTRAS PIZZAS SON GIGANTES!</h3><p>Preparadas para disfrutar, compartir y volver a elegir.</p></div>
      </div>
      ${photoCards(['pizza-1.jpg','pizza-2.jpg','pizza-3.jpg','pizza-4.jpg','pizza-5.jpg','pizza-6.jpg','pizza-7.jpg','pizza-8.jpg','pizza-9.jpg','pizza-10.jpg','pizza-11.jpg','pizza-12.jpg','pizza-anana.jpg'],'Pizzas de Los Gigantes')}
      ${cardList(pizzas)}`)}

    ${section('fugazzetas','PARA LOS AMANTES DEL QUESO','FUGAZZETAS','Una variedad para disfrutar en cada porción.',cardList(menus['Fugazzetas']))}

    ${section('calzones','SABOR EN CADA BOCADO','NUESTROS CALZONES','Elegí tu relleno favorito.',cardList(calzones))}

    ${section('empanadas','EL ACOMPAÑAMIENTO IDEAL','EMPANADAS PARA TODOS LOS GUSTOS','Elegí entre nuestras variedades y disfrutá cada bocado.',`
      <div class="photo-feature">
        <img src="${img('empanadas-principal.jpg')}" alt="Empanadas de Los Gigantes" loading="lazy">
        <div><span class="eyebrow">RECIÉN HECHAS Y LLENAS DE SABOR</span><h3>¡IMPOSIBLE COMER UNA SOLA!</h3><p>Conocé nuestras variedades y elegí tus favoritas.</p></div>
      </div>
      ${photoCards(['empanadas-1.jpg','empanadas-2.jpg','empanadas-3.jpg'],'Empanadas de Los Gigantes')}
      ${cardList(menus['Empanadas'])}`)}

    ${section('faina','UN CLÁSICO DE LA PIZZERÍA','Fainá','Descubrí también cómo la preparamos.',`
      ${photoCards(['faina.jpg'],'Fainá')}
      <div class="video-wrap"><video controls playsinline preload="metadata" poster="${img('faina.jpg')}"><source src="${video('video-elaboracion-faina.mp4')}" type="video/mp4"></video><p>Así elaboramos nuestra fainá.</p></div>
      ${cardList(menus['Porciones'])}`)}

    ${section('menu','MUCHAS OPCIONES, UN MISMO LUGAR','DESCUBRÍ TODO NUESTRO MENÚ','Además de nuestras pizzas, hay mucho más para elegir.',`
      <div class="menu-category"><h3>🍽️ Minutas</h3>${cardList(menus['Minutas'])}</div>
      <div class="menu-category"><h3>🍝 Pastas</h3>${cardList(menus['Pastas'])}</div>
      <div class="menu-category"><h3>🥣 Salsas</h3>${cardList(menus['Salsas'])}</div>
      <div class="menu-category"><h3>🥧 Tartas</h3>${cardList(menus['Tartas'])}</div>
      <div class="menu-category"><h3>🥗 Ensaladas</h3>${cardList(menus['Ensaladas'])}</div>
      <div class="menu-category"><h3>🥪 Tostados en pan de pizza</h3>${cardList(menus['Tostados en pan de pizza'])}</div>
      <div class="menu-category"><h3>🥤 Bebidas</h3>${cardList(menus['Bebidas'])}</div>`)}

    ${section('negocio','MUCHO MÁS QUE UNA PIZZERÍA','¡CONOCÉ NUESTRO NEGOCIO!','Queremos que conozcas nuestro espacio. Mirá nuestras instalaciones y descubrí dónde nacen tus sabores favoritos.',`
      <div class="business-gallery">
        ${photoCards(['negocio-interior.jpg','negocio-interior-1.jpg','negocio-interior-2.jpg','negocio-interior-3.jpg','negocio-interior-4.jpg','negocio-interior-5.jpg','negocio-interior-6.jpg','negocio-interior-7.jpg'],'Interior de Los Gigantes de la Pizza')}
      </div>
      <div class="business-cta"><h3>¡TE ESPERAMOS!</h3><p>Vení a conocernos y disfrutá de todo lo que tenemos para ofrecerte.</p><a class="btn btn-gold" href="https://www.google.com/maps/search/?api=1&query=Av.+Asamblea+199+CABA" target="_blank" rel="noopener">CÓMO LLEGAR</a></div>`)}

    <section class="final-cta">
      <span class="eyebrow">EL PRÓXIMO GRAN SABOR TE ESTÁ ESPERANDO</span>
      <h2>¡HOY ES UN GRAN DÍA<br><em>PARA COMER ALGO GIGANTE!</em></h2>
      <p>Elegí tus favoritos, consultanos y hacé tu pedido.</p>
      <a class="btn btn-gold" href="${WA}" target="_blank" rel="noopener">PEDÍ AHORA POR WHATSAPP</a>
    </section>
  </main>

  <footer id="contacto">
    <img src="${img('logo.jpg')}" alt="Los Gigantes de la Pizza" class="footer-logo">
    <h2>LOS GIGANTES DE LA PIZZA</h2>
    <p>Grandes sabores. Grandes momentos.</p>
    <div class="business-hours">
      <h3>HORARIOS DE ATENCIÓN</h3>
      <p><strong>LUNES A SÁBADO</strong><span>08:00 a 00:00 hs</span></p>
      <p><strong>DOMINGOS</strong><span>19:00 a 00:00 hs</span></p>
    </div>
    <div class="contact-grid">
      <a href="${WA}" target="_blank" rel="noopener"><strong>WHATSAPP</strong>11 4054-9177</a>
      <a href="tel:49211236"><strong>TELÉFONO</strong>4921-1236</a>
      <a href="tel:49222255"><strong>TELÉFONO</strong>4922-2255</a>
      <a href="tel:49260205"><strong>TELÉFONO</strong>4926-0205</a>
      <a href="${IG}" target="_blank" rel="noopener"><strong>INSTAGRAM</strong>@losgigantesdelapizza</a>
      <a href="https://www.google.com/maps/search/?api=1&query=Av.+Asamblea+199+CABA" target="_blank" rel="noopener"><strong>DIRECCIÓN</strong>Av. Asamblea 199, CABA</a>
    </div>
    <p class="delivery">🛵 ¡HACEMOS DELIVERY!</p>
    <p class="copyright">© ${new Date().getFullYear()} Los Gigantes de la Pizza · Todos los derechos reservados.</p>
    <p class="dc-credit">Página web creada por <a href="https://instagram.com/ddelacruzdigital" target="_blank" rel="noopener">DC DIGITAL</a></p>
  </footer>

  <a class="whatsapp-float" href="${WA}" target="_blank" rel="noopener" aria-label="Contactar por WhatsApp">
    <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 .8A15.1 15.1 0 0 0 3 23.6L1 31l7.6-2A15.1 15.1 0 1 0 16 .8Zm0 27.5a12.4 12.4 0 0 1-6.3-1.7l-.5-.3-4.5 1.2 1.2-4.4-.3-.5A12.4 12.4 0 1 1 16 28.3Zm6.8-9.3c-.4-.2-2.1-1-2.5-1.1-.3-.1-.6-.2-.8.2-.3.4-.9 1.1-1.1 1.3-.2.3-.4.3-.8.1-.4-.2-1.5-.6-2.9-1.8-1.1-1-1.8-2.1-2-2.5-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.6.1-.3 0-.5 0-.7l-1.1-2.6c-.3-.7-.6-.6-.8-.6h-.7c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.3 3.6 1.5 3.8c.2.3 2.6 4 6.2 5.5.9.4 1.6.6 2.1.7.9.3 1.7.2 2.3.1.7-.1 2.1-.9 2.4-1.8.3-.9.3-1.6.2-1.8-.1-.2-.3-.3-.7-.5Z"/></svg>
  </a>
  <div class="lightbox" id="lightbox"><button class="lightbox-close" aria-label="Cerrar">×</button><button class="lightbox-prev" aria-label="Fotografía anterior">‹</button><img alt="Fotografía ampliada"><button class="lightbox-next" aria-label="Fotografía siguiente">›</button><span class="lightbox-count"></span></div>
`

const lightbox = document.querySelector<HTMLElement>('#lightbox')!
const lightboxLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-lightbox]'))
const lightboxImage = lightbox.querySelector<HTMLImageElement>('img')!
let currentPhoto = 0

function showPhoto(index: number) {
  currentPhoto = (index + lightboxLinks.length) % lightboxLinks.length
  const link = lightboxLinks[currentPhoto]
  lightboxImage.src = link.href
  lightboxImage.alt = link.querySelector('img')?.alt || 'Fotografía ampliada'
  lightbox.querySelector('.lightbox-count')!.textContent = `${currentPhoto + 1} / ${lightboxLinks.length}`
}

function closeLightbox() {
  lightbox.classList.remove('active')
  document.body.style.overflow = ''
}

lightboxLinks.forEach((link, index) => {
  link.addEventListener('click', event => {
    event.preventDefault()
    showPhoto(index)
    lightbox.classList.add('active')
    document.body.style.overflow = 'hidden'
  })
})

lightbox.querySelector('.lightbox-close')!.addEventListener('click', closeLightbox)
lightbox.querySelector('.lightbox-prev')!.addEventListener('click', () => showPhoto(currentPhoto - 1))
lightbox.querySelector('.lightbox-next')!.addEventListener('click', () => showPhoto(currentPhoto + 1))
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) closeLightbox()
})

let swipeStartX = 0
lightbox.addEventListener('touchstart', event => {
  swipeStartX = event.changedTouches[0]?.screenX ?? 0
}, { passive: true })

lightbox.addEventListener('touchend', event => {
  const endX = event.changedTouches[0]?.screenX ?? swipeStartX
  const distance = endX - swipeStartX
  if (Math.abs(distance) > 45) {
    showPhoto(currentPhoto + (distance < 0 ? 1 : -1))
  }
}, { passive: true })

document.addEventListener('keydown', event => {
  if (!lightbox.classList.contains('active')) return
  if (event.key === 'Escape') closeLightbox()
  if (event.key === 'ArrowLeft') showPhoto(currentPhoto - 1)
  if (event.key === 'ArrowRight') showPhoto(currentPhoto + 1)
})
