/*track*/(function(){function ev(n,p){try{window.gtag&&gtag("event",n,p)}catch(e){}}
var pg=location.pathname;
function loc(a){var c;if(a.closest(".wafab"))return"burbuja_whatsapp";if(a.closest(".sticky"))return"barra_fija";if(a.closest("nav"))return"menu";if(a.closest("footer"))return"pie";if(a.closest(".final"))return"cierre";if(a.closest(".res"))return"cotizacion";if(a.closest(".ar"))return"armador";if(c=a.closest(".card")){var h=c.querySelector("h3");return"plan: "+(h?h.textContent.trim():"")}if(a.closest(".tile"))return"tarjeta_servicio";if(a.closest(".hero"))return"hero";return"otro"}
document.addEventListener("click",function(e){var sm=e.target.closest&&e.target.closest("summary");if(sm&&sm.parentNode&&!sm.parentNode.open){var d=sm.parentNode;ev("abrir_pregunta",{pregunta:sm.textContent.trim().slice(0,70),pagina:pg})}var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=a.getAttribute("href")||"";
if(h.indexOf("wa.me")>-1||h.indexOf("whatsapp.com")>-1){ev("click_whatsapp",{ubicacion:loc(a),pagina:pg});return}
if(h.indexOf("/diagnostico")===0){ev("click_quiz",{ubicacion:loc(a),pagina:pg});return}
if(a.closest(".tile"))ev("click_servicio",{servicio:h.replace(/^\//,""),pagina:pg})},true);
try{if("IntersectionObserver"in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)return;io.unobserve(x.target);var h=x.target.querySelector("h2");ev("ver_seccion",{seccion:h?h.textContent.trim().slice(0,50):(x.target.classList.contains("hero")?"hero":"otra"),pagina:pg})})},{threshold:.35});
window.addEventListener("load",function(){document.querySelectorAll("main>section,body>section,section").forEach(function(s){io.observe(s)})})}}catch(e){}})();
