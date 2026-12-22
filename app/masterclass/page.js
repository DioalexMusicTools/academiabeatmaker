import Share from './Share'
const title = '¿Quién cobra cuando suena tu canción? | Masterclass gratuita'
const description = 'Regalías, repartos y publishing con Dioalex Beatz. Una clase gratuita de Academia Beatmaker para productores y artistas.'
const url = 'https://www.dioalex.com/masterclass/'
export const metadata = {
 title, description, alternates:{canonical:url},icons:{icon:'/ab.png'},
 openGraph:{title,description,url,siteName:'Academia Beatmaker',type:'website',images:[{url:'/masterclass/portada.jpg',width:1200,height:630,alt:title}]},
 twitter:{card:'summary_large_image',title,description,images:['/masterclass/portada.jpg']}
}
export default function Masterclass(){
 return (
 <div className="mc" id="inicio">
 <link rel="stylesheet" href="/masterclass/clase.css" precedence="high"/>
 <header><div className="mw bar"><a href="/"><img className="brand" src="/logo.png" alt="Academia Beatmaker"/></a>
 <nav><a href="#clase">Ver clase</a><a href="#instructor">Dioalex Beatz</a><a href="#contacto">Contacto</a></nav>
 <Share/>
 </div></header>
 <main>
 <section className="cover">
 <div className="mw">
 <div className="label">Masterclass gratuita</div>
 <h1>¿Quién cobra<br/>cuando suena<br/><em>tu canción?</em></h1>
 <p>Descubre cómo funcionan las regalías, los repartos y el publishing en el negocio musical.</p>
 <a className="cta" href="#clase"><svg viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M4 2v16l13-8z"/></svg>Ver masterclass gratis</a>
 </div>
 </section>
 <section id="clase" className="mw lesson">
 <div className="label">The Urban Sound Conferences</div>
 <h2>Regalías, repartos <em>y publishing</em></h2>
 <p>Esta clase forma parte de la conferencia que realizamos junto a Arturia.</p>
 <iframe width="560" height="315" src="https://www.youtube.com/embed/bTPvexklAuU?si=_ATTNp6IE869jp5R" title="Masterclass de negocio musical con Dioalex Beatz" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
 <a className="yt" href="https://www.youtube.com/watch?v=bTPvexklAuU" target="_blank" rel="noopener">Ver en YouTube ↗</a>
 </section>
 <section id="instructor" className="mw bio">
 <picture className="studio-photo"><img src="/dioalex-estudio.webp" alt="Dioalex Beatz con audífonos trabajando en su estudio" loading="lazy" /></picture>
 <div><div className="label">Tu instructor</div><h2>Dioalex <em>Beatz</em></h2>
 <p>Dioalex Sánchez, conocido como Dioalex Beatz, es productor musical, beatmaker y fundador de Academia Beatmaker en República Dominicana.</p>
 <p>En el estudio trabaja con artistas desde la creación del beat hasta la mezcla final. En esta clase aborda una conversación que conviene tener antes de lanzar una canción. ¿Quién aportó qué y cómo se reparten los ingresos?</p></div>
 </section>
 <section id="contacto"><div className="mw"><div><div className="label">Contacto</div><h2>Únete a la comunidad</h2>
 <p>Comparte tus dudas sobre la clase y conversa con otros productores de Academia Beatmaker.</p></div>
 <a className="cta" href="https://chat.whatsapp.com/Flr7bsWyseyDHfp7OPY9A7?mode=gi_t" target="_blank" rel="noopener">
 <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.9" d="M3.4 17a10 10 0 1 1 3.8 3.8L2 22z"/><path fill="currentColor" d="M8 6.5c.6-.3 1.2-.2 1.5.4l1.1 2.5c.3.8-1.2 1.5-1 2 1 1.7 2 2.5 3.6 3.2.6.3 1.4-1.8 2-1.5l2.6 1.2c.7.3.3 2-.4 2.6-2.2 2-6.8-.8-8.7-3C6 11 5.7 8 8 6.5"/></svg>Unirme por WhatsApp</a>
 </div></section>
 </main>
 <footer className="mw bar"><a href="/">Academia Beatmaker</a><a href="#inicio">Volver arriba ↑</a></footer>
 </div>
 )
}
