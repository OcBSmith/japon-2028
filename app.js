    const esriGray = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 16,
      attribution: 'Esri, DeLorme, NAVTEQ'
    });
    const esriTopo = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 19,
      attribution: 'Esri & OpenStreetMap contributors'
    });
    const esriSatellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 19,
      attribution: 'Esri World Imagery'
    });

    const map = L.map('map', {
      center: [34.7, 135.0],
      zoom: 6,
      layers: [esriTopo],
      zoomControl: true
    });

    L.control.layers({
      "🌙 Mapa oscuro (Esri)": esriGray,
      "🗺️ Mapa claro (Esri)": esriTopo,
      "🛰️ Vista Satélite (Esri)": esriSatellite
    }, null, { position: 'topright' }).addTo(map);

    const markersMap = {};
    const cardsMap = {};
    const markerLayerGroup = L.layerGroup().addTo(map);
    const routeLayerGroup = L.layerGroup().addTo(map);
    const routeArrowLayerGroup = L.layerGroup().addTo(map);

    // ---------------------------------------------------------------
    // DATOS GENERALES DEL VIAJE
    // Para mover todo el viaje basta con cambiar TRIP_START.
    // ---------------------------------------------------------------
    const TRIP_START = '2028-08-01'; // día 1: vuelo de ida (fecha orientativa)
    const TRIP_DAYS = 24;            // vuelos internacionales incluidos

    // `n` es el número de día dentro del viaje (1 = vuelo de ida)
    const tripStructure = {
      tokio: { name: 'Tokio', icon: '🗼', nights: 5, color: '#e0484f', days: [
        { id: 'tokio1', n: 2, title: 'Llegada', color: '#e0484f', text: 'Llegada a Tokio y primera cena tranquila. Base en el hotel OMO5 Tokyo Otsuka.' },
        { id: 'tokio2', n: 3, title: 'Kichijoji, Nakano y Koenji', color: '#0ea5e9', text: 'El oeste de Tokio por la línea Chuo: parque Inokashira, coleccionismo en Nakano Broadway y tarde-noche vintage en Koenji.' },
        { id: 'tokio3', n: 4, title: 'Gotokuji, Shimokitazawa y Nakameguro', color: '#10b981', text: 'Gatos de la suerte, ropa de segunda mano, la librería de Daikanyama y cena junto al canal.' },
        { id: 'tokio4', n: 5, title: 'Yanaka Ginza, Jimbocho y Kagurazaka', color: '#d97706', text: 'El Tokio antiguo: Yanaka con calma, santuario Nezu, librerías de viejo y cena en los callejones de Kagurazaka.' },
        { id: 'tokio5', n: 6, title: 'Kiyosumi y Kuramae', color: '#8b5cf6', text: 'Jardín y café junto a los canales y tarde tranquila de papelería y artesanos en Kuramae.' }
      ] },
      gotemba: { name: 'Gotemba', icon: '🗻', nights: 1, color: '#4f6fa8', days: [
        { id: 'gotemba1', n: 7, title: 'Fuji, outlet y onsen', color: '#4f6fa8', text: 'Tren directo desde Shinjuku (a 12 min en Yamanote desde Otsuka), tarde en los Gotemba Premium Outlets y noche con onsen a los pies del Fuji.' }
      ] },
      nagoya: { name: 'Nagoya', icon: '🏯', nights: 3, color: '#b7791f', days: [
        { id: 'nagoya1', n: 8, title: 'Osu y Sakae', color: '#b7791f', text: 'Viaje desde Gotemba y primera tarde en las galerías de Osu.' },
        { id: 'nagoya2', n: 9, title: 'Parque Ghibli', color: '#3f8f5b', text: 'Día completo en el parque Ghibli. Entradas solo por adelantado.' },
        { id: 'nagoya3', n: 10, title: 'Castillo, Atsuta y museo del tren', color: '#c2553f', text: 'Palacio Honmaru, santuario Atsuta con anguila para comer y museo del tren bala.' }
      ] },
      takamatsu: { name: 'Takamatsu', icon: '🎨', nights: 3, color: '#c99700', days: [
        { id: 'setouchi1', n: 11, title: 'Jardín Ritsurin y udon', color: '#4a9d91', text: 'Viaje desde Nagoya cruzando el mar interior, jardín Ritsurin y cena de udon en el puerto.' },
        { id: 'setouchi2', n: 12, title: 'Naoshima', color: '#d33a2c', text: 'Día completo en la isla del arte: Honmura, museo Chichu y las calabazas de Kusama. Nunca en lunes: cierran los museos.' },
        { id: 'setouchi3', n: 13, title: 'Teshima o día libre', color: '#4788c7', text: 'Día flexible: una segunda isla de arte, Shikoku Mura si hace mal tiempo, o descanso.' }
      ] },
      hiroshima: { name: 'Hiroshima', icon: '⛩️', nights: 3, color: '#d84315', days: [
        { id: 'hiroshima1', n: 14, title: 'Paz, Hondori y okonomiyaki', color: '#d84315', text: 'Cúpula, Parque y Museo de la Paz, Torre Orizuru y ruta friki por Hondori.' },
        { id: 'hiroshima2', n: 15, title: 'Miyajima', color: '#ea580c', text: 'Santuario flotante, ciervos, comida callejera, templo Daisho-in y teleférico al monte Misen.' },
        { id: 'hiroshima3', n: 16, title: 'Castillo, Shukkei-en y Ekinishi', color: '#f59e0b', text: 'Castillo por fuera, jardín Shukkei-en, fideos picantes, Don Quijote y tabernas de Ekinishi.' }
      ] },
      fukuoka: { name: 'Fukuoka', icon: '🏙️', nights: 6, color: '#0f766e', days: [
        { id: 'fukuoka1', n: 17, title: 'Llegada y yatai', color: '#f43f5e', text: 'Llegada desde Hiroshima, galería Kawabata, santuario Kushida y cena en los yatai de Nakasu.' },
        { id: 'fukuoka2', n: 18, title: 'Parques y bahía', color: '#0ea5e9', text: 'Ruinas del castillo, parque Ōhori, Torre de Fukuoka, BOSS E·ZO y atardecer en Momochi.' },
        { id: 'fukuoka3', n: 19, title: 'Gundam, Canal City y Mandarake', color: '#14b8a6', text: 'Gran Buda de Tōchō-ji, Ramen Stadium, Gundam a escala real y tiendas de Tenjin y Daimyo.' },
        { id: 'beppu', n: 20, title: 'Excursión a Beppu', color: '#b65c60', text: 'Unas 2 horas de tren por trayecto. Los Infiernos de Kannawa, comida al vapor volcánico y onsen.' },
        { id: 'nagasaki', n: 21, title: 'Excursión a Nagasaki', color: '#0284c7', text: 'Unos 90 minutos por trayecto. Parque de la Paz, barrio chino, Dejima y Glover Garden, con el monte Inasa si da tiempo.' },
        { id: 'fukuoka4', n: 22, title: 'Dazaifu y Yanagawa', color: '#f59e0b', text: 'Santuario Dazaifu, museo opcional y paseo en barca por los canales de Yanagawa.' },
        { id: 'salida', n: 23, title: 'Vuelo de vuelta', color: '#8b5cf6', text: 'Día de salida. El templo Nanzōin solo encaja si el vuelo es por la tarde o noche. Llegada a casa el día 24.' }
      ] }
    };

    // Traslados entre bases, visibles en "Todo el viaje"
    const baseTransfers = [
      { from: [35.6908, 139.7003], to: [35.3005, 138.9343], type: 'rail', duration: 'Tokio → Gotemba, alrededor de 1 h 40 en tren directo' },
      { from: [35.3005, 138.9343], to: [35.1708, 136.8816], type: 'rail', duration: 'Gotemba → Nagoya, vía Numazu y Mishima' },
      { from: [35.1708, 136.8816], to: [34.6664, 133.9186], type: 'rail', duration: 'Nagoya → Okayama, shinkansen' },
      { from: [34.6664, 133.9186], to: [34.3508, 134.0465], type: 'rail', duration: 'Okayama → Takamatsu, tren Marine Liner' },
      { from: [34.6664, 133.9186], to: [34.3976, 132.4753], type: 'rail', duration: 'Okayama → Hiroshima, shinkansen' },
      { from: [34.3976, 132.4753], to: [33.5897, 130.4207], type: 'rail', duration: 'Hiroshima → Hakata, shinkansen' }
    ];

    const dayIndex = {};
    Object.entries(tripStructure).forEach(([base, b]) => b.days.forEach(d => { dayIndex[d.id] = { ...d, base }; }));

    function dayDate(n) {
      const d = new Date(TRIP_START + 'T12:00:00Z');
      d.setUTCDate(d.getUTCDate() + n - 1);
      return d.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' });
    }
    places.forEach(p => {
      const d = dayIndex[p.day];
      p.color = d.color;
      p.dayLabel = `Día ${d.n} · ${dayDate(d.n)}`;
    });

    function getStopCode(place) {
      return place.type === 'start' ? 'S' : place.id.split('-')[1];
    }

    function createCustomLabelIcon(place) {
      return L.divIcon({
        className: '',
        html: `<div class="map-stop-marker ${place.type === 'start' ? 'start' : ''}" style="--stop-color:${place.color}">${getStopCode(place)}</div>`,
        iconSize: [34, 34], iconAnchor: [17, 17], popupAnchor: [0, -17]
      });
    }

    function photoMarkup(place) {
      if (!place.photo) return '';
      const photo = place.photo;
      return `<figure class="place-photo">
        <img src="${photo.src}" alt="${photo.alt}" loading="lazy" referrerpolicy="no-referrer" onerror="this.closest('figure').remove()">
        <figcaption>Foto: <a href="${photo.source}" target="_blank" rel="noopener">${photo.credit}</a></figcaption>
      </figure>`;
    }

    function activityMarkup(place) {
      if (!place.activity) return '';
      return `<div class="activity-summary"><strong>Qué haremos</strong><p>${place.activity}</p></div>`;
    }

    function officialSourceMarkup(place) {
      if (!place.sourceUrl) return '';
      return `<a class="official-source" href="${place.sourceUrl}" target="_blank" rel="noopener">Más información: ${place.sourceLabel || 'ver información'}</a>`;
    }

    function setSelectedPlace(id) {
      Object.values(cardsMap).forEach(card => card.classList.remove('is-selected'));
      Object.values(markersMap).forEach(marker => marker.getElement()?.querySelector('.map-stop-marker')?.classList.remove('is-selected'));
      if (id && cardsMap[id]) cardsMap[id].classList.add('is-selected');
      if (id && markersMap[id]) markersMap[id].getElement()?.querySelector('.map-stop-marker')?.classList.add('is-selected');
    }

    let currentBase = 'all';
    let currentDay = 'all';
    const totalStops = places.filter(p => p.type !== 'start').length;
    const totalNights = Object.values(tripStructure).reduce((s, b) => s + b.nights, 0);
    const nightsText = n => `${n} ${n === 1 ? 'noche' : 'noches'}`;

    function renderBaseButtons() {
      const box = document.getElementById('filter-buttons');
      const btn = (key, label, color) => `<button onclick="setBaseFilter('${key}')" data-filter="${key}" style="${color ? `color:${color} !important` : ''}" class="filter-btn px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${currentBase === key ? 'ring-2 ring-amber-400' : ''}">${label}</button>`;
      box.innerHTML = btn('all', '🗺️ Todo el viaje') + Object.entries(tripStructure)
        .map(([k, b]) => btn(k, `${b.icon} ${b.name} · ${nightsText(b.nights)}`, b.color)).join('');
    }

    function renderDayFilterBar() {
      const container = document.getElementById('day-filter-container');
      container.innerHTML = '';
      const add = (html, active, onclick) => {
        const b = document.createElement('button');
        b.className = `day-filter-btn ${active ? 'active' : ''}`;
        b.innerHTML = html;
        b.onclick = onclick;
        container.appendChild(b);
      };
      const bases = currentBase === 'all' ? Object.keys(tripStructure) : [currentBase];
      if (currentBase !== 'all') add('Todos los días', currentDay === 'all', () => filterDay('all'));
      bases.forEach(k => {
        const b = tripStructure[k];
        if (currentBase === 'all') {
          const label = document.createElement('span');
          label.className = 'day-filter-label ml-2';
          label.textContent = `${b.icon} ${b.name}:`;
          container.appendChild(label);
        }
        b.days.forEach(d => add(`<span class="day-tag" style="background:${d.color};color:#fff">${d.n}</span><span>${d.title}</span>`, currentDay === d.id, () => filterDay(d.id)));
      });
      const active = container.querySelector('.active');
      container.scrollLeft = active ? active.offsetLeft - container.offsetLeft - 80 : 0;
    }

    function updateTripCounterUI() {
      const counter = document.getElementById('trip-day-counter');
      const info = document.getElementById('trip-breakdown-bar');
      if (currentDay !== 'all') {
        const d = dayIndex[currentDay];
        counter.textContent = `Día ${d.n} de ${TRIP_DAYS}`;
        info.textContent = `${dayDate(d.n)} · ${tripStructure[d.base].name} · ${d.title}`;
      } else if (currentBase !== 'all') {
        const b = tripStructure[currentBase];
        counter.textContent = `${b.name} · ${nightsText(b.nights)}`;
        info.textContent = `Del ${dayDate(b.days[0].n)} al ${dayDate(b.days[b.days.length - 1].n)}`;
      } else {
        counter.textContent = `${TRIP_DAYS} días · ${totalNights} noches`;
        info.textContent = `Del ${dayDate(1)} al ${dayDate(TRIP_DAYS)} (fechas orientativas) · ${totalStops} paradas`;
      }
    }

    function refresh() {
      renderBaseButtons();
      renderDayFilterBar();
      updateTripCounterUI();
      switchTab('itinerary');
      renderMapAndSidebar();
    }
    function setBaseFilter(base) { currentBase = base; currentDay = 'all'; refresh(); }
    function filterDay(id) { currentDay = id; if (id !== 'all') currentBase = dayIndex[id].base; refresh(); }

    function drawSegment(seg) {
      const lineColor = ({ car: '#368ca5', walk: '#d18b37', rail: '#8055ad', bus: '#438c7a', boat: '#3975b7' })[seg.type] || '#368ca5';
      const lineDash = seg.type === 'walk' ? '7, 8' : ['rail', 'boat'].includes(seg.type) ? '3, 7' : null;
      const modeLabel = ({ car: 'En coche', walk: 'A pie', rail: 'En tren, metro o tranvía', bus: 'En bus', boat: 'En barco' })[seg.type] || 'Trayecto';
      const points = [seg.from, seg.to];
      L.polyline(points, { color: '#fffdf8', weight: 8, opacity: 0.95, lineCap: 'round' }).addTo(routeLayerGroup);
      L.polyline(points, { color: lineColor, weight: 4, opacity: 0.95, dashArray: lineDash, lineCap: 'round' })
        .bindTooltip(`${modeLabel}${seg.duration ? ` · ${seg.duration}` : ''}`, { sticky: true }).addTo(routeLayerGroup);
      const middle = [(seg.from[0] + seg.to[0]) / 2, (seg.from[1] + seg.to[1]) / 2];
      const angle = Math.atan2(-(seg.to[0] - seg.from[0]), (seg.to[1] - seg.from[1]) * Math.cos(middle[0] * Math.PI / 180)) * 180 / Math.PI;
      L.marker(middle, { icon: L.divIcon({ className: '', html: `<span class="route-direction" style="color:${lineColor};transform:rotate(${angle}deg)">➜</span>`, iconSize: [18, 18], iconAnchor: [9, 9] }), interactive: false, keyboard: false, zIndexOffset: -100 }).addTo(routeArrowLayerGroup);
    }

    function renderMapAndSidebar() {
      markerLayerGroup.clearLayers();
      routeLayerGroup.clearLayers();
      routeArrowLayerGroup.clearLayers();
      Object.keys(markersMap).forEach(id => delete markersMap[id]);
      Object.keys(cardsMap).forEach(id => delete cardsMap[id]);
      const container = document.getElementById('view-itinerary');
      container.innerHTML = '';
      container.scrollTop = 0;

      const days = Object.values(dayIndex).filter(d => currentDay !== 'all' ? d.id === currentDay : currentBase === 'all' || d.base === currentBase);
      const note = document.createElement('p');
      note.className = 'parking-date-note';
      note.textContent = currentDay !== 'all' ? dayIndex[currentDay].text
        : currentBase === 'all' ? 'Pulsa una ciudad o un día en la cabecera para ver sus paradas y trayectos. Precios y horarios son de 2026 o aproximados: hay que confirmarlos.'
        : `Base en ${tripStructure[currentBase].name}, ${nightsText(tripStructure[currentBase].nights)}. Pulsa un día para ver el detalle.`;
      container.appendChild(note);

      if (currentBase === 'all') baseTransfers.forEach(drawSegment);
      days.forEach(d => (routesData[d.id] || []).forEach(drawSegment));

      const bounds = [];
      days.forEach(d => {
        const heading = document.createElement('h2');
        heading.className = 'fukuoka-day-heading';
        heading.textContent = `Día ${d.n} · ${dayDate(d.n)} · ${d.title}`;
        container.appendChild(heading);

        places.filter(p => p.day === d.id).forEach(place => {
          bounds.push([place.lat, place.lng]);
          const marker = L.marker([place.lat, place.lng], { icon: createCustomLabelIcon(place) }).addTo(markerLayerGroup);
          marker.on('click', () => {
            setSelectedPlace(place.id);
            cardsMap[place.id]?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          });
          const gmapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.jp + ' ' + place.city)}`;
          marker.bindPopup(`
            <div class="p-1 max-w-[240px]">
              <div class="text-[10px] font-bold uppercase tracking-wider mb-0.5" style="color:${place.color}">${place.dayLabel}</div>
              <div class="font-bold text-sm text-white">${place.title}</div>
              <div class="text-xs text-slate-400 mb-2">${place.jp} • ${place.time}</div>
              <p class="text-xs text-slate-300 leading-snug mb-2">${place.desc}</p>
              ${officialSourceMarkup(place)}
              <div class="bg-slate-900/90 p-2 rounded border border-slate-700 text-[11px] text-amber-300 mb-2">💡 ${place.tip}</div>
              <a href="${gmapsUrl}" target="_blank" rel="noopener" class="block text-center bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs py-1.5 px-3 rounded-lg transition">📍 Abrir en Google Maps</a>
            </div>`);
          markersMap[place.id] = marker;

          const card = document.createElement('div');
          card.className = 'bg-slate-800/60 hover:bg-slate-800 border border-slate-700/80 hover:border-amber-500/50 rounded-xl p-3.5 cursor-pointer transition group';
          card.dataset.placeId = place.id;
          card.onclick = e => { if (!e.target.closest('a')) focusPlace(place.id); };
          card.innerHTML = `
            <div class="flex items-start justify-between gap-2 mb-1">
              <div class="flex items-center gap-2">
                <span class="px-2 py-0.5 rounded-md text-[11px] font-bold text-white" style="background:${place.color}">${getStopCode(place)}</span>
                <span class="text-[11px] font-semibold text-slate-400">${place.city}</span>
              </div>
              <span class="text-[11px] text-amber-400 font-medium text-right">${place.time}</span>
            </div>
            ${photoMarkup(place)}
            <h3 class="font-bold text-sm text-slate-100 group-hover:text-amber-400 transition">${place.title} <span class="text-xs font-normal text-slate-400">(${place.jp})</span></h3>
            <p class="text-xs text-slate-300 mt-1 leading-relaxed">${place.desc}</p>
            ${activityMarkup(place)}
            <p class="text-xs text-slate-300 mt-2 leading-relaxed">💡 ${place.tip}</p>
            ${officialSourceMarkup(place)}
            <div class="mt-2 pt-2 border-t border-slate-700/60 flex items-center justify-between gap-3 text-[11px]">
              <span class="text-slate-400">🎟️ ${place.price}</span>
              <span class="text-amber-400 font-semibold group-hover:underline whitespace-nowrap">Ver en mapa →</span>
            </div>`;
          container.appendChild(card);
          cardsMap[place.id] = card;
        });
      });
      map.stop();
      map.invalidateSize({ animate: false });
      if (bounds.length) map.fitBounds(bounds, { padding: [45, 45], maxZoom: 15, animate: false });
      setSelectedPlace(null);
    }

    function focusPlace(id) {
      const place = places.find(p => p.id === id);
      const marker = markersMap[id];
      if (place && marker) {
        setSelectedPlace(id);
        map.flyTo([place.lat, place.lng], 16, { duration: 0.8 });
        setTimeout(() => marker.openPopup(), 400);
      }
    }

    function switchTab(tab) {
      const itView = document.getElementById('view-itinerary');
      const tipsView = document.getElementById('view-tips');
      const itBtn = document.getElementById('tab-itinerary');
      const tipsBtn = document.getElementById('tab-tips');

      if (tab === 'itinerary') {
        itView.classList.remove('hidden');
        tipsView.classList.add('hidden');
        itBtn.className = "flex-1 py-2.5 text-center border-b-2 border-amber-400 text-amber-400";
        tipsBtn.className = "flex-1 py-2.5 text-center border-b-2 border-transparent text-slate-400 hover:text-slate-200";
      } else {
        itView.classList.add('hidden');
        tipsView.classList.remove('hidden');
        tipsBtn.className = "flex-1 py-2.5 text-center border-b-2 border-amber-400 text-amber-400";
        itBtn.className = "flex-1 py-2.5 text-center border-b-2 border-transparent text-slate-400 hover:text-slate-200";
      }
    }

    refresh();
