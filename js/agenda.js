(() => {
  const lista = $('#lista');
  const faixa = $('#proximo');
  const modal = $('#evento');
  const programacao = eventos.filter(e => e.confirmado).map(e => {
    const intervalo = relogio.periodo(e.data, e.abertura, e.encerramento, e.horarioShow);
    const dt = new Date(intervalo.inicio);
    return { ...e, ...intervalo, semana: relogio.dias[dt.getUTCDay()], dia: e.data.slice(8),
      mes: relogio.meses[dt.getUTCMonth()], url: '#evento-' + e.id };
  }).sort((a,b) => a.inicio - b.inicio);
  let filtro = 'todos', anterior = '', atual = null;
  const link = (e, texto = 'Ingressos') => `<a class="btn" target="_blank" rel="noopener noreferrer" href="${seguro(e.linkIngresso || bar.central)}">${icone('ticket')}${texto}</a>`;
  const show = e => e.show ? 'Início previsto às ' + relogio.hora(e.horarioShow) + (relogio.iso(e.show) !== e.data ? ' do dia seguinte' : '') : 'Horário do show a confirmar';
  const ref = e => 'BDG–' + e.data.split('-').reverse().join('').slice(0,4) + e.data.slice(2,4);
  const calendario = e => e.show ? `<button data-ics="${e.id}" class="calendario" title="Adicionar ao calendário" aria-label="Adicionar ${seguro(e.titulo)} ao calendário">${icone('calendar-plus')}</button>` : '';
  const compartilhar = e => `<button data-share="${e.id}" title="Compartilhar" aria-label="Compartilhar ${seguro(e.titulo)}">${icone('share-2')}</button>`;
  const equalizador = '<span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>';
  const instagram = `<a class="empty link-arrow" href="${seguro(bar.instagram)}" target="_blank" rel="noopener noreferrer">Confira a programação da semana no Instagram. ${icone('arrow-up-right')}</a>`;
  function futuro(e, t) {
    if (!e) return instagram;
    return `<a class="bill-link" href="${e.url}">
      <span class="bill-label">${equalizador}${t >= e.inicio ? 'Nesta noite' : e.categoria === 'shows' ? 'Próximo show' : 'Próximo evento'}</span>
      <span class="bill-date"><b>${e.dia} ${e.mes}</b> <small>${e.semana}${[1,2,3,4,5].includes(relogio.semana(e.inicio)) ? '-feira' : ''}</small></span>
      <span class="bill-title">${seguro(e.titulo)}</span>
      <span class="bill-hour">${icone('clock-3')} Casa às ${relogio.hora(e.abertura)}</span>
      <span class="link-arrow">Ver evento ${icone('arrow-up-right')}</span>
      <span class="barcode" aria-hidden="true">${ref(e)}</span>
    </a><div class="countdown" hidden></div>`;
  }
  function tituloIngresso(titulo) {
    const partes = titulo.split(' & ');
    return partes.map((banda, i) => '<span>' + seguro(banda) + (i < partes.length-1 ? ' &amp;' : '') + '</span>').join(' ');
  }
  function ingresso(e) {
    return `<article class="pass ${e.cor}">
      <div class="pass-photo"><img src="${seguro(e.imagem)}" loading="lazy" alt="Cena ilustrativa de ${e.categoria === 'shows' ? 'show de rock' : 'karaokê'}">
        <time datetime="${e.data}"><b>${e.dia}</b> ${e.mes}</time></div>
      <div class="pass-info">
        <div class="pass-day">${e.semana}${[1,2,3,4,5].includes(relogio.semana(e.inicio)) ? '-feira' : ''} <span>★</span></div>
        <h3><a href="${e.url}">${tituloIngresso(e.titulo)}</a></h3>
        <p>Casa das ${relogio.hora(e.abertura)} às ${relogio.hora(e.encerramento)}</p>
        <p>${show(e)}</p>
        <div class="pass-actions">${link(e)} <a href="${e.url}">Detalhes</a></div>
      </div>
      <div class="stub"><span class="barcode" aria-hidden="true">${ref(e)}</span>${calendario(e)}${compartilhar(e)}</div>
    </article>`;
  }
  function atualizar(force = false) {
    const t = relogio.agora();
    const ativos = programacao.filter(e => e.final > t);
    const e = ativos[0];
    const estado = e ? e.id + (t >= e.inicio) : 'vazio';
    if (force || estado !== anterior) {
      anterior = estado;
      faixa.innerHTML = futuro(e, t);
      const itens = ativos.filter(ev => filtro === 'todos' || ev.categoria === filtro);
      lista.innerHTML = itens.map(ingresso).join('') || instagram;
      lista.classList.toggle('vazia', !itens.length);
      window.ScrollTrigger?.refresh();
      if (atual && atual.final <= t && modal.open) abrir(atual);
    }
    const restante = e?.show - t;
    const contador = $('.countdown', faixa);
    if (contador) {
      contador.hidden = !(restante > 0);
      if (restante > 0) {
        const seg = Math.floor(restante / 1000);
        contador.textContent = 'Até o show · ' + [Math.floor(seg/86400) + 'd', Math.floor(seg/3600)%24 + 'h', Math.floor(seg/60)%60 + 'min', seg%60 + 's'].join(' ');
      }
    }
  }
  $$('[data-filter]').forEach(b => b.onclick = () => {
    filtro = b.dataset.filter;
    $$('[data-filter]').forEach(item => item.setAttribute('aria-pressed',String(item === b)));
    atualizar(true);
  });
  function abrir(e) {
    atual = e;
    const fim = e.final <= relogio.agora();
    const url = new URL(e.url, location.href).href;
    const texto = e.titulo + ' · Bulldog Rock Bar · ' + e.data.split('-').reverse().join('/');
    $('.event-content').innerHTML = `
      <img src="${seguro(e.imagem)}" alt="Foto ilustrativa">
      <div class="event-body">
        <p class="eyebrow">${e.semana} · ${e.dia} ${e.mes} ${e.data.slice(0,4)}</p>
        <h3 id="evento-titulo">${seguro(e.titulo)}</h3>
        <p>${seguro(e.descricao)}</p>
        <p><strong>Abertura da casa às ${relogio.hora(e.abertura)} · Encerramento às ${relogio.hora(e.encerramento)}</strong><br>${show(e)}</p>
        <a class="event-address" href="#localizacao">${icone('map-pin')} Estrada do Pau-Ferro, 389 · Pechincha</a>
        ${fim ? '<p>Evento encerrado. <a href="#agenda">Confira a agenda.</a></p>' : `
        <div class="actions">${link(e)}${calendario(e)}${compartilhar(e)}</div>
        <div class="share-options">
          <a href="https://wa.me/?text=${encodeURIComponent(texto + ' ' + url)}" rel="noopener noreferrer" target="_blank">WhatsApp ${icone('arrow-up-right')}</a>
          <button class="copy-link">Copiar link ${icone('copy')}</button>
          <input readonly aria-label="Link do evento" value="${seguro(url)}" hidden>
          <span role="status"></span>
        </div>`}
        <small>Prévia com imagem ilustrativa. Confirme os dados com a casa.</small>
      </div>`;
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
  }
  function rota() {
    const e = programacao.find(item => item.url === location.hash);
    if (e) abrir(e);
    else if (modal.open) modal.close();
  }
  modal.onclose = () => {
    if (location.hash === atual?.url) history.replaceState(null, '', location.pathname + location.search);
    atual = null;
  };
  window.addEventListener('hashchange', rota);
  function baixar(e) {
    const data = t => new Date(t).toISOString().slice(0,19).replace(/[-:]/g,'');
    const texto = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Bulldog Rock Bar//Agenda//PT-BR',
      'BEGIN:VEVENT','UID:' + e.id + '@bulldogrockbar','DTSTAMP:' + data(Date.now()) + 'Z',
      'DTSTART;TZID=' + bar.fuso + ':' + data(e.show), 'DTEND;TZID=' + bar.fuso + ':' + data(e.final),
      'SUMMARY:' + e.titulo.replace(/[,;]/g, m => '\\' + m),
      'LOCATION:Bulldog Rock Bar - Estrada do Pau-Ferro 389 - Rio de Janeiro',
      'DESCRIPTION:Abertura da casa às ' + relogio.hora(e.abertura) + '. O fim indicado é o fechamento da casa.',
      'END:VEVENT','END:VCALENDAR',''].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([texto], {type:'text/calendar;charset=utf-8'}));
    a.download = e.id + '.ics';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  }
  async function copiarLink() {
    const input = $('.share-options input');
    input.hidden = false;
    const ok = await copiar(input.value, input);
    input.hidden = ok;
    const saida = $('.share-options [role=status]');
    if (saida) saida.textContent = ok ? 'Link copiado!' : 'Copie o endereço acima.';
  }
  document.addEventListener('click', async ev => {
    const el = ev.target.closest('button');
    if (!el) return;
    if (el.matches('.copy-link')) return copiarLink();
    const e = programacao.find(item => item.id === (el.dataset.share || el.dataset.ics));
    if (!e) return;
    if (el.dataset.ics) return baixar(e);
    if (navigator.share) {
      try {
        await navigator.share({title: e.titulo, text: e.titulo + ' no Bulldog Rock Bar', url: new URL(e.url, location.href).href});
        return;
      } catch (err) { if (err.name === 'AbortError') return; }
    }
    if (!modal.open) {
      history.pushState(null, '', e.url);
      abrir(e);
    }
    await copiarLink();
  });
  atualizar(true);
  rota();
  setInterval(atualizar,1000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) atualizar(); });
})();
