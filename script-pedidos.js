document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. LÓGICA DE RASTREIO ---
    const btnTrack = document.getElementById('btnTrack');
    const trackInput = document.getElementById('trackInput');
    const resultDiv = document.getElementById('trackResult');

    if (btnTrack) {
        btnTrack.addEventListener('click', function() {
            const code = trackInput.value.trim();

            if (code.length < 5) {
                alert("Por favor, insira um código válido.");
                return;
            }

            // Simula o carregamento
            this.innerText = "Buscando...";
            this.disabled = true;

            setTimeout(() => {
                if (resultDiv) {
                    resultDiv.style.display = 'block';
                    resultDiv.scrollIntoView({ behavior: 'smooth' });
                }
                this.innerText = "Rastrear";
                this.disabled = false;
            }, 1200);
        });
    }

    // --- 2. LÓGICA DE ACESSO RESTRITO ---
    // Simulação: mude para 'true' quando o usuário fizer login
    let usuarioLogado = false; 

    // Usamos querySelectorAll para pegar TODOS os links protegidos
    const linksPedidos = document.querySelectorAll('.link-restrito');

    linksPedidos.forEach(link => {
        link.addEventListener('click', (e) => {
            if (!usuarioLogado) {
                e.preventDefault();
                alert("Ops! Você precisa estar logado para acessar esta área.");
                window.location.href = "login.html";
            }
        });
    });

});