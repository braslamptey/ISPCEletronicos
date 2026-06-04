// Variáveis Globais
let carrinho = JSON.parse(localStorage.getItem('angolaTechCart')) || [];
let usuarioLogado = localStorage.getItem('angolaTechUser') === 'true';
let userName = localStorage.getItem('angolaTechName') || '';
let currentCategory = 'todos';

// DOM Elements
const produtosGrid = document.getElementById('produtosGrid');
const cartCount = document.getElementById('cartCount');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const loginModal = document.getElementById('loginModal');
const userBtn = document.getElementById('userBtn');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

// Função para mostrar notificações
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `<i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i> ${message}`;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
}

// Função para formatar preço em Kz
function formatPrice(price) {
    return price.toLocaleString('pt-AO', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' Kz';
}

// Renderizar produtos
function renderizarProdutos() {
    if (!produtosGrid) return;
    
    let filtered = produtos;
    
    // Filtro por categoria
    if (currentCategory !== 'todos') {
        filtered = produtos.filter(p => p.categoria === currentCategory);
    }
    
    // Filtro por busca
    const searchTerm = searchInput?.value.toLowerCase().trim();
    if (searchTerm) {
        filtered = filtered.filter(p => 
            p.nome.toLowerCase().includes(searchTerm) || 
            p.descricao.toLowerCase().includes(searchTerm)
        );
    }
    
    produtosGrid.innerHTML = filtered.map(produto => `
        <div class="produto-card">
            <div class="produto-img">
                <img src="${produto.imagem}" alt="${produto.nome}" loading="lazy">
                ${produto.badge ? `<span class="produto-badge">${produto.badge}</span>` : ''}
            </div>
            <div class="produto-info">
                <h3 class="produto-titulo">${produto.nome}</h3>
                <p class="produto-desc">${produto.descricao}</p>
                <div class="produto-preco">${formatPrice(produto.preco)}</div>
                ${produto.precoAntigo ? `<div class="preco-antigo">De: ${formatPrice(produto.precoAntigo)}</div>` : ''}
                <div class="parcelamento">${produto.parcela}</div>
                <button class="btn-comprar" onclick="adicionarAoCarrinho(${produto.id})">
                    <i class="fas fa-cart-plus"></i> Comprar
                </button>
            </div>
        </div>
    `).join('');
}

// Adicionar ao carrinho
function adicionarAoCarrinho(id) {
    if (!usuarioLogado) {
        showNotification('Faça login para adicionar produtos ao carrinho!', 'error');
        loginModal.classList.add('show');
        return;
    }
    
    const produto = produtos.find(p => p.id === id);
    if (!produto) return;
    
    const existente = carrinho.find(item => item.id === id);
    if (existente) {
        existente.quantidade++;
    } else {
        carrinho.push({ ...produto, quantidade: 1 });
    }
    
    salvarCarrinho();
    atualizarContador();
    renderizarCarrinho();
    showNotification(`${produto.nome} adicionado ao carrinho!`);
}

// Remover do carrinho
function removerDoCarrinho(id) {
    carrinho = carrinho.filter(item => item.id !== id);
    salvarCarrinho();
    atualizarContador();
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
            atualizarContador();
            renderizarCarrinho();
        }
    }
}

// Salvar carrinho no localStorage
function salvarCarrinho() {
    localStorage.setItem('angolaTechCart', JSON.stringify(carrinho));
}

// Atualizar contador do carrinho
function atualizarContador() {
    const count = carrinho.reduce((total, item) => total + item.quantidade, 0);
    if (cartCount) cartCount.textContent = count;
}

// Renderizar carrinho na sidebar
function renderizarCarrinho() {
    if (!cartItems || !cartTotal) return;
    
    if (carrinho.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Seu carrinho está vazio</p>';
        cartTotal.textContent = '0,00 Kz';
        return;
    }
    
    cartItems.innerHTML = carrinho.map(item => `
        <div class="cart-item">
            <div class="cart-item-img">
                <img src="${item.imagem}" alt="${item.nome}">
            </div>
            <div class="cart-item-info">
                <div class="cart-item-title">${item.nome}</div>
                <div class="cart-item-price">${formatPrice(item.preco)}</div>
                <div class="cart-qty">
                    <button onclick="alterarQuantidade(${item.id}, -1)">-</button>
                    <span>${item.quantidade}</span>
                    <button onclick="alterarQuantidade(${item.id}, 1)">+</button>
                    <button onclick="removerDoCarrinho(${item.id})" style="margin-left:10px; background:#ff4444; color:white; border:none; border-radius:50%; width:25px; height:25px;">✕</button>
                </div>
            </div>
        </div>
    `).join('');
    
    const total = carrinho.reduce((sum, item) => sum + (item.preco * item.quantidade), 0);
    cartTotal.textContent = formatPrice(total);
}

