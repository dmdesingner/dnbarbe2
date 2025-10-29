document.getElementById("formAgendamento").addEventListener("submit", function(e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const data = document.getElementById("data").value;
  const servico = document.getElementById("servico").value;

  const mensagem = document.getElementById("mensagemAgendamento");

  if (nome && data && servico) {
    mensagem.innerText = `✅ ${nome}, seu agendamento para ${servico} foi registrado para ${new Date(data).toLocaleString("pt-BR")}.`;
    mensagem.style.color = "#f1c40f";
    this.reset();
  } else {
    mensagem.innerText = "⚠️ Preencha todos os campos corretamente.";
    mensagem.style.color = "red";
  }
});
