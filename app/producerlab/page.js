const title = 'Founding Members 2027 | Producer Lab by Academia Beatmaker'
const description = 'Sé parte del origen de Producer Lab. Solicita tu inscripción anticipada como miembro fundador por US$5 al mes.'
const url = 'https://www.dioalex.com/producerlab/'

export const metadata = {
  title, description,
  alternates: { canonical: url },
  robots: { index: false, follow: false },
  icons: { icon: '/producerlab/pl.webp' },
  openGraph: {
    title, description, url, siteName: 'Academia Beatmaker',
    images: [{ url: '/producerlab/insignia.webp', width: 480, height: 490, alt: 'Founding Member 2027' }]
  }
}

export default function ProducerLab() {
  return (
    <div className="producerLab">
      <link rel="stylesheet" href="/producerlab/producer.css" precedence="high" />
      <svg xmlns="http://www.w3.org/2000/svg" style={{position:"absolute",width:0,height:0}} aria-hidden="true">
      <symbol id="wa" viewBox="0 0 24 24"><path d="M3.4 17a10 10 0 1 1 3.8 3.8L2 22z"/><path fill="currentColor" stroke="none" d="M8 6.5c.6-.3 1.2-.2 1.5.4l1.1 2.5c.3.8-1.2 1.5-1 2 1 1.7 2 2.5 3.6 3.2.6.3 1.4-1.8 2-1.5l2.6 1.2c.7.3.3 2-.4 2.6-2.2 2-6.8-.8-8.7-3C6 11 5.7 8 8 6.5"/></symbol>
      <symbol id="calendar" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18M7 14h1m3 0h1m3 0h1m-9 3h1m3 0h1"/></symbol>
      <symbol id="people" viewBox="0 0 24 24"><circle cx="9" cy="8" r="4"/><path d="M2 21v-2q0-4 5-4h4q5 0 5 4v2m0-17a4 4 0 0 1 0 8m2 3q4 1 4 6"/></symbol>
      <symbol id="signal" viewBox="0 0 24 24"><path d="M2 11v2m4-6v10M10 2v20m4-16v12m4-10v8m4-5v2"/></symbol>
      </svg>
      <header><div className="wrap"><a href="#inicio" className="logo"><img src="/producerlab/logo.webp" alt="Producer Lab by Academia Beatmaker" /></a><nav><a href="#beneficios">Beneficios</a><a href="#planes">Planes</a><a href="#unirte">Cómo unirte</a><a href="#preguntas">Preguntas frecuentes</a></nav><a className="small" href="#unirte">Quiero unirme</a></div></header>
      <main id="inicio"><div className="hero"><div className="wrap">
      <div className="copy">
      <h1>Sé parte<br /><em>del origen.</em></h1>
      <p>Únete a <b>Producer Lab</b>, la comunidad privada de productores musicales de Academia Beatmaker. Crea, comparte tus beats y recibe feedback de otros productores.</p>
      <p className="price"><b>US$5</b> al mes <span>Todos los beneficios de Plus</span></p>
      <a className="cta" href="https://chat.whatsapp.com/HcL77DXJ9Q7JTnlbnBAGib" rel="noopener noreferrer" target="_blank"><svg><use href="#wa"/></svg>Solicitar inscripción anticipada</a>
      <small>Se abrirá la invitación al grupo de WhatsApp.</small></div>
      <div className="badge"><div role="img" aria-label="Insignia Founding Member 2027 de Producer Lab. Estoy aquí desde el origen."></div></div>
      </div></div>
      <div className="facts"><div className="wrap">
      <div><svg><use href="#calendar"/></svg><div>Lanzamiento oficial<strong>30 de enero de 2027</strong></div></div>
      <div><svg><use href="#people"/></svg><div>Cupo fundador<strong>Hasta 50 miembros</strong></div></div>
      <div><svg><use href="#signal"/></svg><div>Friday Sessions en vivo<strong>Viernes · 5:00 p. m. (RD)</strong></div></div>
      </div></div>
      <section id="beneficios" className="wrap"><h2>No produzcas <em>solo.</em></h2>
      <div className="grid">
      <article><h3>Friday Sessions</h3>Nos encontramos en vivo todos los viernes a las 5:00 p. m., hora de República Dominicana, para trabajar en música juntos.</article>
      <article><h3>Comunidad privada</h3>Comparte avances en WhatsApp, consulta tus dudas y encuentra productores con quienes colaborar.</article>
      <article><h3>Feedback</h3>Presenta una mezcla o un beat en proceso y escucha qué mejorarían otros productores antes de cerrar la sesión.</article>
      <article><h3>Experimentos</h3>Sal de tu rutina con retos prácticos que te invitan a probar sonidos y técnicas de producción.</article>
      <article><h3>Masterclasses y clases exclusivas</h3>Profundiza en el proceso creativo y lleva lo aprendido a tu próximo proyecto.</article>
      <article><h3>Lab Vault y cursos grabados</h3>Explora la biblioteca del Lab y accede a cursos grabados de Academia Beatmaker desde el Campus Virtual.</article>
      </div></section>
      <section className="wrap" id="planes"><h2>Compara los <em>planes.</em></h2>
      <div className="plans"><article><h3>Lite</h3><p><b>US$10</b> al mes</p><ul><li>Comunidad privada en WhatsApp</li><li>Friday Sessions en vivo</li><li>Masterclasses</li><li>Clases exclusivas</li><li>Experimentos y feedback</li><li>Grabaciones de las Friday Sessions en Lab Vault</li></ul></article>
      <article><h3>Plus</h3><p><b>US$25</b> al mes</p><ul><li>Comunidad privada en WhatsApp</li><li>Friday Sessions en vivo</li><li>Masterclasses</li><li>Clases exclusivas</li><li>Experimentos y feedback</li><li>Grabaciones de las Friday Sessions en Lab Vault</li><li>Cursos grabados de Academia Beatmaker</li></ul></article>
      <article><h3>Founding Member</h3><p><b>US$5</b> al mes</p><ul><li>Comunidad privada en WhatsApp</li><li>Friday Sessions en vivo</li><li>Masterclasses</li><li>Clases exclusivas</li><li>Experimentos y feedback</li><li>Grabaciones de las Friday Sessions en Lab Vault</li><li>Cursos grabados de Academia Beatmaker</li><li>Insignia Founding Member 2027</li></ul></article>
      </div>
      <p>Como <b>Founding Member</b>, tienes todos los beneficios de Plus por <b>US$5 al mes</b> mientras mantengas activa tu suscripción. Si cancelas y decides volver, podrás elegir entre Lite y Plus a su precio regular.</p>
      </section>
      <div className="join"><section id="unirte" className="wrap split"><div><h2>Cómo <em>unirte.</em></h2><p>Tú confiaste en nosotros primero. Ahora queremos que seas parte de lo que viene.</p><p>Esta invitación privada es exclusiva para estudiantes, exestudiantes, participantes de master classes y suscriptores de la Newsletter.</p></div>
      <div><ol><li><h3>Abre la invitación</h3>Pulsa el botón de inscripción anticipada para ir a WhatsApp.</li><li><h3>Únete al grupo</h3>Confirma que quieres entrar al grupo y revisa las indicaciones de Academia Beatmaker. Entrar al grupo es gratis y no reserva un cupo.</li><li><h3>Completa tu inscripción</h3>Sigue las instrucciones del equipo para activar tu suscripción de US$5 mensuales como Founding Member.</li></ol>
      <a className="cta" href="https://chat.whatsapp.com/HcL77DXJ9Q7JTnlbnBAGib" rel="noopener noreferrer" target="_blank"><svg><use href="#wa"/></svg>Solicitar inscripción anticipada</a></div></section></div>
      <section className="wrap split studio-profile" id="instructor">
      <picture className="studio-photo"><img src="/dioalex-estudio.webp" alt="Dioalex Beatz con audífonos trabajando en su estudio" loading="lazy" /></picture>
      <div><div className="label">Tu instructor</div><h2>Dioalex <em>Beatz</em></h2>
      <p>Soy productor musical, beatmaker, artista y educador dominicano, fundador de Academia Beatmaker y del sello discográfico Manos Ungidas Music.</p>
      <p>Con más de 15 años en esto, he acompañado a más de 500 estudiantes en su proceso de aprendizaje.</p>
      <p>Quiero enseñarte a producir música, pero también a pensar como un empresario de la música.</p></div>
      </section>
      <section id="preguntas" className="wrap split"><h2>Preguntas<br /><em>frecuentes.</em></h2><div>
      <details open><summary>¿Cuánto tiempo conservo el precio de US$5?</summary><p>Mientras mantengas activa tu suscripción, pagas US$5 al mes por todos los beneficios de Producer Lab Plus. El precio regular de Plus es de US$25 mensuales.</p></details>
      <details><summary>¿Qué pasa si cancelo y quiero volver?</summary><p>Al cancelar pierdes la tarifa fundadora. Para regresar deberás elegir un plan regular, Lite por US$10 al mes o Plus por US$25 al mes.</p></details>
      <details><summary>¿Qué representa la insignia de fundador?</summary><p>La insignia exclusiva Founding Member 2027 identifica a los productores que forman parte de la primera generación de Producer Lab.</p></details>
      <details><summary>¿Entrar al grupo confirma mi membresía?</summary><p>El grupo sirve para solicitar la inscripción anticipada. Tu membresía se confirma al completar la inscripción y activar la suscripción. Hay un máximo de 50 miembros fundadores.</p></details>
      <details><summary>¿Necesito inscribirme en un curso?</summary><p>Producer Lab funciona como una comunidad con suscripción mensual. Puedes participar en los encuentros, colaborar y aprender a tu ritmo sin seguir un programa de clases en orden.</p></details></div></section>
      </main><footer><div className="wrap"><a className="logo" href="#inicio"><img src="/producerlab/logo.webp" alt="Producer Lab by Academia Beatmaker" /></a><a href="#inicio">Volver al inicio ↑</a></div></footer>
    </div>
  )
}
