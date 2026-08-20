function atualizarHora() {
  const agora = new Date();
  const hora = agora.getHours();
  let saudacao = "Olá, Tutor!";

  if (hora >= 5 && hora < 12) {
    saudacao = "Bom dia, Tutor! ☀️";
  } else if (hora >= 12 && hora < 18) {
    saudacao = "Boa tarde, Tutor! 🌤️";
  } else {
    saudacao = "Boa noite, Tutor! 🌙";
  }

  const elSaudacao = document.getElementById("saudacao");
  const elRelogio = document.getElementById("relogio");

  if (elSaudacao) {
    elSaudacao.textContent = saudacao;
  }

  if (elRelogio) {
    elRelogio.textContent = agora.toLocaleString("pt-BR", {
      dateStyle: "short",
      timeStyle: "medium"
    });
  }
}

// Garante o carregamento do DOM antes de rodar a função
document.addEventListener("DOMContentLoaded", function() {
  atualizarHora();
  setInterval(atualizarHora, 1000);
});