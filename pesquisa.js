// ============================================
// SISTEMA DE PESQUISA - ISPC-Eletrónicos
// ============================================

// Elementos DOM da pesquisa
const searchInput = document.getElementById('searchInput');
const searchClear = document.getElementById('searchClear');
const searchDropdown = document.getElementById('searchDropdown');
const searchResultsSection = document.getElementById('searchResultsSection');
const produtosGridSearch = document.getElementById('produtosGridSearch');
const searchResultsTitle = document.getElementById('searchResultsTitle');
const categoriasSection = document.getElementById('categoriasSection');

// Debounce para não pesquisar a cada tecla
let searchTimeout;

// Evento de digitação na barra de pesquisa
if (searchInput) {
    searchInput.addEventListener('input', function() {
        const termo = this.value.trim();
        
        // Mostrar/ocultar botão de limpar
        if (searchClear) {
            if (termo.length > 0) {
                searchClear.classList.add('visible');
            } else {
                searchClear.classList.remove('visible');
            }
        }
        
        // Limpar timeout anterior
        clearTimeout(searchTimeout);
        
        if (termo.length >= 2) {
            // Aguardar 300ms antes de pesquisar (evita muitas chamadas)
            searchTimeout = setTimeout(() => {
                mostrarSugestoes(termo);
            }, 300);
        } else {
            searchDropdown.classList.remove('active');
        }
    });
    
    // Ao focar, mostrar sugestões se já tiver texto
    searchInput.addEventListener('focus', function() {
        const termo = this.value.trim();
        if (termo.length >= 2) {
            mostrarSugestoes(termo);
        }
    });
    
    // Enter para pesquisar
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            realizarPesquisa();
            searchDropdown.classList.remove('active');
        }
    });
}

// Fechar dropdown ao clicar fora
document.addEventListener('click', function(e) {
    if (!e.target.closest('.search-container')) {
        if (searchDropdown) searchDropdown.classList.remove('active');
    }
});

// Mostrar sugestões rápidas
function mostrarSugestoes(termo) {
    if (!searchDropdown) return;
    
    const termoLower = termo.toLowerCase();
    
    // Filtrar produtos
    const resultados = produtos.filter(produto => 
        produto.nome.toLowerCase().includes(termoLower) || 
        produto.descricao.toLowerCase().includes(termoLower) ||
        (produto.categoria && produto.categoria.toLowerCase().includes(termoLower))
    ).slice(0, 6); // Máximo 6 sugestões
    
    if (resultados.length === 0) {
        searchDropdown.innerHTML = `
            <div class="search-no-results">
                <i class="fas fa-search"></i>
                <p>Nenhum produto encontrado para "${termo}"</p>
                <p style="font-size: 12px; margin-top: 5px;">Pressione Enter para buscar em todas as categorias</p>
            </div>
        `;
    } else {
        searchDropdown.innerHTML = `
            <div class="search-result-header">Sugestões (${resultados.length} encontrados)</div>
            ${resultados.map(produto => `
                <div class="search-result-item" onclick="selecionarProdutoPesquisa(${produto.id})">
                    <div class="search-result-img">
                        <img src="${produto.imagem}" alt="${produto.nome}" onerror="this.src='https://via.placeholder.com/50?text=ISPC'">
                    </div>
                    <div class="search-result-info">
                        <div class="search-result-name">${destacarTermo(produto.nome, termo)}</div>
                        <div class="search-result-category">
                            ${getCategoriaNome(produto.categoria)}
                            ${produto.badge ? `<span class="result-badge">${produto.badge}</span>` : ''}
                        </div>
                    </div>
                    <div class="search-result-price">${formatPricePesquisa(produto.preco)}</div>
                </div>
            `).join('')}
            <div style="padding: 10px; text-align: center; border-top: 1px solid #f0f0f0;">
                <button onclick="realizarPesquisa()" style="background: #FF4500; color: white; border: none; padding: 8px 20px; border-radius: 20px; cursor: pointer; font-size: 13px;">
                    <i class="fas fa-search"></i> Ver todos os resultados
                </button>
            </div>
        `;
    }
    
    searchDropdown.classList.add('active');
}

