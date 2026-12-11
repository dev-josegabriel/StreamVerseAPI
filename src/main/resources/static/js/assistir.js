const parametros = new URLSearchParams(location.search);
const conteudoId = parametros.get("id");
const videoEscolhido = Number(parametros.get("video"));

const nomeDoTipo = { FILME: "Filme", SERIE: "Série", ANIME: "Anime" };

let videos = [];
let videoAtual = null;
let proximoVideo = null;
let player = null;

// Tira o código do vídeo de um link do YouTube, como o usuário copiou do navegador.
function codigoDoYoutube(link) {
  if (!link) return null;
  const achado = link.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);
  if (achado) return achado[1];
  return null;
}

function nomeDoEpisodio(video) {
  if (video.temporada == null) return video.titulo;
  return "T" + video.temporada + "E" + video.numero + " · " + video.titulo;
}

function tempo(segundos) {
  const minutos = Math.floor(segundos / 60);
  const resto = String(segundos % 60).padStart(2, "0");
  return minutos + ":" + resto;
}

function mostrarMensagemNoPlayer(texto) {
  document.getElementById("youtube").outerHTML = '<div class="aviso" id="youtube"></div>';
  document.getElementById("youtube").textContent = texto;
}

function montarEpisodios() {
  const lista = document.getElementById("episodios");
  lista.innerHTML = ""; // tira o esqueleto
  for (const video of videos) {
    const item = document.createElement("li");
    item.innerHTML = '<a><img alt=""><div><strong></strong><small></small></div></a>';
    const link = item.querySelector("a");
    link.href = "assistir.html?id=" + conteudoId + "&video=" + video.id;
    if (video.id === videoAtual.id) link.classList.add("atual");
    const codigo = codigoDoYoutube(video.urlYoutube);
    if (codigo) item.querySelector("img").src = "https://img.youtube.com/vi/" + codigo + "/mqdefault.jpg";
    item.querySelector("strong").textContent = nomeDoEpisodio(video);
    if (video.segundosAssistidos > 0) {
      item.querySelector("small").textContent = "Parou em " + tempo(video.segundosAssistidos);
    } else {
      item.querySelector("small").textContent = "Não assistido";
    }
    lista.appendChild(item);
  }
}

async function carregar() {
  const conteudo = await buscarConteudo(conteudoId);
  document.getElementById("caminho").textContent = conteudo.titulo;
  document.getElementById("titulo").textContent = conteudo.titulo;
  document.getElementById("etiquetas").textContent = (nomeDoTipo[conteudo.tipo] || "") + " · " + (conteudo.genero || "");
  document.getElementById("descricao").textContent = conteudo.descricao || "";

  videos = await listarVideos(conteudoId);
  if (videos.length === 0) {
    mostrarMensagemNoPlayer("Este conteúdo ainda não tem vídeo. Cadastre no Painel.");
    return;
  }

  // O vídeo escolhido na URL, ou o primeiro da lista.
  videoAtual = videos[0];
  for (const video of videos) {
    if (video.id === videoEscolhido) videoAtual = video;
  }
  proximoVideo = videos[videos.indexOf(videoAtual) + 1];
  document.getElementById("proximo").hidden = !proximoVideo;

  montarEpisodios();

  if (!codigoDoYoutube(videoAtual.urlYoutube)) {
    mostrarMensagemNoPlayer("O link do YouTube deste vídeo não é válido. Corrija no Painel.");
    return;
  }
  carregarPlayerDoYoutube();
}

// ===== Player do YouTube =====

function carregarPlayerDoYoutube() {
  const script = document.createElement("script");
  script.src = "https://www.youtube.com/iframe_api";
  document.body.appendChild(script);
}

// O YouTube chama esta função quando o player dele está pronto para usar.
function onYouTubeIframeAPIReady() {
  player = new YT.Player("youtube", {
    videoId: codigoDoYoutube(videoAtual.urlYoutube),
    playerVars: { start: videoAtual.segundosAssistidos || 0, autoplay: 1, rel: 0 },
    events: { onStateChange: quandoMudarEstado, onError: quandoDerErro }
  });
}

function quandoMudarEstado(evento) {
  if (evento.data === YT.PlayerState.PAUSED) salvarOndeParou();
  if (evento.data === YT.PlayerState.ENDED) irParaProximo();
}

function quandoDerErro() {
  mostrarMensagemNoPlayer("Este vídeo não pode ser tocado aqui. Alguns vídeos do YouTube bloqueiam a incorporação.");
}

function estaTocando() {
  return player && player.getPlayerState && player.getPlayerState() === YT.PlayerState.PLAYING;
}

function salvarOndeParou() {
  const segundos = Math.floor(player.getCurrentTime());
  salvarProgresso(videoAtual.id, segundos);
}

// A cada 10 segundos, salva onde parou, se o vídeo estiver tocando.
setInterval(function () {
  if (estaTocando()) salvarOndeParou();
}, 10000);

// A cada segundo, mostra o botão de pular abertura só antes do fim da abertura.
setInterval(function () {
  const botao = document.getElementById("pular-abertura");
  if (!player || !player.getCurrentTime || !videoAtual.fimAberturaSegundos) {
    botao.hidden = true;
    return;
  }
  botao.hidden = player.getCurrentTime() >= videoAtual.fimAberturaSegundos;
}, 1000);

function pularAbertura() {
  player.seekTo(videoAtual.fimAberturaSegundos, true);
  player.playVideo(); // se estava pausado, já volta a tocar
}

function irParaProximo() {
  if (proximoVideo) {
    location.href = "assistir.html?id=" + conteudoId + "&video=" + proximoVideo.id;
  }
}

// Se a API responder com erro (conteúdo inexistente ou API desligada), avisa no player.
carregar().catch(function () {
  document.getElementById("episodios").innerHTML = "";
  mostrarMensagemNoPlayer("Não foi possível carregar este conteúdo. A API está rodando?");
});
