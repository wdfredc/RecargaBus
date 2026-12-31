function showTime() {
    const el = document.getElementById('currentTime');

    if (el) {
        el.innerHTML = new Date().toUTCString();
    }
}

function toggleSenha(id) {
    const campo = document.getElementById(id);

    if (!campo) return;

    campo.type = campo.type === 'password' ? 'text' : 'password';
}

function aplicarMascaraTelefone(valor) {
    valor = valor.replace(/\D/g, '');
    valor = valor.slice(0, 11);

    if (valor.length > 10) {
        valor = valor.replace(/^(\d{2})(\d)/g, '($1) $2');
        valor = valor.replace(/(\d{5})(\d)/, '$1-$2');
    } else {
        valor = valor.replace(/^(\d{2})(\d)/g, '($1) $2');
        valor = valor.replace(/(\d{4})(\d)/, '$1-$2');
    }

    return valor;
}

function aplicarMascaraCPF(valor) {
    valor = valor.replace(/\D/g, '');
    valor = valor.slice(0, 11);
    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
    valor = valor.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    return valor;
}

function aplicarMascaraCEP(valor) {
    valor = valor.replace(/\D/g, '');
    valor = valor.slice(0, 8);
    valor = valor.replace(/(\d{5})(\d)/, '$1-$2');
    return valor;
}

function iniciarMostrarSenha() {
    document.querySelectorAll('input[type="checkbox"][id^="mostrarSenha"]').forEach((checkbox) => {
        const form = checkbox.closest('form');
        if (!form) return;

        const camposSenha = Array.from(form.querySelectorAll('input[type="password"]'));

        checkbox.addEventListener('change', function () {
            const tipo = this.checked ? 'text' : 'password';

            camposSenha.forEach((campo) => {
                campo.type = tipo;
            });
        });
    });
}


function iniciarMascaras() {
    const inputTelefone = document.getElementById('telefone');
    const inputCpf = document.getElementById('cpf');
    const inputCep = document.getElementById('cep');

    if (inputTelefone) {
        inputTelefone.addEventListener('input', function (e) {
            e.target.value = aplicarMascaraTelefone(e.target.value);
        });
    }

    if (inputCpf && !inputCpf.readOnly) {
        inputCpf.addEventListener('input', function (e) {
            e.target.value = aplicarMascaraCPF(e.target.value);
        });
    }

    if (inputCep) {
        inputCep.addEventListener('input', function (e) {
            e.target.value = aplicarMascaraCEP(e.target.value);
        });
    }
}


function iniciarMenuPerfil() {
    const perfilBtn = document.getElementById('perfilBtn');
    const menuPerfil = document.getElementById('menuPerfil');

    if (!perfilBtn || !menuPerfil) return;

    perfilBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        menuPerfil.classList.toggle('ativo');
    });

    document.addEventListener('click', function (e) {
        if (!perfilBtn.contains(e.target) && !menuPerfil.contains(e.target)) {
            menuPerfil.classList.remove('ativo');
        }
    });
}

function iniciarPreviewFotoPerfil() {
    const inputFoto = document.getElementById('inputFoto');
    const fotoPerfil = document.getElementById('fotoPerfil');

    if (!inputFoto || !fotoPerfil) return;

    inputFoto.addEventListener('change', function () {
        const arquivo = this.files && this.files[0];
        if (!arquivo) return;

        const reader = new FileReader();
        reader.onload = function (e) {
            fotoPerfil.src = e.target.result;
        };
        reader.readAsDataURL(arquivo);
    });
}

function iniciarTema() {
    const toggleTema = document.getElementById('toggleTema');
    const temaSalvo = localStorage.getItem('tema');

    function aplicarTema(tema) {
        const darkAtivo = tema === 'dark';

        document.body.classList.toggle('dark-mode', darkAtivo);
        document.documentElement.classList.toggle('tema-dark', darkAtivo);

        if (toggleTema) {
            const botaoPublico = toggleTema.classList.contains('btn-tema-publico');
            toggleTema.innerHTML = botaoPublico ? (darkAtivo ? '☀️' : '🌙') : (darkAtivo ? '☀️ Tema Claro' : '🌙 Tema Escuro');
            toggleTema.setAttribute('title', darkAtivo ? 'Mudar para tema claro' : 'Mudar para tema escuro');
            toggleTema.setAttribute('aria-label', darkAtivo ? 'Mudar para tema claro' : 'Mudar para tema escuro');
        }
    }

    aplicarTema(temaSalvo === 'dark' ? 'dark' : 'light');

    if (!toggleTema) return;

    toggleTema.addEventListener('click', function () {
        const novoTema = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
        localStorage.setItem('tema', novoTema);
        aplicarTema(novoTema);
    });
}

function aplicarFonte(tamanho) {
    const raiz = document.documentElement;

    raiz.classList.remove('fonte-pequena', 'fonte-media', 'fonte-grande');
    document.body.classList.remove('fonte-pequena', 'fonte-media', 'fonte-grande');

    raiz.classList.add(tamanho);
    document.body.classList.add(tamanho);

    localStorage.setItem('tamanhoFonte', tamanho);
}

