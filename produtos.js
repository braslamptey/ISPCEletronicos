// Produtos - ISPC-Eletrónicos
const produtos = [
    // PCs Gamer
    {
        id: 1,
        nome: "PC Gamer Nitro X",
        categoria: "gamer",
        preco: 459999.00,
        precoAntigo: 589999.00,
        parcela: "3x de 153.333,00 Kz",
        descricao: "Ryzen 5 5600G, 16GB RAM DDR4, SSD 480GB, GTX 1660 Super 6GB",
        imagem: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=300&h=200&fit=crop",
        badge: "🔥 Mais Vendido"
    },
    {
        id: 2,
        nome: "PC Gamer Inferno Pro",
        categoria: "gamer",
        preco: 789999.00,
        precoAntigo: 989999.00,
        parcela: "3x de 263.333,00 Kz",
        descricao: "Intel i7 12700F, 32GB DDR5, SSD 1TB NVMe, RTX 3060 12GB",
        imagem: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=300&h=200&fit=crop",
        badge: "⚡ Potência Total"
    },
    {
        id: 3,
        nome: "PC Gamer Storm Entry",
        categoria: "gamer",
        preco: 299999.00,
        precoAntigo: 379999.00,
        parcela: "3x de 100.000,00 Kz",
        descricao: "Ryzen 5 4600G, 8GB RAM, SSD 240GB, Vega 7 integrada",
        imagem: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=300&h=200&fit=crop",
        badge: "💰 Melhor Custo"
    },
    {
        id: 4,
        nome: "PC Gamer Ultra 4K",
        categoria: "gamer",
        preco: 1249999.00,
        precoAntigo: 1599999.00,
        parcela: "3x de 416.666,33 Kz",
        descricao: "Ryzen 9 7950X, 64GB DDR5, SSD 2TB NVMe, RTX 4080 16GB",
        imagem: "https://images.unsplash.com/photo-1587202372616-b43afea9143a?w=300&h=200&fit=crop",
        badge: "👑 Premium"
    },
    
    // Notebooks
    {
        id: 5,
        nome: "Notebook Gamer Aorus",
        categoria: "notebook",
        preco: 689999.00,
        precoAntigo: 849999.00,
        parcela: "3x de 230.000,00 Kz",
        descricao: "i7 11800H, RTX 3050, 16GB RAM, SSD 512GB, Tela 144Hz",
        imagem: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=300&h=200&fit=crop",
        badge: "⭐ Recomendado"
    },
    {
        id: 6,
        nome: "Notebook Dell Inspiron",
        categoria: "notebook",
        preco: 349999.00,
        precoAntigo: 449999.00,
        parcela: "3x de 116.666,33 Kz",
        descricao: "i5 11ª Geração, 8GB RAM, SSD 256GB, Tela 15.6 FHD",
        imagem: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=300&h=200&fit=crop",
        badge: null
    },
     {
                id: 6,
                nome: "Laptop HP Victus 15",
                preco: 1094400.00,
                
                parcela: "3x de 364.800,00 Kz",
                descricao: "i7-13620H-16GB-512GB-SSD-M-2-PCI-E-Win11-RTX5050",
                imagem: "https://a.allegroimg.com/original/118a4b/aaebc5da4d43b74db886402fee92/Laptop-HP-VICTUS-15-i7-13620H-16GB-512GB-SSD-M-2-PCI-E-Win11-RTX5050",
                badge: null
            },
    
    // Monitores
    {
        id: 7,
        nome: "Monitor Gamer 144Hz",
        categoria: "monitor",
        preco: 129999.00,
        precoAntigo: 179999.00,
        parcela: "3x de 43.333,00 Kz",
        descricao: "24 pol, Full HD, 1ms, FreeSync, HDMI/DisplayPort",
        imagem: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300&h=200&fit=crop",
        badge: "🎯 144Hz"
    },
    {
        id: 8,
        nome: "Monitor LG UltraWide",
        categoria: "monitor",
        preco: 189999.00,
        precoAntigo: 249999.00,
        parcela: "3x de 63.333,00 Kz",
        descricao: "29 pol, Ultrawide, IPS, USB-C, Ideal para produtividade",
        imagem: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=300&h=200&fit=crop",
        badge: "Ultrawide"
    },
    
    // Periféricos
    {
        id: 9,
        nome: "Teclado Mecânico RGB",
        categoria: "periferico",
        preco: 24999.00,
        precoAntigo: 39999.00,
        parcela: "3x de 8.333,00 Kz",
        descricao: "Switch Blue, RGB Rainbow, ABNT2, Anti-Ghosting",
        imagem: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&h=200&fit=crop",
        badge: "🎮 Gamer"
    },
    {
        id: 10,
        nome: "Mouse Gamer Pro",
        categoria: "periferico",
        preco: 14999.00,
        precoAntigo: 24999.00,
        parcela: "3x de 5.000,00 Kz",
        descricao: "6400 DPI, 7 botões programáveis, RGB",
        imagem: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=300&h=200&fit=crop",
        badge: null
    },
    {
        id: 11,
        nome: "Headset Gamer 7.1",
        categoria: "acessorio",
        preco: 34999.00,
        precoAntigo: 49999.00,
        parcela: "3x de 11.666,33 Kz",
        descricao: "Surround 7.1, Mic Noise Cancelling, RGB",
        imagem: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&h=200&fit=crop",
        badge: "🔊 Som Premium"
    },
    {
        id: 12,
        nome: "Cadeira Gamer Ergonômica",
        categoria: "acessorio",
        preco: 149999.00,
        precoAntigo: 199999.00,
        parcela: "3x de 50.000,00 Kz",
        descricao: "Reclinável até 180°, Apoio de cabeça e lombar",
        imagem: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=300&h=200&fit=crop",
        badge: "🪑 Premium"
    },
    {
        id: 13,
        nome: "Mousepad XXL RGB",
        categoria: "acessorio",
        preco: 8999.00,
        precoAntigo: 14999.00,
        parcela: "2x de 4.500,00 Kz",
        descricao: "900x400mm, Superfície lisa, Base antiderrapante, RGB",
        imagem: "https://images.unsplash.com/photo-1618384887929-16ec33add9a1?w=300&h=200&fit=crop",
        badge: null
    },
    {
        id: 14,
        nome: "Suporte para Notebook",
        categoria: "acessorio",
        preco: 7999.00,
        precoAntigo: 12999.00,
        parcela: "2x de 4.000,00 Kz",
        descricao: "Alumínio, 6 níveis de altura, Portátil",
        imagem: "https://images.unsplash.com/photo-1587033411391-5d9e51ccee6d?w=300&h=200&fit=crop",
        badge: null
    },
    {
        id: 15,
        nome: "SSD NVMe 1TB",
        categoria: "componente",
        preco: 39999.00,
        precoAntigo: 59999.00,
        parcela: "3x de 13.333,00 Kz",
        descricao: "Leitura 3500MB/s, PCIe 3.0, 5 anos de garantia",
        imagem: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=300&h=200&fit=crop",
        badge: "⚡ Ultra Rápido"
    },
    {
        id: 16,
        nome: "Memória RAM 16GB DDR4",
        categoria: "componente",
        preco: 24999.00,
        precoAntigo: 34999.00,
        parcela: "3x de 8.333,00 Kz",
        descricao: "3200MHz, CL16, Dual Channel Kit (2x8GB)",
        imagem: "https://images.unsplash.com/photo-1562976540-1502c2145185?w=300&h=200&fit=crop",
        badge: null
    },
    {
        id: 17,
        nome: "Webcam Full HD",
        categoria: "acessorio",
        preco: 18500.00,
        precoAntigo: 24999.00,
        parcela: "2x de 9.250,00 Kz",
        descricao: "1080p, Microfone embutido, Fixação para monitor",
        imagem: "https://images.unsplash.com/photo-1587826080692-4399ebfae9b2?w=300&h=200&fit=crop",
        badge: "🎥 Para Aulas"
    },
   
{
    id: 26,
    nome: "PC Gamer White Edition",
    preco: 659999.00,
    precoAntigo: null,
    parcela: "3x de 220.000,00 Kz",
    descricao: "Ryzen 7 5800X, 32GB DDR4, SSD 1TB, RTX 3070, Gabinete Branco",
    imagem: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=300&h=200&fit=crop",
    badge: "🤍 Full White",
    categoria: "gamer"
},
{
    id: 27,
    nome: "PC Gamer Compact Mini ITX",
    preco: 529999.00,
    precoAntigo: null,
    parcela: "3x de 176.666,33 Kz",
    descricao: "i5 13400F, 16GB DDR5, SSD 1TB NVMe, RTX 4060, Gabinete SFF",
    imagem: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=300&h=200&fit=crop",
    badge: "📦 Compacto",
    categoria: "gamer"
},
{
    id: 28,
    nome: "PC Workstation Render",
    preco: 1899999.00,
    precoAntigo: null,
    parcela: "3x de 633.333,00 Kz",
    descricao: "Threadripper 3960X, 64GB DDR4, SSD 2TB, RTX 4090 24GB",
    imagem: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=300&h=200&fit=crop",
    badge: "🚀 Workstation",
    categoria: "gamer"
},
{
    id: 29,
    nome: "PC Gamer RGB Liquid",
    preco: 899999.00,
    precoAntigo: null,
    parcela: "3x de 300.000,00 Kz",
    descricao: "i9 13900K, 32GB DDR5, SSD 2TB, RTX 4070 Ti, Water Cooler 360mm",
    imagem: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=300&h=200&fit=crop",
    badge: "💧 Water Cooled",
    categoria: "gamer"
},
{
    id: 30,
    nome: "PC Gamer Dual Monitor",
    preco: 729999.00,
    precoAntigo: null,
    parcela: "3x de 243.333,00 Kz",
    descricao: "Ryzen 7 7700X, 16GB DDR5, SSD 1TB, RTX 4060 Ti + Monitor 24\"",
    imagem: "https://images.unsplash.com/photo-1593640495253-23196b27a87f?w=300&h=200&fit=crop",
    badge: "🖥️🖥️ Kit",
    categoria: "gamer"
},


{
    id: 21,
    nome: "MacBook Air M1",
    preco: 599999.00,
    precoAntigo: null,
    parcela: "3x de 200.000,00 Kz",
    descricao: "Chip M1, 8GB RAM, SSD 256GB, Tela Retina 13.3\"",
    imagem: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=300&h=200&fit=crop",
    badge: "🍎 Apple",
    categoria: "notebook"
},
{
    id: 22,
    nome: "Notebook Lenovo IdeaPad 3",
    preco: 289999.00,
    precoAntigo: null,
    parcela: "3x de 96.666,33 Kz",
    descricao: "Ryzen 7 5700U, 12GB RAM, SSD 512GB, Tela 15.6\"",
    imagem: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=300&h=200&fit=crop",
    badge: "💼 Estudante",
    categoria: "notebook"
},
{
    id: 23,
    nome: "Notebook Acer Nitro 5",
    preco: 529999.00,
    precoAntigo: null,
    parcela: "3x de 176.666,33 Kz",
    descricao: "i5 12500H, RTX 3050Ti, 16GB, SSD 512GB, 144Hz",
    imagem: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=300&h=200&fit=crop",
    badge: "🎮 Gamer",
    categoria: "notebook"
},
{
    id: 24,
    nome: "Notebook Samsung Galaxy Book2",
    preco: 449999.00,
    precoAntigo: null,
    parcela: "3x de 150.000,00 Kz",
    descricao: "i7 1255U, 16GB RAM, SSD 512GB, Tela 15.6\" FHD",
    imagem: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=300&h=200&fit=crop",
    badge: "✨ Premium",
    categoria: "notebook"
},
{
    id: 25,
    nome: "Chromebook Acer Spin 311",
    preco: 189999.00,
    precoAntigo: null,
    parcela: "3x de 63.333,00 Kz",
    descricao: "MediaTek, 4GB RAM, 64GB eMMC, Tela 11.6\" Touch",
    imagem: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=300&h=200&fit=crop",
    badge: "📚 Básico",
    categoria: "notebook"
},


{
    id: 15,
    nome: "Monitor Dell 27 4K",
    preco: 259999.00,
    precoAntigo: null,
    parcela: "3x de 86.666,33 Kz",
    descricao: "27 pol, 4K UHD, IPS, USB-C, HDR, Ajuste de altura",
    imagem: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300&h=200&fit=crop",
    badge: "✨ 4K",
    categoria: "monitor"
},
{
    id: 16,
    nome: "Monitor Curvo Samsung",
    preco: 199999.00,
    precoAntigo: null,
    parcela: "3x de 66.666,33 Kz",
    descricao: "27 pol, Curvo 1800R, Full HD, 75Hz, Modo Eye Saver",
    imagem: "https://images.unsplash.com/photo-1616763355548-1b606f439f86?w=300&h=200&fit=crop",
    badge: "🌀 Curvo",
    categoria: "monitor"
},
{
    id: 18,
    nome: "Monitor Portátil 15.6\"",
    preco: 89999.00,
    precoAntigo: null,
    parcela: "3x de 30.000,00 Kz",
    descricao: "USB-C, Full HD, IPS, Ultra-slim, Ideal para notebook",
    imagem: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300&h=200&fit=crop",
    badge: "📱 Portátil",
    categoria: "monitor"
},
{
    id: 19,
    nome: "Monitor AOC 32\"",
    preco: 159999.00,
    precoAntigo: null,
    parcela: "3x de 53.333,00 Kz",
    descricao: "32 pol, Full HD, 75Hz, FreeSync, Alto-falantes integrados",
    imagem: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=300&h=200&fit=crop",
    badge: "📺 32\"",
    categoria: "monitor"
},
{
    id: 20,
    nome: "Monitor Asus ProArt",
    preco: 329999.00,
    precoAntigo: null,
    parcela: "3x de 110.000,00 Kz",
    descricao: "27 pol, 2K QHD, IPS, 100% sRGB, Calibrado de fábrica",
    imagem: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300&h=200&fit=crop",
    badge: "🎨 Designer",
    categoria: "monitor"
},
{
    id: 31,
    nome: "Kit Gamer 4 em 1",
    preco: 39999.00,
    precoAntigo: null,
    parcela: "3x de 13.333,00 Kz",
    descricao: "Teclado + Mouse + Headset + Mousepad RGB, Combo completo",
    imagem: "https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?w=300&h=200&fit=crop",
    badge: "🎯 Combo",
    categoria: "periferico"
},
{
    id: 32,
    nome: "Hub USB-C 7 em 1",
    preco: 12999.00,
    precoAntigo: null,
    parcela: "2x de 6.500,00 Kz",
    descricao: "HDMI 4K, 3x USB 3.0, Leitor SD/TF, PD 100W",
    imagem: "https://images.unsplash.com/photo-1625723044792-44de16ccb4e9?w=300&h=200&fit=crop",
    badge: "🔌 Hub",
    categoria: "periferico"
},
{
    id: 33,
    nome: "Controle Xbox Series",
    preco: 34999.00,
    precoAntigo: null,
    parcela: "3x de 11.666,33 Kz",
    descricao: "Sem fio, Bluetooth, Xbox/PC/Android, Textura antiderrapante",
    imagem: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=300&h=200&fit=crop",
    badge: "🎮 Xbox",
    categoria: "periferico"
},
{
    id: 34,
    nome: "Mochila para Notebook 17\"",
    preco: 19999.00,
    precoAntigo: null,
    parcela: "3x de 6.666,33 Kz",
    descricao: "Impermeável, USB carregamento, Anti-furto, Almofadada",
    imagem: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=300&h=200&fit=crop",
    badge: "🎒 Proteção",
    categoria: "periferico"
},
{
    id: 35,
    nome: "Caixa de Som Bluetooth",
    preco: 15999.00,
    precoAntigo: null,
    parcela: "2x de 8.000,00 Kz",
    descricao: "20W, À prova d'água IPX7, Bateria 12h, RGB",
    imagem: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=200&fit=crop",
    badge: "🔊 20W",
    categoria: "periferico"
}
];

console.log('📦 Produtos ISPC-Eletrónicos carregados! Total: ' + produtos.length);