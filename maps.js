// ************************** js/maps.js **************************/
/* maps.js - very small demo to emulate a maps widget; copy into /js/maps.js */
(function(){
  function initMapPlaceholder(){
    const map = document.getElementById('map');
    if(!map) return;
    map.style.minHeight='240px';map.style.background='#eef2ff';map.innerHTML='<div style="padding:24px;text-align:center;color:var(--muted)">Map placeholder — integrate Google Maps or Leaflet in real project</div>';
  }
  document.addEventListener('DOMContentLoaded', initMapPlaceholder);
})();