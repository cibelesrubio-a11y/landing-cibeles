const services = [
  {
    number: "01",
    title: "Beauty Prep",
    price: "desde $3100",
    details: ["Preparación de piel", "Maquillaje social o quinceañera"],
    image: "/assets/beauty-prep.jpg",
    alt: "Tratamiento de preparación de piel",
    tone: "yellow",
    fit: "Para resolver piel y maquillaje en una misma propuesta.",
  },
  {
    number: "02",
    title: "Duo Beauty",
    price: "desde $5900",
    details: ["2 preparaciones de piel", "2 maquillajes sociales y/o de quinceañera"],
    image: "/assets/duo-beauty.jpg",
    alt: "Dos amigas preparándose juntas",
    tone: "pink",
    fit: "Para compartir la previa con alguien especial.",
  },
  {
    number: "03",
    title: "Premium 15 Prep",
    price: "$5900",
    details: ["3 preparaciones de piel", "Prueba de maquillaje", "Maquillaje de quinceañera"],
    image: "/assets/premium-prep.jpg",
    alt: "Quinceañera con maquillaje natural",
    tone: "yellow",
    fit: "Para llegar con la piel preparada y el maquillaje ya probado.",
    featured: true,
  },
  {
    number: "04",
    title: "Peinado",
    price: "desde $1500",
    details: ["Peinado social o de quinceañera"],
    image: "/assets/peinado.jpg",
    alt: "Peinado recogido con moño rosa",
    tone: "pink",
    fit: "Para sumar el toque final al look de esa noche.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="Ir al inicio">
          <span>FLOA</span><i>+</i><span>CIBELES</span>
        </a>
        <nav aria-label="Navegación principal">
          <a href="#propuestas">Propuestas</a>
          <a href="#como-funciona">Cómo funciona</a>
          <a className="navCta" href="#reservas">Contactanos</a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="loop loopOne" aria-hidden="true" />
        <div className="loop loopTwo" aria-hidden="true" />
        <div className="heroCopy">
          <p className="eyebrow">Belleza para tus 15</p>
          <h1>
            El maquillaje
            <strong>de tus 15</strong>
            <span>empieza mucho antes</span>
            <span>que el gran día</span>
          </h1>
          <p className="intro">
            Una preparación que une piel, maquillaje y peinado para que llegues
            segura, tranquila y sintiéndote vos.
          </p>
          <div className="heroActions">
            <a className="primaryButton" href="#propuestas">Encontrá tu propuesta <span>↘</span></a>
            <a className="textButton" href="#reservas">Ya tengo fecha <span>→</span></a>
          </div>
          <div className="heroFacts" aria-label="Resumen de la propuesta">
            <span>Piel + maquillaje + peinado</span>
            <span>Opciones desde $1500</span>
          </div>
        </div>
        <div className="heroVisual">
          <div className="burst burstOne" aria-hidden="true">✶</div>
          <div className="photoFrame">
            <img src="/assets/premium-prep.jpg" alt="Quinceañera disfrutando el resultado de su preparación" />
          </div>
          <p className="handNote">nosotras te preparamos</p>
          <div className="petals" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        </div>
      </section>

      <section className="manifesto" aria-label="Presentación">
        <div className="manifestoTitle">
          <p>LA NOCHE</p>
          <h2>es <em>tuya</em></h2>
        </div>
        <span>Vos elegís cómo querés sentirte. Nosotras armamos el camino para llegar.</span>
      </section>

      <section className="valueStrip" aria-label="Por qué elegir esta experiencia">
        <div>
          <strong>01</strong>
          <p><b>Con tiempo</b><span>La preparación empieza antes del gran día.</span></p>
        </div>
        <div>
          <strong>02</strong>
          <p><b>A tu manera</b><span>Elegís la propuesta que mejor acompaña tu plan.</span></p>
        </div>
        <div>
          <strong>03</strong>
          <p><b>Todo claro</b><span>Servicios y precios visibles para decidir tranquila.</span></p>
        </div>
      </section>

      <section className="services" id="propuestas">
        <div className="sectionHeading">
          <div>
            <p className="eyebrow">Elegí cómo prepararte</p>
            <p className="sectionIntro">Desde un servicio puntual hasta una preparación completa.</p>
          </div>
          <h2>Cuatro formas de llegar<br />radiante a tu noche</h2>
        </div>

        <div className="serviceList">
          {services.map((service, index) => (
            <article className={`serviceCard ${service.tone}`} key={service.number}>
              <div className="servicePhoto">
                <img src={service.image} alt={service.alt} />
                <span className="serviceNumber">{service.number}</span>
              </div>
              <div className="serviceCopy">
                {service.featured && <span className="featuredBadge">La experiencia más completa</span>}
                <p className="serviceLabel">{index === 3 ? "El toque final" : "Preparación"}</p>
                <h3>{service.title}</h3>
                <p className="price">{service.price}</p>
                <p className="serviceFit">{service.fit}</p>
                <ul>
                  {service.details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
                <a href="#reservas">Consultar este plan <span>→</span></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="process" id="como-funciona">
        <div className="processHeading">
          <p className="eyebrow">Simple desde el primer mensaje</p>
          <h2>De la idea<br />a <em>tu look</em></h2>
        </div>
        <ol>
          <li><span>1</span><div><strong>Contanos tu fecha</strong><p>Escribinos y decinos qué servicios estás buscando.</p></div></li>
          <li><span>2</span><div><strong>Elegimos la propuesta</strong><p>Vemos juntas qué opción acompaña mejor tu previa.</p></div></li>
          <li><span>3</span><div><strong>Disfrutá el proceso</strong><p>Llegá a tu noche con todo pensado de antemano.</p></div></li>
        </ol>
      </section>

      <section className="closing" id="reservas">
        <div className="closingStar" aria-hidden="true">✶</div>
        <p className="eyebrow">Si ya tenés fecha, empecemos</p>
        <h2>Tu noche merece<br /><strong>una previa sin apuro.</strong></h2>
        <p>Escribinos según lo que quieras consultar. Te ayudamos a elegir la propuesta ideal para vos.</p>
        <div className="contactGrid">
          <a href="https://wa.me/59899250470?text=Hola%2C%20quiero%20consultar%20por%20maquillaje%20para%20mis%2015." target="_blank" rel="noreferrer">
            <span>Maquillaje</span>
            <strong>@floa.makeup</strong>
            <small>Escribir por WhatsApp ↗</small>
          </a>
          <a href="https://wa.me/59899543456?text=Hola%2C%20quiero%20consultar%20por%20preparaci%C3%B3n%20de%20piel%20para%20mis%2015." target="_blank" rel="noreferrer">
            <span>Cosmetología</span>
            <strong>@cibeles.cosmetologa</strong>
            <small>Escribir por WhatsApp ↗</small>
          </a>
        </div>
        <p className="contactNumbers">Floa · 099 250 470 <i>/</i> Cibeles · 099 543 456</p>
      </section>

      <footer>
        <span>FLOA + CIBELES</span>
        <span>Preparación para tus 15 · Montevideo</span>
      </footer>

      <a className="mobileCta" href="#reservas">Consultar disponibilidad <span>↑</span></a>
    </main>
  );
}
