document.addEventListener('DOMContentLoaded', () => {
    // 1. DADOS SIMULADOS (No real, viriam do LocalStorage ou Banco de Dados)
    let carrinho = [
        { id: 1, nome: "Fone Bluetooth TWS i12", preco: 29.90, qtd: 1, img: "https://picsum.photos/100/100?random=1" },
        { id: 2, nome: "Smartwatch Ultra Série 8", preco: 145.00, qtd: 1, img: "https://picsum.photos/100/100?random=2" }
    ];

    const listElement = document.getElementById('cartItemsList');
    const totalElement = document.getElementById('totalValue');
    const subtotalElement = document.getElementById('subtotalValue');

    function renderCarrinho() {
        if (carrinho.length === 0) {
            listElement.innerHTML = "<h3>Seu carrinho está vazio 😢</h3>";
            atualizarTotais();
            return;
        }

        listElement.innerHTML = carrinho.map((item, index) => `
            <div class="cart-item">
                <img src="${item.img}" alt="${item.nome}">
                <div class="item-info">
                    <h4>${item.nome}</h4>
                    <span class="item-price">R$ ${item.preco.toFixed(2).replace('.', ',')}</span>
                </div>
                <div class="item-controls">
                    <button class="qty-btn" onclick="alterarQtd(${index}, -1)">-</button>
                    <span>${item.qtd}</span>
                    <button class="qty-btn" onclick="alterarQtd(${index}, 1)">+</button>
                    <button class="remove-btn" onclick="removerItem(${index})"><i class="ph ph-trash"></i></button>
                </div>
            </div>
        `).join('');

        atualizarTotais();
    }

    window.alterarQtd = (index, valor) => {
        if (carrinho[index].qtd + valor > 0) {
            carrinho[index].qtd += valor;
            renderCarrinho();
        }
    };

    window.removerItem = (index) => {
        carrinho.splice(index, 1);
        renderCarrinho();
    };

    function atualizarTotais() {
        const total = carrinho.reduce((acc, item) => acc + (item.preco * item.qtd), 0);
        const formatado = `R$ ${total.toFixed(2).replace('.', ',')}`;
        if(totalElement) totalElement.innerText = formatado;
        if(subtotalElement) subtotalElement.innerText = formatado;
    }

    // 4. FINALIZAR VIA WHATSAPP
    document.getElementById('btnFinalizar').addEventListener('click', () => {
        if (carrinho.length === 0) return alert("Seu carrinho está vazio!");

        let mensagem = "Olá! Gostaria de fazer o seguinte pedido:\n\n";
        carrinho.forEach(item => {
            mensagem += `✅ ${item.qtd}x ${item.nome} - R$ ${item.preco}\n`;
        });
        mensagem += `\n*Total: ${totalElement.innerText}*`;

        const fone = "5521965693094";
        window.open(`https://wa.me/${fone}?text=${encodeURIComponent(mensagem)}`, '_blank');
    });

    renderCarrinho();
});