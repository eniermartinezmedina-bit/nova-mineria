const BOT="NovaMineriaBot",APP="nova",SOPORTE="",REPO="eniermartinezmedina-bit/nova-mineria";
const FN="https://jxjjkakzfhuemupofxtp.supabase.co/functions/v1/telegram-auth";
const tg=window.Telegram&&Telegram.WebApp,$=id=>document.getElementById(id);
const esc=t=>String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const num=n=>Number(n||0).toLocaleString("es"),fecha=s=>new Date(s).toLocaleDateString("es",{day:"numeric",month:"short"});
const vacio=t=>'<div class="card"><p class="muted">'+t+'</p></div>';
const pill=(c,t)=>'<span class="pl '+c+'">'+t+'</span>';
const card=(h,r,p,x)=>'<div class="card"><div class="row"><h3>'+h+'</h3>'+r+'</div><p class="muted">'+p+'</p>'+(x||"")+'</div>';
const EST={disponible:["disp","Disponible"],pendiente:["ver","En verificación"],verificada:["ok","Completada"],rechazada:["no","Rechazada"]};
let D={saldo:0,referidos:{total:0,activos:0},posicion:null,puntos_semana:0,ranking:[],misiones:[],movimientos:[],proyectos:[],recompensas:[]},uid=0;
if(tg){tg.ready();tg.expand();try{tg.setHeaderColor("#0b0905");tg.setBackgroundColor("#0b0905")}catch(e){}}
const tu=tg&&tg.initDataUnsafe&&tg.initDataUnsafe.user;

(async()=>{let n=sessionStorage.getItem("nm_img");
if(!n){try{const j=await(await fetch("https://api.github.com/repos/"+REPO+"/contents/")).json();
const f=(Array.isArray(j)?j:[]).filter(x=>/\.(png|jpe?g|webp)$/i.test(x.name)).sort((a,b)=>b.size-a.size)[0];
if(f){n=f.name;sessionStorage.setItem("nm_img",n)}}catch(e){}}
if(n)document.documentElement.style.setProperty("--img",'url("'+encodeURI(n)+'")')})();

