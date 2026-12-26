// Verifica se a pessoa pediu menos animações no sistema
const menosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ===== 1. TEMA CLARO / ESCURO =====
const raiz = document.documentElement;          // é a tag <html>
const botaoTema = document.getElementById("botao-tema");

function aplicarTema(tema) {
  raiz.dataset.tema = tema;                     // cria o atributo data-tema
  botaoTema.textContent = tema === "claro" ? "Modo escuro" : "Modo claro";
}

// localStorage guarda a escolha; o try evita erro se o navegador bloquear
let temaSalvo = "escuro";
try { temaSalvo = localStorage.getItem("tema") || "escuro"; } catch (e) {}
aplicarTema(temaSalvo);

botaoTema.addEventListener("click", () => {
  const novo = raiz.dataset.tema === "claro" ? "escuro" : "claro";
  aplicarTema(novo);
  try { localStorage.setItem("tema", novo); } catch (e) {}
});

// ===== 2. EFEITO DE DIGITAÇÃO =====
const alvo = document.getElementById("digitando");
const frase = alvo.textContent;

if (!menosMovimento) {
  let posicao = 0;
  function digitar() {
    alvo.textContent = frase.slice(0, posicao); // mostra só o começo da frase
    posicao++;
    if (posicao <= frase.length) setTimeout(digitar, 55); // chama de novo em 55 ms
  }
  digitar();
}

// ===== 3. APARECER AO ROLAR =====
// O IntersectionObserver avisa quando um elemento entra na tela
if (!menosMovimento && "IntersectionObserver" in window) {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.remove("oculto");
        observador.unobserve(entrada.target);   // anima só uma vez
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".revelar").forEach((secao) => {
    secao.classList.add("oculto");
    observador.observe(secao);
  });
}