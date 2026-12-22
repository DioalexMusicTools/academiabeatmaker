'use client'
import {useState} from 'react'
export default function Share(){
 const [label,setLabel]=useState('Compartir')
 async function share(){
  const url = 'https://www.dioalex.com/masterclass/'
  if(navigator.share)try{await navigator.share({title:document.title,url});return}catch(e){if(e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(url);setLabel('Copiado');setTimeout(()=>setLabel('Compartir'),2500)}catch{window.prompt('Copia el enlace de la clase',url)}
 }
 return <button onClick={share} aria-live="polite"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 15V2m-5 5 5-5 5 5M5 11H3v10h18V11h-2"/></svg>{label}</button>
}
