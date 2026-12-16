// Dados editáveis da prévia. Índices dos dias de 0 (domingo) a 6 (sábado).
const bar = {
  fuso: 'America/Sao_Paulo',
  horarios: [
    ['19:00', '00:00'], null, null, null,
    ['19:00', '00:00'], ['19:00', '02:00'], ['19:00', '02:00']
  ],
  numeros: { seguidoresMil: 38.5, avaliacoes: 194, noites: 4 },
  instagram: 'https://www.instagram.com/bulldogrockbar/',
  central: 'https://linktr.ee/bulldogrockbar',
  whatsapp: '', // Apenas dígitos, incluindo código do país e DDD.
  cardapio: '', // PDF local ou URL do destaque oficial. Vazio usa o Instagram.
  endereco: 'Bulldog Rock Bar, Estrada do Pau-Ferro, 389, Pechincha, Rio de Janeiro, RJ, 22743-050',
  avaliacoes: 'https://www.google.com/maps/search/?api=1&query=Bulldog+Rock+Bar+Jacarepagua&query_place_id=ChIJK7XX7j3ZmwARgOhWaHTHN14',
  depoimentos: [{
    autor: 'Romullo Herzer', estrelas: 5,
    trecho: 'Jacarepaguá finalmente tem uma casa de rock pra chamar de sua! Ambiente climatizado e de bom gosto. Comida gostosa e atendimento rápido.'
  }],
  categorias: [
    { nome: 'Burgers', foto: 'burger', alt: 'Hambúrguer com queijo derretido', texto: 'Pão na mão, guitarra no palco. Uma pausa para o hambúrguer entre um show e outro.' },
    { nome: 'Petiscos', foto: 'petiscos', alt: 'Cestinha de batatas fritas', texto: 'No meio da mesa, para todo mundo beliscar. Escolha uma porção para dividir com a galera.' },
    { nome: 'Cervejas', foto: 'cerveja', alt: 'Caneca gelada de cerveja dourada', texto: 'Cerveja bem gelada para o primeiro brinde e para acompanhar o som da noite.' },
    { nome: 'Drinks', foto: 'drinks', alt: 'Coquetel com gelo no balcão', texto: 'Prefere um coquetel? Confira os drinks da casa e escolha o seu no balcão.' }
  ],
  hinos: [
    ["Sweet Child O' Mine", "Guns N' Roses"], ["Livin' on a Prayer", 'Bon Jovi'],
    ['Ainda É Cedo', 'Legião Urbana'], ['Pro Dia Nascer Feliz', 'Barão Vermelho'],
    ["Don't Stop Me Now", 'Queen'], ["It's My Life", 'Bon Jovi'],
    ['Tempo Perdido', 'Legião Urbana'], ['Highway to Hell', 'AC/DC']
  ],
  galeria: [
    ['plateia', 'Mãos ao alto na plateia'], ['solo', 'Solo de guitarra sob as luzes do palco'],
    ['drinks', 'Coquetel no balcão'], ['neon', 'Letreiro de neon com tema de rock'],
    ['karaoke', 'Amigas dividindo o microfone'], ['palco', 'Banda em um palco com luz âmbar'],
    ['bar', 'Mesas no interior de um bar'], ['entrada', 'Fachada de bar com letreiros iluminados'],
    ['burger', 'Hambúrguer e queijo derretido'], ['canecas', 'Brinde com canecas de cerveja']
  ]
};
