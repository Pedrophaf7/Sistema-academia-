// Funções de validação usadas nos formulários.
// Cada função devolve um texto de erro, ou '' (texto vazio) se estiver tudo certo.

export function validarAluno(nome, peso, altura, objetivo) {
    if (nome.trim() === '' || peso === '' || altura === '' || objetivo === '') {
        return 'Preencha todos os campos obrigatórios.'
    }

    const pesoNumero = Number(peso)
    const alturaNumero = Number(altura)

    if (pesoNumero < 20 || pesoNumero > 400) {
        return 'Informe um peso entre 20 e 400 kg.'
    }

    if (alturaNumero < 0.5 || alturaNumero > 2.6) {
        return 'Informe a altura em metros, entre 0.50 e 2.60 (ex.: 1.75).'
    }

    return ''
}

export function validarTreinador(nome, email, especialidade) {
    if (nome.trim() === '' || email.trim() === '' || especialidade.trim() === '') {
        return 'Preencha todos os campos obrigatórios.'
    }

    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!formatoEmail.test(email)) {
        return 'Informe um e-mail válido (ex.: nome@email.com).'
    }

    return ''
}
