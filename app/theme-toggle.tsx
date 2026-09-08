'use client';
import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
const key = 'anush-portfolio-theme';
export default function ThemeToggle() {
 const [dark,setDark]=useState(false);
 useEffect(()=>{
  const media=window.matchMedia('(prefers-color-scheme: dark)');
  const sync=()=>{let saved=null;try{saved=localStorage.getItem(key)}catch{} const next=saved==='dark'||(saved!=='light'&&media.matches);document.documentElement.classList.toggle('dark',next);document.documentElement.style.colorScheme=next?'dark':'light';setDark(next)};
  sync();media.addEventListener('change',sync);window.addEventListener('storage',sync);
  return()=>{media.removeEventListener('change',sync);window.removeEventListener('storage',sync)};
 },[]);
 const change=(next:boolean)=>{setDark(next);document.documentElement.classList.toggle('dark',next);document.documentElement.style.colorScheme=next?'dark':'light';try{localStorage.setItem(key,next?'dark':'light')}catch{}};
 return <div className="theme-control"><Sun size={16} aria-hidden="true"/><Switch className="theme-switch" aria-label="Dark theme" checked={dark} onCheckedChange={change}/><Moon size={16} aria-hidden="true"/></div>;
}
