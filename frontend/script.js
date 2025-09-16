document.addEventListener("DOMContentLoaded", async function () {
    try {
        const response = await fetch('/session');
        if (!response.ok) throw new Error('Não logado');

        const user = await response.json();

        // Esconde menu login
        const menuLogin = document.getElementById("menulogin");
        if (menuLogin) menuLogin.style.display = "none";

        // Mostra perfil
        const perfilContainer = document.getElementById("perfil-container");
        if (perfilContainer) perfilContainer.style.display = "flex";

        // Foto do perfil
        const fotoPerfil = document.getElementById("foto-perfil");
        if (user.foto && fotoPerfil) {
            fotoPerfil.src = user.foto;
        }

        // Define o destino do link da foto
        const linkPerfil = document.getElementById("link-perfil");
        if (linkPerfil) {
            if (user.tipo === 'O') {
                linkPerfil.href = "perfilOp.html";
            } else if (user.tipo === 'U') {
                linkPerfil.href = "perfilUser.html";
            } else {
                linkPerfil.href = "#";
            }
        }

        // Botão logout
        const logoutBtn = document.getElementById("logoutBtn");
        if (logoutBtn) {
            logoutBtn.style.display = "inline-block";
            logoutBtn.addEventListener("click", async () => {
                const res = await fetch('/logout', { method: 'POST' });
                if (res.ok) {
                    window.location.href = '/entrar.html';
                } else {
                    alert('Erro ao sair');
                }
            });
        }

    } catch (err) {
        console.log("Usuário não está logado");
    }
});