// Finalizar compra via WhatsApp
function finalizarCompra() {
    if (!usuarioLogado) {
        showNotification('Faça login para finalizar a compra!', 'error');
        loginModal.classList.add('show');
        return;
    }
    
    if (carrinho.length === 0) {
        showNotification('Seu carrinho está vazio!', 'error');
        return;
    }
    
    let mensagem = '🛒 *NOVO PEDIDO - ANGOLA TECH STORE*%0A%0A';
    mensagem += '*Cliente:* ' + userName + '%0A';
    mensagem += '*Produtos:*%0A';
    
    carrinho.forEach(item => {
        mensagem += `• ${item.quantidade}x ${item.nome} - ${formatPrice(item.preco * item.quantidade)}%0A`;
    });
    
    const total = carrinho.reduce((sum, item) => sum + (item.preco * item.quantidade), 0);
    mensagem += `%0A*Total: ${formatPrice(total)}*%0A%0A`;
    mensagem += '*Forma de Pagamento:*%0A';
    mensagem += '• Transferência Bancária%0A';
    mensagem += '• Dinheiro na Entrega%0A';
    mensagem += '• Depósito%0A%0A';
    mensagem += '📍 *Endereço para Entrega:*%0A';
    mensagem += 'Digite seu endereço completo...%0A%0A';
    mensagem += '📞 *Telefone para contato:*';
    
    window.open(`https://wa.me/244923456789?text=${mensagem}`, '_blank');
}

// Login/Logout
function fazerLogin(nome, email) {
    usuarioLogado = true;
    userName = nome || email.split('@')[0];
    localStorage.setItem('angolaTechUser', 'true');
    localStorage.setItem('angolaTechName', userName);
    loginModal.classList.remove('show');
    atualizarUIUsuario();
    showNotification(`Bem-vindo(a), ${userName}!`);
}

function fazerLogout() {
    usuarioLogado = false;
    userName = '';
    localStorage.setItem('angolaTechUser', 'false');
    localStorage.removeItem('angolaTechName');
    atualizarUIUsuario();
    showNotification('Você saiu da sua conta');
}

function atualizarUIUsuario() {
    if (userBtn) {
        if (usuarioLogado && userName) {
            userBtn.innerHTML = `<i class="fas fa-user-check"></i> <span>${userName.split(' ')[0]}</span>`;
            userBtn.onclick = fazerLogout;
        } else {
            userBtn.innerHTML = `<i class="fas fa-user-circle"></i> <span>Entrar</span>`;
            userBtn.onclick = () => loginModal.classList.add('show');
        }
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    renderizarProdutos();
    atualizarContador();
    renderizarCarrinho();
    atualizarUIUsuario();
    
    // Filtros por categoria
    document.querySelectorAll('[data-categoria]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            currentCategory = link.dataset.categoria;
            document.querySelectorAll('[data-categoria]').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            renderizarProdutos();
        });
    });
    
    // Busca
    if (searchBtn) {
        searchBtn.addEventListener('click', renderizarProdutos);
    }
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') renderizarProdutos();
        });
    }
    
    // Carrinho
    const cartBtn = document.getElementById('cartBtn');
    const closeCartBtn = document.querySelector('.close-cart');
    
    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            cartSidebar.classList.add('open');
            cartOverlay.classList.add('show');
        });
    }
    
    if (closeCartBtn) {
        closeCartBtn.addEventListener('click', () => {
            cartSidebar.classList.remove('open');
            cartOverlay.classList.remove('show');
        });
    }
    
    if (cartOverlay) {
        cartOverlay.addEventListener('click', () => {
            cartSidebar.classList.remove('open');
            cartOverlay.classList.remove('show');
        });
    }
    
    // Checkout
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', finalizarCompra);
    }
    
    // Logo
    const logoLink = document.getElementById('logoLink');
    if (logoLink) {
        logoLink.addEventListener('click', (e) => {
            e.preventDefault();
            currentCategory = 'todos';
            if (searchInput) searchInput.value = '';
            renderizarProdutos();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    
    // Modal Login
    const closeModal = document.querySelector('.close-modal');
    if (closeModal) {
        closeModal.addEventListener('click', () => loginModal.classList.remove('show'));
    }
    
    window.addEventListener('click', (e) => {
        if (e.target === loginModal) loginModal.classList.remove('show');
    });
    
    // Google Login
    const googleBtn = document.getElementById('googleLogin');
    if (googleBtn) {
        googleBtn.addEventListener('click', () => fazerLogin('Usuário Google', 'user@gmail.com'));
    }
    
    // Facebook Login
    const facebookBtn = document.getElementById('facebookLogin');
    if (facebookBtn) {
        facebookBtn.addEventListener('click', () => fazerLogin('Usuário Facebook', 'user@fb.com'));
    }
    
    // Email Login Form
    const emailForm = document.getElementById('emailLoginForm');
    if (emailForm) {
        emailForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nome = document.getElementById('loginName')?.value;
            const email = document.getElementById('loginEmail')?.value;
            if (nome && email) {
                fazerLogin(nome, email);
            } else {
                showNotification('Preencha nome e email!', 'error');
            }
        });
    }
});

// Expor funções globalmente
window.adicionarAoCarrinho = adicionarAoCarrinho;
window.removerDoCarrinho = removerDoCarrinho;
window.alterarQuantidade = alterarQuantidade;
window.finalizarCompra = finalizarCompra;