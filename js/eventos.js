// Agenda de demonstração. Confirmar ano, atrações e horários com a casa antes de publicar.
// O encerramento menor que a abertura é no dia seguinte. Não deduzir o horário do show.
const eventos = [
  {
    id: 'klinsh-pe-de-cabra-171226', titulo: 'Klinsh & Pé de Cabra', data: '2026-12-17',
    abertura: '19:00', encerramento: '00:00', horarioShow: null, categoria: 'shows',
    imagem: 'assets/images/palco.webp', cor: 'vermelho',
    descricao: 'Klinsh e Pé de Cabra abrem a sequência de shows da semana no palco do Bulldog.',
    linkIngresso: '', confirmado: true
  },
  {
    id: 'sullester-parallela-181226', titulo: 'Sullester & Parallela', data: '2026-12-18',
    abertura: '19:00', encerramento: '02:00', horarioShow: null, categoria: 'shows',
    imagem: 'assets/images/vocal.webp', cor: 'papel',
    descricao: 'Na sexta, Sullester e Parallela dividem a noite de rock ao vivo em Jacarepaguá.',
    linkIngresso: '', confirmado: true
  },
  {
    id: 'undercover-safira-191226', titulo: 'Undercover & Safira', data: '2026-12-19',
    abertura: '19:00', encerramento: '02:00', horarioShow: null, categoria: 'shows',
    imagem: 'assets/images/solo.webp', cor: 'preto',
    descricao: 'Undercover e Safira sobem ao palco no sábado. A casa fica aberta até as duas da manhã de domingo.',
    linkIngresso: '', confirmado: true
  },
  {
    id: 'loukoke-201226', titulo: 'Loukokê — O karaokê do Bulldog', data: '2026-12-20',
    abertura: '19:00', encerramento: '00:00', horarioShow: null, categoria: 'karaoke',
    imagem: 'assets/images/microfone.webp', cor: 'ambar',
    descricao: 'A voz da noite é a sua. Escolha uma música do repertório do Loukokê e chame os amigos para cantar.',
    linkIngresso: '', confirmado: true
  }
];
