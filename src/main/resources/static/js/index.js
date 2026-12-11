const parametros = new URLSearchParams(location.search);
const tipoEscolhido = parametros.get("tipo");
const generoEscolhido = parametros.get("genero");

const nomeDoTipo = { FILME: "Filme", SERIE: "Série", ANIME: "Anime" };

// Tira o código do vídeo de um link do YouTube, como o usuário copiou do navegador.
function codigoDoYoutube(link) {
  if (!link) return null;
  const achado = link.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);
  if (achado) return achado[1];
  return null;
}

// Imagem do conteúdo: o banner, a capa ou, se os dois vierem vazios,
// a miniatura do primeiro vídeo do YouTube (todo vídeo tem essa).
async function imagemDoConteudo(conteudo) {
  if (conteudo.urlBanner) return conteudo.urlBanner;
  if (conteudo.urlCapa) return conteudo.urlCapa;
  const videos = await listarVideos(conteudo.id);
  for (const video of videos) {
    const codigo = codigoDoYoutube(video.urlYoutube);
    if (codigo) return "https://img.youtube.com/vi/" + codigo + "/hqdefault.jpg";
  }
  return null;
}

function etiquetas(conteudo) {
  let texto = nomeDoTipo[conteudo.tipo] || "";
  if (conteudo.genero) texto = texto + " · " + conteudo.genero;
  return texto;
}

function filtrarPorTipo(conteudos, tipo) {
  const encontrados = [];
  for (const conteudo of conteudos) {
    if (conteudo.tipo === tipo) encontrados.push(conteudo);
  }
  return encontrados;
}

function marcarMenu() {
  const id = tipoEscolhido ? "menu-" + tipoEscolhido : "menu-inicio";
  const item = document.getElementById(id);
  if (item && !generoEscolhido) item.classList.add("ativo");
}

async function mostrarHero(conteudos) {
  let destaque = conteudos[0];
  for (const conteudo of conteudos) {
    if (conteudo.urlBanner) {
      destaque = conteudo;
      break;
    }
  }
  document.getElementById("hero-titulo").textContent = destaque.titulo;
  document.getElementById("hero-etiquetas").textContent = etiquetas(destaque);
  document.getElementById("hero-descricao").textContent = destaque.descricao || "";
  document.getElementById("hero-assistir").href = "assistir.html?id=" + destaque.id;
  const hero = document.getElementById("hero");
  hero.hidden = false;
  const imagem = await imagemDoConteudo(destaque);
  if (imagem) hero.style.backgroundImage = "url(" + JSON.stringify(imagem) + ")";
}

async function preencherImagem(cartao, conteudo) {
  const imagem = await imagemDoConteudo(conteudo);
  if (imagem) {
    cartao.querySelector("img").src = imagem;
  } else {
    cartao.querySelector("img").outerHTML = '<div class="sem-imagem"></div>';
  }
}

function criarCartao(conteudo) {
  const cartao = document.createElement("a");
  cartao.className = "cartao";
  cartao.href = "assistir.html?id=" + conteudo.id;
  cartao.innerHTML = '<div class="arte"><img alt=""></div><h3></h3><p></p>';
  cartao.querySelector("h3").textContent = conteudo.titulo;
  cartao.querySelector("p").textContent = etiquetas(conteudo);
  preencherImagem(cartao, conteudo);
  return cartao;
}

function montarPrateleira(titulo, conteudos) {
  if (conteudos.length === 0) return;
  const secao = document.createElement("section");
  secao.className = "prateleira";
  secao.innerHTML = '<h2></h2><div class="fileira"></div>';
  secao.querySelector("h2").textContent = titulo;
  for (const conteudo of conteudos) {
    secao.querySelector(".fileira").appendChild(criarCartao(conteudo));
  }
  document.getElementById("prateleiras").appendChild(secao);
}

// Cada gênero abre a página filtrada por GET /conteudos?genero=
function montarGeneros(conteudos) {
  const generos = [];
  for (const conteudo of conteudos) {
    if (conteudo.genero && !generos.includes(conteudo.genero)) generos.push(conteudo.genero);
  }
  if (generos.length === 0) return;
  const secao = document.createElement("section");
  secao.className = "prateleira";
  secao.innerHTML = '<h2>Explore por gênero</h2><div class="generos"></div>';
  for (const genero of generos) {
    const link = document.createElement("a");
    link.href = "index.html?genero=" + encodeURIComponent(genero);
    link.textContent = genero;
    secao.querySelector(".generos").appendChild(link);
  }
  document.getElementById("prateleiras").appendChild(secao);
}

function mostrarAviso(titulo, texto) {
  const aviso = document.createElement("div");
  aviso.className = "aviso";
  aviso.innerHTML = "<h1></h1><p></p>";
  aviso.querySelector("h1").textContent = titulo;
  aviso.querySelector("p").innerHTML = texto;
  document.querySelector("main").appendChild(aviso);
}

async function carregar() {
  marcarMenu();
  const conteudos = await listarConteudos(generoEscolhido);
  document.getElementById("esqueleto").remove();
  let lista = conteudos;
  if (tipoEscolhido) lista = filtrarPorTipo(conteudos, tipoEscolhido);

  if (lista.length === 0) {
    mostrarAviso("Nada por aqui ainda", 'Cadastre um conteúdo no <a href="admin.html">Painel</a>.');
    return;
  }

  mostrarHero(lista);

  if (generoEscolhido) {
    montarPrateleira("Gênero: " + generoEscolhido, lista);
  } else if (tipoEscolhido) {
    montarPrateleira(nomeDoTipo[tipoEscolhido] + "s", lista);
  } else {
    montarPrateleira("Filmes", filtrarPorTipo(conteudos, "FILME"));
    montarPrateleira("Séries", filtrarPorTipo(conteudos, "SERIE"));
    montarPrateleira("Animes", filtrarPorTipo(conteudos, "ANIME"));
    montarGeneros(conteudos);
  }
}

carregar().catch(function () {
  document.getElementById("esqueleto").remove();
  mostrarAviso("Não consegui falar com a API", "Confira se ela está rodando em localhost:8080.");
});
