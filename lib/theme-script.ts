export const KEY = 'jitu-tema';

/** Dijalankan di <head> sebelum halaman digambar, supaya tema gelap tidak berkedip putih dulu. */
export const themeScript = `(()=>{
const d=document.documentElement,q=matchMedia('(prefers-color-scheme: dark)');
const read=()=>{try{const v=localStorage.getItem('${KEY}');return v==='light'||v==='dark'?v:'system'}catch{return'system'}};
let c=read();
const set=()=>{d.dataset.themeChoice=c;d.dataset.theme=c==='system'?(q.matches?'dark':'light'):c};
set();
q.addEventListener('change',set);
addEventListener('${KEY}',e=>{c=e.detail;set()});
addEventListener('storage',e=>{if(e.key==='${KEY}'||e.key===null){c=read();set()}});
})()`;
