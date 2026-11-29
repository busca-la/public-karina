import React from 'react';
import {ArrowDown, ArrowRight, ArrowUpRight, MapPin} from 'lucide-react';

export function Introduction({onBook}) {
  return <section id="inicio" className="introduction">
    <div className="intro-inner">
      <figure className="editorial-portrait"><img src="/images/karina-editorial.webp" width="1024" height="1280" fetchPriority="high" alt="Dra. Karina Rolón, retrato con tratamiento editorial de iluminación"/></figure>
      <div className="intro-title">
        <p className="kicker">Odontología · Estética facial</p>
        <h1>Tu sonrisa,<br/><span>en buenas manos.</span></h1>
        <div className="doctor-signature"><span>Dra. Karina Rolón</span><small>Clínica Sonrisa · Ciudad del Este</small></div>
      </div>
      <div className="intro-action">
        <button className="btn" onClick={()=>onBook()}>Agendar una consulta <ArrowUpRight size={19}/></button>
        <a className="intro-secondary" href="#tratamientos">Conocer los tratamientos <ArrowRight size={17}/></a>
      </div>
      <span className="portrait-credit">Dra. Karina Rolón</span>
    </div>
    <div className="hero-foot"><span>Odontología y estética facial</span><a href="#clinica">Conocé la clínica <ArrowDown size={16}/></a></div>
  </section>;
}

export function Clinic({contact}) {
  return <section className="story" id="clinica">
    <div className="story-copy"><p className="kicker">La clínica</p><h2>Conocé<br/>Sonrisa.</h2>
      <p>La Dra. Karina Rolón te recibe en Ciudad del Este para consultas de odontología y estética facial.</p>
      <p>¿Tenés dudas sobre qué tratamiento elegir?</p>
      <a className="text-link" href={contact || '#contacto'} target={contact ? '_blank' : undefined} rel="noopener noreferrer">{contact ? 'Conversá con la clínica' : 'Ver contacto'} <ArrowRight size={17}/></a>
    </div>
    <figure><img src="/images/consultorio.webp" width="1080" height="608" loading="lazy" alt="Fachada de Clínica Sonrisa en Ciudad del Este"/><figcaption><MapPin size={15}/> Ciudad del Este, Paraguay</figcaption></figure>
  </section>;
}

export function Journey({onBook,onAccount}) {
  return <section className="journey"><div><p className="kicker">Agenda online</p><h2>Tu primera<br/>consulta.</h2><button className="text-link" onClick={()=>onBook()}>Ver disponibilidad <ArrowUpRight size={17}/></button></div>
    <div><ol>{[['Elegí el tratamiento','Consultá los servicios disponibles en el catálogo.'],['Buscá un horario','Seleccioná el día y la hora que te convengan.'],['Solicitá tu cita','Ingresá a tu cuenta y revisá los datos antes de enviar.']].map(([title,desc])=><li key={title}><h3>{title}</h3><p>{desc}</p></li>)}</ol>
    <button className="text-link" onClick={onAccount}>Consultar mis citas <ArrowRight size={17}/></button></div>
  </section>;
}
