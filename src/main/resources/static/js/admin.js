const nomeDoTipo = { FILME: "Filme", SERIE: "Série", ANIME: "Anime" };

const janela = document.getElementById("janela-conteudo");
const formConteudo = document.getElementById("form-conteudo");
const formVideo = document.getElementById("form-video");

let conteudoEditando = null;  // null quando é um conteúdo novo
let conteudoDosVideos = null; // conteúdo aberto na seção de vídeos
let videoEditando = null;     // null quando é um vídeo novo
let videosAbertos = [];

function numeroOuNulo(texto) {
  if (texto === "") return null;
  return Number(texto);
}

function textoOuVazio(valor) {
  if (valor == null) return "";
  return String(valor);
}

// ===== Conteúdos =====

async function carregarConteudos() {
  const conteudos = await listarConteudos();
  const tabela = document.getElementById("tabela");
  tabela.innerHTML = "";
  for (const conteudo of conteudos) {
    tabela.appendChild(criarLinhaDeConteudo(conteudo));
  }
  document.getElementById("total").textContent = conteudos.length + " conteúdos cadastrados";
}

function criarLinhaDeConteudo(conteudo) {
  const linha = document.createElement("tr");
  linha.innerHTML =
    '<td><div class="sem-imagem"></div></td><td></td>' +
    '<td class="esconder-celular"></td><td class="esconder-celular"></td>' +
    '<td><div class="acoes">' +
    '<button class="botao secundario pequeno">Vídeos</button>' +
    '<button class="botao secundario pequeno">Editar</button>' +
    '<button class="botao perigo pequeno">Excluir</button>' +
    "</div></td>";
  const colunas = linha.querySelectorAll("td");
  if (conteudo.urlCapa) {
    colunas[0].innerHTML = '<img alt="">';
    colunas[0].querySelector("img").src = conteudo.urlCapa;
  }
  colunas[1].textContent = conteudo.titulo;
  colunas[2].textContent = nomeDoTipo[conteudo.tipo] || "";
  colunas[3].textContent = conteudo.genero || "";

  const botoes = linha.querySelectorAll("button");
  botoes[0].onclick = function () { abrirVideos(conteudo); };
  botoes[1].onclick = function () { editarConteudo(conteudo); };
  botoes[2].onclick = function () { confirmarExclusao(conteudo); };
  return linha;
}

function novoConteudo() {
  conteudoEditando = null;
  formConteudo.reset();
  document.getElementById("titulo-janela").textContent = "Novo conteúdo";
  janela.showModal();
}

function editarConteudo(conteudo) {
  conteudoEditando = conteudo;
  formConteudo.titulo.value = conteudo.titulo;
  formConteudo.descricao.value = textoOuVazio(conteudo.descricao);
  formConteudo.tipo.value = conteudo.tipo || "FILME";
  formConteudo.genero.value = textoOuVazio(conteudo.genero);
  formConteudo.urlCapa.value = textoOuVazio(conteudo.urlCapa);
  formConteudo.urlBanner.value = textoOuVazio(conteudo.urlBanner);
  document.getElementById("titulo-janela").textContent = "Editar conteúdo";
  janela.showModal();
}

function fecharJanela() {
  janela.close();
}

formConteudo.onsubmit = async function (evento) {
  evento.preventDefault();
  const conteudo = {
    titulo: formConteudo.titulo.value,
    descricao: formConteudo.descricao.value,
    tipo: formConteudo.tipo.value,
    genero: formConteudo.genero.value,
    urlCapa: formConteudo.urlCapa.value,
    urlBanner: formConteudo.urlBanner.value
  };
  if (conteudoEditando) {
    await atualizarConteudo(conteudoEditando.id, conteudo);
  } else {
    await criarConteudo(conteudo);
  }
  janela.close();
  carregarConteudos();
};

