document.addEventListener("DOMContentLoaded", async () => {
    try {
        const res = await fetch('/solicitacoes');
        if (!res.ok) throw new Error('Não foi possível carregar as solicitações');

        const solicitacoes = await res.json();
        const container = document.getElementById('lista-solicitacoes');

        if (solicitacoes.length === 0) {
            container.innerHTML = "<p>Nenhuma solicitação pendente.</p>";
            return;
        }

        solicitacoes.forEach(s => {
            const div = document.createElement('div');
            div.className = "solicitacao";
            div.innerHTML = `
           <strong>Usuário:</strong> ${s.nome_usuario}<br>
           <strong>Observação:</strong> ${s.OBS_SERVICO_SOLICITADOS}<br>
           <strong>Status:</strong> Pendente<br>
           <strong>ID:</strong> ${s.ID_SERVICO} <br>
           <button class="aceitar" data-id="${s.ID_SERVICO}">Aprovar</button>
           <button class="recusar" data-id="${s.ID_SERVICO}">Recusar</button>
    `;
            container.appendChild(div);
        });

    } catch (err) {
        alert("Erro: " + err.message);
    }
});

document.addEventListener('click', async (e) => {
    if (e.target.classList.contains('aceitar')) {
        const id = e.target.dataset.id;
        const res = await fetch('/aprovar-solicitacao', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id_servico: id })
        });
        if (res.ok) {
            alert('Solicitação aprovada!');
            location.reload();
        } else {
            alert('Erro ao aprovar solicitação')
            ;
        }
    }

    if (e.target.classList.contains('recusar')) {
        const id = e.target.dataset.id;
        const res = await fetch('/recusar-solicitacao', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id_servico: id })
        });
        if (res.ok) {
            alert('Solicitação recusada!');
            location.reload();
        } else {
            alert('Erro ao recusar solicitação');
        }
    }
});

function aprovarSolicitacao(id_servico) {
    fetch('/aprovar-solicitacao', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id_servico })
    })
    .then(res => res.json())
    .then(data => {

        sessionStorage.setItem('notificacao', data.mensagem);

        window.location.href = '/perfilUser.html';
    })
    .catch(err => alert('Erro ao aprovar: ' + err.message));
}

