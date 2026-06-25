const produtos = {
    "notebook-pro": {
        nome: "Notebook Pro X1",
        imagem: "img/notebook.png",
        alt: "Notebook Pro X1 aberto em superfície clara",
        descricao: "Notebook com processador rápido, tela de alta definição, SSD veloz e memória ideal para estudar, trabalhar e editar arquivos com conforto.",
        valor: "R$ 4.899,00",
        recursos: ["Tela de 15,6 polegadas Full HD", "SSD de 512 GB", "Bateria para até 10 horas de uso"]
    },
    "fone-wave": {
        nome: "Fone Wave Max",
        imagem: "img/fone.png",
        alt: "Fone wireless preto em superfície clara",
        descricao: "Fone wireless com som equilibrado, isolamento acústico e estrutura confortável para longos períodos de uso.",
        valor: "R$ 649,00",
        recursos: ["Cancelamento de ruído", "Bluetooth de baixa latência", "Estojo e cabo de recarga inclusos"]
    },
    "smartphone-neo": {
        nome: "Smartphone Neo 5G",
        imagem: "img/smartphone.png",
        alt: "Smartphone Neo 5G com tela em destaque",
        descricao: "Smartphone moderno para fotos, vídeos, redes sociais e aplicativos pesados, com conectividade 5G e tela fluida.",
        valor: "R$ 2.399,00",
        recursos: ["Tela AMOLED de 120 Hz", "Câmera principal de 64 MP", "Carregamento rápido"]
    },
    "relogio-fit": {
        nome: "Relógio Fit Pulse",
        imagem: "img/relogio.png",
        alt: "Relógio inteligente preto com tela acesa",
        descricao: "Relógio inteligente para acompanhar treinos, notificações, batimentos cardíacos e rotina diária em tempo real.",
        valor: "R$ 899,00",
        recursos: ["Monitoramento cardíaco", "Modos esportivos", "Resistência à água"]
    }
};

const chaveCarrinho = "techvitrine-media-cart";

function lerCarrinho() {
    try {
        return JSON.parse(localStorage.getItem(chaveCarrinho)) || {};
    } catch (erro) {
        return {};
    }
}

function salvarCarrinho(carrinho) {
    localStorage.setItem(chaveCarrinho, JSON.stringify(carrinho));
}

function totalCarrinho(carrinho) {
    return Object.values(carrinho).reduce((total, item) => total + item.quantidade, 0);
}

function atualizarContador() {
    const contador = document.getElementById("cartCount");
    if (!contador) return;

    contador.textContent = totalCarrinho(lerCarrinho());
}

function adicionarAoCarrinho(id, nome) {
    const carrinho = lerCarrinho();
    carrinho[id] = carrinho[id] || { nome, quantidade: 0 };
    carrinho[id].quantidade += 1;
    salvarCarrinho(carrinho);
    atualizarContador();
}

function ativarBotoesCarrinho() {
    document.querySelectorAll(".adicionar-carrinho").forEach((botao) => {
        botao.addEventListener("click", () => {
            const id = botao.dataset.id;
            const nome = botao.dataset.nome;

            if (!id || !nome) return;

            adicionarAoCarrinho(id, nome);
            const textoOriginal = botao.textContent;
            botao.textContent = "Adicionado!";
            botao.classList.add("adicionado");

            setTimeout(() => {
                botao.textContent = textoOriginal;
                botao.classList.remove("adicionado");
            }, 1200);
        });
    });
}

function carregarProdutoSelecionado() {
    const nome = document.getElementById("produtoNome");
    if (!nome) return;

    const parametros = new URLSearchParams(window.location.search);
    const id = parametros.get("id") || "notebook-pro";
    const produtoId = produtos[id] ? id : "notebook-pro";
    const produto = produtos[produtoId];

    document.title = `${produto.nome} | TechVitrine`;
    document.getElementById("produtoNome").textContent = produto.nome;
    document.getElementById("produtoImagem").src = produto.imagem;
    document.getElementById("produtoImagem").alt = produto.alt;
    document.getElementById("produtoDescricao").textContent = produto.descricao;
    document.getElementById("produtoValor").textContent = produto.valor;

    const lista = document.getElementById("produtoRecursos");
    lista.innerHTML = "";
    produto.recursos.forEach((recurso) => {
        const item = document.createElement("li");
        item.textContent = recurso;
        lista.appendChild(item);
    });

    const botaoCarrinho = document.getElementById("addDetailCart");
    botaoCarrinho.dataset.id = produtoId;
    botaoCarrinho.dataset.nome = produto.nome;
}

carregarProdutoSelecionado();
ativarBotoesCarrinho();
atualizarContador();
