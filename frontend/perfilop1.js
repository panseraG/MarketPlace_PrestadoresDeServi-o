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

document.addEventListener("DOMContentLoaded", async () => {
    try {
        const res = await fetch('/dados-operador');
        if (!res.ok) throw new Error('Erro ao buscar dados do operador');

        const dados = await res.json();

        const inputNome = document.getElementById("userName");
        const inputDescricao = document.getElementById("professionalDescription");

        if (inputNome && dados.NOME_PESSOA_O) inputNome.value = dados.NOME_PESSOA_O;
        if (inputDescricao && dados.DESCRICAO) inputDescricao.value = dados.DESCRICAO;

        //carregar imagem futuramente:
        // if (dados.FOTO) mostrarImagem(dados.FOTO); 

    } catch (err) {
        console.error("Erro ao carregar dados do operador:", err.message);
    }
});

async function saveProfile() {
    const descricao = document.getElementById("professionalDescription").value.trim();

    const res = await fetch('/updateoperador', {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ descricao }) 
    });

    const texto = await res.text();
    alert(texto);
}


