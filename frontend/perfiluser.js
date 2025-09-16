document.addEventListener("DOMContentLoaded", async function () {
    try {
        const response = await fetch('/session');
        if (!response.ok) throw new Error('Sessão não encontrada');

        const user = await response.json();

        const inputNome = document.getElementById("userName");
        if (inputNome && user.nome) {
            inputNome.value = user.nome;
        }

    } catch (err) {
        console.log("Usuário não logado ou erro na sessão:", err.message);
    }
});

    const msg = sessionStorage.getItem('notificacao');
    if (msg) {
        alert(msg); // mostra a mensagem
        sessionStorage.removeItem('notificacao'); // limpa depois
    }
