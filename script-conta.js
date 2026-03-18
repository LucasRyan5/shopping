document.addEventListener('DOMContentLoaded', () => {
    // 1. Botão de Logout com confirmação
    const btnLogout = document.getElementById('btnLogout');
    if (btnLogout) {
        btnLogout.addEventListener('click', () => {
            if (confirm("Deseja realmente sair da sua conta?")) {
                window.location.href = "login.html";
            }
        });
    }

    // 2. Simulação de alteração de foto
    const btnPhoto = document.querySelector('.change-photo');
    if (btnPhoto) {
        btnPhoto.addEventListener('click', () => {
            alert("Aqui você abriria a galeria para escolher uma nova foto de perfil.");
        });
    }

    // 3. Efeito nos cards de configuração
    const items = document.querySelectorAll('.settings-item');
    items.forEach(item => {
        item.addEventListener('click', () => {
            const titulo = item.querySelector('strong').innerText;
            alert(`Acessando: ${titulo}... No sistema completo, aqui abririam os campos de edição.`);
        });
    });
});