document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. CONFIGURAÇÃO DOS DADOS (PRODUTOS) ---
    const listaProdutos = [
        { id: 1, nome: "Fone Bluetooth TWS i12", preco: "29,90", sold: "1.2k", img: "https://picsum.photos/400/400?random=1", link: "produto.html" },
        { id: 2, nome: "Smartwatch Ultra Série 8", preco: "145,00", sold: "850", img: "https://picsum.photos/400/400?random=2", link: "#" },
        { id: 3, nome: "Mini Umidificador LED", preco: "39,90", sold: "2.4k", img: "https://picsum.photos/400/400?random=3", link: "#" },
        { id: 4, nome: "Teclado Mecânico RGB", preco: "189,00", sold: "430", img: "https://picsum.photos/400/400?random=4", link: "#" },
        { id: 5, nome: "Kit 10 Pares de Meia Algodão", preco: "34,90", sold: "5.1k", img: "https://picsum.photos/400/400?random=5", link: "#" },
        { id: 6, nome: "Carregador Rápido 20W Turbo", preco: "45,00", sold: "3.2k", img: "https://picsum.photos/400/400?random=6", link: "#" }
    ];

    // --- 2. RENDERIZAR VITRINE ---
    const grid = document.getElementById('productGrid');
    if(grid) {
        grid.innerHTML = listaProdutos.map(p => `
            <div class="product-card" onclick="window.location.href='${p.link}'">
                <img src="${p.img}" alt="${p.nome}" loading="lazy">
                <div class="p-info">
                    <h3 class="p-title">${p.nome}</h3>
                    <span class="p-price">R$ ${p.preco}</span>
                    <div class="p-footer">
                        <span>⭐ 4.9</span>
                        <span>${p.sold} vendidos</span>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // --- 3. CRONÔMETRO DE OFERTA ---
    function iniciarTimer(horas) {
        const display = document.getElementById('countdown') || document.getElementById('mainTimer');
        if(!display) return;

        let tempo = horas * 3600;
        setInterval(() => {
            let h = Math.floor(tempo / 3600);
            let m = Math.floor((tempo % 3600) / 60);
            let s = tempo % 60;

            const f = (n) => n < 10 ? "0"+n : n;
            display.innerText = `${f(h)}:${f(m)}:${f(s)}`;
            
            if (tempo > 0) tempo--;
        }, 1000);
    }
    iniciarTimer(3); // 3 horas de oferta

    // --- 4. REDES SOCIAIS (WHATSAPP, INSTA, TIKTOK) ---
    
    // WhatsApp
    const whatsappIcon = document.querySelector('.ph-whatsapp-logo');
    if (whatsappIcon && whatsappIcon.parentElement) {
        const whatsappLink = whatsappIcon.parentElement;
        const seuNumero = "5521965693094";
        const mensagem = encodeURIComponent("Olá! Gostaria de tirar uma dúvida sobre um produto do site.");
        whatsappLink.href = `https://wa.me/${seuNumero}?text=${mensagem}`;
        whatsappLink.target = "_blank";
    }

    // Instagram
    const instagramIcon = document.querySelector('.ph-instagram-logo');
    if (instagramIcon && instagramIcon.parentElement) {
        const instagramLink = instagramIcon.parentElement;
        const seuUsuarioInsta = "seu_usuario"; 
        instagramLink.href = `https://www.instagram.com/${seuUsuarioInsta}`;
        instagramLink.target = "_blank";
    }

    // TikTok
    const tiktokIcon = document.querySelector('.ph-tiktok-logo');
    if (tiktokIcon && tiktokIcon.parentElement) {
        const tiktokLink = tiktokIcon.parentElement;
        const seuUsuarioTikTok = "seu_usuario";
        tiktokLink.href = `https://www.tiktok.com/@${seuUsuarioTikTok}`;
        tiktokLink.target = "_blank";
    }

    // --- 5. ACESSO RESTRITO (LOGIN) ---
    const linksRestritos = document.querySelectorAll('.link-restrito');
    linksRestritos.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.href = "login.html";
        });
    });

}); // FIM DO DOMCONTENTLOADED

// --- 6. SPLASH SCREEN (EFEITO DE ENTRADA) ---
window.addEventListener('load', () => {
    const splash = document.getElementById('splash-screen');
    if(splash) {
        setTimeout(() => {
            splash.style.opacity = '0';
            setTimeout(() => {
                splash.style.display = 'none';
            }, 800);
        }, 1500);
    }
});
document.addEventListener('DOMContentLoaded', () => {
    // Seleciona todos os itens com a classe link-restrito (incluindo o novo carrinho)
    const linksProtegidos = document.querySelectorAll('.link-restrito');

    linksProtegidos.forEach(item => {
        item.addEventListener('click', (event) => {
            event.preventDefault(); // Impede de abrir o carrinho agora
            
            alert("Para acessar seu carrinho, por favor faça login.");
            window.location.href = "login.html"; // Redireciona
        });
    });
});