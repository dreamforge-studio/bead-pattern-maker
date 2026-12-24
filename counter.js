/* Real visit counter (Abacus public counter API). Counts from 2026-12-24, the day it was installed.
   One count per browser session; label says visits, not unique people. */
(function(){
  var el=document.getElementById('visitCount'); if(!el) return;
  if(location.hostname!=='dreamforgestudio.xyz'){ el.textContent='—'; return; }
  var base='https://abacus.jasoncameron.dev';
  var counted=false;
  try{ counted=sessionStorage.getItem('df-counted')==='1'; }catch(e){}
  var url=base+(counted?'/get/':'/hit/')+'dreamforgestudio-xyz/site-visits';
  fetch(url).then(function(r){return r.json();}).then(function(d){
    if(d&&typeof d.value==='number'){
      el.textContent=d.value.toLocaleString();
      try{sessionStorage.setItem('df-counted','1');}catch(e){}
    } else { el.textContent='—'; }
  }).catch(function(){ el.textContent='—'; });
})();
