document.addEventListener('DOMContentLoaded', () => {


    const emailInput = document.getElementById('email');
    const cepInput = document.getElementById('cep');
    const cpfInput = document.getElementById('cpf');
    const senhaInput = document.getElementById('senha');
    const registrarLink = document.getElementById('registrar');


    if (!emailInput || !cepInput || !cpfInput || !senhaInput || !registrarLink) {

        console.error("Erro: alguns campos do formulário não foram encontrados no HTML.");
        return;

    }

    cepInput.disabled = true;
    cpfInput.disabled = true;
    senhaInput.disabled = true;

    cepInput.addEventListener('input', () => {

        cepInput.value = cepInput.value.replace(/\D/g, '');

        if (cepInput.value.length > 8) {

            cepInput.value = cepInput.value.slice(0, 8);
            alert('O CEP deve ter no máximo 8 números.');

        }

    });

    cpfInput.addEventListener('input', () => {

        cpfInput.value = cpfInput.value.replace(/\D/g, '');
        
        if (cpfInput.value.length > 11) {

            cpfInput.value = cpfInput.value.slice(0, 11);
            alert('O CPF deve ter exatamente 11 números.');

        }

    });

    senhaInput.addEventListener('input', () => {

        if (senhaInput.value.length > 12) {

            senhaInput.value = senhaInput.value.slice(0, 12);
            alert('A senha pode ter no máximo 12 caracteres.');
            
        }

    });

    function validarEmail() {

        const email = emailInput.value.trim();

        if (email === "") {

            alert("Por favor, digite seu e-mail antes de continuar.");
            return false;

        }

        if (!/^[^\s@]+@gmail\.com$/.test(email)) {

            alert('O e-mail precisa terminar com "@gmail.com".');
            return false;

        }

        return true;

    }

    function validarCEP() {

        const cep = cepInput.value.trim();

        if (cep === "") {

            alert("Por favor, informe seu CEP.");
            return false;

        }

        if (!/^\d{8}$/.test(cep)) {

            alert('O CEP deve conter exatamente 8 números.');
            return false;

        }

        return true;

    }

    function validarCPF() {

        const cpf = cpfInput.value.trim();

        if (cpf === "") {

            alert("Por favor, informe seu CPF.");
            return false;

        }

        if (!/^\d{11}$/.test(cpf)) {

            alert('O CPF deve conter exatamente 11 números.');
            return false;

        }

        return true;

    }

    function validarSenha() {

        const senha = senhaInput.value.trim();

        if (senha === "") {

            alert("Digite uma senha antes de continuar.");
            return false;

        }

        if (senha.length < 8 || senha.length > 12) {

            alert('A senha precisa ter entre 8 e 12 caracteres.');
            return false;

        }

        return true;

    }

    emailInput.addEventListener('blur', () => {

        if (validarEmail()) {

            cepInput.disabled = false;

        } else {

            cepInput.disabled = true;
            cpfInput.disabled = true;
            senhaInput.disabled = true;

        }

    });

    cepInput.addEventListener('blur', () => {

        if (validarCEP()) {

            cpfInput.disabled = false;

        } else {

            cpfInput.disabled = true;
            senhaInput.disabled = true;

        }

    });

    cpfInput.addEventListener('blur', () => {

        if (validarCPF()) {

            senhaInput.disabled = false;

        } else {

            senhaInput.disabled = true;

        }

    });

    senhaInput.addEventListener('blur', validarSenha);

    cepInput.addEventListener('focus', () => {

        if (cepInput.disabled) {

            alert('Por favor, preencha seu e-mail primeiro.');
            emailInput.focus();

        }

    });

    cpfInput.addEventListener('focus', () => {

        if (cpfInput.disabled) {

            alert('Preencha o CEP antes de continuar.');
            cepInput.focus();
            
        }

    });

    senhaInput.addEventListener('focus', () => {

        if (senhaInput.disabled) {

            alert('Preencha o CPF antes de continuar.');
            cpfInput.focus();

        }

    });

    registrarLink.addEventListener('click', (event) => {

        event.preventDefault();

        const email = emailInput.value.trim();
        const cep = cepInput.value.trim();
        const cpf = cpfInput.value.trim();
        const senha = senhaInput.value.trim();


        if (!email && !cep && !cpf && !senha) {

            alert("Você ainda não preencheu nenhum campo. Por favor, complete o formulário antes de continuar.");
            emailInput.focus();

            return;

        }


        if (!email || !cep || !cpf || !senha) {

            alert("Por favor, preencha todos os campos para continuar.");

            return;

        }


        if (validarEmail() && validarCEP() && validarCPF() && validarSenha()) {

            alert("Cadastro realizado com sucesso! Redirecionando para o seu perfil...");
            window.location.href = "/vivacareprofile/profile.html";

        } else {

            alert("Por favor, revise os campos e corrija as informações.");

        }

    });
    
});