async function confirmarExclusao(conteudo) {
  const certeza = confirm('Excluir "' + conteudo.titulo + '"? Os vídeos dele também serão apagados.');
  if (!certeza) return;
  await excluirConteudo(conteudo.id);
  if (conteudoDosVideos && conteudoDosVideos.id === conteudo.id) {
    document.getElementById("secao-videos").hidden = true;
    conteudoDosVideos = null;
  }
  carregarConteudos();
}

// ===== Vídeos =====

async function abrirVideos(conteudo) {
  conteudoDosVideos = conteudo;
  document.getElementById("titulo-videos").textContent = "Vídeos de " + conteudo.titulo;
  document.getElementById("secao-videos").hidden = false;
  await carregarVideos();
  limparFormVideo();
  document.getElementById("secao-videos").scrollIntoView({ behavior: "smooth" });
}

async function carregarVideos() {
  videosAbertos = await listarVideos(conteudoDosVideos.id);
  const tabela = document.getElementById("tabela-videos");
  tabela.innerHTML = "";
  if (videosAbertos.length === 0) {
    tabela.innerHTML = '<tr><td class="etiquetas">Nenhum vídeo ainda.</td></tr>';
  }
  for (const video of videosAbertos) {
    tabela.appendChild(criarLinhaDeVideo(video));
  }
}

function criarLinhaDeVideo(video) {
  const linha = document.createElement("tr");
  linha.innerHTML =
    '<td></td><td><div class="acoes">' +
    '<button class="botao secundario pequeno">Editar</button>' +
    '<button class="botao perigo pequeno">Excluir</button>' +
    "</div></td>";
  let nome = video.titulo;
  if (video.temporada != null) nome = "T" + video.temporada + "E" + video.numero + " · " + video.titulo;
  linha.querySelector("td").textContent = nome;
  const botoes = linha.querySelectorAll("button");
  botoes[0].onclick = function () { editarVideo(video); };
  botoes[1].onclick = function () { confirmarExclusaoDeVideo(video); };
  return linha;
}

// Deixa o formulário pronto para um vídeo novo, já sugerindo o próximo episódio.
function limparFormVideo() {
  videoEditando = null;
  formVideo.reset();
  document.getElementById("titulo-form-video").textContent = "Novo vídeo";
  const ultimo = videosAbertos[videosAbertos.length - 1];
  if (ultimo && ultimo.temporada != null) {
    formVideo.temporada.value = ultimo.temporada;
    formVideo.numero.value = ultimo.numero + 1;
  } else if (!ultimo) {
    formVideo.temporada.value = 1;
    formVideo.numero.value = 1;
  }
}

function editarVideo(video) {
  videoEditando = video;
  formVideo.titulo.value = video.titulo;
  formVideo.urlYoutube.value = textoOuVazio(video.urlYoutube);
  formVideo.temporada.value = textoOuVazio(video.temporada);
  formVideo.numero.value = textoOuVazio(video.numero);
  formVideo.fimAberturaSegundos.value = textoOuVazio(video.fimAberturaSegundos);
  document.getElementById("titulo-form-video").textContent = "Editar vídeo";
}

formVideo.onsubmit = async function (evento) {
  evento.preventDefault();
  const video = {
    titulo: formVideo.titulo.value,
    urlYoutube: formVideo.urlYoutube.value,
    temporada: numeroOuNulo(formVideo.temporada.value),
    numero: numeroOuNulo(formVideo.numero.value),
    fimAberturaSegundos: numeroOuNulo(formVideo.fimAberturaSegundos.value)
  };
  if (videoEditando) {
    await atualizarVideo(videoEditando.id, video);
  } else {
    await criarVideo(conteudoDosVideos.id, video);
  }
  await carregarVideos();
  limparFormVideo();
};

async function confirmarExclusaoDeVideo(video) {
  if (!confirm('Excluir o vídeo "' + video.titulo + '"?')) return;
  await excluirVideo(video.id);
  await carregarVideos();
  limparFormVideo();
}

carregarConteudos();
