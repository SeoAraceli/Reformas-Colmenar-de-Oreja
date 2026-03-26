import React, { useState } from 'react';
import { 
  Phone, 
  MapPin, 
  CheckCircle, 
  Star, 
  ChevronDown, 
  MessageCircle, 
  Hammer, 
  PaintRoller, 
  Ruler, 
  ShieldCheck, 
  Clock, 
  ThumbsUp,
  HardHat,
  Home
} from 'lucide-react';

export default function App() {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('submitting');
    const form = e.currentTarget;
    const formData = new FormData(form);
    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: json
      });
      
      const result = await response.json();
      if (response.ok && result.success) {
        setFormStatus('success');
        form.reset();
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      setFormStatus('error');
    }
  };

  return (
    <div className="font-sans text-slate-800 bg-slate-50 selection:bg-blue-200">
      {/* Header / Nav */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Home className="w-8 h-8 text-blue-600" />
            <span className="font-bold text-xl tracking-tight text-slate-900">Reformas<span className="text-blue-600">Colmenar</span></span>
          </div>
          
          {/* Mobile CTA */}
          <div className="md:hidden flex items-center">
            <a href="tel:+34640839282" className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 shadow-md">
              <Phone className="w-4 h-4" />
              Llamar
            </a>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <a href="#servicios" className="text-sm font-medium hover:text-blue-600 transition-colors">Servicios</a>
            <a href="#por-que-nosotros" className="text-sm font-medium hover:text-blue-600 transition-colors">Por qué elegirnos</a>
            <a href="#faq" className="text-sm font-medium hover:text-blue-600 transition-colors">FAQ</a>
            <a href="#contacto" className="bg-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg">
              Pedir Presupuesto
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex flex-col lg:flex-row bg-slate-50 overflow-hidden">
          {/* Text Content */}
          <div className="w-full lg:w-[55%] flex flex-col justify-center px-4 sm:px-8 lg:px-16 xl:px-24 pt-12 pb-16 lg:py-20 z-10 relative">
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
              <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl"></div>
            </div>

            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 text-xs font-bold mb-8 tracking-widest uppercase shadow-sm">
                <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                Estudio de Reformas Premium
              </div>
              
              {/* H1 EXACTO REQUERIDO */}
              <div className="leading-tight">
                <h1 className="text-slate-900 font-bold text-4xl md:text-6xl">
                  Reformas Colmenar de Oreja
                </h1>
              </div>
              
              <p className="mt-6 text-lg md:text-xl text-slate-600 leading-relaxed font-light">
                Si estás pensando en renovar tu hogar o local comercial, en <strong className="font-semibold text-slate-900">Reformas Colmenar de Oreja</strong> somos tu mejor aliado. Con una trayectoria consolidada, ofrecemos un servicio premium, acabados impecables y <strong className="font-semibold text-slate-900">Calidad Garantizada</strong> en cada proyecto.
              </p>
              
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <a href="#contacto" className="inline-flex justify-center items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-600/30 hover:-translate-y-0.5">
                  Solicitar Presupuesto Gratuito
                </a>
                <a href="tel:+34640839282" className="inline-flex justify-center items-center gap-2 bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-full text-lg font-medium hover:border-slate-900 hover:bg-slate-50 transition-all shadow-sm hover:-translate-y-0.5">
                  <Phone className="w-5 h-5" />
                  640 839 282
                </a>
              </div>
              
              <p className="mt-4 text-sm text-slate-500 font-medium">
                * Visita técnica y presupuesto detallado sin coste ni compromiso.
              </p>
              
              <div className="mt-12 pt-8 border-t border-slate-200/60 flex flex-wrap items-center gap-x-8 gap-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-slate-700" />
                  </div>
                  <span className="text-sm font-medium text-slate-700">Presupuesto sin compromiso</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4 text-slate-700" />
                  </div>
                  <span className="text-sm font-medium text-slate-700">Garantía por escrito</span>
                </div>
              </div>
            </div>
          </div>

          {/* Image Side */}
          <div className="w-full lg:w-[45%] relative min-h-[50vh] lg:min-h-screen lg:absolute lg:right-0 lg:top-0 lg:bottom-0">
            <img 
              src="https://www.6mejores.com/wp-content/uploads/2026/03/empresa-de-reformas-home-page.jpg" 
              alt="Empresa de reformas en Colmenar de Oreja" 
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
              fetchPriority="high"
              decoding="sync"
            />
            <div className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-slate-50 to-transparent"></div>
          </div>
        </section>

        {/* Servicios / Beneficios */}
        <section id="servicios" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                Especialistas en Reformas Colmenar de Oreja
              </h2>
              <p className="text-lg text-slate-600">
                Abarcamos todos los oficios necesarios para llevar a cabo tu reforma integral o parcial con la máxima Profesionalidad y eficiencia.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { image: "https://www.6mejores.com/wp-content/uploads/2026/02/empresa-de-reformas-reformas-integrales.jpg", icon: Home, title: "Reformas Integrales", desc: "Transformamos tu vivienda por completo. Coordinamos todos los gremios para una ejecución perfecta y sin dolores de cabeza." },
                { image: "https://www.6mejores.com/wp-content/uploads/2026/02/reforma-bano.jpg", icon: Hammer, title: "Reformas de Baños", desc: "Moderniza tu baño con materiales de primera calidad. Cambios de bañera por plato de ducha rápidos y limpios." },
                { image: "https://www.6mejores.com/wp-content/uploads/2026/02/reforma-cocina.jpg", icon: PaintRoller, title: "Reformas de Cocinas", desc: "Diseñamos y montamos la cocina de tus sueños, optimizando el espacio y mejorando la funcionalidad." },
                { image: "https://www.6mejores.com/wp-content/uploads/2026/02/reforma-integrales-locales-comerciales.jpg", icon: HardHat, title: "Locales Comerciales", desc: "Adaptamos tu negocio para atraer más clientes. Cumplimos estrictamente con los plazos de entrega." },
                { image: "https://www.6mejores.com/wp-content/uploads/2026/02/empresa-de-reformas-albalineria.jpg", icon: Ruler, title: "Albañilería General", desc: "Trabajos de albañilería, tabiquería, alisado de paredes y falsos techos con acabados perfectos." },
                { image: "https://www.6mejores.com/wp-content/uploads/2026/02/rehabilacion-fachadas-empresa-de-reformas.jpg", icon: ShieldCheck, title: "Rehabilitación de Fachadas", desc: "Mejoramos el aislamiento y la estética exterior de tu edificio o vivienda unifamiliar." },
                { image: "https://www.6mejores.com/wp-content/uploads/2026/02/reformas-carpinteria-y-suelos.jpg", icon: Home, title: "Carpintería y Suelos", desc: "Instalación de tarima, parquet, puertas y armarios a medida con las mejores maderas." },
                { image: "https://www.6mejores.com/wp-content/uploads/2026/02/empresa-de-reformas-.jpg", icon: Ruler, title: "Proyectos a Medida", desc: "Estudiamos tu caso particular y te ofrecemos soluciones arquitectónicas y de diseño personalizadas." },
                { image: "https://www.6mejores.com/wp-content/uploads/2026/02/empresa-reformas-integrales-.jpg", icon: ShieldCheck, title: "Calidad Garantizada", desc: "Utilizamos solo materiales de primeras marcas y ofrecemos garantía por escrito en todos nuestros trabajos." }
              ].map((service, idx) => (
                <article key={idx} className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all group flex flex-col">
                  <div className="relative h-48 overflow-hidden">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" loading="lazy" decoding="async" width="400" height="300" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg">
                      <service.icon className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                    <p className="text-slate-600 leading-relaxed flex-1">{service.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Intermedio */}
        <section className="py-16 bg-blue-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">¿Listo para empezar tu reforma en Colmenar de Oreja?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Cuéntanos tu proyecto. Nos desplazamos a tu domicilio, te asesoramos y te entregamos un presupuesto detallado <strong>totalmente gratis</strong>.
            </p>
            <a href="#contacto" className="inline-flex justify-center items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-slate-50 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
              ¡Quiero mi presupuesto gratis!
            </a>
          </div>
        </section>

        {/* Por qué elegirnos */}
        <section id="por-que-nosotros" className="py-24 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
                  ¿Por qué elegirnos para tus reformas en Colmenar de Oreja?
                </h2>
                <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                  Sabemos que una reforma puede ser estresante. Por eso, nuestro objetivo es brindarte tranquilidad absoluta. Con más de <strong className="text-white font-semibold">20 años de Experiencia</strong> en el sector, hemos perfeccionado nuestro método de trabajo para garantizar resultados excepcionales.
                </p>
                
                <ul className="space-y-6">
                  {[
                    { title: "Experiencia Contrastada", desc: "Dos décadas transformando espacios nos avalan. Conocemos cada detalle del oficio." },
                    { title: "Cumplimiento de Plazos", desc: "Tu tiempo es oro. Nos comprometemos por contrato a finalizar la obra en la fecha acordada." },
                    { title: "Asesoramiento Personalizado", desc: "Te guiamos en la elección de materiales y distribución para maximizar tu inversión." }
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-6 h-6 text-blue-400" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold mb-1">{item.title}</h4>
                        <p className="text-slate-400">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-blue-600 rounded-3xl transform translate-x-4 translate-y-4 opacity-50"></div>
                <img 
                  src="https://www.6mejores.com/wp-content/uploads/2026/02/reformas-integrales-garantia-de-por-vida.jpg" 
                  alt="Garantía de por vida en reformas" 
                  className="relative rounded-3xl shadow-2xl object-cover h-[400px] lg:h-[600px] w-full"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  width="800"
                  height="600"
                />
                
                <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                      <ThumbsUp className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-white">+500</div>
                      <div className="text-blue-200 font-medium">Proyectos Completados</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Proyectos Realizados - Antes y Después */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm mb-2 block">Nuestros Trabajos</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Transformaciones Reales: Antes y Después</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Descubre cómo cambiamos por completo viviendas en Colmenar de Oreja. Resultados reales de nuestras reformas integrales con acabados de primera calidad.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Proyecto 1 */}
              <div className="group rounded-2xl overflow-hidden shadow-lg border border-slate-100 bg-white hover:shadow-xl transition-all duration-300">
                <div className="relative overflow-hidden aspect-[4/3] bg-slate-100">
                  <img 
                    src="https://www.6mejores.com/wp-content/uploads/2026/02/reforma-cocina-antes-y-despues.jpg" 
                    alt="Reforma de cocina antes y después en Colmenar de Oreja" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    width="600"
                    height="450"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-bold text-slate-900 shadow-sm">
                    Reforma de Cocina
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Modernización de Cocina Integral</h3>
                  <p className="text-slate-600">
                    Renovación completa de mobiliario, fontanería y electricidad. Ampliación del espacio visual y mejora de la iluminación con materiales de alta durabilidad.
                  </p>
                </div>
              </div>

              {/* Proyecto 2 */}
              <div className="group rounded-2xl overflow-hidden shadow-lg border border-slate-100 bg-white hover:shadow-xl transition-all duration-300">
                <div className="relative overflow-hidden aspect-[4/3] bg-slate-100">
                  <img 
                    src="https://www.6mejores.com/wp-content/uploads/2026/02/reforma-salon-antes-y-despues-2.jpg" 
                    alt="Reforma de salón antes y después en Colmenar de Oreja" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    width="600"
                    height="450"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-bold text-slate-900 shadow-sm">
                    Reforma de Salón
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Renovación de Salón Comedor</h3>
                  <p className="text-slate-600">
                    Cambio de suelos, alisado de paredes, nueva iluminación LED y redistribución del espacio para crear un ambiente más cálido, amplio y acogedor.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Lo que dicen nuestros clientes</h2>
              <p className="text-lg text-slate-600">La satisfacción de quienes confían en nosotros es nuestra mejor carta de presentación.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: "María González", text: "Contratamos a Reformas Colmenar de Oreja para la reforma integral de nuestro piso y el resultado fue espectacular. Muy limpios, profesionales y cumplieron con los plazos. 100% recomendables." },
                { name: "Carlos Ruiz", text: "Cambiamos la bañera por plato de ducha. Fueron rapidísimos, en apenas unos días lo teníamos listo. Los acabados son de primera calidad. Un acierto total." },
                { name: "Laura Martínez", text: "Nos asesoraron genial con la distribución de la nueva cocina. El equipo es muy atento y resolvieron todas nuestras dudas. El precio fue muy competitivo para la calidad ofrecida." }
              ].map((review, idx) => (
                <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-600 italic mb-6">"{review.text}"</p>
                  <div className="font-bold text-slate-900">{review.name}</div>
                  <div className="text-sm text-slate-500">Cliente verificado</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SEO Local - Barrios */}
        <section className="py-24 bg-white border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-12 items-center">
              <div className="w-full lg:w-1/3">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                  <MapPin className="w-6 h-6 text-blue-600" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                  Llegamos a todos los barrios de Colmenar de Oreja
                </h2>
                <p className="text-lg text-slate-600 mb-6">
                  Como empresa local, conocemos a la perfección el municipio y sus urbanizaciones. Nos desplazamos rápidamente a cualquier punto para valorar tu reforma sin compromiso.
                </p>
                <div className="inline-flex items-center gap-2 text-blue-600 font-semibold">
                  <CheckCircle className="w-5 h-5" />
                  <span>Desplazamiento gratuito</span>
                </div>
              </div>
              
              <div className="w-full lg:w-2/3">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {[
                    "Centro Histórico",
                    "Urbanización Urtajo",
                    "Balcón del Tajo",
                    "Valle de San Juan",
                    "Los Vallejos",
                    "Barrio San Juan",
                    "Las Huertas",
                    "San Roque",
                    "Polígono Industrial"
                  ].map((barrio, idx) => (
                    <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-center gap-3 hover:border-blue-300 hover:bg-blue-50/50 hover:shadow-sm transition-all group cursor-default">
                      <MapPin className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors shrink-0" />
                      <span className="font-medium text-slate-700 group-hover:text-slate-900 text-sm">{barrio}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ SEO */}
        <section id="faq" className="py-24 bg-slate-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Preguntas Frecuentes</h2>
              <p className="text-lg text-slate-600">Resolvemos tus dudas antes de empezar tu proyecto.</p>
            </div>

            <div className="space-y-4">
              {[
                {
                  q: "¿Cuánto tiempo se tarda en hacer una reforma integral?",
                  a: "El tiempo estimado depende del tamaño de la vivienda y la complejidad del proyecto. Por lo general, una reforma integral de un piso medio puede tardar entre 6 y 8 semanas. En Reformas Colmenar de Oreja nos comprometemos por contrato a cumplir los plazos acordados desde el primer día."
                },
                {
                  q: "¿Ofrecéis presupuesto sin compromiso?",
                  a: "Sí, absolutamente. Nos desplazamos a tu domicilio para evaluar el trabajo, tomar medidas y escuchar tus necesidades. Posteriormente, elaboramos un presupuesto detallado y transparente, totalmente gratuito y sin ningún tipo de compromiso por tu parte."
                },
                {
                  q: "¿Qué garantías ofrecéis en vuestros trabajos?",
                  a: "La tranquilidad de nuestros clientes es fundamental. Por ello, en Reformas Colmenar de Oreja ofrecemos una garantía por escrito en todos nuestros trabajos y utilizamos exclusivamente materiales de primeras marcas que aseguran la máxima durabilidad y Calidad."
                },
                {
                  q: "¿Tengo que gestionar yo las licencias de obra?",
                  a: "No te preocupes por el papeleo. Nuestro equipo técnico se encarga de asesorarte y gestionar todas las licencias y permisos municipales necesarios en el Ayuntamiento para que la obra se realice de forma totalmente legal y segura."
                },
                {
                  q: "¿Trabajáis solo en viviendas o también en locales?",
                  a: "Realizamos proyectos tanto para particulares (pisos, chalets, baños, cocinas) como para empresas (locales comerciales, oficinas, naves). Contamos con Profesionales especializados en cada área para garantizar el mejor resultado en cualquier entorno."
                }
              ].map((faq, idx) => (
                <details key={idx} className="group bg-slate-50 rounded-xl border border-slate-200 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer items-center justify-between gap-1.5 p-6 text-slate-900 font-semibold text-lg">
                    {faq.q}
                    <ChevronDown className="w-5 h-5 shrink-0 transition duration-300 group-open:-rotate-180" />
                  </summary>
                  <div className="px-6 pb-6 text-slate-600 leading-relaxed">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contacto y Mapa */}
        <section id="contacto" className="py-24 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Solicita tu Presupuesto</h2>
                <p className="text-slate-300 mb-8 text-lg">
                  Rellena el formulario y nos pondremos en contacto contigo lo antes posible para estudiar tu proyecto.
                </p>
                
                <form onSubmit={handleSubmit} className="space-y-6 bg-white/5 p-8 rounded-2xl border border-white/10">
                  <input type="hidden" name="access_key" value="2ea846be-9eb7-46f7-884e-430c4d1a0347" />
                  <input type="hidden" name="subject" value="Nuevo contacto desde Landing Reformas Colmenar de Oreja" />
                  <input type="hidden" name="from_name" value="Web Reformas Colmenar de Oreja" />
                  
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">Nombre completo</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      required 
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="Ej: Juan Pérez"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-300 mb-2">Teléfono</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      name="phone" 
                      required 
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="Ej: 600 000 000"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">¿En qué podemos ayudarte?</label>
                    <textarea 
                      id="message" 
                      name="message" 
                      required 
                      rows={4}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                      placeholder="Cuéntanos brevemente qué tipo de reforma necesitas..."
                    ></textarea>
                  </div>
                  
                  <button 
                    type="submit" 
                    disabled={formStatus === 'submitting'}
                    className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-900 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {formStatus === 'submitting' ? 'Enviando...' : 'Enviar Solicitud'}
                  </button>

                  {formStatus === 'success' && (
                    <div className="p-4 bg-green-500/20 border border-green-500/50 rounded-xl text-green-300 text-sm text-center">
                      ¡Gracias! Tu mensaje ha sido enviado correctamente. Nos pondremos en contacto contigo pronto.
                    </div>
                  )}
                  {formStatus === 'error' && (
                    <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-xl text-red-300 text-sm text-center">
                      Hubo un error al enviar el mensaje. Por favor, inténtalo de nuevo o llámanos directamente.
                    </div>
                  )}
                </form>
              </div>
              
              <div className="flex flex-col h-full">
                <div className="mb-8 space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-600/20 rounded-full flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-1">Ubicación</h3>
                      <p className="text-slate-300">C. Aranjuez<br/>28380 Colmenar de Oreja, Madrid</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-600/20 rounded-full flex items-center justify-center shrink-0">
                      <Phone className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-1">Teléfono</h3>
                      <p className="text-slate-300">640 839 282</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-600/20 rounded-full flex items-center justify-center shrink-0">
                      <Clock className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-1">Horario</h3>
                      <p className="text-slate-300">Lunes a Viernes: 09:00 - 19:00</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex-grow rounded-2xl overflow-hidden border border-white/10 min-h-[300px]">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12196.505036980205!2d-3.3951717!3d40.1061989!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd426b0000000001%3A0x8000000000000000!2sColmenar%20de%20Oreja%2C%20Madrid!5e0!3m2!1ses!2ses!4v1700000000000!5m2!1ses!2ses" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Mapa de Colmenar de Oreja"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="py-20 bg-slate-900 text-white border-b border-slate-800 relative overflow-hidden">
          <div className="absolute inset-0 bg-blue-600/20 blur-3xl rounded-full w-[500px] h-[500px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">No dejes tu hogar en manos equivocadas</h2>
            <p className="text-xl text-slate-300 leading-relaxed mb-10">
              Confía en los expertos en <strong className="text-white">Reformas Colmenar de Oreja</strong>. Garantía por escrito, plazos cerrados y acabados de lujo. Da el primer paso hacia el hogar de tus sueños hoy mismo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#contacto" className="inline-flex justify-center items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-600/30 hover:-translate-y-0.5">
                Pedir Presupuesto Sin Compromiso
              </a>
              <a href="tel:+34640839282" className="inline-flex justify-center items-center gap-2 bg-transparent text-white border border-white/30 px-8 py-4 rounded-full text-lg font-medium hover:bg-white/10 transition-all">
                <Phone className="w-5 h-5" />
                Llamar al 640 839 282
              </a>
            </div>
          </div>
        </section>

        {/* Otras Delegaciones */}
        <div className="bg-slate-50 pt-10 pb-4 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h4 className="text-center text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">Otras delegaciones</h4>
            <div className="flex flex-wrap gap-4 text-xs text-slate-400 justify-center">
              <a href="https://reformasusera.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-slate-600 transition-colors">Reformas Usera</a>
              <a href="https://reformasvaldemoro.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-slate-600 transition-colors">Reformas Valdemoro</a>
              <a href="https://reformasbarajas.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-slate-600 transition-colors">Reformas Barajas</a>
              <a href="https://reformastorrejondeardoz.com.es/" target="_blank" rel="noopener noreferrer" className="hover:text-slate-600 transition-colors">Reformas Torrejón de Ardoz</a>
              <a href="https://reformasalcaladehenares.com.es/" target="_blank" rel="noopener noreferrer" className="hover:text-slate-600 transition-colors">Reformas Alcalá de Henares</a>
              <a href="https://reformasvallecas.reformas.org.es/" target="_blank" rel="noopener noreferrer" className="hover:text-slate-600 transition-colors">Reformas Vallecas</a>
              <a href="https://reformascoslada.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-slate-600 transition-colors">Reformas Coslada</a>
              <a href="https://reformasaranjuez.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-slate-600 transition-colors">Reformas Aranjuez</a>
              <a href="https://reformaspinto.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-slate-600 transition-colors">Reformas Pinto</a>
              <a href="https://reformasarroyomolinos.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-slate-600 transition-colors">Reformas Arroyomolinos</a>
              <a href="https://reformassevillalanueva.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-slate-600 transition-colors">Reformas Sevilla la Nueva</a>
              <a href="https://reformasnavalcarnero.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-slate-600 transition-colors">Reformas Navalcarnero</a>
              <a href="https://reformasciempozuelos.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-slate-600 transition-colors">Reformas Ciempozuelos</a>
              <a href="https://reformashumanes.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-slate-600 transition-colors">Reformas Humanes</a>
              <a href="https://reformassanmartindelavega.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-slate-600 transition-colors">Reformas San Martín de la Vega</a>
              <a href="https://reformasgrinon.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-slate-600 transition-colors">Reformas Griñón</a>
              <a href="https://reformaselalamo.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-slate-600 transition-colors">Reformas El Álamo</a>
              <a href="https://reformasmadrid.nom.es" target="_blank" rel="noopener noreferrer" className="hover:text-slate-600 transition-colors">Reformas Madrid</a>
              <a href="https://reformastorrejondelacalzada.reformas.org.es" target="_blank" rel="noopener noreferrer" className="hover:text-slate-600 transition-colors">Reformas Torrejón de la Calzada</a>
              <a href="https://reformas-san-martin.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:text-slate-600 transition-colors">Reformas San Martín</a>
              <a href="https://reformas-morata-de-tajuna.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:text-slate-600 transition-colors">Reformas Morata de Tajuña</a>
              <a href="https://reformasguadalajara.com.es" target="_blank" rel="noopener noreferrer" className="hover:text-slate-600 transition-colors">Reformas Guadalajara</a>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-white">
            <Home className="w-6 h-6 text-blue-500" />
            <span className="font-bold text-lg tracking-tight">Reformas<span className="text-blue-500">Colmenar</span></span>
          </div>
          
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-sm">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>C. Aranjuez 28380 Colmenar de Oreja, Madrid</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>Tel: 640 839 282</span>
            </div>
          </div>
          
          <div className="text-sm">
            © 2026 Reformas Colmenar de Oreja. Todos los derechos reservados.
          </div>
        </div>
      </footer>

      {/* WhatsApp FAB */}
      <a 
        href="https://wa.me/34640839282" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
        aria-label="Contactar por WhatsApp"
      >
        <MessageCircle className="w-8 h-8" />
      </a>
    </div>
  );
}
