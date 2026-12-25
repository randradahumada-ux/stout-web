// ===== EDITA SOLO ESTA PARTE =====
const CANAL = {
  nombre: 'Pancho Aspe Voley',
  enlace: 'https://www.youtube.com/@panchoaspevoley',   // ej: 'https://...'
  logo: 'img/canal.png',      // ej: 'img/canal.png'
};

// Un bloque por partido. Copia y pega para agregar más.
const PARTIDOS = [
  { fecha: 'Domingo 10 de enero de 2027', hora: '17:00', lugar: 'Polideportivo Viña del Mar',
    competencia: 'Liga Nacional A1', categoria: 'Damas TC',
    rival: 'Murano Santiago', logoRival: 'img/murano.png' },
  { fecha: 'Domingo 10 de enero de 2027', hora: '19:00', lugar: 'Polideportivo Viña del Mar',
    competencia: 'Liga Nacional A1', categoria: 'Varones TC',
    rival: 'Universidad de Concepción', logoRival: 'img/udec.png' },
  { fecha: 'Lunes 11 de enero de 2027', hora: '15:00', lugar: 'Casa del Deporte, Concepción',
    competencia: 'Liga Nacional A1', categoria: 'Varones TC',
    rival: 'Universidad de Concepción', logoRival: 'img/udec.png' },
  { fecha: 'Lunes 11 de enero de 2027', hora: '17:00', lugar: 'Colegio Saint John\'s Villa Academy',
    competencia: 'Liga Nacional A1', categoria: 'Damas TC',
    rival: 'Murano Santiago', logoRival: 'img/murano.png' },
];
// ===== NO ES NECESARIO EDITAR LO DE ABAJO =====

(() => {
  const falta = t => t.startsWith('[') ? `<mark>${t}</mark>` : t;
  const logo = (src, alt) => src ? `<img src="${src}" alt="${alt}" onerror="this.replaceWith(this.alt)">` : `<span class="sin">${falta(alt)}</span>`;

  const estilo = document.createElement('style');
  estilo.textContent = `
    .partido{border:4px solid var(--am);background:var(--azul);color:var(--crema);padding:1.5rem;text-align:center}
    .vs{display:flex;align-items:center;justify-content:center;gap:1rem;margin:1rem 0}
    .vs img,.vs .sin{width:40%;height:90px;object-fit:contain;display:grid;place-items:center}
    .canal{display:flex;flex-wrap:wrap;align-items:center;gap:1rem;margin-top:2rem}
    .canal img{height:56px;width:56px;object-fit:contain}`;
  document.head.append(estilo);

  const tarjetas = PARTIDOS.map(p => `
    <article class="partido">
      <b>${falta(p.competencia)}</b><br>${falta(p.categoria)}
      <div class="vs">${logo('img/logo.png', 'Stout')}<b>vs</b>${logo(p.logoRival, p.rival)}</div>
      ${falta(p.fecha)}, ${falta(p.hora)}<br>${falta(p.lugar)}
    </article>`).join('');

  const boton = CANAL.enlace
    ? `<a class="btn" href="${CANAL.enlace}" target="_blank" rel="noopener">Ver transmisión en vivo</a>`
    : '<mark>[ENLACE DE TRANSMISIÓN]</mark>';

  document.getElementById('competencias').insertAdjacentHTML('afterend', `
    <section id="partidos"><div class="w"><h2>Partidos</h2>
      <div class="grid">${tarjetas || '<p>Pronto publicaremos el calendario.</p>'}</div>
      <div class="canal">${logo(CANAL.logo, CANAL.nombre)}${boton}</div>
    </div></section>`);

  document.querySelector('nav a[href="#competencias"]')
    ?.insertAdjacentHTML('afterend', '<a href="#partidos">Partidos</a>');
})();
