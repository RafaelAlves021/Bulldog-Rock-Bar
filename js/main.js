const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const icone = n => `<svg class="icon" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const seguro = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const movimento = matchMedia('(prefers-reduced-motion: reduce)');
const externo = (a, url) => {
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
};
const destino = encodeURIComponent(bar.endereco);
const links = {
  central: bar.central, instagram: bar.instagram, cardapio: bar.cardapio || bar.instagram,
  avaliacoes: bar.avaliacoes,
  maps: 'https://www.google.com/maps/dir/?api=1&destination=' + destino,
  waze: 'https://www.waze.com/ul?q=' + destino + '&navigate=yes'
};
$$('[data-url]').forEach(a => externo(a, links[a.dataset.url]));
$$('[data-num]').forEach(el => el.textContent = bar.numeros[el.dataset.num].toLocaleString('pt-BR'));
$('#mapa iframe').src = 'https://www.google.com/maps?q=' + destino + '&hl=pt-BR&z=16&output=embed';

function atualizarCasa() {
  const t = relogio.agora();
  const status = relogio.funcionamento(t);
  $$('[data-status]').forEach(el => {
    el.textContent = status.texto;
    el.parentElement.classList.toggle('open', status.aberto);
  });
  $('#reserva [name=data]').min = relogio.iso(t);
  $('#ano').textContent = relogio.iso(t).slice(0, 4);
  const resumo = new Map();
  $('#horarios').innerHTML = [1,2,3,4,5,6,0].map(i => {
    const faixa = bar.horarios[i];
    const dia = relogio.dias[i];
    const texto = faixa ? faixa.map(relogio.hora).join(' às ') : 'Fechado';
    if (faixa) resumo.set(texto, [...(resumo.get(texto) || []), dia.slice(0,3)]);
    return `<tr ${i === relogio.semana(t) ? 'aria-current="date"' : ''}><th scope="row">${dia}${i === relogio.semana(t) ? ' · hoje' : ''}</th><td>${texto}</td></tr>`;
  }).join('');
  $('#resumo-horarios').innerHTML = [...resumo].map(([hora, dias]) => dias.join(' / ') + ' · ' + hora).join('<br>');
}
atualizarCasa();
setInterval(atualizarCasa, 15000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) atualizarCasa(); });

const botaoMenu = $('.burger');
function menu(aberto) {
  document.body.classList.toggle('menu-open', aberto);
  botaoMenu.setAttribute('aria-expanded', String(aberto));
  botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  $$('main,footer,.mobile-bar').forEach(el => el.inert = aberto);
  if (aberto) $('#navegacao a').focus({preventScroll: true});
}
botaoMenu.onclick = () => menu(botaoMenu.getAttribute('aria-expanded') !== 'true');
$('#topo').addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
    menu(false);
    botaoMenu.focus();
  }
});
matchMedia('(min-width: 1024px)').addEventListener('change', () => menu(false));

$$('dialog').forEach(d => {
  $('.close', d).onclick = () => d.close();
  d.addEventListener('click', e => {
    const r = d.getBoundingClientRect();
    if (e.target === d && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) d.close();
  });
});
async function copiar(texto, campo) {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    campo.focus();
    campo.select();
    try { return document.execCommand('copy'); } catch { return false; }
  }
}

const form = $('#reserva');
const pedido = $('#pedido');
const mensagem = $('textarea', pedido);
form.addEventListener('input', e => {
  e.target.removeAttribute('aria-invalid');
  $('#aviso').textContent = '';
});
form.addEventListener('submit', e => {
  e.preventDefault();
  const {nome, data, pessoas, tipo, obs} = form.elements;
  data.min = relogio.iso(relogio.agora());
  const erros = [
    [nome, !nome.value.trim(), 'Informe seu nome.'],
    [data, !data.validity.valid, 'Escolha uma data válida a partir de hoje.'],
    [pessoas, !pessoas.validity.valid || !Number.isSafeInteger(pessoas.valueAsNumber), 'Informe uma quantidade inteira de pessoas, a partir de 1.'],
    [tipo, !tipo.value, 'Selecione o tipo de comemoração.']
  ];
  const erro = erros.find(r => r[1]);
  if (erro) {
    $('#aviso').textContent = erro[2];
    erro[0].setAttribute('aria-invalid','true');
    erro[0].focus();
    return;
  }
  mensagem.value = [
    'Olá, Bulldog! Gostaria de consultar a disponibilidade para uma reserva.', '',
    'Nome: ' + nome.value.trim(), 'Data: ' + data.value.split('-').reverse().join('/'),
    'Quantidade de pessoas: ' + pessoas.valueAsNumber, 'Comemoração: ' + tipo.value,
    'Observações: ' + (obs.value.trim() || 'Nenhuma')
  ].join('\n');
  const direto = /^\d{10,15}$/.test(bar.whatsapp);
  $('#enviar').href = direto ? 'https://wa.me/' + bar.whatsapp + '?text=' + encodeURIComponent(mensagem.value) : bar.central;
  $('#enviar').innerHTML = (direto ? 'Abrir WhatsApp' : 'Abrir central de reservas') + icone('arrow-up-right');
  $('small', pedido).textContent = direto ? 'Você ainda precisa enviar a mensagem.' : 'Copie o texto e selecione o WhatsApp na central de reservas.';
  pedido.showModal();
});
$('#copiar').onclick = async () => {
  $('small', pedido).textContent = await copiar(mensagem.value, mensagem) ? 'Mensagem copiada. Envie pelo WhatsApp da casa.' : 'Selecione e copie o texto acima.';
};

const velocidade = () => movimento.matches ? 0 : 480;
const img = (nome, alt) => `<img loading="lazy" src="assets/images/${seguro(nome)}.webp" alt="${seguro(alt)}">`;
const slides = html => '<div class="swiper-slide">' + html + '</div>';
$('#categorias').innerHTML = bar.categorias.map((c,i) => `<button data-index="${i}" aria-pressed="false">${c.nome} ${icone('arrow-up-right')}</button>`).join('');
$('#album .swiper-wrapper').innerHTML = bar.categorias.map(c => slides(img(c.foto,c.alt))).join('');
function mostrarCategoria(i) {
  const c = bar.categorias[i];
  $$('#categorias button').forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
  $('.album-caption h3').textContent = c.nome;
  $('.album-caption p').textContent = c.texto;
}
const album = new Swiper('#album', {
  effect: 'fade', fadeEffect: { crossFade: true }, rewind: true, speed: velocidade(),
  on: { slideChange: s => mostrarCategoria(s.activeIndex) }
});
mostrarCategoria(0);
$$('#categorias button').forEach((b,i) => b.onclick = () => album.slideTo(i, velocidade()));

const wave = $('#wave');
for (let i = 0; i < 64; i++) {
  const barra = document.createElement('i');
  barra.style.setProperty('--altura', (12 + Math.abs(Math.sin(i*.23)*Math.cos(i*.45))*88) + '%');
  barra.style.animationDelay = -i*.09 + 's';
  wave.append(barra);
}
wave.onpointermove = e => {
  const x = (e.clientX-wave.getBoundingClientRect().left) / wave.clientWidth * 64;
  [...wave.children].forEach((el,i) => el.style.height = Math.max(6, 100 - Math.abs(x-i)*10) + '%');
};
wave.onpointerleave = () => [...wave.children].forEach(el => el.style.removeProperty('height'));
let faixa = -1;
$('#sortear').onclick = () => {
  const btn = $('#sortear');
  const tela = $('#musica');
  const prox = (faixa + 1 + Math.floor(Math.random() * (bar.hinos.length - (faixa === -1 ? 0 : 1)))) % bar.hinos.length;
  btn.disabled = true;
  tela.classList.add('rodando');
  let voltas = movimento.matches ? 0 : 9;
  function sortear() {
    if (voltas > 0) {
      tela.setAttribute('aria-busy', 'true');
      tela.textContent = bar.hinos[(prox+voltas--) % bar.hinos.length][0];
      setTimeout(sortear, 115-voltas*9);
    } else {
      faixa = prox;
      tela.classList.remove('rodando');
      tela.textContent = bar.hinos[faixa].join(' — ');
      tela.removeAttribute('aria-busy');
      btn.disabled = false;
    }
  }
  sortear();
};

const galeria = $('#lightbox');
$('#mural').innerHTML = bar.galeria.map(([foto, alt], i) =>
  `<button aria-label="Ampliar foto ${i+1}, ${seguro(alt)}">${img(foto, alt)}${icone('arrow-up-right')}</button>`).join('');
let carrossel;
$$('#mural button').forEach((b,i) => b.onclick = () => {
  galeria.showModal();
  if (!carrossel) {
    $('.swiper-wrapper', galeria).innerHTML = bar.galeria.map(item => slides(img(...item))).join('');
    const legenda = s => $('.gallery-nav span').textContent = (s.activeIndex+1) + ' / ' + bar.galeria.length + ' · ' + bar.galeria[s.activeIndex][1];
    carrossel = new Swiper($('#lightbox .swiper'), {
      initialSlide: i, speed: velocidade(), rewind: true, lazyPreloadPrevNext: 1,
      navigation: {prevEl: '.gallery-nav button:first-child', nextEl: '.gallery-nav button:last-child'},
      on: {init: legenda, slideChange: legenda}
    });
  } else {
    carrossel.update();
    carrossel.slideTo(i, 0);
  }
});
galeria.onkeydown = e => {
  if (e.key === 'ArrowLeft') carrossel.slidePrev(velocidade());
  if (e.key === 'ArrowRight') carrossel.slideNext(velocidade());
};
$('#depoimentos').innerHTML = bar.depoimentos.map(d =>
  `<figure><div role="img" aria-label="${d.estrelas} estrelas">${icone('star').repeat(d.estrelas)}</div><blockquote>“${seguro(d.trecho)}”</blockquote><figcaption>${seguro(d.autor)} <small>Avaliação no Google</small></figcaption></figure>`).join('');
document.addEventListener('error', e => {
  const foto = e.target;
  if (foto instanceof HTMLImageElement && !foto.dataset.fallback) {
    foto.dataset.fallback = '1';
    foto.src = 'assets/images/plateia.webp';
  }
}, true);
