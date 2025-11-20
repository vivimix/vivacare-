const emailInput = document.querySelector(".caixa");
const senhaInput = document.querySelector(".caixa2");
const botaoLogin = document.querySelector(".login");


senhaInput.disabled = true;
senhaInput.style.opacity = "0.5";


emailInput.addEventListener("input", function () {

    const email = emailInput.value.trim();

    if (email.endsWith("@gmail.com")) {

        senhaInput.disabled = false;
        senhaInput.style.opacity = "1";

    } else {

        senhaInput.disabled = true;
        senhaInput.value = "";
        senhaInput.style.opacity = "0.5";

    }

});


senhaInput.addEventListener("input", function () {

    if (senhaInput.value.length > 12) {

        alert("A senha pode ter no máximo 12 caracteres!");
        senhaInput.value = senhaInput.value.slice(0, 12);

    }

});


botaoLogin.addEventListener("click", function (event) {

    const email = emailInput.value.trim();
    const senha = senhaInput.value.trim();


    if (!email.endsWith("@gmail.com")) {

        alert("Digite um email válido que termine com @gmail.com.");
        event.preventDefault();

        return;

    }


    if (senha.length < 8) {

        alert("A senha deve conter no mínimo 8 caracteres.");
        event.preventDefault();

        return;

    }

    alert("Login realizado com sucesso!");
    
});