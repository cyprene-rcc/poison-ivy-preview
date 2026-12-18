// Try-on shortlist, shared by every page. Saved on this device (localStorage).
// Keys: "g<id>" for the runway gowns in gowns.js, "c<id>" for the full collection in catalogue.js.
window.SL=(()=>{
const KEY="pi-try",$=s=>document.querySelector(s),esc=PI.esc;
const read=()=>{try{const v=JSON.parse(localStorage.getItem(KEY));return Array.isArray(v)?v:[]}catch(e){return[]}};
let L=read();const subs=[];
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(L))}catch(e){}subs.forEach(f=>f(L));paint()};
const has=k=>L.some(x=>x.k===k);
const home=/(^|\/)(index\.html)?$/.test(location.pathname)?"":"index.html";
function make(k){
 if(k[0]==="g"){const g=PI.G.find(x=>"g"+x.id===k);return g&&{k,n:g.name,img:g.cut,cut:1}}
 const c=(window.CAT||[]).find(x=>"c"+x.id===k);return c&&{k,n:c.n,img:`img/c/${c.id}.webp`}}
function loadCat(){return window.CAT?Promise.resolve():new Promise(r=>{const s=document.createElement("script");s.src="catalogue.js";s.onload=s.onerror=r;document.head.appendChild(s)})}
async function resolve(keys){if(keys.some(k=>k[0]==="c"))await loadCat();return keys.map(make).filter(Boolean)}
function toggle(k){if(has(k)){L=L.filter(x=>x.k!==k);store();say("Removed from your shortlist")}else{const it=make(k);if(!it)return;L=[it,...L].slice(0,30);store();say("Saved to your shortlist",1)}}
function remove(k){L=L.filter(x=>x.k!==k);store()}
/* ui */
const css=`.sv{min-height:44px;padding:0 18px;border-radius:999px;border:1px solid currentColor;background:transparent;color:inherit;font:500 14px var(--sans);display:inline-flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;transition:background .25s,color .25s,border-color .25s}
.sv:before{content:"";width:8px;height:8px;border-radius:50%;border:1px solid currentColor;transition:background .25s}
.sv[aria-pressed=true]:before{background:currentColor}
.sv.pill{position:absolute;top:10px;right:10px;z-index:2;min-height:36px;padding:0 12px;font-size:12px;border-color:transparent;background:rgba(255,255,255,.92);color:#141111}
.sv.pill[aria-pressed=true]{background:#141111;color:#fff}
.slb{min-height:44px;min-width:44px;justify-content:center;display:inline-flex;align-items:center;gap:8px;background:none;border:0;padding:0;font:inherit;font-size:13px;color:var(--ink);cursor:pointer}
.slb b{min-width:22px;height:22px;padding:0 6px;border-radius:999px;background:var(--rose);color:#141111;font-size:12px;font-weight:600;display:inline-grid;place-items:center}
.slb b:empty{display:none}
.sld{border:0;padding:0;margin:0 0 0 auto;height:100dvh;max-height:100dvh;width:min(440px,100vw);background:#fff;color:#141111;display:none;flex-direction:column}
.sld[open]{display:flex}
.sld::backdrop{background:rgba(24,16,16,.45)}
.sld header{display:flex;justify-content:space-between;align-items:center;padding:22px 24px;border-bottom:1px solid var(--line)}
.sld h2{font:300 34px/1 var(--serif);margin:0}
.sld .x{width:44px;height:44px;border-radius:50%;border:0;background:var(--blush);font-size:20px;cursor:pointer}
.sld ul{list-style:none;margin:0;padding:8px 24px;overflow:auto;flex:1}
.sld li{display:grid;grid-template-columns:64px 1fr auto;gap:14px;align-items:center;padding:10px 0;border-bottom:1px solid var(--line)}
.sld li img{width:64px;height:86px;object-fit:cover;object-position:50% 15%;border-radius:10px;background:var(--blush)}
.sld li img.ct{object-fit:contain;object-position:50% 100%}
.sld li b{font:400 21px/1.15 var(--serif)}
.sld li button{min-height:44px;padding:0 6px;background:none;border:0;font-size:13px;text-decoration:underline;text-underline-offset:4px;color:var(--mute,#5e5556);cursor:pointer}
.sld .em{padding:40px 24px;color:var(--mute,#5e5556)}
.sld .em b{display:block;font:italic 300 28px/1.2 var(--serif);color:#141111;margin-bottom:8px}
.sld footer{padding:18px 24px 22px;border-top:1px solid var(--line);display:grid;gap:10px;background:#fff;color:#141111;font-size:inherit}
.sld footer .btn{width:100%;color:#fff}
.sld footer p{font-size:12px;color:var(--mute,#5e5556);margin:0;text-align:center}
.slt{position:fixed;left:50%;bottom:24px;z-index:60;transform:translate(-50%,20px);opacity:0;pointer-events:none;background:#141111;color:#fff;border-radius:999px;padding:6px 6px 6px 20px;display:flex;align-items:center;gap:12px;font-size:14px;white-space:nowrap;box-shadow:0 10px 30px rgba(40,20,20,.25);transition:opacity .3s,transform .3s}
.slt.on{opacity:1;transform:translate(-50%,0);pointer-events:auto}
.slt button{min-height:40px;padding:0 16px;border-radius:999px;border:0;background:var(--rose);color:#141111;font:500 13px var(--sans);cursor:pointer}
@media(max-width:860px){.slb span{display:none}.slb.z{display:none}.slt{bottom:calc(92px + env(safe-area-inset-bottom))}}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
const dlg=document.createElement("dialog");dlg.className="sld";dlg.setAttribute("aria-labelledby","slh");document.body.appendChild(dlg);
const toast=document.createElement("div");toast.className="slt";toast.setAttribute("role","status");document.body.appendChild(toast);
let tt;function say(m,view){toast.innerHTML=`<span>${esc(m)}</span>${view?'<button type="button" data-slopen>View list</button>':'<span></span>'}`;toast.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove("on"),3200)}
function shareUrl(){const u=new URL(home||"index.html",location.href);u.search="";u.hash="";u.searchParams.set("shortlist",L.map(x=>x.k).join(","));return u.href}
function draw(){dlg.innerHTML=`<header><h2 id="slh">Your shortlist</h2><button class="x" type="button" data-slclose aria-label="Close">×</button></header>`+
 (L.length?`<ul>${L.map(x=>`<li><img class="${x.cut?"ct":""}" src="${esc(x.img)}" alt=""><b>${esc(x.n)}</b><button type="button" data-slrm="${esc(x.k)}" aria-label="Remove ${esc(x.n)}">Remove</button></li>`).join("")}</ul>
 <footer><a class="btn" href="${home}?try=${encodeURIComponent(L.slice(0,3).map(x=>x.k).join(","))}#fitting"><span>Book a fitting to try ${L.length>1?(L.length>3?"your first three":"these"):"it"}</span></a><button class="sv" type="button" data-slshare>Share this list</button><p>Saved on this device. Share it with whoever's coming to the fitting.</p></footer>`
 :`<div class="em"><b>Nothing saved yet</b>Tap Save on any gown and it waits here, ready for your fitting.</div>`)}
