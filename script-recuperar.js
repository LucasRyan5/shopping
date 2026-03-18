document.addEventListener('DOMContentLoaded', () => {
    const recoverForm = document.getElementById('recoverForm');
    const step1 = document.getElementById('step1');
    const step2 = document.getElementById('step2');
    const userEmailSpan = document.getElementById('userEmail');

    if (recoverForm) {
        recoverForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const emailInput = document.getElementById('email').value;
            const btn = document.getElementById('btnRecover');

            // Feedback visual de carregamento
            btn.innerText = "Enviando...";
            btn.disabled = true;
            btn.style.opacity = "0.7";

            // Simulação de envio para servidor
            setTimeout(() => {
                userEmailSpan.innerText = emailInput;
                
                // Animação de troca de tela
                step1.style.display = 'none';
                step2.style.display = 'block';
                step2.style.animation = 'fadeIn 0.5s ease';
            }, 1800);
        });
    }
});