function usuario(u){const n=[u.first_name,u.last_name].filter(Boolean).join(" ")||"Minero";
$("av").textContent=n.charAt(0).toUpperCase();$("pn").textContent=n;$("pu").textContent=u.username?"@"+u.username:"";$("pi").textContent="ID: "+u.id}
function enlace(){return !uid?"":APP?"https://t.me/"+BOT+"/"+APP+"?startapp=ref_"+uid:"https://t.me/"+BOT+"?start=ref_"+uid}
function dibujar(){const d=D;$("saldo").textContent=num(d.saldo);
$("proy").innerHTML=d.proyectos.length?d.proyectos.map(p=>card(esc(p.nombre),pill(p.url?"ok":"soon",p.url?"Activo":"Próximamente"),esc(p.descripcion),p.url?'<p style="margin-top:8px"><a href="'+esc(p.url)+'" style="color:var(--g)" target="_blank" rel="noopener">Visitar</a></p>':"")).join(""):vacio("Pronto verás aquí los proyectos del ecosistema.");
$("mis").innerHTML=d.misiones.length?d.misiones.map(m=>{const e=EST[m.estado]||EST.disponible;return card(esc(m.titulo),'<span class="pts">+'+num(m.puntos)+'</span>',esc(m.descripcion),'<div style="margin-top:8px">'+pill(e[0],e[1])+'</div><details><summary>Ver instrucciones</summary><p><b>Instrucciones:</b> '+esc(m.instrucciones||"—")+'</p><p><b>Condiciones:</b> '+esc(m.condiciones||"—")+'</p><p><b>Verificación:</b> '+esc(m.verificacion)+'</p></details>')}).join(""):vacio("Aún no hay misiones activas. Vuelve pronto: se publican nuevas actividades cada semana.");
const l=enlace();$("rl").textContent=l||"Abre la app desde Telegram para ver tu enlace.";$("rn").textContent=l?"Quien entre con tu enlace quedará registrado como tu invitado.":"";
$("rstats").innerHTML='<div class="card"><b>'+num(d.referidos.total)+'</b><span>Invitados</span></div><div class="card"><b>'+num(d.referidos.activos)+'</b><span>Activos</span></div><div class="card"><b>'+num(d.puntos_semana)+'</b><span>Puntos esta semana</span></div>';
$("rk").innerHTML=d.ranking.length?d.ranking.map(r=>'<div class="rk'+(r.pos<=3?' top':'')+(r.yo?' yo':'')+'"><span class="pos">'+r.pos+'</span><span class="nm">@'+esc(r.username)+(r.yo?' (tú)':'')+'</span><span class="pts">'+num(r.puntos)+'</span></div>').join(""):'<p class="muted">Aún no hay actividad esta semana.</p>';
$("rkp").textContent=d.posicion?"Tu posición: #"+d.posicion+" con "+num(d.puntos_semana)+" puntos esta semana.":"Aún no tienes puntos esta semana.";
$("rec").innerHTML=d.recompensas.length?d.recompensas.map(r=>{const s=(r.estado==="activa"&&!r.fondos)?"proxima":r.estado;return card(esc(r.titulo),s==="activa"?pill("ok","Activa"):s==="finalizada"?pill("soon","Finalizada"):pill("disp","Próximamente"),esc(r.descripcion),r.condiciones?'<details><summary>Condiciones</summary><p>'+esc(r.condiciones)+'</p></details>':"")}).join(""):vacio("Pronto anunciaremos las primeras campañas y premios.");
$("pb").style.width=Math.max(0,Math.min(100,(d.saldo%1000)/10))+"%";$("pl").textContent="Nivel "+(Math.floor(d.saldo/1000)+1)+" · "+num(d.saldo%1000)+" / 1.000 puntos para el siguiente";
$("hist").innerHTML=d.movimientos.length?d.movimientos.map(h=>'<div class="rk"><span class="nm">'+esc(h.motivo)+'<br><span class="muted">'+fecha(h.creado)+'</span></span><span class="pts'+(h.puntos<0?' neg':'')+'">'+(h.puntos>0?"+":"")+num(h.puntos)+'</span></div>').join(""):'<p class="muted">Todavía no tienes movimientos.</p>';
$("sp").innerHTML='<h3>¿Necesitas ayuda?</h3>'+(SOPORTE?'<p class="muted" style="margin-bottom:12px">Escríbenos y te respondemos lo antes posible.</p><a class="btn" style="display:inline-block;text-decoration:none" href="https://t.me/'+esc(SOPORTE)+'" target="_blank" rel="noopener">Abrir chat de soporte</a>':'<p class="muted">Pronto agregaremos aquí el contacto de soporte.</p>')}
async function cargar(){$("err").hidden=true;try{
const r=await fetch(FN,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({initData:tg.initData})});
const j=await r.json().catch(()=>({}));
if(r.status===403&&j.error==="sin_username"){$("gate").classList.add("on");return}
if(!r.ok)throw new Error(j.error||("HTTP "+r.status));D=j;uid=j.usuario.id;dibujar()}
catch(e){$("errt").textContent="No pudimos conectar con el servidor ("+e.message+").";$("err").hidden=false}}
function toast(t){const e=$("toast");e.textContent=t;e.classList.add("on");setTimeout(()=>e.classList.remove("on"),1800)}
async function copiar(){const l=enlace();if(!l)return toast("Aún no hay enlace");
try{await navigator.clipboard.writeText(l);toast("Enlace copiado ✓")}
catch(e){const t=document.createElement("textarea");t.value=l;document.body.appendChild(t);t.select();
try{document.execCommand("copy");toast("Enlace copiado ✓")}catch(x){toast("Mantén presionado el enlace para copiarlo")}t.remove()}}
function ir(s){document.querySelectorAll("section").forEach(x=>x.hidden=x.id!=="s-"+s);
document.querySelectorAll("nav button").forEach(b=>b.dataset.n===s?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current"));
$("vb").classList.toggle("on",s!=="inicio");
if(tg&&tg.BackButton)s==="inicio"?tg.BackButton.hide():tg.BackButton.show();scrollTo({top:0})}
document.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b)ir(b.dataset.go)});
$("vb").addEventListener("click",()=>ir("inicio"));
if(tg&&tg.BackButton)tg.BackButton.onClick(()=>ir("inicio"));
$("mk").addEventListener("click",()=>{ir("referidos");copiar()});$("cp").addEventListener("click",copiar);$("retry").addEventListener("click",cargar);
$("sh").addEventListener("click",()=>{const l=enlace();if(!l)return toast("Aún no hay enlace");
const u="https://t.me/share/url?url="+encodeURIComponent(l)+"&text="+encodeURIComponent("Únete a Nova Minería");
if(tg&&tg.openTelegramLink)tg.openTelegramLink(u);else open(u,"_blank")});
dibujar();
if(!tu){$("prev").hidden=false;usuario({id:0,first_name:"Vista previa"})}
else if(!tu.username)$("gate").classList.add("on");
else{usuario(tu);uid=tu.id;dibujar();cargar()}s
function ranking(){
const a=D.ranking||[],s=i=>a[i]||null;
const av=(r,c)=>'<div class="pa '+c+'">'+(r?esc(r.username.charAt(0).toUpperCase()):"?")+'</div>';
const nm=r=>r?'@'+esc(r.username)+(r.yo?' (tú)':''):'Lugar disponible';
const pt=r=>r?num(r.puntos):'0';
const col=(i,c,m)=>{const r=s(i);return '<div class="pc '+c+(r&&r.yo?' yo':'')+'"><div class="pm">'+m+'</div>'+av(r,c)+'<b class="pn">'+nm(r)+'</b><span class="pp">'+pt(r)+' pts</span><div class="pb2"><span>'+(i+1)+'</span></div></div>'};
let h='<div class="podio">'+col(1,"p2","🥈")+col(0,"p1","👑")+col(2,"p3","🥉")+'</div>';
for(let i=3;i<10;i++){const r=s(i);h+='<div class="rk'+(r&&r.yo?' yo':'')+(r?'':' vac')+'"><span class="pos">'+(i+1)+'</span><span class="pa sm">'+(r?esc(r.username.charAt(0).toUpperCase()):'·')+'</span><span class="nm">'+nm(r)+'</span><span class="pts">'+pt(r)+'</span></div>'}
$("rk").innerHTML=h;$("rk").classList.add("rk10")}
(function(){const o=dibujar;dibujar=function(){o();ranking()};ranking()})(); 
function misiones3(){
const l=D.misiones||[];if(!l.length)return;
$("mis").innerHTML=l.map(m=>{const e=EST[m.estado]||EST.disponible;
const u=m.url?m.url+(m.url.indexOf("?")>-1?"&":"?")+"tg="+uid+"&m="+m.id:"";
const b=m.estado!=="verificada"&&u?'<a class="btn" style="display:inline-block;text-decoration:none;margin-top:10px" href="'+esc(u)+'" target="_blank" rel="noopener">Completar en la página de recarga</a>':"";
const v=m.repetible&&m.veces?'<span class="pl ok" style="margin-left:6px">Completada '+m.veces+(m.veces===1?" vez":" veces")+'</span>':"";
const p=m.repetible?"+"+num(m.puntos)+" por recarga":"+"+num(m.puntos);
return card(esc(m.titulo),'<span class="pts">'+p+'</span>',esc(m.descripcion),'<div style="margin-top:8px">'+pill(e[0],e[1])+v+'</div>'+b+'<details><summary>Ver instrucciones</summary><p><b>Instrucciones:</b> '+esc(m.instrucciones||"—")+'</p><p><b>Condiciones:</b> '+esc(m.condiciones||"—")+'</p></details>')}).join("")}
(function(){const o=dibujar;dibujar=function(){o();misiones3()}})();
