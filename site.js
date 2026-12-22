'use strict';

const icones = {
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  message: '<path d="M20.5 11.5a8.5 8.5 0 0 1-8.5 8.5 8.7 8.7 0 0 1-3.9-.9L4 20l.9-3.8a8.5 8.5 0 1 1 15.6-4.7Z"/><path d="M8.5 11.5h7m-7 3h4"/>',
  pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.4"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-12 6 2 2 4-4"/>',
  shield: '<path d="M12 22s7.5-3.7 7.5-9.4V5.5L12 2.5l-7.5 3v7.1c0 5.7 7.5 9.4 7.5 9.4Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  expand: '<path d="M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.3 6.7h.1"/>',
  email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
};

function pintarIcones(raiz = document) {
  raiz.querySelectorAll('[data-icon]').forEach((item) => {
    const desenho = icones[item.dataset.icon];
    if (desenho) item.innerHTML = '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + desenho + '</svg>';
  });
}

function elemento(tag, texto, classe) {
  const no = document.createElement(tag);
  if (texto) no.textContent = texto;
  if (classe) no.className = classe;
  return no;
}

function preencherImagem(imagem, dados) {
  imagem.src = dados.imagem;
  imagem.alt = dados.alt;
}

const dialogo = document.querySelector('#detalhe');
const conteudo = document.querySelector('#conteudo-modal');
const select = document.querySelector('#servico-interesse');

function abrirDialogo(titulo, texto, imagem, classeImagem) {
  const bloco = elemento('div', '', 'modal-copy');
  const heading = elemento('h2', titulo);
  heading.id = 'titulo-modal';
  bloco.append(heading);
  if (texto) bloco.append(elemento('p', texto));
  conteudo.replaceChildren(bloco);
  if (imagem) {
    const foto = elemento('img', '', classeImagem);
    preencherImagem(foto, imagem);
    conteudo.prepend(foto);
  }
  return bloco;
}

dialogo.querySelector('[data-close]').addEventListener('click', () => dialogo.close());
dialogo.addEventListener('click', (evento) => {
  const limites = dialogo.getBoundingClientRect();
  if (evento.target === dialogo && (evento.clientX < limites.left || evento.clientX > limites.right || evento.clientY < limites.top || evento.clientY > limites.bottom)) dialogo.close();
});

function exibirServico(servico) {
  const bloco = abrirDialogo(servico.titulo, servico.descricao, servico, 'modal-servico-img');
  const lista = elemento('ul');
  servico.inclui.forEach((item) => lista.append(elemento('li', item)));
  const link = elemento('a', 'Pedir orçamento para este serviço', 'btn');
  link.href = '#contato';
  link.addEventListener('click', () => {
    select.value = servico.id;
    dialogo.close();
    requestAnimationFrame(() => select.focus({ preventScroll: true }));
  });
  bloco.append(lista, link);
  dialogo.showModal();
}

const listaServicos = document.querySelector('#lista-servicos');
const modeloServico = document.querySelector('#modelo-servico');
DADOS.servicos.forEach((servico) => {
  const cartao = modeloServico.content.cloneNode(true);
  preencherImagem(cartao.querySelector('img'), servico);
  cartao.querySelector('.categoria').textContent = servico.categoria;
  cartao.querySelector('h3').textContent = servico.titulo;
  cartao.querySelector('.resumo').textContent = servico.resumo;
  const botao = cartao.querySelector('button');
  botao.setAttribute('aria-label', 'Ver detalhes de ' + servico.titulo.toLowerCase());
  botao.addEventListener('click', () => exibirServico(servico));
  listaServicos.append(cartao);
  select.add(new Option(servico.titulo, servico.id));
});
select.add(new Option('Quero ajuda para escolher', 'orientacao'));

const listaFotos = document.querySelector('#lista-fotos');
const modeloFoto = document.querySelector('#modelo-foto');
DADOS.galeria.forEach((foto) => {
  const cartao = modeloFoto.content.cloneNode(true);
  preencherImagem(cartao.querySelector('img'), foto);
  cartao.querySelector('b').textContent = foto.titulo;
  const botao = cartao.querySelector('button');
  botao.setAttribute('aria-label', 'Ampliar foto de ' + foto.titulo.toLowerCase());
  botao.addEventListener('click', () => {
    abrirDialogo(foto.titulo, '', foto, 'modal-img');
    dialogo.showModal();
  });
  listaFotos.append(cartao);
});

const listaAvaliacoes = document.querySelector('#lista-avaliacoes');
DADOS.avaliacoes.forEach((avaliacao) => {
  const bloco = elemento('article', '', 'depoimento');
  const estrelas = elemento('p', '★'.repeat(avaliacao.nota) + '☆'.repeat(5 - avaliacao.nota), 'estrelas');
  estrelas.setAttribute('role', 'img');
  estrelas.setAttribute('aria-label', avaliacao.nota + ' de 5 estrelas');
  const autor = elemento('div', '', 'autor');
  const iniciais = elemento('span', avaliacao.iniciais, 'iniciais');
  iniciais.setAttribute('aria-hidden', 'true');
  const pessoa = elemento('div');
  pessoa.append(elemento('b', avaliacao.nome), elemento('small', avaliacao.servico));
  autor.append(iniciais, pessoa);
  bloco.append(estrelas, elemento('blockquote', '“' + avaliacao.texto + '”'), autor);
  listaAvaliacoes.append(bloco);
});