function iniciarTamanhoFonte() {
    const btnDiminuirFonte = document.getElementById('diminuirFonte');
    const btnFontePadrao = document.getElementById('fontePadrao');
    const btnAumentarFonte = document.getElementById('aumentarFonte');
    const fonteSalva = localStorage.getItem('tamanhoFonte');

    if (['fonte-pequena', 'fonte-media', 'fonte-grande'].includes(fonteSalva)) {
        aplicarFonte(fonteSalva);
    } else {
        aplicarFonte('fonte-media');
    }

    if (btnDiminuirFonte) btnDiminuirFonte.addEventListener('click', () => aplicarFonte('fonte-pequena'));
    if (btnFontePadrao) btnFontePadrao.addEventListener('click', () => aplicarFonte('fonte-media'));
    if (btnAumentarFonte) btnAumentarFonte.addEventListener('click', () => aplicarFonte('fonte-grande'));
}

// O protótipo usa apenas navegação local. Nenhum formulário envia dados.
const buscar = seletor => document.querySelector(seletor);
const rotas = {
    logar: 'paginainicial.html',
    cadastrar: 'paginainicial.html#primeiro-cartao',
    enviar_recuperacao: 'nova_senha.html',
    salvar_nova_senha: 'login.html',
    salvar_cartao: 'paginainicial.html',
    excluir_conta: 'index.html'
};

function aviso(texto) {
    const caixa = buscar('#aviso-demo') || document.createElement('div');
    caixa.id = 'aviso-demo';
    caixa.setAttribute('role', 'status');
    caixa.textContent = texto;
    document.body.append(caixa);
    clearTimeout(caixa.timer);
    caixa.timer = setTimeout(() => caixa.remove(), 3500);
}

function abrirPagamento(form) {
    const destino = {
        PIX: 'pagamento_pix.html',
        BOLETO: 'pagamento_boleto.html',
        CARTAO_DEBITO: 'pagamento_cartao.html',
        CARTAO_CREDITO: 'pagamento_cartao.html'
    };
    const tipo = form.elements.forma_pagamento.value;
    const valor = form.elements.valor_recarga.valueAsNumber;
    const dados = new URLSearchParams({tipo, valor: valor > 0 && valor < 1000000 ? valor : 20});
    location.href = destino[tipo] + '#' + dados;
}

function responder(pergunta) {
    const chat = buscar('#assistenteIaChat');
    const texto = pergunta.toLowerCase();
    let resposta = 'Esta é uma demonstração. Escolha um dos assuntos abaixo.';
    if (texto.includes('saldo')) resposta = 'Saldo de exemplo do cartão RB-1024: R$ 35,00.';
    else if (texto.includes('recarreg')) resposta = 'Uma recarga de R$ 20,00 deixaria o saldo em R$ 55,00.';
    else if (texto.includes('hist')) resposta = 'Última recarga de exemplo em 10/06/2026, via Pix, no valor de R$ 20,00.';
    else if (texto.includes('cart')) resposta = 'RB-1024 • Transporte Urbano • Ativo';
    for (const [classe, mensagem] of [['user', pergunta], ['bot', resposta]]) {
        if (!mensagem) continue;
        const linha = document.createElement('div');
        linha.className = 'mensagem-ia mensagem-ia-' + classe;
        linha.textContent = mensagem;
        chat.append(linha);
    }
    chat.scrollTop = chat.scrollHeight;
    buscar('#perguntaIa').value = '';
}

document.addEventListener('submit', evento => {
    evento.preventDefault();
    const form = evento.target;
    const acao = form.dataset.demo;
    if (form.id === 'form-recarga') return abrirPagamento(form);
    if (form.id === 'assistenteIaForm') return responder(buscar('#perguntaIa').value.trim());
    if (rotas[acao]) location.href = rotas[acao];
    else aviso(acao === 'enviar' ? 'Demonstração • Nenhuma mensagem foi enviada.' : 'Demonstração • Nenhuma alteração foi salva.');
});

document.querySelectorAll('.sugestao-ia').forEach(btn => {
    btn.onclick = () => responder(btn.dataset.pergunta);
});
document.querySelectorAll('[name="modo_recarga"]').forEach(opcao => {
    opcao.onchange = () => {
        const outro = opcao.value === 'destinatario';
        buscar('#bloco-cartao-proprio').classList.toggle('oculto', outro);
        buscar('#bloco-destinatario').classList.toggle('oculto', !outro);
    };
});
const modal = buscar('#modalCartaoObrigatorio');
if (modal) {
    modal.hidden = location.hash !== '#primeiro-cartao';
    if (!modal.hidden) buscar('#fecharModalCartao').focus();
    buscar('#fecharModalCartao').onclick = () => { modal.hidden = true; };
}
if (buscar('#status-pagamento')) {
    const dados = new URLSearchParams(location.hash.slice(1));
    const valor = Number(dados.get('valor'));
    if (valor > 0 && valor < 1000000) buscar('#valor').textContent = valor.toLocaleString('pt-BR', {minimumFractionDigits:2, maximumFractionDigits:2});
    if (buscar('#metodo') && dados.get('tipo') === 'CARTAO_DEBITO') buscar('#metodo').textContent = 'cartão de débito';
}
document.querySelectorAll('.pagamento-container .btn-login, .plano-anuncios button').forEach(btn => {
    btn.onclick = evento => {
        evento.preventDefault();
        aviso('Apenas demonstração • Nenhuma operação foi realizada.');
    };
});
iniciarMenuPerfil();
iniciarPreviewFotoPerfil();
iniciarMostrarSenha();
iniciarMascaras();
iniciarTema();
iniciarTamanhoFonte();
