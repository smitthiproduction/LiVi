// Bibliothèque de construction des maquettes LiVi (pages 10, 11 et 12 du fichier Figma).
// Copie exacte du code enregistré dans le fichier « LiVi — Maquettes » (données partagées du document, clé livi/lib).
// Dans un script use_figma : const L = (new Function(figma.root.getSharedPluginData('livi', 'lib')))(); await L.init();
// Pour la réenregistrer : figma.root.setSharedPluginData('livi', 'lib', bibliotheque).
// Couleurs, espacements et rayons passent par les variables du fichier ; données fictives uniquement.
export const bibliotheque = String.raw`const V={},S={},C={},VID={};
const CID={bouton:'4:100',pastille:'4:105',variation:'4:112',ligne:'5:32',onglet:'56:133',interrupteur:'31:203',radio:'31:207',caseac:'31:212',champ:'31:233',reglage:'31:306',hero:'176:163',rail:'186:537',onglets:'6:159',seg7:'5:64',recherche:'5:79',bandeau:'5:92',sysIOS:'6:171',sysAndroid:'6:187',indicateur:'6:203',sidebar:'6:205',entete:'6:246',rond:'4:113',stat:'56:134',legende:'56:137',nav:'31:234',poignee:'31:245',notif:'176:164'};
const ICON={'chevron-droite':'4:4',plus:'4:7',recherche:'4:11',cloche:'4:15',accueil:'4:18',patrimoine:'4:22',marches:'4:27',ia:'4:31',activite:'4:34','fleche-haut':'4:37','fleche-bas':'4:40',filtre:'4:43',reglages:'4:48',fermer:'4:51',alerte:'4:55',verrou:'4:59','chevron-gauche':'31:111',oeil:'31:115','oeil-barre':'31:121',check:'31:124',info:'31:128',horloge:'31:132',cle:'31:136',telephone:'31:140',nuage:'31:143',utilisateur:'31:147',aide:'31:151',sortie:'31:155',document:'31:159',synchro:'31:165',lien:'31:169',banque:'31:173',carte:'31:177',maison:'31:181',poubelle:'31:185',envoyer:'31:189',bouclier:'31:193',visage:'31:197',budget:'109:127'};
const SP={4:'space-1',8:'space-2',12:'space-3',16:'space-4',20:'space-5',24:'space-6',32:'space-8',40:'space-10',56:'space-14'};
const RD={10:'radius-xs',14:'radius-sm',20:'radius-md',28:'radius-lg',36:'radius-xl',999:'radius-pill'};
const ST={t1:'Interface/title-1',t2:'Interface/title-2',t3:'Interface/title-3',b:'Interface/body',bs:'Interface/body-strong',c:'Interface/callout',cap:'Interface/caption',ov:'Interface/overline',fig:'Chiffres/figure',figs:'Chiffres/figure-sm',figl:'Chiffres/figure-lg',hero:'Affichage/hero',disp:'Affichage/display-title',code:'Code/code'};
const CO={ink:'texte/ink',i2:'texte/ink-secondary',i3:'texte/ink-tertiary',acc:'accent/accent-text',gain:'etat/gain',loss:'etat/loss',warn:'etat/warning',dang:'etat/danger',info:'etat/info',onink:'texte/on-ink',onacc:'texte/on-accent'};
const TONES={gain:['etat/gain-soft','etat/gain'],perte:['etat/loss-soft','etat/loss'],alerte:['surface/surface-sunken','etat/warning'],danger:['etat/loss-soft','etat/danger'],info:['accent/accent-soft','accent/accent-text'],neutre:['surface/surface-sunken','texte/ink-secondary']};
const CH=['graphique/chart-1','graphique/chart-2','graphique/chart-3','graphique/chart-4','graphique/chart-5'];
let CARD='teinte/tint-1';
async function init(){
  for(const v of await figma.variables.getLocalVariablesAsync()){ V[v.name]=v; VID[v.id]=v; }
  for(const s of await figma.getLocalTextStylesAsync()) S[s.name]=s;
  await figma.loadFontAsync({family:'Inter',style:'Regular'});
  await Promise.all(Object.values(S).map(s=>figma.loadFontAsync(s.fontName)));
  await Promise.all(Object.entries(CID).map(async([k,id])=>{C[k]=await figma.getNodeByIdAsync(id);}));
  await Promise.all(Object.entries(ICON).map(async([k,id])=>{C['i:'+k]=await figma.getNodeByIdAsync(id);}));
}
function paint(v){ v=CO[v]||v; if(!V[v]) throw new Error('variable inconnue '+v); return figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:0,g:0,b:0}},'color',V[v]); }
function fill(n,v){ n.fills=v?[paint(v)]:[]; return n; }
function stroke(n,v,w){ n.strokes=[paint(v)]; n.strokeWeight=w||1; n.strokeAlign='INSIDE'; return n; }
function num(n,prop,val){ const k=SP[val]; if(k) n.setBoundVariable(prop,V['espacement/'+k]); else n[prop]=val; }
function radius(n,r){ const k=RD[r]; if(k){ for(const p of ['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius']) n.setBoundVariable(p,V['rayon/'+k]); } else n.cornerRadius=r; }
function box(dir,o={}){
  const f=figma.createAutoLayout(dir==='H'?'HORIZONTAL':'VERTICAL');
  f.name=o.name||(dir==='H'?'rangée':'pile'); f.fills=[];
  num(f,'itemSpacing',o.gap||0);
  const q=o.pad==null?[0,0,0,0]:(typeof o.pad==='number'?[o.pad,o.pad,o.pad,o.pad]:(o.pad.length===2?[o.pad[0],o.pad[1],o.pad[0],o.pad[1]]:o.pad));
  ['paddingTop','paddingRight','paddingBottom','paddingLeft'].forEach((k,i)=>{ if(q[i]) num(f,k,q[i]); });
  if(o.fill) fill(f,o.fill);
  if(o.r!=null) radius(f,o.r);
  if(o.stroke) stroke(f,o.stroke);
  if(o.align) f.counterAxisAlignItems=o.align;
  if(o.justify) f.primaryAxisAlignItems=o.justify;
  if(o.w||o.h){ f.resize(o.w||f.width,o.h||f.height); if(!o.w) f.layoutSizingHorizontal='HUG'; if(!o.h) f.layoutSizingVertical='HUG'; }
  if(o.wrap){ f.layoutWrap='WRAP'; num(f,'counterAxisSpacing',o.gap||0); }
  return f;
}
function add(p,c,fl){ fl=fl||''; p.appendChild(c); if(fl.includes('w')) c.layoutSizingHorizontal='FILL'; if(fl.includes('h')) c.layoutSizingVertical='FILL'; if(c.type==='TEXT'&&fl.includes('w')) c.textAutoResize='HEIGHT'; return c; }
function T(s,st,co,o={}){ const t=figma.createText(); t.textStyleId=S[ST[st||'b']||st].id; t.characters=String(s); fill(t,co||'ink'); t.name=o.name||String(s).slice(0,40); if(o.w){ t.resize(o.w,t.height); t.textAutoResize='HEIGHT'; } if(o.al) t.textAlignHorizontal=o.al; return t; }
function tx(p,s,st,co,fl,o){ return add(p,T(s,st,co,o),fl==null?'w':fl); }
function icon(n,co,size){ const c=C['i:'+n]; if(!c) throw new Error('icône inconnue '+n); const i=c.createInstance(); i.name='icône '+n; if(size) i.resize(size,size); if(co){ for(const v of i.findAll(x=>x.type==='VECTOR')){ if(v.strokes.length) v.strokes=[paint(co)]; if(v.fills.length) v.fills=[paint(co)]; } } return i; }
function sep(p){ const r=figma.createRectangle(); r.name='séparateur'; r.resize(100,1); fill(r,'verre/hairline'); p.appendChild(r); r.layoutSizingHorizontal='FILL'; return r; }
function variant(key,props){ const c=C[key]; if(c.type!=='COMPONENT_SET') return c; if(!props) return c.defaultVariant; const v=c.children.find(x=>Object.entries(props).every(([k,val])=>x.name.split(', ').includes(k+'='+val))); if(!v) throw new Error('variante introuvable '+key+' '+JSON.stringify(props)); return v; }
function inst(key,props){ return variant(key,props).createInstance(); }
function btn(label,style,size,ic){ const b=inst('bouton',{Style:style||'Secondaire',Taille:size||'Compact'}); const pr={'Libellé#4:0':label,'Icône visible#4:11':!!ic}; if(ic) pr['Icône#4:22']=ICON[ic]; b.setProperties(pr); b.name='bouton '+label; if(ic&&(style||'Secondaire')==='Principal'){ for(const v of b.findAll(x=>x.type==='VECTOR')) if(v.strokes.length) v.strokes=[paint('onink')]; } return b; }
function badge(s,tone){ const [bg,fg]=TONES[tone||'neutre']; const b=box('H',{name:'badge '+s,pad:[4,8],fill:bg,r:999,align:'CENTER'}); b.appendChild(T(s,'cap',fg)); return b; }
function chip(label,on){ const c=inst('pastille',{'État':on?'Active':'Inactive'}); c.setProperties({'Libellé#4:33':label}); c.name='pastille '+label; return c; }
function chips(p,labels,on,o={}){ const r=box('H',{name:o.name||'pastilles',gap:8,wrap:!!o.wrap}); add(p,r,o.wrap?'w':''); labels.forEach((l,i)=>r.appendChild(chip(l,i===on))); return r; }
function tabs(p,labels,on){ const r=box('H',{name:'onglets',gap:24}); add(p,r,''); labels.forEach((l,i)=>{ const t=inst('onglet',{'État':i===on?'Actif':'Inactif'}); t.setProperties({'Libellé#56:0':l}); t.name='onglet '+l; r.appendChild(t); }); return r; }
function seg(p,labels,on,o={}){ const s=box('H',{name:'contrôle segmenté',pad:4,fill:'surface/surface-sunken',r:999}); add(p,s,o.fl||''); labels.forEach((l,i)=>{ const g=box('H',{name:'segment '+l,pad:[8,16],r:999,align:'CENTER',justify:'CENTER',fill:i===on?'surface/surface-raised':null}); add(s,g,o.fl?'w':''); g.appendChild(T(l,'cap',i===on?'ink':'i2')); }); return s; }
function variation(s,sens){ const v=inst('variation',{Sens:sens||'Hausse'}); const t=v.findOne(x=>x.type==='TEXT'); if(t) t.characters=s; v.name='variation '+s; return v; }
function field(p,label,value,state,aide){ const f=inst('champ',{'État':state||'Rempli'}); f.setProperties({'Libellé#31:0':label,'Valeur#31:5':value,'Aide visible#31:10':!!aide}); f.name='champ '+label; add(p,f,'w'); return f; }
function setting(p,o){ const s=inst('reglage',{Droite:o.right||'Chevron'}); const pr={'Titre#31:18':o.title,'Sous-titre visible#31:32':!!o.sub,'Icône visible#31:46':!!o.icon}; if(o.sub) pr['Sous-titre#31:25']=o.sub; if(o.icon) pr['Icône#31:39']=ICON[o.icon]; if(o.value) pr['Valeur#31:53']=o.value; s.setProperties(pr); if(!o.value){ for(const vt of s.findAll(x=>x.type==='TEXT'&&x.characters==='Activée')) vt.visible=false; } s.name='réglage '+o.title; add(p,s,'w'); return s; }
function stat(p,label,value,fl){ const s=inst('stat'); s.setProperties({'Libellé#56:3':label,'Valeur#56:4':value}); s.name='statistique '+label; add(p,s,fl==null?'w':fl); return s; }
function legend(p,label,value,part,ci){ const s=inst('legende'); s.setProperties({'Libellé#56:5':label,'Valeur#56:6':value,'Part#56:7':part}); s.name='légende '+label; const e=s.findOne(x=>x.type==='ELLIPSE'); if(e&&ci!=null) e.fills=[paint(CH[ci%5])]; add(p,s,'w'); return s; }
function toggle(on){ return inst('interrupteur',{'État':on?'Activé':'Désactivé'}); }
function search(p,hint,fl){ const s=inst('recherche'); s.setProperties({'Indication#5:2':hint}); s.name='recherche'; add(p,s,fl==null?'w':fl); return s; }
function mono(s,size){ const m=box('H',{name:'logo',fill:'surface/surface-sunken',r:10,w:size||40,h:size||40,align:'CENTER',justify:'CENTER'}); m.appendChild(T(s,'figs','ink')); return m; }
function row(p,o){
  const r=box('H',{name:'ligne '+(o.title||''),gap:12,pad:o.pad||[14,0],align:'CENTER'}); add(p,r,'w');
  if(o.mono) r.appendChild(mono(o.mono));
  if(o.icon) r.appendChild(icon(o.icon,o.ic||'i2'));
  if(o.dot){ const d=figma.createEllipse(); d.name='pastille'; d.resize(10,10); fill(d,o.dot); r.appendChild(d); }
  const t=box('V',{name:'textes',gap:2}); add(r,t,'w'); tx(t,o.title,o.ts||'bs','ink'); if(o.sub) tx(t,o.sub,'c',o.subc||'i2');
  if(o.right!=null||o.rightSub){ const d=box('V',{name:'droite',gap:2,align:'MAX'}); r.appendChild(d); if(o.right!=null) d.appendChild(T(o.right,o.rs||'fig',o.rc||'ink',{al:'RIGHT'})); if(o.rightSub) d.appendChild(T(o.rightSub,'cap',o.rsc||'i3',{al:'RIGHT'})); }
  if(o.var) r.appendChild(variation(o.var[0],o.var[1]));
  if(o.badge) r.appendChild(badge(o.badge[0],o.badge[1]));
  if(o.btn) r.appendChild(btn(o.btn[0],o.btn[1]||'Secondaire','Compact',o.btn[2]));
  if(o.toggle!=null) r.appendChild(toggle(o.toggle));
  if(o.check!=null) r.appendChild(inst('caseac',{'État':o.check?'Cochée':'Vide'}));
  if(o.radio!=null) r.appendChild(inst('radio',{'État':o.radio?'Cochée':'Vide'}));
  if(o.chev) r.appendChild(icon('chevron-droite','i3'));
  return r;
}
function card(p,o={}){ const c=box(o.dir||'V',{name:o.name||'carte',gap:o.gap==null?16:o.gap,pad:o.pad==null?24:o.pad,fill:o.fill||CARD,r:o.r==null?28:o.r,align:o.align}); add(p,c,o.fl==null?'w':o.fl); if(o.title){ const h=box('H',{name:'en-tête de carte',gap:12,align:'CENTER'}); add(c,h,'w'); tx(h,o.title,'t3','ink'); if(o.link) h.appendChild(T(o.link,'c','acc')); if(o.badge) h.appendChild(badge(o.badge[0],o.badge[1])); } return c; }
function list(p,rows,o={}){ const c=card(p,{name:o.name||'liste',gap:0,pad:o.pad||[4,20],fl:o.fl,title:o.title,link:o.link}); if(o.title){ num(c,'paddingTop',20); num(c.children[0],'paddingBottom',8); } rows.forEach((rw,i)=>{ if(i) sep(c); row(c,rw); }); return c; }
function sect(p,title,o={}){ const s=box('V',{name:'section '+title,gap:12}); add(p,s,o.fl==null?'w':o.fl); const h=box('H',{name:'titre de section',gap:12,align:'CENTER'}); add(s,h,'w'); tx(h,title,'t3','ink'); if(o.link) h.appendChild(T(o.link,'c','acc')); if(o.sub) tx(s,o.sub,'cap','i3'); return s; }
function head(c,title,sub,actions,o={}){ const h=box('H',{name:'en-tête',gap:16,align:'CENTER'}); add(c,h,'w'); const l=box('V',{name:'titres',gap:8}); add(h,l,'w'); tx(l,title,o.ts||'t1','ink'); if(sub) tx(l,sub,o.ss||'c',o.sc||'i2'); for(const a of actions||[]) h.appendChild(a); return h; }
function cols(p,spec,gap){ const r=box('H',{name:'colonnes',gap:gap==null?32:gap}); add(p,r,'w'); return spec.map((w,i)=>{ const c=box('V',{name:'colonne '+(i+1),gap:32}); r.appendChild(c); if(w==='fill') c.layoutSizingHorizontal='FILL'; else { c.resize(w,10); c.layoutSizingHorizontal='FIXED'; c.layoutSizingVertical='HUG'; } return c; }); }
function hrow(p,gap,fl){ const r=box('H',{name:'rangée',gap:gap==null?16:gap}); add(p,r,fl==null?'w':fl); return r; }
function kpi(p,label,value,delta,sens,o={}){ const c=card(p,{name:'indicateur '+label,gap:8,pad:20,fl:'w'}); tx(c,label,'cap','i2'); tx(c,value,o.vs||'figl','ink'); if(delta){ if(sens==='Texte') tx(c,delta,'cap','i3'); else c.appendChild(variation(delta,sens)); } if(o.note) tx(c,o.note,'cap','i3'); return c; }
function inner(p){ return Math.round(p.width-(p.paddingLeft||0)-(p.paddingRight||0)); }
function chart(p,h,series,o={}){ const w=o.w||inner(p); const fr=figma.createFrame(); fr.name=o.name||'graphique'; fr.fills=[]; fr.resize(w,h); fr.clipsContent=false;
  const n=o.grid==null?4:o.grid; for(let i=0;i<n;i++){ const l=figma.createRectangle(); l.name='grille'; l.resize(w,1); l.y=Math.round(i*(h-1)/(n-1||1)); fill(l,'graphique/chart-grid'); fr.appendChild(l); }
  (Array.isArray(series[0])?series:[series]).forEach((pts,si)=>{ const step=w/(pts.length-1); const d=pts.map((v,i)=>(i?'L':'M')+(i*step).toFixed(1)+' '+((1-v)*(h-8)+4).toFixed(1)).join(' ');
    const g=figma.createNodeFromSvg('<svg width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" xmlns="http://www.w3.org/2000/svg"><path d="'+d+'" fill="none" stroke="#FFFFFF" stroke-width="'+(o.sw||2.5)+'" stroke-linejoin="round" stroke-linecap="round"/></svg>');
    g.name='courbe '+(si+1); g.fills=[]; for(const v of g.findAll(x=>x.type==='VECTOR')) v.strokes=[paint((o.colors||CH)[si])]; fr.appendChild(g); g.x=0; g.y=0; });
  add(p,fr,''); return fr; }
function bars(p,h,vals,o={}){ const w=o.w||inner(p); const fr=figma.createFrame(); fr.name=o.name||'barres'; fr.fills=[]; fr.resize(w,h); fr.clipsContent=false; const n=vals.length; const gap=o.gap||8; const bw=(w-gap*(n-1))/n; const lab=o.labels?18:0;
  vals.forEach((v,i)=>{ const vv=Array.isArray(v)?v:[v]; let y=h-lab; vv.forEach((x,k)=>{ const r=figma.createRectangle(); r.name='barre '+(i+1); const bh=Math.max(2,Math.round(x*(h-lab-4))); r.resize(Math.max(2,bw),bh); r.x=i*(bw+gap); r.y=y-bh; y-=bh; fill(r,(o.colors||CH)[o.colorBy?i%5:k]); if(k===vv.length-1) radius(r,bw>=20?10:0); fr.appendChild(r); }); if(o.labels){ const t=T(o.labels[i],'cap','i3',{al:'CENTER'}); fr.appendChild(t); t.x=i*(bw+gap)+bw/2-t.width/2; t.y=h-16; } });
  add(p,fr,''); return fr; }
function donut(p,size,parts,o={}){ const fr=figma.createFrame(); fr.name=o.name||'anneau'; fr.fills=[]; fr.resize(size,size); let a=-Math.PI/2; const tot=parts.reduce((s,x)=>s+x,0);
  parts.forEach((v,i)=>{ const e=figma.createEllipse(); e.name='part '+(i+1); e.resize(size,size); const sw=2*Math.PI*v/tot; e.arcData={startingAngle:a,endingAngle:a+sw-0.03,innerRadius:o.inner||0.74}; fill(e,(o.colors||CH)[i%5]); fr.appendChild(e); a+=sw; });
  if(o.center){ const c=box('V',{name:'centre',gap:2,align:'CENTER'}); fr.appendChild(c); c.appendChild(T(o.center[0],'cap','i2',{al:'CENTER'})); c.appendChild(T(o.center[1],'fig','ink',{al:'CENTER'})); c.x=(size-c.width)/2; c.y=(size-c.height)/2; }
  add(p,fr,''); return fr; }
function progress(p,frac,co,o={}){ const w=o.w||inner(p); const fr=figma.createFrame(); fr.name='jauge'; fr.resize(w,8); fill(fr,'surface/surface-sunken'); radius(fr,999); const b=figma.createRectangle(); b.resize(Math.max(8,Math.round(w*Math.min(1,frac))),8); fill(b,co||'graphique/chart-1'); radius(b,999); fr.appendChild(b); add(p,fr,o.fl||''); return fr; }
function table(p,colsDef,rows,o={}){ const tb=box('V',{name:o.name||'tableau',fill:o.fill||CARD,r:28}); add(p,tb,o.fl==null?'w':o.fl);
  const mk=(r,cells,isHead)=>{ cells.forEach((v,j)=>{ const cd=colsDef[j]; let node; if(isHead){ node=T(String(cd.t).toUpperCase(),'ov','i2'); } else if(v&&typeof v==='object'&&v.badge){ node=box('H',{name:'cellule'}); node.appendChild(badge(v.badge,v.tone)); } else if(v&&typeof v==='object'&&v.var){ node=box('H',{name:'cellule'}); node.appendChild(variation(v.var,v.sens)); } else if(v&&typeof v==='object'&&v.toggle!=null){ node=box('H',{name:'cellule'}); node.appendChild(toggle(v.toggle)); } else if(v&&typeof v==='object'&&v.btn){ node=box('H',{name:'cellule'}); node.appendChild(btn(v.btn,v.style||'Secondaire','Compact',v.ic)); } else if(v&&typeof v==='object'&&v.mono){ node=box('H',{name:'cellule',gap:12,align:'CENTER'}); node.appendChild(mono(v.mono,32)); node.appendChild(T(v.t,'bs','ink')); } else { const val=(v&&typeof v==='object')?v.t:v; node=T(val==null?'':val,(v&&v.s)||cd.s||(j===0?'bs':'c'),(v&&v.c)||cd.c||(j===0?'ink':'i2')); }
      r.appendChild(node); if(cd.w==='fill'||cd.w==null) node.layoutSizingHorizontal='FILL'; else { node.resize(cd.w,node.height); node.layoutSizingHorizontal='FIXED'; }
      if(node.type==='TEXT'){ node.textAutoResize='HEIGHT'; if(cd.a) node.textAlignHorizontal=cd.a; } else if(cd.a==='RIGHT') node.primaryAxisAlignItems='MAX'; }); };
  const hr=box('H',{name:'en-tête du tableau',gap:16,pad:[14,20],align:'CENTER'}); add(tb,hr,'w'); mk(hr,colsDef.map(c=>c.t),true);
  rows.forEach((cells,i)=>{ sep(tb); const r=box('H',{name:'ligne '+(i+1),gap:16,pad:[14,20],align:'CENTER',fill:(o.sel===i)?'surface/surface-sunken':null}); add(tb,r,'w'); mk(r,cells,false); });
  if(o.foot){ sep(tb); const f=box('H',{name:'pied du tableau',gap:16,pad:[14,20],align:'CENTER'}); add(tb,f,'w'); tx(f,o.foot,'cap','i3'); }
  return tb; }
function note(p,s,o={}){ return tx(p,s,o.st||'cap',o.co||'i3'); }
function banner(p,title,body,o={}){ const b=box('H',{name:'bandeau '+title,gap:12,pad:[16,20],fill:o.fill||'surface/surface-sunken',r:20,align:'MIN'}); add(p,b,'w'); b.appendChild(icon(o.icon||'info',o.ic||'acc')); const t=box('V',{name:'textes',gap:4}); add(b,t,'w'); tx(t,title,'bs','ink'); if(body) tx(t,body,'c','i2'); if(o.btn) b.appendChild(btn(o.btn,'Secondaire','Compact')); return b; }
function kv(p,pairs,o={}){ const c=card(p,{name:o.name||'caractéristiques',gap:0,pad:[4,20],fl:o.fl,title:o.title}); if(o.title){ num(c,'paddingTop',20); num(c.children[0],'paddingBottom',8); } pairs.forEach(([k,v,co],i)=>{ if(i) sep(c); const r=box('H',{name:'paire '+k,gap:12,pad:[12,0],align:'CENTER'}); add(c,r,'w'); tx(r,k,'c','i2'); r.appendChild(T(v,'bs',co||'ink',{al:'RIGHT'})); }); return c; }
function steps(p,labels,on){ const r=box('H',{name:'étapes',gap:8,align:'CENTER'}); add(p,r,'w'); labels.forEach((l,i)=>{ const s=box('H',{name:'étape '+(i+1),gap:8,align:'CENTER'}); add(r,s,'w'); const d=box('H',{name:'numéro',w:28,h:28,r:999,align:'CENTER',justify:'CENTER',fill:i<on?'etat/gain-soft':(i===on?'texte/ink':'surface/surface-sunken')}); d.appendChild(i<on?icon('check','gain',16):T(String(i+1),'figs',i===on?'onink':'i2')); s.appendChild(d); tx(s,l,'cap',i===on?'ink':'i2'); }); return r; }
async function getF(id){ const f=await figma.getNodeByIdAsync(id); if(!f||f.type!=='FRAME') throw new Error('cadre introuvable '+id); return f; }
function clear(f){ for(const c of f.children.slice()) if(['a concevoir','ui/contenu','ui/onglets','ui/barre de navigation','ui/rail de navigation','ui/barre latérale','ui/superposition','ui/feuille','pastille non lues'].includes(c.name)) c.remove(); }
async function setMode(f,modeId){ const col=await figma.variables.getVariableCollectionByIdAsync('VariableCollectionId:2:2'); f.setExplicitVariableModeForCollection(col,modeId); }
function sideActive(sb,label){ for(const e of sb.children.filter(c=>c.name.startsWith('entree '))){ const on=e.name==='entree '+label; e.fills=on?[paint('surface/surface-sunken')]:[]; const lb=e.findOne(n=>n.name==='libelle'); if(lb) fill(lb,on?'ink':'i2'); const ic=e.findOne(n=>n.name==='icone'); if(ic) for(const v of ic.findAll(n=>n.type==='VECTOR')) if(v.strokes.length) v.strokes=[paint(on?'ink':'i2')]; } }
async function web(id,nav){ CARD='teinte/tint-1'; const f=await getF(id); clear(f); await setMode(f,'2:0'); const sb=f.findChild(n=>n.name==='Barre latérale web'); if(sb) sideActive(sb,nav||''); const nt=C.notif.createInstance(); nt.name='pastille non lues'; f.appendChild(nt); nt.x=1332; nt.y=10;
  const c=box('V',{name:'ui/contenu',gap:32,pad:[32,40,40,40]}); f.insertChild(Math.max(0,f.children.indexOf(sb)),c); c.x=248; c.y=72; c.resize(1192,100); c.layoutSizingVertical='HUG'; return {f,c}; }
async function bo(id,nav){ CARD='surface/surface'; const f=await getF(id); clear(f); await setMode(f,'2:1'); fill(f,'surface/bg'); const nv=f.findChild(n=>n.name==='navigation back-office'); if(nv) for(const e of nv.children.filter(x=>x.name.startsWith('entree '))){ const on=e.name==='entree '+nav; if(on){ e.fills=[paint('surface/surface-sunken')]; radius(e,10);} else e.fills=[]; const lb=e.findOne(n=>n.type==='TEXT'); if(lb) fill(lb,on?'ink':'i2'); }
  const c=box('V',{name:'ui/contenu',gap:32,pad:[32,40,40,40]}); f.appendChild(c); c.x=248; c.y=0; c.resize(1192,100); c.layoutSizingVertical='HUG'; return {f,c}; }
async function mob(id,o={}){ CARD='teinte/tint-1'; const f=await getF(id); clear(f); await setMode(f,'2:0'); fill(f,'surface/bg'); const sys=f.findChild(n=>n.type==='INSTANCE'&&n.name.startsWith('Barre système')); const top=sys?Math.round(sys.height):0; const W=Math.round(f.width); const m=W<360?12:(W<600?20:(W<840?24:32)); const ios=sys&&sys.name.includes('iOS'); let x0=0; let y0=top;
  if(o.rail){ const r=inst('rail',{Actif:o.rail}); r.name='ui/rail de navigation'; f.appendChild(r); r.x=0; r.y=top; r.resize(72,f.height-top); x0=72; }
  if(o.side){ const s=C.sidebar.createInstance(); s.name='ui/barre latérale'; f.appendChild(s); s.x=0; s.y=top; s.resize(248,f.height-top); sideActive(s,o.side); x0=248; }
  if(o.navbar){ const nb=inst('nav'); nb.setProperties({'Titre#31:15':o.navbar,'Retour visible#31:16':o.back!==false,'Action visible#31:17':!!o.action}); nb.name='ui/barre de navigation'; f.appendChild(nb); nb.x=x0; nb.y=top; nb.resize(W-x0,nb.height); y0=top+Math.round(nb.height); }
  const c=box('V',{name:'ui/contenu',gap:32,pad:[o.navbar?12:24,m,o.tabs?124:40,m]}); f.appendChild(c); c.x=x0; c.y=y0; c.resize(W-x0,100); c.layoutSizingVertical='HUG';
  if(o.tabs){ const t=inst('onglets',{Actif:o.tabs}); t.name='ui/onglets'; f.appendChild(t); const tm=W<360?12:16; t.resize(W-2*tm,t.height); t.x=tm; }
  for(const k of f.children.slice()) if(k!==c&&(k.name.startsWith('Barre système')||k.name==='Indicateur d\'accueil'||k.name==='ui/barre de navigation')) f.appendChild(k);
  return {f,c,m,ios,W}; }
function label(f,status){ status=status||'À valider'; const sec=f.parent; const nm='ui/etiquette '+f.id; let l=sec.findChild(n=>n.type==='TEXT'&&n.name===nm); if(!l){ l=T(' ','c','acc'); sec.appendChild(l); } l.name=nm; l.characters=f.name.split(' · ')[0]+' · '+status; fill(l,status==='Validée'?'gain':'acc'); l.textAutoResize='WIDTH_AND_HEIGHT'; l.x=f.x; l.y=f.y-32; return l; }
function finish(f,o={}){ const c=f.findChild(n=>n.name==='ui/contenu'); const minH=o.minH||f.height; const need=Math.ceil(Math.max(c.y+c.height,o.minH||0)); const H=Math.max(minH,need); if(Math.abs(H-f.height)>0.5) f.resize(f.width,H);
  for(const k of f.children){ if(k.name==='Barre latérale web'||k.name==='navigation back-office'||k.name==='ui/barre latérale'||k.name==='ui/rail de navigation'){ k.resize(k.width,H-k.y); } if(k.name==='Indicateur d\'accueil') k.y=H-k.height; }
  const t=f.findChild(n=>n.name==='ui/onglets'); if(t){ const ind=f.findChild(n=>n.name==='Indicateur d\'accueil'); t.y=ind?H-ind.height-t.height-4:H-t.height-28; }
  const fx=fixRaw(f); const lb=label(f,o.status); return {fx,id:f.id,h:Math.round(H),cH:Math.round(c.height),label:lb.characters}; }
function fixRaw(root){ let k=0; const walk=n=>{ if(n.type==='INSTANCE') return; for(const prop of ['fills','strokes']){ if(!(prop in n)) continue; const arr=n[prop]; if(!Array.isArray(arr)||!arr.length) continue; let ch=false; const na=arr.map(p=>{ const id=p.boundVariables&&p.boundVariables.color&&p.boundVariables.color.id; if(p.type!=='SOLID'||!id) return p; const v=VID[id]; if(!v) return p; let r; try{ r=v.resolveForConsumer(n).value; }catch(e){ return p; } if(!r||typeof r!=='object'||!('r' in r)) return p; if(Math.abs(p.color.r-r.r)+Math.abs(p.color.g-r.g)+Math.abs(p.color.b-r.b)<0.003) return p; ch=true; const q={type:'SOLID',color:{r:r.r,g:r.g,b:r.b}}; if(p.opacity!=null) q.opacity=p.opacity; if(p.visible===false) q.visible=false; return figma.variables.setBoundVariableForPaint(q,'color',v); }); if(ch){ n[prop]=na; k++; } } if('children' in n) for(const c of n.children) walk(c); }; walk(root); return k; }
function overflow(f){ const out=[]; const c=f.findChild(n=>n.name==='ui/contenu'); if(!c) return out; for(const t of c.findAll(n=>n.type==='TEXT')){ if(t.width<4) out.push('fin:'+t.characters.slice(0,20)); } return out; }
return {fixRaw,V,S,C,CO,CH,ICON,init,paint,fill,stroke,num,radius,box,add,T,tx,icon,sep,inst,variant,btn,badge,chip,chips,tabs,seg,variation,field,setting,stat,legend,toggle,search,mono,row,card,list,sect,head,cols,hrow,kpi,inner,chart,bars,donut,progress,table,note,banner,kv,steps,getF,clear,setMode,web,bo,mob,label,finish,overflow,setCard:v=>{CARD=v;}};`;
