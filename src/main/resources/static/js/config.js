// Personalize o seu site aqui. Mude, salve e recarregue a página.
const CONFIG = {
  nome: "StreamVerse",
  corDestaque: "#c6f135" // uma cor clara fica melhor no fundo escuro
};

// Aplica as escolhas acima na página aberta.
document.getElementById("nome-do-site").textContent = CONFIG.nome;
document.title = document.title + " · " + CONFIG.nome;
document.documentElement.style.setProperty("--destaque", CONFIG.corDestaque);
