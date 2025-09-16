document.addEventListener("DOMContentLoaded", async () => {
    try {
        const res = await fetch('/solicitacoes-aprovadas');
        if (!res.ok) throw new Error('Erro ao buscar serviços aprovados');

        const dados = await res.json();
        const container = document.getElementById('contato-usuarios');

        if (dados.length === 0) {
            container.innerHTML = "<p>Nenhum serviço aprovado ainda.</p>";
            return;
        }

        dados.forEach(s => {
            const div = document.createElement('div');
            div.className = 'solicitacao';
            div.innerHTML = `
                <p><strong>Usuário:</strong> ${s.NOME_PESSOA_U}</p>
                <p><strong>Email:</strong> ${s.EMAIL_U}</p>
                <p><strong>Telefone:</strong> ${s.NUMERO_TELF_U}</p>
                <p><strong>Observação:</strong> ${s.OBS_SERVICO_SOLICITADOS}</p>
                <p><strong>Status:</strong> ${s.CONCLUIDO === 'C' ? 'Concluído' : 'Pendente'}</p>
                ${s.CONCLUIDO === 'P' 
                    ? `<button  class="btn-concluir" onclick="marcarConcluido(${s.ID_SERVICOS_SOLICITADOS}, this)">✅ Marcar como Concluído</button>` 
                    : ''}
            `;
            container.appendChild(div);
        });
    } catch (err) {
        alert("Erro: " + err.message);
    }
});

// Função para marcar como concluído
function marcarConcluido(idServico, botao) {
    fetch('/marcar-servico-concluido', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ id_servico: idServico })
    })
    .then(res => {
        if (!res.ok) throw new Error('Erro ao marcar como concluído');

        const div = botao.closest('.solicitacao');
         location.reload();
        alert('Serviço marcado como concluído!');
    })
    .catch(err => {
        console.error(err);
        alert('Erro: ' + err.message);
    });
}