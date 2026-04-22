document.getElementById("form").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Mensagem enviada com sucesso!");
});

document.getElementById("form").addEventListener("submit", function(e) {
    e.preventDefault();

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let mensagem = document.getElementById("mensagem").value;

    let numero = "5585994310402"; // <-- coloque seu número aqui (com DDI + DDD)

   let texto = `Olá! Vim pelo site.%0A%0A👤 Nome: ${nome}%0A📧 Email: ${email}%0A📝 Mensagem: ${mensagem}`;

    let url = `https://wa.me/${numero}?text=${texto}`;

    window.open(url, "_blank");
});