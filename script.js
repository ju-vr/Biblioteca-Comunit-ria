const livrosEncontrados = [
    {
        id: 1,
        titulo: "Dom Casmurro",
        autor: "Machado de Assis",
        imagem: "https://via.placeholder.com/150",
        disponivel: true
    },
    {
        id: 2,
        titulo: "Harry Potter",
        autor: "J.K. Rowling",
        imagem: "https://via.placeholder.com/150",
        disponivel: false
    },
    {
        id: 3,
        titulo: "O Pequeno Príncipe",
        autor: "Antoine de Saint-Exupéry",
        imagem: "https://via.placeholder.com/150",
        disponivel: true
    },
    {
        id: 4,
        titulo: "Percy Jackson",
        autor: "Rick Riordan",
        imagem: "https://via.placeholder.com/150",
        disponivel: true
    }
];

const resultadosBusca = document.getElementById("resultadosBusca");

function exibirLivros(livros) {

    resultadosBusca.innerHTML = ""; // limpa antes (boa prática)

    livros.forEach(livro => {

        const card = document.createElement("div");
        card.classList.add("card");

        const img = document.createElement("img");
        img.setAttribute("src", livro.imagem);

        const titulo = document.createElement("h3");
        titulo.textContent = livro.titulo;

        const autor = document.createElement("p");
        autor.textContent = livro.autor;

        const status = document.createElement("p");

        if (livro.disponivel) {
            status.textContent = "Disponível";
            status.classList.add("disponivel");
        } else {
            status.textContent = "Indisponível";
            status.classList.add("indisponivel");
        }

        const botao = document.createElement("button");
        botao.textContent = "Reservar";

        if (!livro.disponivel) {
            botao.disabled = true;
        }

        // 🔥 AQUI ESTÁ A CORREÇÃO
        botao.addEventListener("click", () => {

            // muda botão
            botao.textContent = "Reservado!";
            botao.disabled = true;

            // muda status visual
            status.textContent = "Indisponível";
            status.classList.remove("disponivel");
            status.classList.add("indisponivel");

            // atualiza o dado
            livro.disponivel = false;

            console.log("Livro reservado:", livro.titulo);
        });

        card.appendChild(img);
        card.appendChild(titulo);
        card.appendChild(autor);
        card.appendChild(status);
        card.appendChild(botao);

        resultadosBusca.appendChild(card);
    });
}

exibirLivros(livrosEncontrados);