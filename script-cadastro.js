document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('registerForm');

    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const pass = document.getElementById('password').value;
            const confirmPass = document.getElementById('confirmPassword').value;
            const btn = document.getElementById('btnRegister');

            // 1. Validação de Senha
            if (pass !== confirmPass) {
                alert("❌ As senhas não coincidem! Verifique e tente novamente.");
                return;
            }

            if (pass.length < 6) {
                alert("⚠️ A senha deve ter pelo menos 6 caracteres.");
                return;
            }

            // 2. Feedback visual de carregamento
            btn.innerText = "Criando sua conta...";
            btn.disabled = true;
            btn.style.opacity = "0.7";
            btn.style.cursor = "not-allowed";

            // 3. Simulação de Sucesso e Redirecionamento
            setTimeout(() => {
                alert("✅ Conta criada com sucesso! Agora, faça login para acessar sua conta.");
                
                // Redireciona para a página de LOGIN
                window.location.href = "login.html"; 
            }, 2000);
        });
    }
});