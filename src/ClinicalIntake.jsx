import React from 'react';
import './clinical.css';
export const identityFields=[['address','Residencia'],['work_address','Dirección comercial'],['work_phone','Teléfono comercial'],['occupation','Profesión'],['birth_date','Fecha de nacimiento','date'],['nationality','Nacionalidad'],['marital','Estado civil'],['referral','Indicado por'],['document','Documento de identidad'],['guardian','Responsable (si corresponde)']];
export const historyFields=[['diabetes','Diabetes'],['hiv','VIH / SIDA'],['hepatitis','Hepatitis'],['smoking','Fumador/a'],['pregnancy','Embarazo'],['allergy','Alergias']];
export default function ClinicalIntake({value,onChange}) {
 const set=(k,v)=>onChange({...value,[k]:v});
 return <section className="clinical-sheet" aria-label="Ficha odontológica">
  <header><h3>Ficha odontológica</h3><p>Completá los datos que conozcas. La clínica revisará esta información durante la consulta.</p></header>
  <div className="clinical-grid">{identityFields.map(([k,label,type])=><label key={k}>{label}<input type={type||'text'} maxLength={180} value={value[k]||''} onChange={e=>set(k,e.target.value)} /></label>)}</div>
  <fieldset><legend>Antecedentes de salud</legend><div className="clinical-grid">{historyFields.map(([k,label])=><label key={k}>{label}<select value={value[k]||''} onChange={e=>set(k,e.target.value)}><option value="">Sin informar</option><option value="Sí">Sí</option><option value="No">No</option><option value="No sé">No sé</option><option value="No aplica">No aplica</option></select></label>)}</div></fieldset>
  <div className="clinical-grid">{[['allergy_detail','Detalle de alergias'],['anesthetic','Sensibilidad a anestesia'],['antibiotic','Sensibilidad a antibióticos'],['medication','Medicamentos actuales']].map(([k,label])=><label key={k}>{label}<textarea rows={2} maxLength={500} value={value[k]||''} onChange={e=>set(k,e.target.value)}/></label>)}</div>
  <p className="clinical-hint">La autorización de tratamiento se firma únicamente en forma presencial.</p>
 </section>
}
