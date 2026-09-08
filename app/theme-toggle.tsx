'use client';
import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
const key = 'anush-portfolio-theme';
export default function ThemeToggle() {
 const [dark,setDark]=useState(false);
 useEffect(()=>{
  const media=window.matchMedia('(prefers-color-scheme: dark)');
  const sync=()=>{let saved=null;try{saved=localStorage.getItem(key)}catch{} const next=saved==='dark'||(saved!=='light'&&media.matches);document.documentElement.classList.toggle('dark',next);document.documentElement.style.colorScheme=next?'dark':'light';setDark(next)};
  sync();media.addEventListener('change',sync);window.addEventListener('storage',sync);
  return()=>{media.removeEventListener('change',sync);window.removeEventListener('storage',sync)};
 },[]);
 const toggleTheme=()=>{const next=!dark;setDark(next);document.documentElement.classList.toggle('dark',next);document.documentElement.style.colorScheme=next?'dark':'light';try{localStorage.setItem(key,next?'dark':'light')}catch{}};
 const label=dark?'Switch to light theme':'Switch to dark theme';
 return <button className="theme-icon" type="button" aria-label={label} title={label} onClick={toggleTheme}>{dark?<Sun size={19} aria-hidden="true"/>:<Moon size={19} aria-hidden="true"/>}</button>;
}
