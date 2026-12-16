// Compara o relógio civil do Rio em uma mesma escala, sem usar o fuso do navegador.
const relogio = (() => {
  const dias = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
  const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  const formato = new Intl.DateTimeFormat('en-CA', {
    timeZone: bar.fuso, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
  });
  const dia = 86400000;
  const iso = t => new Date(t).toISOString().slice(0, 10);
  const hora = s => s.replace(':', 'h').replace(/h00$/, 'h');
  const semana = t => new Date(t).getUTCDay();
  const tempo = (data, h = '00:00') => Date.parse(data + 'T' + h + ':00Z');
  function agora(instante = new Date()) {
    const p = Object.fromEntries(formato.formatToParts(instante).map(v => [v.type, v.value]));
    return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
  }
  function periodo(data, abertura, fim, horarioShow) {
    const inicio = tempo(data, abertura);
    const ajustar = h => tempo(data, h) + (h < abertura ? dia : 0);
    const final = ajustar(fim) + (fim === abertura ? dia : 0);
    const show = horarioShow ? ajustar(horarioShow) : null;
    return { inicio, final, show: show && show < final ? show : null };
  }
  function funcionamento(t) {
    for (let offset = -1; offset <= 7; offset++) {
      const data = t + offset * dia;
      const i = semana(data);
      const faixa = bar.horarios[i];
      if (!faixa) continue;
      const {inicio, final} = periodo(iso(data), ...faixa);
      if (t >= final) continue;
      if (t >= inicio) return { aberto: true, texto: 'Aberto agora · até ' + hora(faixa[1]) };
      const quando = offset === 0 ? 'hoje' : dias[i].toLowerCase();
      return { aberto: false, texto: 'Fechado · Abre ' + quando + ' às ' + hora(faixa[0]) };
    }
    return { aberto: false, texto: 'Fechado' };
  }
  return { dias, meses, iso, hora, semana, agora, periodo, funcionamento };
})();
