// ------------------------------
// SPA SIMPLES (não recarrega página inteira)
// ------------------------------

document.addEventListener("DOMContentLoaded", () => {

    const links = document.querySelectorAll("[data-nav]");
    const paginas = document.querySelectorAll("[data-page]");

    function mostrarPagina(id) {
        paginas.forEach(p => p.style.display = "none");
        document.querySelector(`#${id}`).style.display = "block";
    }

    links.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const alvo = link.getAttribute("data-nav");
            mostrarPagina(alvo);
        });
    });

    // página inicial aberta por padrão
    mostrarPagina("home");
});

// ------------------------------
// VALIDAÇÃO DO FORMULÁRIO
// ------------------------------

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("form-cadastro");
    if (!form) return;

    form.addEventListener("submit", (event) => {
        let valido = true;
        let mensagens = [];

        const nome = form.querySelector("#nome");
        const email = form.querySelector("#email");
        const cpf = form.querySelector("#cpf");
        const telefone = form.querySelector("#telefone");
        const cep = form.querySelector("#cep");

        if (nome.value.trim().length < 3) {
            valido = false;
            mensagens.push("O nome deve ter pelo menos 3 caracteres.");
        }

        if (!email.value.includes("@")) {
            valido = false;
            mensagens.push("E-mail inválido.");
        }

        if (!/^\d{3}\.\d{3}\.\d{3}\-\d{2}$/.test(cpf.value)) {
            valido = false;
            mensagens.push("CPF no formato incorreto.");
        }

        if (!/^\(\d{2}\)\s?\d{4,5}-\d{4}$/.test(telefone.value)) {
            valido = false;
            mensagens.push("Telefone no formato incorreto.");
        }

        if (!/^\d{5}-\d{3}$/.test(cep.value)) {
            valido = false;
            mensagens.push("CEP inválido.");
        }

        if (!valido) {
            event.preventDefault();
            alert("⚠️ Corrija os erros:\n\n" + mensagens.join("\n"));
        }
    });

});
