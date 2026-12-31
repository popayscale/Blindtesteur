// Nettoyage et séparation des titres et artistes
const titrePropre=t=>(t||"").replace(/\([^)]*\)|\[[^\]]*\]/g,"").replace(/\s+[-–—]\s+.*(remaster|radio edit|version|live|mix|edit|from).*$/i,"").replace(/\s+(feat\.?|ft\.?|featuring)\s.*$/i,"").trim()||t;
// Chaque artiste compte seul, et le nom complet reste accepté (« Earth, Wind & Fire »)
const listeArtistes=a=>[...new Set([a,...(a||"").split(/\s*(?:,|;|\/|&|\bfeat\.?|\bft\.?|\bfeaturing\b|\s+x\s+)\s*/i)].map(x=>(x||"").trim()).filter(x=>x.length>1))];
// Titre YouTube : le nom de la chaîne aide à savoir de quel côté est l'artiste
function lireVideo(titre,chaine){
  const auteur=(chaine||"").replace(/\s*-\s*Topic$|VEVO$|\s*(officiel|official)$/i,"").trim();
  const net=(titre||"").replace(/\([^)]*\)|\[[^\]]*\]|«|»|"/g,"").replace(/\b(official (music )?(video|audio)|clip officiel|lyrics?( video)?)\b/gi,"").trim();
  const p=net.split(/\s+[-–—|]\s+|\s*:\s+/).filter(Boolean);
  if(p.length<2)return{titre:titrePropre(net),artiste:auteur};
  const plat=s=>s.toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g,""),c=plat(auteur);
  const inverse=c&&plat(p[1]).includes(c)&&!plat(p[0]).includes(c);
  return{titre:titrePropre(inverse?p[0]:p[1]),artiste:(inverse?p[1]:p[0]).trim()};
}
// Départ au hasard, en laissant la place à l'extrait (secondes)
const departAleatoire=(duree,extrait)=>Math.floor(Math.random()*Math.max(0,Math.min(duree*.7,duree-extrait-2)));
