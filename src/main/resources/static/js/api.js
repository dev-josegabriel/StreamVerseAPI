// A conversa do site com a API do StreamVerse.
// Uma função para cada endpoint. Toda chamada à API passa por este arquivo.
// O axios monta a requisição, envia e já devolve a resposta convertida de JSON.

// Endereço da API. Depois do deploy, troque pelo endereço do Render.
const API = "http://localhost:8080";

// ===== Conteúdos =====

async function listarConteudos(genero) {
  const resposta = await axios.get(API + "/conteudos", { params: { genero: genero } });
  return resposta.data;
}

async function buscarConteudo(id) {
  const resposta = await axios.get(API + "/conteudos/" + id);
  return resposta.data;
}

async function criarConteudo(conteudo) {
  const resposta = await axios.post(API + "/conteudos", conteudo);
  return resposta.data;
}

async function atualizarConteudo(id, conteudo) {
  const resposta = await axios.put(API + "/conteudos/" + id, conteudo);
  return resposta.data;
}

async function excluirConteudo(id) {
  await axios.delete(API + "/conteudos/" + id);
}

// ===== Vídeos =====

async function listarVideos(conteudoId) {
  const resposta = await axios.get(API + "/conteudos/" + conteudoId + "/videos");
  return resposta.data;
}

async function criarVideo(conteudoId, video) {
  const resposta = await axios.post(API + "/conteudos/" + conteudoId + "/videos", video);
  return resposta.data;
}

async function atualizarVideo(id, video) {
  const resposta = await axios.put(API + "/videos/" + id, video);
  return resposta.data;
}

async function excluirVideo(id) {
  await axios.delete(API + "/videos/" + id);
}

async function salvarProgresso(id, segundosAssistidos) {
  await axios.put(API + "/videos/" + id + "/progresso", { segundosAssistidos: segundosAssistidos });
}
