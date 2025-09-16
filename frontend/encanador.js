async function enviarRequisicao(idOperador, nome) {
    const observacao = prompt(`Descreva o serviço que deseja solicitar a ${nome}:`);
    if (!observacao) return;

    try {
        const res = await fetch('/enviarRequisicao', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                idOperador,
                observacao
            })
        });

        const texto = await res.text();
        alert(texto);
    } catch (err) {
        alert('Erro ao enviar requisição: ' + err.message);
    }
}
