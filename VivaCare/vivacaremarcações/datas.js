const listaDias = document.getElementById('lista-dias');
const horarios = document.querySelectorAll('input[name="horario"]');
const linkConfirmar = document.querySelector('.confirmacao');
const aviso = document.getElementById('aviso');


for (let dia = 1; dia <= 30; dia++) {

    const linha = document.createElement('tr');

    linha.innerHTML = `

        <td><input type="radio" name="dia" value="${dia}"></td>
        <td>${dia} de novembro</td>

    `;

    listaDias.appendChild(linha);
}


const dias = document.querySelectorAll('input[name="dia"]');

linkConfirmar.style.opacity = "0.5";

linkConfirmar.style.pointerEvents = "none";

function atualizarHorarios() {

    const diaSelecionado = document.querySelector('input[name="dia"].selected');

    horarios.forEach(horario => {

        horario.disabled = !diaSelecionado;
        if (!diaSelecionado) horario.classList.remove('selected');

    });

    verificarConfirmacao();

}

function verificarConfirmacao() {

    const diaSelecionado = document.querySelector('input[name="dia"].selected');

    const horarioSelecionado = document.querySelector('input[name="horario"].selected');

    if (diaSelecionado && horarioSelecionado) {

        linkConfirmar.style.opacity = "1";
        linkConfirmar.style.pointerEvents = "auto";

    } else {

        linkConfirmar.style.opacity = "0.5";
        linkConfirmar.style.pointerEvents = "none";

    }
}

dias.forEach(dia => {

    dia.addEventListener('click', function () {

        if (this.classList.contains('selected')) {

            this.classList.remove('selected');
            this.checked = false;

        } else {

            dias.forEach(d => d.classList.remove('selected'));
            this.classList.add('selected');
            this.checked = true;

        }

        atualizarHorarios();

    });

});


horarios.forEach(horario => {

    horario.addEventListener('click', function () {

        if (this.classList.contains('selected')) {

            this.classList.remove('selected');
            this.checked = false;

        } else {

            horarios.forEach(h => h.classList.remove('selected'));
            this.classList.add('selected');
            this.checked = true;
            
        }

        verificarConfirmacao();

    });

});

function fecharAviso() {

    aviso.style.display = 'none';

}

linkConfirmar.addEventListener('click', (event) => {

    const diaSelecionado = document.querySelector('input[name="dia"].selected');

    const horarioSelecionado = document.querySelector('input[name="horario"].selected');

    if (!(diaSelecionado && horarioSelecionado)) {

        event.preventDefault();
        aviso.style.display = 'block';

    }

});