const listaPerguntas = document.querySelector('#lista-perguntas');
DADOS.perguntas.forEach(({ pergunta, resposta }) => {
  const detalhe = elemento('details');
  detalhe.append(elemento('summary', pergunta), elemento('p', resposta));
  listaPerguntas.append(detalhe);
});

document.querySelectorAll('[data-text]').forEach((item) => {
  item.textContent = DADOS[item.dataset.text];
});
document.querySelector('.topo .marca').setAttribute('aria-label', 'Início da ' + DADOS.marca + ' ' + DADOS.complemento);

const { contato } = DADOS;
const urlWhatsApp = 'https://wa.me/' + contato.whatsapp;
const canais = [
  { icone: 'pin', titulo: 'Endereço', texto: contato.endereco, url: contato.mapa },
  { icone: 'message', titulo: 'Telefone e WhatsApp', texto: contato.telefone, url: urlWhatsApp },
  { icone: 'instagram', titulo: 'Instagram', texto: contato.instagram, url: 'https://www.instagram.com/' + contato.instagram.replace(/^@/, '') + '/' },
  { icone: 'email', titulo: 'E-mail', texto: contato.email, url: 'mailto:' + contato.email },
  { icone: 'clock', titulo: 'Horário de atendimento', texto: contato.horarios },
];
const listaContato = document.querySelector('#lista-contato');
canais.forEach(({ icone, titulo, texto, url }) => {
  if (!texto) return;
  const item = elemento('div', '', 'info-item');
  const simbolo = elemento('span');
  simbolo.dataset.icon = icone;
  const bloco = elemento('div');
  bloco.append(elemento('b', titulo));
  if (url && !DADOS.demonstracao) {
    const link = elemento('a', texto);
    link.href = url;
    bloco.append(link);
  } else if (DADOS.demonstracao && ['pin', 'message', 'instagram', 'email'].includes(icone)) {
    const botao = elemento('button', texto, 'info-link');
    botao.type = 'button';
    botao.addEventListener('click', () => {
      const informacao = abrirDialogo(titulo, 'Este dado é ilustrativo.');
      informacao.append(elemento('p', texto, 'mensagem'));
      dialogo.showModal();
    });
    bloco.append(botao);
  } else {
    bloco.append(elemento('p', texto));
  }
  item.append(simbolo, bloco);
  listaContato.append(item);
});

if (!DADOS.demonstracao) {
  document.querySelector('#nota-contato').hidden = true;
  document.querySelector('#nota-avaliacoes').hidden = true;
  document.querySelector('#nota-rodape').textContent = '© ' + new Date().getFullYear() + ' ' + DADOS.marca + ' ' + DADOS.complemento;
  document.querySelector('#acao-form').textContent = 'Continuar no WhatsApp';
  document.querySelector('#nota-form').textContent = 'Revise a mensagem pelo WhatsApp antes de enviar.';
}

const formulario = document.querySelector('#form-orcamento');
formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const dados = new FormData(formulario);
  const nome = dados.get('nome').trim();
  const carro = dados.get('veiculo').trim();
  const observacao = dados.get('mensagem').trim();
  const campos = [
    [formulario.elements.nome, nome, 'Informe seu nome.'],
    [formulario.elements.veiculo, carro, 'Informe o modelo do carro.'],
  ];
  for (const [campo, valor, erro] of campos) {
    if (!valor) {
      campo.setCustomValidity(erro);
      campo.reportValidity();
      campo.addEventListener('input', () => campo.setCustomValidity(''), { once: true });
      return;
    }
  }
  const servico = select.selectedOptions[0].textContent;
  const mensagem = 'Olá! Sou ' + nome + ' e gostaria de um orçamento.\n'
    + 'Veículo: ' + carro + '\nServiço: ' + servico
    + (observacao ? '\nObservações: ' + observacao : '');
  if (!DADOS.demonstracao) {
    window.location.assign(urlWhatsApp + '?text=' + encodeURIComponent(mensagem));
    return;
  }

  const confirmacao = abrirDialogo('Mensagem de orçamento', 'Veja como ficaria o pedido enviado pelo WhatsApp.');
  confirmacao.append(elemento('p', mensagem, 'mensagem'));
  if (navigator.clipboard) {
    const copiar = elemento('button', 'Copiar mensagem', 'btn btn-sec');
    copiar.type = 'button';
    const status = elemento('p');
    status.setAttribute('role', 'status');
    copiar.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(mensagem);
        status.textContent = 'Mensagem copiada.';
      } catch {
        status.textContent = 'Você pode selecionar e copiar a mensagem acima.';
      }
    });
    confirmacao.append(copiar, status);
  }
  dialogo.showModal();
});

const menu = document.querySelector('.menu');
const navegacao = document.querySelector('#navegacao');
function atualizarMenu(aberto) {
  menu.setAttribute('aria-expanded', String(aberto));
  navegacao.classList.toggle('aberto', aberto);
}
menu.addEventListener('click', () => atualizarMenu(menu.getAttribute('aria-expanded') === 'false'));
navegacao.addEventListener('click', (evento) => {
  if (evento.target.closest('a')) atualizarMenu(false);
});
document.querySelector('.topo').addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    atualizarMenu(false);
    menu.focus();
  }
});

function marcarSecao() {
  const hash = location.hash || '#inicio';
  navegacao.querySelectorAll('a').forEach((link) => {
    if (link.hash === hash) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('hashchange', marcarSecao);
marcarSecao();
pintarIcones();
