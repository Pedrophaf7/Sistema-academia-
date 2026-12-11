import { calcularIdade } from './utilidades'

// Funções de validação usadas nos formulários.
// Cada função devolve um texto de erro, ou '' (texto vazio) se estiver tudo certo.

export function validarAluno(nome, peso, altura, objetivo, telefone, dataNascimento) {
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

    // Telefone é opcional, mas se for preenchido precisa ter DDD + número
    if (telefone.trim() !== '') {
        const somenteNumeros = telefone.replace(/\D/g, '')

        if (somenteNumeros.length < 10 || somenteNumeros.length > 11) {
            return 'Informe o telefone com DDD, ex.: (11) 91234-5678.'
        }
    }

    // Data de nascimento é opcional, mas se for preenchida precisa fazer sentido
    if (dataNascimento !== '') {
        const idade = calcularIdade(dataNascimento)

        if (idade < 5 || idade > 110) {
            return 'Confira a data de nascimento: a idade precisa ficar entre 5 e 110 anos.'
        }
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
