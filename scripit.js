document.addEventListener('DOMContentLoaded', () => {
    // 1. Seleciona todos os elementos do DOM uma única vez
    const form = document.getElementById('meuFormulario');
    const btnCalcularMedia = document.getElementById('btnCalcularMedia');
    const inputs = {
        nome: document.getElementById('nome'),
        cpf: document.getElementById('cpf'),
        email: document.getElementById('email'),
        av1: document.getElementById('av1'),
        av2: document.getElementById('av2'),
        media: document.getElementById('media'),
    };

    // --- Funções Auxiliares ---

    const validaEmail = (email) => {
        const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    };

    const showAlert = (mensagem) => {
        alert(mensagem);
        return false; // Retorna false para interromper o fluxo de validação
    };

    // --- Lógicas Principais ---

    const calcularMedia = () => {
        const notaAv1 = parseFloat(inputs.av1.value);
        const notaAv2 = parseFloat(inputs.av2.value);

        if (isNaN(notaAv1) || isNaN(notaAv2)) {
            return showAlert('Por favor, insira valores numéricos válidos para as notas.');
        }

        const media = (notaAv1 + notaAv2) / 2;
        inputs.media.value = media.toFixed(1);
    };

    const validarFormulario = (dados) => {
        if (!dados.nome) return showAlert('Por favor, preencha o campo Nome.');
        if (dados.cpf.length < 11) return showAlert('O CPF deve ter no mínimo 11 caracteres.');
        if (!validaEmail(dados.email)) return showAlert('Por favor, insira um e-mail válido.');
        return true; // Retorna true se tudo for válido
    };

    const coletarDados = () => {
        const dados = {};
        // Itera sobre o objeto 'inputs' e pega o valor de cada um
        for (const key in inputs) {
            dados[key] = inputs[key].value.trim();
        }
        return dados;
    };

    const enviarDados = async (dados) => {
        const dadosParaEnvio = {
            ...dados, // Copia todos os dados (nome, cpf, email, etc.)
            av1: dados.av1 ? parseFloat(dados.av1) : null,
            av2: dados.av2 ? parseFloat(dados.av2) : null,
        };

        try {
            const response = await fetch('http://localhost:8080/formulario', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dadosParaEnvio),
            });

            if (!response.ok) {
                throw new Error(`Erro na resposta do servidor: ${response.status}`);
            }

            const data = await response.text();
            console.log('Resposta do servidor:', data);
            alert('Formulário enviado com sucesso!');
            form.reset();
        } catch (error) {
            console.error('Erro ao enviar o formulário:', error);
            alert('Ocorreu um erro ao enviar o formulário. Verifique o console (F12).');
        }
    };

    // --- Adiciona os Event Listeners ---

    btnCalcularMedia.addEventListener('click', calcularMedia);

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        const dados = coletarDados();

        if (validarFormulario(dados)) {
            await enviarDados(dados);
        }
    });
});