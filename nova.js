const dados = localStorage.getItem("agendamento");
const tabela = document.getElementById("dados");

if (dados) {
    const agendamento = JSON.parse(dados);
    tabela.innerHTML = `
        <tr>
            <td>${agendamento.curso}</td>
            <td>${agendamento.medico}</td>
            <td>${agendamento.data}</td>
            <td>${agendamento.hora}</td>
        </tr>
    `;
} else {
    tabela.innerHTML = '<tr><td colspan="4">Nenhum agendamento</td></tr>';
}