function open(){draw();dlg.showModal()}
function paint(){document.querySelectorAll("[data-save]").forEach(b=>{const on=has(b.dataset.save);b.setAttribute("aria-pressed",on);if(!b.dataset.keep)b.lastChild.textContent=on?"Saved":"Save"});
 document.querySelectorAll(".slb b,[data-slcount]").forEach(e=>e.textContent=L.length||"");document.querySelectorAll(".slb").forEach(e=>{e.classList.toggle("z",!L.length);e.setAttribute("aria-label",`Shortlist, ${L.length} saved`)});if(dlg.open)draw()}
// nav button + menu item
const r=$("nav .r"),bk=r&&r.querySelector(".btn");
if(r){const b=document.createElement("button");b.type="button";b.className="slb";b.setAttribute("data-slopen","");b.innerHTML='<span>Shortlist</span><b aria-label="gowns saved"></b>';r.insertBefore(b,bk)}
const mn=$("#mnav");if(mn){const a=document.createElement("a");a.href="#";a.setAttribute("data-slopen","");a.innerHTML='Shortlist <small data-slcount style="font:500 14px var(--sans);color:var(--deep);margin-left:8px"></small>';mn.insertBefore(a,mn.querySelector(".btn"))}
document.addEventListener("click",async e=>{const t=e.target.closest("[data-save],[data-slopen],[data-slclose],[data-slrm],[data-slshare]");if(!t)return;
 if(t.dataset.save!==undefined){e.preventDefault();e.stopPropagation();if(t.dataset.save[0]==="c")await loadCat();toggle(t.dataset.save);return}
 if(t.hasAttribute("data-slopen")){e.preventDefault();toast.classList.remove("on");if($("#mnav")&&!$("#mnav").hidden)$("#mb")?.click();open();return}
 if(t.hasAttribute("data-slclose")){dlg.close();return}
 if(t.dataset.slrm){remove(t.dataset.slrm);return}
 if(t.hasAttribute("data-slshare")){const u=shareUrl();if(navigator.share){try{await navigator.share({title:"My Poison Ivy shortlist",url:u})}catch(_){}}else{try{await navigator.clipboard.writeText(u);t.lastChild.textContent="Link copied"}catch(_){prompt("Copy this link",u)}}}
},true);
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
// a shared list arrives as ?shortlist=g7,c123
const q=new URLSearchParams(location.search).get("shortlist");
if(q){resolve(q.split(",").slice(0,30)).then(items=>{let n=0;items.reverse().forEach(it=>{if(!has(it.k)){L.unshift(it);n++}});if(n)store();open()})}
paint();
return{get:()=>L.slice(),has,toggle,paint,resolve,on:f=>subs.push(f),open};
})();
