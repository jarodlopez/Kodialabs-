/*attr*/(function(){try{var K="kl_attr",q=new URLSearchParams(location.search),n=Date.now(),o=null;try{o=JSON.parse(localStorage.getItem(K))}catch(e){}
var u={};["utm_source","utm_medium","utm_campaign","utm_content","utm_term"].forEach(function(k){var v=q.get(k);if(v)u[k]=v.slice(0,80)});
var h="";try{h=document.referrer?new URL(document.referrer).hostname:""}catch(e){}if(h===location.hostname)h="";
if(Object.keys(u).length){u.ref=h;u.entrada=location.pathname;u.t=n;localStorage.setItem(K,JSON.stringify(u))}
else if(!o||n-o.t>2592e6){localStorage.setItem(K,JSON.stringify({ref:h,entrada:location.pathname,t:n}))}}catch(e){}})();
