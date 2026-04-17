const navItems = [
  { href: "#como-trabajamos", label: "Cómo trabajamos" },
  { href: "#portal", label: "Portal de Propietario" },
  { href: "#quienes", label: "Quiénes somos" },
  { href: "#opiniones", label: "Opiniones" },
  { href: "#faq", label: "FAQ" },
  { href: "#contacto", label: "Contacto" },
];

const diferenciales = [
  "Claridad antes que humo",
  "Estrategia antes que improvisación",
  "Acompañamiento antes que distancia",
  "Criterio antes que presión",
];

const principios = [
  "Claridad antes que humo",
  "Estrategia antes que improvisación",
  "Acompañamiento antes que distancia",
  "Criterio antes que presión",
  "Verdad antes que promesas vacías",
];

const faqs = [
  {
    q: "¿Trabajáis con todo tipo de propietarios?",
    a: "Trabajamos con propietarios que valoran hacer las cosas con claridad, criterio y acompañamiento real. Más que encajar en un perfil concreto, buscamos que haya una forma compartida de entender el proceso.",
  },
  {
    q: "¿Qué os diferencia de una inmobiliaria convencional?",
    a: "No enfocamos la venta como una simple publicación y espera. Ponemos el foco en leer bien el punto de partida, preparar la vivienda con sentido, definir una estrategia clara y acompañar cada decisión con honestidad.",
  },
  {
    q: "¿Cómo es el acompañamiento durante la venta?",
    a: "Cercano, directo y transparente. Queremos que entiendas qué está pasando en cada fase, qué opciones hay y por qué se toma cada decisión. La idea es que no sientas el proceso como algo opaco ni distante.",
  },
  {
    q: "¿Puedo hablar directamente con vosotros?",
    a: "Sí. Precisamente una de las bases de RV RealEstate es que haya una relación real, sin filtros innecesarios ni sensación de estar entrando en una estructura impersonal.",
  },
  {
    q: "¿Qué ocurre después de enviar el formulario?",
    a: "Revisamos tu caso y te contactamos de forma personal. Si creemos que podemos ayudarte de verdad, te lo diremos con claridad. Y si no, también.",
  },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-[#f7f4ee]/92 backdrop-blur-lg">
      <div className="container-shell flex h-20 items-center justify-between gap-6">
        <a
          href="#inicio"
          aria-label="Logo de RV RealEstate"
          className="focus-ring inline-flex items-center gap-3"
        >
          <span className="rounded-full border border-rvBlue/25 px-2.5 py-1 text-[11px] font-semibold tracking-[0.22em] text-rvBlue">
            RV
          </span>
          <span className="font-display text-xl tracking-[0.01em] text-ink">RealEstate</span>
        </a>

        <nav className="hidden items-center gap-6 xl:flex" aria-label="Navegación principal">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="anchor-link focus-ring">
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#formulario"
          className="focus-ring rounded-full bg-rvBlue px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#00228a]"
        >
          Solicitar diagnóstico
        </a>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section id="inicio" className="section-space border-b border-ink/10">
      <div className="container-shell grid items-end gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-8 lg:space-y-9">
          <p className="eyebrow">Marca inmobiliaria digital · estrategia, claridad y acompañamiento</p>
          <h1 className="hero-title max-w-[15ch]">
            Vende tu vivienda con más claridad, más estrategia y menos improvisación.
          </h1>
          <p className="max-w-[54ch] text-[18px] leading-[1.85] text-ink/78 md:text-[21px]">
            En RV RealEstate ayudamos a propietarios que quieren vender bien, con criterio y acompañamiento real. Sin promesas vacías. Sin procesos opacos. Sin sentir que, una vez firmas, te quedas solo.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#formulario"
              className="focus-ring rounded-full bg-rvBlue px-7 py-3.5 text-[15px] font-semibold text-white transition hover:bg-[#00228a]"
            >
              Solicitar diagnóstico de venta
            </a>
            <a
              href="#como-trabajamos"
              className="focus-ring rounded-full border border-ink/20 px-7 py-3.5 text-[15px] font-semibold text-ink transition hover:border-rvBlue hover:text-rvBlue"
            >
              Ver cómo trabajamos
            </a>
          </div>

          <ul className="grid gap-3 pt-2 sm:grid-cols-3">
            {[
              "Acompañamiento real de principio a fin",
              "Estrategia clara desde el primer paso",
              "Seguimiento y visibilidad durante todo el proceso",
            ].map((item) => (
              <li key={item} className="rounded-2xl border border-ink/10 bg-white px-4 py-3 text-[13px] leading-6 text-ink/75">
                {item}
              </li>
            ))}
          </ul>

          <p className="font-editorial text-[30px] italic leading-tight text-rvBlue">
            “Vender bien empieza mucho antes de publicar.”
          </p>
        </div>

        <div className="relative lg:pl-6">
          <div className="panel relative overflow-hidden p-7 shadow-soft">
            <div className="absolute right-6 top-6 h-2 w-2 rounded-full bg-rvBlue/70" />
            <div className="space-y-6">
              <div className="rounded-2xl border border-rvBlue/20 bg-rvBlue/5 p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-rvBlue">Manifiesto</p>
                <p className="mt-3 max-w-[20ch] font-display text-3xl leading-[1.1]">Tu vivienda merece estrategia, no inercia.</p>
              </div>

              <div className="grid gap-3">
                <div className="rounded-xl border border-ink/10 p-4">
                  <p className="text-xs uppercase tracking-[0.14em] text-ink/55">Diagnóstico</p>
                  <div className="mt-2 h-2.5 rounded-full bg-ink/10">
                    <div className="h-2.5 w-[72%] rounded-full bg-rvBlue/75" />
                  </div>
                </div>
                <div className="rounded-xl border border-ink/10 p-4">
                  <p className="text-xs uppercase tracking-[0.14em] text-ink/55">Preparación estratégica</p>
                  <div className="mt-2 h-2.5 rounded-full bg-ink/10">
                    <div className="h-2.5 w-[54%] rounded-full bg-ink/45" />
                  </div>
                </div>
                <div className="rounded-xl border border-ink/10 bg-[#f7f4ee] p-4">
                  <p className="text-sm leading-7 text-ink/75">Más criterio. Menos improvisación.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProblemAndDifference() {
  return (
    <section id="como-trabajamos" className="section-space border-b border-ink/10">
      <div className="container-shell grid gap-16 lg:grid-cols-2 lg:gap-20">
        <article className="space-y-7">
          <h2 className="h2-title max-w-[18ch]">Vender una vivienda no debería sentirse como ir a ciegas.</h2>
          <p className="body-text">
            Muchos propietarios llegan al mercado con información confusa, expectativas mal calibradas y una sensación incómoda: no saber si realmente están tomando la mejor decisión.
          </p>
          <p className="body-text">Demasiadas veces el proceso se reduce a publicar, esperar y reaccionar tarde.</p>
          <p className="body-text">Y cuando eso pasa, no solo se pierde tiempo. También se pierde posición, margen y tranquilidad.</p>
          <p className="font-editorial text-[30px] italic leading-tight text-ink">Más ruido no es más estrategia.</p>
        </article>

        <article className="space-y-7">
          <h2 className="h2-title max-w-[18ch]">No trabajamos como la inmobiliaria de siempre.</h2>
          <p className="body-text">RV RealEstate nace con una idea simple: una vivienda no se vende bien por improvisación.</p>
          <p className="body-text">
            Se vende mejor cuando hay lectura de mercado, preparación, comunicación cuidada y acompañamiento real.
          </p>
          <p className="body-text">
            No estamos aquí para decirte lo que quieres oír. Estamos aquí para ayudarte a tomar buenas decisiones durante todo el proceso.
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            {diferenciales.map((item) => (
              <p key={item} className="rounded-2xl border border-ink/10 bg-white px-5 py-4 text-[13px] font-semibold uppercase tracking-[0.1em] text-ink/78">
                {item}
              </p>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

export function PortalSection() {
  return (
    <section id="portal" className="section-space border-b border-ink/10 bg-white/70">
      <div className="container-shell grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div className="space-y-7">
          <h2 className="h2-title max-w-[16ch]">Un propietario informado decide mejor.</h2>
          <p className="max-w-[36ch] text-[22px] leading-[1.5] text-ink/80">
            El Portal de Propietario forma parte real de nuestra manera de trabajar.
          </p>
          <p className="body-text">
            A través de nuestro Portal de Propietario, cada cliente puede seguir con claridad el estado de su operación, la documentación, el control de visitas, la evolución comercial y la información relevante de la venta.
          </p>
          <p className="body-text">
            No es un añadido estético. Es una herramienta pensada para aportar orden, visibilidad y confianza durante todo el proceso.
          </p>
        </div>

        <div className="panel overflow-hidden border-ink/15 bg-[#f8f6f1] shadow-soft">
          <div className="flex items-center justify-between border-b border-ink/10 bg-white/80 px-6 py-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-rvBlue">Portal de Propietario</p>
              <p className="mt-1 text-sm text-ink/70">Operación · Vivienda residencial</p>
            </div>
            <span className="rounded-full border border-rvBlue/20 bg-rvBlue/10 px-3 py-1 text-xs font-semibold text-rvBlue">
              Seguimiento activo
            </span>
          </div>

          <div className="grid gap-5 p-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-4">
              <div className="rounded-2xl border border-ink/10 bg-white p-4">
                <p className="text-xs uppercase tracking-[0.14em] text-ink/55">Estado del proceso</p>
                <p className="mt-2 text-lg font-semibold text-ink">Preparación comercial avanzada</p>
                <div className="mt-3 h-2 rounded-full bg-ink/10">
                  <div className="h-2 w-[68%] rounded-full bg-rvBlue/75" />
                </div>
              </div>

              <div className="rounded-2xl border border-ink/10 bg-white p-4">
                <p className="text-xs uppercase tracking-[0.14em] text-ink/55">Documentación</p>
                <p className="mt-2 text-base text-ink/75">8/10 documentos validados · revisión legal en curso.</p>
              </div>

              <div className="rounded-2xl border border-ink/10 bg-white p-4">
                <p className="text-xs uppercase tracking-[0.14em] text-ink/55">Evolución comercial</p>
                <div className="mt-3 grid grid-cols-4 gap-2">
                  {[42, 58, 53, 71].map((h, i) => (
                    <div key={h} className="flex flex-col items-center gap-2">
                      <div className="w-full rounded-md bg-[#e9e6df]" style={{ height: 74 }}>
                        <div className="rounded-md bg-rvBlue/70" style={{ height: `${h}%` }} />
                      </div>
                      <span className="text-[11px] text-ink/45">S{i + 1}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-ink/10 bg-white p-4">
                <p className="text-xs uppercase tracking-[0.14em] text-ink/55">Visitas</p>
                <p className="mt-2 text-2xl font-display leading-none text-ink">05</p>
                <p className="mt-2 text-sm text-ink/65">agendadas esta semana</p>
              </div>

              <div className="rounded-2xl border border-ink/10 bg-white p-4">
                <p className="text-xs uppercase tracking-[0.14em] text-ink/55">Seguimiento</p>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-ink/72">
                  <li>• Informe comercial actualizado</li>
                  <li>• Revisión estratégica programada</li>
                  <li>• Próxima ventana de decisión: 72h</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function GpsAndSteps() {
  return (
    <section className="section-space border-b border-ink/10">
      <div className="container-shell space-y-24">
        <article className="grid items-end gap-14 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-7">
            <h2 className="h2-title">Nuestro método GPS</h2>
            <p className="max-w-[34ch] text-[22px] leading-[1.55] text-ink/80">
              Guía, dirección, estrategia y acompañamiento serio en cada decisión.
            </p>
            <p className="body-text">
              Para nosotros, una operación bien llevada no debe construirse solo desde el precio.
            </p>
            <p className="body-text">
              Primero está el valor real que se aporta. Después, unas expectativas bien trabajadas y bien sostenidas. Y solo en último lugar, el precio.
            </p>
            <p className="body-text">
              El método GPS representa nuestra forma de entender el servicio: con lógica, con criterio y con una estructura que proteja mejor al cliente durante todo el proceso.
            </p>
          </div>

          <div className="panel relative overflow-hidden p-7">
            <div className="absolute left-9 top-11 bottom-11 w-px bg-ink/12" />
            <div className="space-y-4">
              {[
                ["Valor", "Lectura real del activo y su contexto de mercado.", "01", "bg-rvBlue/6 border-rvBlue/20"],
                ["Expectativas", "Alineación estratégica para tomar decisiones sostenibles.", "02", "bg-white border-ink/10"],
                ["Precio", "Resultado final de un proceso bien construido.", "03", "bg-[#f3ebdd] border-[#d8bf8c]/35"],
              ].map(([title, desc, idx, style]) => (
                <article key={title} className={`ml-3 rounded-2xl border p-5 ${style}`}>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/55">{idx}</p>
                  <h3 className="mt-2 h3-title">{title}</h3>
                  <p className="mt-2 text-[15px] leading-7 text-ink/74">{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </article>

        <article className="space-y-8">
          <h2 className="h2-title max-w-[22ch]">Una forma más clara de acompañar la venta de tu vivienda.</h2>
          <p className="max-w-[42ch] text-[21px] leading-[1.6] text-ink/80">
            Un proceso pensado para que cada decisión llegue en el momento correcto y con fundamento.
          </p>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              ["Diagnóstico", "Analizamos el punto de partida, el contexto de mercado y lo que de verdad necesita la propiedad para salir con criterio."],
              ["Preparación", "Definimos enfoque, presentación y estrategia para que la vivienda llegue al mercado de forma sólida, limpia y bien posicionada."],
              ["Acompañamiento", "Te guiamos durante el proceso con cercanía, seguimiento y decisiones fundamentadas. Sin opacidad. Sin dejarte solo."],
            ].map(([title, description], i) => (
              <article key={title} className="panel p-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-rvBlue">Paso {i + 1}</p>
                <h3 className="mt-3 h3-title">{title}</h3>
                <p className="mt-3 text-[16px] leading-8 text-ink/76">{description}</p>
              </article>
            ))}
          </div>

          <p className="font-editorial text-[30px] italic text-rvBlue">La claridad también vende.</p>
        </article>
      </div>
    </section>
  );
}

export function CollaborationBrandPrinciples() {
  return (
    <section id="quienes" className="section-space border-b border-ink/10 bg-white/70">
      <div className="container-shell space-y-24">
        <article className="space-y-7">
          <h2 className="h2-title max-w-[20ch]">Colaboramos cuando eso mejora el resultado.</h2>
          <p className="body-text">
            No entendemos una operación desde el ego de agencia ni desde una lógica cerrada.
          </p>
          <p className="body-text">
            Si colaborar con otros agentes o profesionales alineados permite dar más alcance, más opciones y un mejor resultado para el propietario, lo hacemos.
          </p>
          <p className="body-text">
            Nuestra prioridad no es quedarnos una vivienda por quedárnosla. Nuestra prioridad es que la operación se lleve a cabo de la forma más satisfactoria, cuidada y eficiente para el cliente.
          </p>
        </article>

        <article className="panel grid gap-8 p-8 md:grid-cols-[0.9fr_1.1fr] md:p-10">
          <div className="rounded-2xl border border-ink/10 bg-[#f7f4ee] p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-rvBlue">Rafael & Valeria</p>
            <p className="mt-4 font-display text-3xl leading-[1.12]">
              Detrás de RV estamos Rafael y Valeria.
            </p>
            <p className="mt-4 text-[16px] leading-8 text-ink/78">
              RV RealEstate no nace para hacer volumen. Nace para acompañar bien.
            </p>
          </div>
          <div className="space-y-4 text-[18px] leading-[1.9] text-ink/80">
            <p>
              Creamos esta marca porque sabíamos que el sector podía hacerse de otra manera.
            </p>
            <p>Más clara. Más cercana. Más estratégica.</p>
            <p>
              RV RealEstate no nace para hacer volumen. Nace para acompañar bien. Para cuidar cada operación con criterio. Y para que un propietario sienta que hay alguien de verdad al otro lado.
            </p>
            <p className="font-editorial text-[30px] italic leading-tight text-ink">
              No somos una inmobiliaria más. Y no queremos parecerlo.
            </p>
          </div>
        </article>

        <article className="space-y-8">
          <h2 className="h2-title">Lo que defendemos en cada proceso</h2>
          <div className="grid gap-3 md:grid-cols-5">
            {principios.map((item, i) => (
              <p
                key={item}
                className={`rounded-2xl border px-4 py-4 text-[12px] font-semibold uppercase tracking-[0.1em] ${
                  i === 0 ? "border-rvBlue/30 bg-rvBlue/5 text-rvBlue" : "border-ink/10 bg-white text-ink/78"
                }`}
              >
                {item}
              </p>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

export function TestimonialsCaptureFaqContact() {
  return (
    <section id="opiniones" className="section-space border-b border-ink/10">
      <div className="container-shell space-y-24">
        <article className="space-y-8">
          <h2 className="h2-title">Experiencias que refuerzan la confianza.</h2>
          <p className="body-text">
            Queremos que este espacio recoja, con el tiempo, las opiniones y experiencias reales de propietarios que hayan vivido el proceso con nosotros.
          </p>
          <p className="body-text">
            No como un añadido decorativo, sino como una prueba natural de la forma en la que trabajamos.
          </p>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              ["Experiencia en preparación", "Este espacio se activará cuando tengamos casos publicados con contexto real y verificable."],
              ["Acompañamiento durante venta", "Reservado para propietarios que quieran contar cómo vivieron cada fase del proceso."],
              ["Decisiones con criterio", "Preparado para incluir zona, situación de partida, proceso y valoración final."],
            ].map(([title, description]) => (
              <article key={title} className="panel border-dashed bg-white/70 p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-rvBlue/75">Próximamente</p>
                <h3 className="mt-3 h3-title">{title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-ink/72">{description}</p>
                <div className="mt-6 border-t border-ink/10 pt-4 text-[13px] leading-6 text-ink/52">
                  <p>Nombre · Pendiente publicación</p>
                  <p>Zona · Pendiente publicación</p>
                  <p>Valoración · ★★★★★</p>
                </div>
              </article>
            ))}
          </div>
        </article>

        <article id="contacto" className="panel border-rvBlue/20 bg-rvBlue/5 p-9 text-center md:p-12">
          <h2 className="h2-title mx-auto max-w-[20ch]">
            Si quieres vender tu vivienda con más claridad y menos improvisación, empecemos por aquí.
          </h2>
          <p className="mx-auto mt-4 max-w-[48ch] text-[19px] leading-[1.8] text-ink/78">
            Cuéntanos tu caso y te ayudaremos a dar el primer paso con criterio.
          </p>
          <a
            href="#formulario"
            className="focus-ring mt-8 inline-flex rounded-full bg-rvBlue px-8 py-3.5 text-[15px] font-semibold text-white transition hover:bg-[#00228a]"
          >
            Solicitar diagnóstico
          </a>
        </article>

        <article id="formulario" className="panel grid gap-8 p-8 md:grid-cols-[1fr_1.05fr] md:p-10">
          <div className="space-y-4">
            <h2 className="h2-title">Solicita tu diagnóstico de venta</h2>
            <p className="text-[18px] leading-8 text-ink/80">
              Cuéntanos tu caso. Si creemos que podemos ayudarte de verdad, te lo diremos con claridad.
            </p>
            <div className="rounded-2xl border border-rvBlue/20 bg-rvBlue/5 p-5">
              <p className="text-[14px] leading-7 text-ink/80">
                Te responderemos de forma personal, clara y sin presión comercial.
              </p>
            </div>
          </div>

          <form className="grid gap-4" noValidate>
            {[
              ["Nombre", "name", "text"],
              ["Teléfono", "phone", "tel"],
              ["Email", "email", "email"],
              ["Zona o propiedad", "zone", "text"],
              ["Situación actual de la venta", "status", "text"],
            ].map(([label, id, type]) => (
              <div key={id} className="space-y-1.5">
                <label htmlFor={id} className="text-[13px] font-semibold tracking-[0.02em] text-ink/90">
                  {label}
                </label>
                <input
                  id={id}
                  name={id}
                  type={type}
                  required
                  className="focus-ring h-12 w-full rounded-xl border border-ink/15 bg-[#fbfaf7] px-4 text-[16px] text-ink"
                />
              </div>
            ))}

            <div className="space-y-1.5">
              <label htmlFor="message" className="text-[13px] font-semibold tracking-[0.02em] text-ink/90">
                Mensaje breve
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className="focus-ring w-full rounded-xl border border-ink/15 bg-[#fbfaf7] px-4 py-3 text-[16px] text-ink"
              />
            </div>

            <button
              type="submit"
              className="focus-ring mt-2 rounded-full bg-rvBlue px-7 py-3 text-[15px] font-semibold text-white transition hover:bg-[#00228a]"
            >
              Enviar solicitud
            </button>
          </form>
        </article>

        <article id="faq" className="space-y-8">
          <h2 className="h2-title">Preguntas frecuentes</h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details key={faq.q} className="panel p-6 open:border-rvBlue/30">
                <summary className="cursor-pointer list-none text-[20px] font-semibold leading-[1.35] text-ink">{faq.q}</summary>
                <p className="mt-3 max-w-[72ch] text-[17px] leading-8 text-ink/75">{faq.a}</p>
              </details>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink py-12 text-white">
      <div className="container-shell grid gap-8 md:grid-cols-3">
        <div>
          <p className="inline-flex items-center gap-3" aria-label="Logo de RV RealEstate">
            <span className="rounded-full border border-white/30 px-2.5 py-1 text-[11px] font-semibold tracking-[0.22em] text-white/90">
              RV
            </span>
            <span className="font-display text-2xl">RealEstate</span>
          </p>
          <p className="mt-3 text-sm text-white/72">Más criterio. Menos improvisación.</p>
        </div>

        <div className="space-y-2 text-sm text-white/72">
          <a href="#como-trabajamos" className="block transition hover:text-white">Cómo trabajamos</a>
          <a href="#portal" className="block transition hover:text-white">Portal de Propietario</a>
          <a href="#contacto" className="block transition hover:text-white">Contacto</a>
        </div>

        <div className="space-y-2 text-sm text-white/72">
          <p>Contacto: hola@rvrealestate.es · +34 600 000 000</p>
          <p>Instagram · LinkedIn (placeholders)</p>
          <p>Aviso legal · Privacidad (placeholders)</p>
        </div>
      </div>
    </footer>
  );
}