// Destacar termo pesquisado
function destacarTermo(texto, termo) {
    const regex = new RegExp(`(${termo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return texto.replace(regex, '<mark>$1</mark>');
}

// Formatar preço para pesquisa
function formatPricePesquisa(price) {
    return price.toLocaleString('pt-AO', { minimumFractionDigits: 0 }) + ' Kz';
}

// Obter nome da categoria
function getCategoriaNome(categoria) {
    const nomes = {
        'gamer': '🎮 PC Gamer',
        'notebook': '💻 Notebook',
        'monitor': '🖥️ Monitor',
        'periferico': '⌨️ Periférico',
        'acessorio': '🎧 Acessório',
        'componente': '🔧 Componente'
    };
    return nomes[categoria] || categoria || 'Produto';
}

// Selecionar produto da sugestão
function selecionarProdutoPesquisa(id) {
    searchDropdown.classList.remove('active');
    const produto = produtos.find(p => p.id === id);
    if (produto) {
        // Redirecionar para a página da categoria
        const paginas = {
            'gamer': 'pcs-gamer.html',
            'notebook': 'notebooks.html',
            'monitor': 'monitores.html',
            'periferico': 'perifericos.html',
            'acessorio': 'perifericos.html',
            'componente': 'perifericos.html'
        };
        const pagina = paginas[produto.categoria] || 'index.html';
        
        // Salvar ID para destacar na página
        sessionStorage.setItem('produtoDestaque', id);
        window.location.href = pagina;
    }
}

// Realizar pesquisa completa
function realizarPesquisa() {
    const termo = searchInput ? searchInput.value.trim() : '';
    
    if (!termo || termo.length < 2) {
        if (searchInput) {
            searchInput.focus();
            searchInput.style.borderColor = '#ff4444';
            setTimeout(() => searchInput.style.borderColor = '', 2000);
        }
        return;
    }
    
    const termoLower = termo.toLowerCase();
    const resultados = produtos.filter(produto => 
        produto.nome.toLowerCase().includes(termoLower) || 
        produto.descricao.toLowerCase().includes(termoLower) ||
        (produto.categoria && produto.categoria.toLowerCase().includes(termoLower))
    );
    
    // Esconder categorias e mostrar resultados
    if (categoriasSection) categoriasSection.style.display = 'none';
    if (searchResultsSection) searchResultsSection.style.display = 'block';
    if (searchResultsTitle) searchResultsTitle.textContent = `Resultados para "${termo}" (${resultados.length} encontrados)`;
    
    if (produtosGridSearch) {
        if (resultados.length === 0) {
            produtosGridSearch.innerHTML = `
                <div class="search-empty-state" style="grid-column: 1/-1;">
                    <i class="fas fa-search"></i>
                    <h3>Nenhum produto encontrado</h3>
                    <p>Tente pesquisar com outras palavras: "gamer", "notebook", "monitor", "teclado", "mouse"...</p>
                </div>
            `;
        } else {
            produtosGridSearch.innerHTML = resultados.map(produto => `
                <div class="produto-card">
                    <div class="produto-img">
                        <img src="${produto.imagem}" alt="${produto.nome}" loading="lazy">
                        ${produto.badge ? `<span class="produto-badge">${produto.badge}</span>` : ''}
                    </div>
                    <div class="produto-info">
                        <h3 class="produto-titulo">${produto.nome}</h3>
                        <p class="produto-desc">${produto.descricao}</p>
                        <div class="produto-preco">${formatPricePesquisa(produto.preco)}</div>
                        ${produto.precoAntigo ? `<div class="preco-antigo">De: ${formatPricePesquisa(produto.precoAntigo)}</div>` : ''}
                        <div class="parcelamento">${produto.parcela}</div>
                        <div class="garantia"><i class="fas fa-shield-alt"></i> Garantia de 6 meses</div>
                        <button class="btn-comprar" onclick="adicionarAoCarrinho(${produto.id}, '${produto.nome}', ${produto.preco}, '${produto.imagem}')">
                            <i class="fas fa-cart-plus"></i> Comprar
                        </button>
                    </div>
                </div>
            `).join('');
        }
    }
    
    // Rolar para os resultados
    if (searchResultsSection) {
        searchResultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    
    // Fechar dropdown
    if (searchDropdown) searchDropdown.classList.remove('active');
}

// Limpar pesquisa
function limparPesquisa() {
    if (searchInput) searchInput.value = '';
    if (searchClear) searchClear.classList.remove('visible');
    if (searchDropdown) searchDropdown.classList.remove('active');
    fecharResultadosPesquisa();
}

// Fechar resultados e voltar a mostrar categorias
function fecharResultadosPesquisa() {
    if (searchResultsSection) searchResultsSection.style.display = 'none';
    if (categoriasSection) categoriasSection.style.display = 'block';
    if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
    }
    if (searchClear) searchClear.classList.remove('visible');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Inicializar
document.addEventListener('DOMContentLoaded', function() {
    // Verificar se veio de uma pesquisa
    const termoSalvo = sessionStorage.getItem('termoPesquisa');
    if (termoSalvo && searchInput) {
        searchInput.value = termoSalvo;
        realizarPesquisa();
        sessionStorage.removeItem('termoPesquisa');
    }
    
    // Verificar produto destaque
    const produtoDestaque = sessionStorage.getItem('produtoDestaque');
    if (produtoDestaque) {
        // Rolar até o produto
        setTimeout(() => {
            const cards = document.querySelectorAll('.produto-card');
            cards.forEach(card => {
                card.style.transition = 'all 0.5s';
            });
        }, 1000);
        sessionStorage.removeItem('produtoDestaque');
    }
});

console.log('🔍 Sistema de Pesquisa ISPC-Eletrónicos carregado!');