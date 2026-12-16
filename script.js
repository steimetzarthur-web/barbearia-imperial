const formulario = document.getElementById("agendamento");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Agendamento recebido com sucesso!");

    formulario.reset();
});
const campoData = document.querySelector('#agendamento input[type="date"]');

const hoje = new Date().toISOString().split("T")[0];

campoData.min = hoje;