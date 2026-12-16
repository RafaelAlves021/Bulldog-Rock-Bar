const raiz = document.documentElement;
const modo = $('#backstage');
modo.setAttribute('aria-checked', String(raiz.classList.contains('backstage')));
modo.onclick = () => {
  const ativo = raiz.classList.toggle('backstage');
  modo.setAttribute('aria-checked', String(ativo));
  try { localStorage.setItem('bulldog:backstage', ativo ? '1' : '0'); } catch {}
};
$('.intro').addEventListener('animationend', ev => {
  if (ev.animationName === 'ligar') raiz.classList.remove('ligando');
});
const fita = $('.tape');
for (let i = 0; i < 3; i++) fita.append(fita.firstElementChild.cloneNode(true));

const navegacao = $$('#navegacao a:not(.btn)').map(a => [a, $(a.hash)]);
function atualizarRolagem() {
  const y = Math.max(0,scrollY);
  raiz.classList.toggle('scrolled', y > 22);
  const max = Math.max(raiz.scrollHeight - innerHeight, 1);
  $('.progress').style.transform = 'scaleX(' + Math.min(1,y/max) + ')';
  const linha = Math.min(innerHeight*.35, 260);
  for (const [a, secao] of navegacao) {
    const r = secao.getBoundingClientRect();
    const ativo = r.top <= linha && r.bottom > linha;
    a.classList.toggle('active', ativo);
    if (ativo) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
}
let quadro = false;
function rolar() {
  if (quadro) return;
  quadro = true;
  requestAnimationFrame(() => { atualizarRolagem(); quadro = false; });
}
window.addEventListener('scroll',rolar,{passive:true});
window.addEventListener('resize',rolar);
atualizarRolagem();

const ponteiro = matchMedia('(hover:hover) and (pointer:fine)');
const pick = $('#palheta');
document.addEventListener('pointermove', ev => {
  if (!ponteiro.matches || movimento.matches || ev.pointerType === 'touch') return;
  pick.classList.add('visible');
  pick.classList.toggle('over', Boolean(ev.target.closest('button,a,select')));
  pick.style.transform = 'translate3d(' + (ev.clientX+13) + 'px,' + (ev.clientY+15) + 'px,0) rotate(-55deg)';
  const ingresso = ev.target.closest('.pass');
  if (ingresso) {
    const r = ingresso.getBoundingClientRect();
    ingresso.style.setProperty('--rx', (0.5-(ev.clientY-r.top)/r.height)*6+'deg');
    ingresso.style.setProperty('--ry', ((ev.clientX-r.left)/r.width-0.5)*7+'deg');
  }
}, {passive:true});
document.documentElement.addEventListener('pointerleave', () => pick.classList.remove('visible'));

function revelarSecoes() {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    for (const titulo of $$('section h2')) {
      gsap.from(titulo, {
        y: 27, autoAlpha: .68, duration: .6, ease:'power2.out',
        scrollTrigger:{trigger:titulo,start:'top 96%',once:true}
      });
    }
    ScrollTrigger.create({trigger:'footer',start:'top 88%',once:true,onEnter:() => $('footer').classList.add('on')});
    const numeros = $$('.stats [data-num]');
    for (const el of numeros) {
      const alvo = bar.numeros[el.dataset.num];
      const valor = {n:0};
      gsap.to(valor,{
        n:alvo,duration:1.45,ease:'power2.out',
        onUpdate: () => el.textContent = valor.n.toLocaleString('pt-BR',{maximumFractionDigits:Number.isInteger(alvo) ? 0 : 1}),
        scrollTrigger:{trigger:'.stats',start:'top 95%',once:true}
      });
    }
    return () => numeros.forEach(el => el.textContent = bar.numeros[el.dataset.num].toLocaleString('pt-BR'));
  });
  media.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    gsap.to('.hero-art',{yPercent:9,ease:'none',scrollTrigger:{trigger:'.stage',start:'top top',end:'bottom top',scrub:true}});
  });
  document.fonts.ready.then(() => ScrollTrigger.refresh());
}

if (window.gsap && window.ScrollTrigger) {
  // Dá prioridade à primeira pintura e ao conteúdo interativo.
  if (window.requestIdleCallback) requestIdleCallback(revelarSecoes, {timeout: 700});
  else requestAnimationFrame(revelarSecoes);
}
