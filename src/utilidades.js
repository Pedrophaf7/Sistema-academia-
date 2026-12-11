// Coisas usadas em várias páginas ficam aqui, num lugar só.

// Lista de objetivos: usada no cadastro, na edição e no filtro da lista
export const OBJETIVOS = [
    'Emagrecimento',
    'Hipertrofia',
    'Condicionamento físico',
    'Saúde e qualidade de vida'
]

// Recebe uma data no formato do banco ('2001-08-25') e devolve a idade em anos
export function calcularIdade(dataNascimento) {
    // O 'T00:00:00' evita que o fuso horário mude o dia
    const nascimento = new Date(dataNascimento + 'T00:00:00')
    const hoje = new Date()

    let idade = hoje.getFullYear() - nascimento.getFullYear()

    // Se o aniversário deste ano ainda não chegou, tira 1
    const aindaNaoFezAniversario =
        hoje.getMonth() < nascimento.getMonth() ||
        (hoje.getMonth() === nascimento.getMonth() && hoje.getDate() < nascimento.getDate())

    if (aindaNaoFezAniversario) {
        idade = idade - 1
    }

    return idade
}

// Deixa o texto em minúsculas e sem acentos, para a busca achar
// "João" mesmo quando alguém digita "joao"
export function normalizarTexto(texto) {
    return texto
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim()
}
