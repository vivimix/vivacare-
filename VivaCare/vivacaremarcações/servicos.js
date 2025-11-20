const opcoes = document.querySelectorAll('input[name="opcao"]');


const botaoProximo = document.querySelector('.botaoproximo');

const aviso = document.getElementById('aviso');


function verificarSelecao() {

    const algumaSelecionada = Array.from(opcoes).some(opcao => opcao.checked);

    if (algumaSelecionada) {

        botaoProximo.style.pointerEvents = 'auto';
        botaoProximo.style.opacity = '1';

    } else {

        botaoProximo.style.pointerEvents = 'none';

        botaoProximo.style.opacity = '0.5';
    }
}


function fecharAviso() {

    aviso.style.display = 'none';

}


opcoes.forEach(opcao => {

    opcao.addEventListener('change', function () {

        opcoes.forEach(outraOpcao => {

            if (outraOpcao !== this) {

                outraOpcao.checked = false;

            }

        });



        verificarSelecao();

    });

});


verificarSelecao();
