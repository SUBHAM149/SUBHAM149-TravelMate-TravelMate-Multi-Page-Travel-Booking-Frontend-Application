/************************** js/app.js **************************/
(function(){
  // Helpers
  function $(s, ctx){ return (ctx||document).querySelector(s); }
  function $all(s, ctx){ return Array.from((ctx||document).querySelectorAll(s)); }

  /* ================= SAMPLE DATA ================= */
  const sampleTrips = [];
  for(let i=1;i<=24;i++){
    sampleTrips.push({
      id: i,
      title: `Amazing Trip ${i}`,
      region: i % 2 ? 'asia' : 'europe',
      days: 3 + (i % 7),
      price: 9999 + i * 250
    });
  }

  /* ================= CARD CREATOR ================= */
  function createCard(trip){
    const div = document.createElement('div');
    div.className = 'card listing-card';

    div.innerHTML = `
      <img 
        src="https://picsum.photos/400/250?random=${trip.id}" 
        alt="${trip.title}"
      >
      <div class="meta">
        <h4>${trip.title}</h4>
        <div class="u-muted">${trip.days} days • ${trip.region}</div>
        <div style="margin-top:8px;font-weight:700">₹${trip.price}</div>
        <div style="margin-top:8px">
          <a class="btn" href="tour.html?id=${trip.id}">View</a>
        </div>
      </div>
    `;
    return div;
  }

  /* ================= HOME PAGE ================= */
  function loadHome(){
    const grid = $('#featured-grid');
    if(!grid) return;
    sampleTrips.slice(0,12).forEach(trip => {
      grid.appendChild(createCard(trip));
    });
  }

  /* ================= DESTINATIONS ================= */
  function loadDestinations(){
    const list = $('#dest-list');
    if(!list) return;

    for(let i=1;i<=30;i++){
      const card = document.createElement('div');
      card.className = 'card listing-card';

      card.innerHTML = `
        <img 
          src="https://picsum.photos/400/250?random=${100+i}" 
          alt="Destination ${i}"
        >
        <div class="meta">
          <h4>Destination ${i}</h4>
          <div class="u-muted">
            Sample description for destination ${i}.
          </div>
          <div style="margin-top:8px">
            <a class="btn" href="tour.html?id=${i}">See Tours</a>
          </div>
        </div>
      `;
      list.appendChild(card);
    }
  }

  /* ================= FORMS ================= */
  function bindForms(){
    const bookingForm = $('#booking-form');
    if(bookingForm){
      bookingForm.addEventListener('submit', function(e){
        e.preventDefault();
        const data = new FormData(bookingForm);
        const out = Object.fromEntries(data.entries());
        const result = $('#booking-result');
        result.style.display = 'block';
        result.innerText =
          `Thanks ${out.name || 'Guest'}! Your booking is confirmed (demo).`;
      });
    }

    const contactForm = $('#contact-form');
    if(contactForm){
      contactForm.addEventListener('submit', function(e){
        e.preventDefault();
        alert('Message sent successfully (demo only)');
      });
    }
  }

  /* ================= PAGINATION ================= */
  function bindPagination(){
    const prev = $('#prev');
    const next = $('#next');
    const info = $('#page-info');
    if(!prev || !next || !info) return;

    let page = 1;
    prev.onclick = () => {
      if(page > 1) page--;
      info.innerText = 'Page ' + page;
    };
    next.onclick = () => {
      page++;
      info.innerText = 'Page ' + page;
    };
  }

  /* ================= GALLERY ================= */
  function loadGallery(){
    const g = $('#gallery-grid');
    if(!g) return;

    for(let i=1;i<=40;i++){
      const d = document.createElement('div');
      d.className = 'photo card';
      d.innerHTML = `
        <img 
          src="https://picsum.photos/500/400?random=${200+i}" 
          alt="Gallery Image ${i}"
        >
      `;
      g.appendChild(d);
    }
  }

  /* ================= PROFILE ================= */
  function loadProfile(){
    const b = $('#user-bookings');
    if(!b) return;

    for(let i=1;i<=5;i++){
      const div = document.createElement('div');
      div.className = 'card';
      div.style.marginBottom = '8px';
      div.innerHTML = `
        Booked Trip ${i} — <strong>₹${4999 + i*1200}</strong>
      `;
      b.appendChild(div);
    }
  }

  /* ================= BLOG ================= */
  function loadPosts(){
    const p = $('#posts');
    if(!p) return;

    for(let i=1;i<=12;i++){
      const div = document.createElement('div');
      div.className = 'card';
      div.innerHTML = `
        <h3>How to travel smart — Part ${i}</h3>
        <p class="u-muted">
          Short travel tips and experiences for part ${i}.
        </p>
      `;
      p.appendChild(div);
    }
  }

  /* ================= ADMIN ================= */
  function loadAdmin(){
    const sBook = $('#stat-bookings');
    const sTours = $('#stat-tours');
    const sRevenue = $('#stat-revenue');

    if(sBook) sBook.innerText = 152;
    if(sTours) sTours.innerText = 24;
    if(sRevenue)
      sRevenue.innerText = '₹' + (152 * 12500).toLocaleString();
  }

  /* ================= AUTO RUN ================= */
  document.addEventListener('DOMContentLoaded', () => {
    loadHome();
    loadDestinations();
    bindForms();
    bindPagination();
    loadGallery();
    loadProfile();
    loadPosts();
    loadAdmin();
  });

})();
