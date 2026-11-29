import React from 'react';
import {ArrowDown, ArrowRight, ArrowUpRight, MapPin} from 'lucide-react';

function Portrait() {
  return <figure className="portrait">
    <svg viewBox="0 0 430 405" role="img" aria-label="Retrato de la Dra. Karina Rolón" preserveAspectRatio="xMidYMin meet">
      <defs>
        <linearGradient id="portrait-light" x2="0" y2="1">
          <stop offset=".72" stopColor="white"/><stop offset="1" stopColor="black"/>
        </linearGradient>
        <mask id="portrait-fade"><rect width="430" height="405" fill="url(#portrait-light)"/></mask>
        <clipPath id="portrait-edge">
          <path d="M49 54 L61 52 62 48 72 51 83 51 83 58 92 59 91 69 80 70 76 77 80 92 Q88 103 89 111 L109 130 126 142 Q137 147 151 130 Q159 118 178 112 L188 87 Q190 47 215 43 Q235 36 246 55 Q251 59 254 75 Q258 96 270 114 Q290 114 305 129 L342 155 Q365 174 355 187 Q344 203 319 213 Q308 216 295 213 L281 224 272 235 Q285 266 291 291 L298 340 Q260 350 246 341 L238 405 158 405 Q169 369 152 333 L141 330 Q146 303 150 278 Q145 248 153 216 L157 175 Q141 189 120 184 Q95 183 84 168 L70 132 63 119 Q57 113 57 101 L59 91 55 78 49 69Z"/>
        </clipPath>
      </defs>
      <image href="/images/karina.webp" width="430" height="522" clipPath="url(#portrait-edge)" mask="url(#portrait-fade)"/>
    </svg>
  </figure>;
}

export function Introduction({onBook}) {
  return <section id="inicio" className="introduction">
    <div className="intro-inner">
      <div className="intro-title">
        <p className="kicker">Odontología y estética facial</p>
        <h1><span>Dra.</span> Karina<br/>Rolón</h1>
      </div>
      <Portrait/>
      <div className="intro-action">
        <p>Atención odontológica en Ciudad del Este, Paraguay.</p>
        <button className="btn" onClick={()=>onBook()}>Agendar mi cita <ArrowUpRight size={19}/></button>
      </div>
    </div>
    <div className="hero-foot"><span>Clínica Odontológica Sonrisa</span><a href="#tratamientos">Ver tratamientos <ArrowDown size={16}/></a></div>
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
