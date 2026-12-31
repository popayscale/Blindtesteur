// Onglets sur petit écran et mode stream
(()=>{
  const zone=document.querySelector(".cols,.grid");if(!zone)return;
  const zones=[...zone.children],noms=zones.length===3&&zone.classList.contains("grid")?["🎧 Lecteur","🏆 Scores","💬 Chat"]:zone.querySelector(".stage")?["⚙️ Réglages","🎮 Jeu","💬 Chat"]:["⚙️ Réglages","🏆 Gagnants","💬 Chat"];
  if(!zone.classList.contains("grid")&&!zone.querySelector(".setup"))zones[0].classList.add("reglages");
  const nav=document.createElement("nav");nav.className="onglets";
  const voir=i=>zones.forEach((z,j)=>z.classList.toggle("actif",i===j));
  noms.forEach((n,i)=>{const b=document.createElement("button");b.textContent=n;b.onclick=()=>voir(i);nav.append(b);});
  zone.before(nav);voir(0);
  const s=document.createElement("button");s.className="secondary";s.textContent="🎥 Mode stream";
  s.onclick=()=>{const on=document.body.classList.toggle("stream");s.textContent=on?"⚙️ Quitter le mode stream":"🎥 Mode stream";voir(on&&zones[0].matches(".setup,.reglages")?1:0);};
  document.querySelector(".bar,.header-right").append(s);
})();
