// Sistema de Carrinho - ISPC-Eletrónicos
let carrinho = JSON.parse(localStorage.getItem('angolaTechCart')) || [];

// Formatar preço
function formatPrice(price) {
    return price.toLocaleString('pt-AO', { minimumFractionDigits: 2 }) + ' Kz';
}

// Adicionar ao carrinho
function adicionarAoCarrinho(id, nome, preco, imagem) {
    const usuario = JSON.parse(localStorage.getItem('angolaTechUser'));
    
    if (!usuario && !localStorage.getItem('angolaTechLoggedIn')) {
        alert('Faça login ou crie uma conta para adicionar produtos ao carrinho!');
        window.location.href = 'login.html';
        return;
    }
    
    const existente = carrinho.find(item => item.id === id);
    if (existente) {
        existente.quantidade++;
    } else {
        carrinho.push({ id, nome, preco, imagem, quantidade: 1 });
    }
    
    salvarCarrinho();
    atualizarContadorCarrinho();
    renderizarCarrinho();
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = '<i class="bi bi-check-circle"></i> ' + nome + ' adicionado ao carrinho!';
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
}

// Remover do carrinho
function removerDoCarrinho(id) {
    carrinho = carrinho.filter(item => item.id !== id);
    salvarCarrinho();
    atualizarContadorCarrinho();
    renderizarCarrinho();
}

// Alterar quantidade
function alterarQuantidade(id, delta) {
    const item = carrinho.find(i => i.id === id);
    if (item) {
        item.quantidade += delta;
        if (item.quantidade <= 0) {
            removerDoCarrinho(id);
        } else {
            salvarCarrinho();
            atualizarContadorCarrinho();
            renderizarCarrinho();
        }
    }
}

// Salvar carrinho
function salvarCarrinho() {
    localStorage.setItem('angolaTechCart', JSON.stringify(carrinho));
}

// Atualizar contador
function atualizarContadorCarrinho() {
    const count = carrinho.reduce((total, item) => total + item.quantidade, 0);
    const cartCountElements = document.querySelectorAll('#cartCount');
    cartCountElements.forEach(el => {
        el.textContent = count;
    });
}

// Renderizar carrinho na sidebar
function renderizarCarrinho() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (!cartItems || !cartTotal) return;
    
    if (carrinho.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Seu carrinho está vazio</p>';
        cartTotal.textContent = '0,00 Kz';
        return;
    }
    
    cartItems.innerHTML = carrinho.map(item => `
        <div class="cart-item">
            <div class="cart-item-img">
                <img src="${item.imagem}" alt="${item.nome}" onerror="this.src='https://via.placeholder.com/60?text=ISPC'">
            </div>
            <div class="cart-item-info">
                <div class="cart-item-title">${item.nome}</div>
                <div class="cart-item-price">${formatPrice(item.preco)}</div>
                <div class="cart-qty">
                    <button onclick="alterarQuantidade(${item.id}, -1)">-</button>
                    <span>${item.quantidade}</span>
                    <button onclick="alterarQuantidade(${item.id}, 1)">+</button>
                    <button onclick="removerDoCarrinho(${item.id})" style="margin-left:10px; background:#dc3545; color:white; border:none; border-radius:50%; width:25px; height:25px; cursor:pointer;"><i class="bi bi-x-lg"></i></button>
                </div>
            </div>
        </div>
    `).join('');
    
    const total = carrinho.reduce((sum, item) => sum + (item.preco * item.quantidade), 0);
    cartTotal.textContent = formatPrice(total);
}

// Finalizar compra via WhatsApp
function finalizarCompra() {
    const usuario = JSON.parse(localStorage.getItem('angolaTechUser'));
    
    if (!usuario) {
        alert('Faça login para finalizar a compra!');
        window.location.href = 'login.html';
        return;
    }
    
    if (carrinho.length === 0) {
        alert('Seu carrinho está vazio!');
        return;
    }
    
    let mensagem = '🛒 *NOVO PEDIDO - ISPC-ELETRÓNICOS*%0A%0A';
    mensagem += '*Cliente:* ' + usuario.nome + '%0A';
    if (usuario.ispcaala) {
        mensagem += '*Estudante ISPCAÁLA* (10% OFF)%0A';
    }
    mensagem += '%0A*Produtos:*%0A';
    
    carrinho.forEach(item => {
        mensagem += `• ${item.quantidade}x ${item.nome} - ${formatPrice(item.preco * item.quantidade)}%0A`;
    });
    
    let total = carrinho.reduce((sum, item) => sum + (item.preco * item.quantidade), 0);
    
    if (usuario.ispcaala) {
        const desconto = total * 0.10;
        total = total - desconto;
        mensagem += `%0A*Desconto ISPCAÁLA (10%):* -${formatPrice(desconto)}%0A`;
    }
    
    mensagem += `%0A*Total: ${formatPrice(total)}*%0A%0A`;
    mensagem += '*Forma de Pagamento:*%0A';
    mensagem += '• Multicaixa Express%0A';
    mensagem += '• Transferência Bancária%0A%0A';
    mensagem += '📍 *Endereço para Entrega:*%0A';
    mensagem += 'Digite seu endereço completo...%0A%0A';
    mensagem += '📞 *Contato:* 956 352 826';
    
    window.open(`https://wa.me/244956352826?text=${mensagem}`, '_blank');
}

// ============================================
// FUNÇÃO PARA ATUALIZAR O NOME DO USUÁRIO
// ============================================
function atualizarNomeUsuarioGlobal() {
    const usuario = JSON.parse(localStorage.getItem('angolaTechUser'));
    const userBtn = document.getElementById('userBtn');
    const userBtnText = document.getElementById('userBtnText');
    
    if (usuario && userBtn) {
        const nome = usuario.nome.split(' ')[0];
        userBtn.innerHTML = `<i class="bi bi-person-check"></i> <span id="userBtnText">${nome}</span>`;
        userBtn.onclick = function() {
            window.location.href = 'perfil.html';
        };
    } else if (userBtn) {
        userBtn.innerHTML = `<i class="bi bi-person-circle"></i> <span id="userBtnText">Entrar</span>`;
        userBtn.onclick = function() {
            window.location.href = 'login.html';
        };
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    atualizarContadorCarrinho();
    renderizarCarrinho();
    atualizarNomeUsuarioGlobal();
    
    const cartBtn = document.getElementById('cartBtn');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    const closeCartBtn = document.querySelector('.close-cart');
    
    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            if (cartSidebar) cartSidebar.classList.add('open');
            if (cartOverlay) cartOverlay.classList.add('show');
        });
    }
    
    if (closeCartBtn) {
        closeCartBtn.addEventListener('click', () => {
            if (cartSidebar) cartSidebar.classList.remove('open');
            if (cartOverlay) cartOverlay.classList.remove('show');
        });
    }
    
    if (cartOverlay) {
        cartOverlay.addEventListener('click', () => {
            if (cartSidebar) cartSidebar.classList.remove('open');
            if (cartOverlay) cartOverlay.classList.remove('show');
        });
    }
    
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', finalizarCompra);
    }
});

console.log('🛒 Sistema de Carrinho ISPC-Eletrónicos carregado!');