import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import Mensagem from '../components/Mensagem'
import { OBJETIVOS, normalizarTexto } from '../utilidades'
import './Lista.css'

function Alunos() {
    const navegar = useNavigate()
    const location = useLocation()

    const [alunos, setAlunos] = useState([])
    const [carregando, setCarregando] = useState(true)

    // Mensagem que pode ter vindo da página de cadastro ou edição
    const [mensagem, setMensagem] = useState(location.state?.mensagem || '')
    const [tipoMensagem, setTipoMensagem] = useState('sucesso')

    // Busca, filtro e ordenação
    const [busca, setBusca] = useState('')
    const [filtroObjetivo, setFiltroObjetivo] = useState('')
    const [colunaOrdem, setColunaOrdem] = useState('nome')
    const [ordemCrescente, setOrdemCrescente] = useState(true)

    useEffect(() => {
        async function buscarAlunos() {
            const { data, error } = await supabase
                .from('alunos_academia')
                .select('*')
                .order('nome')

            if (error) {
                setTipoMensagem('erro')
                setMensagem('Erro ao consultar alunos: ' + error.message)
            } else {
                setAlunos(data)
            }

            setCarregando(false)
        }

        buscarAlunos()
    }, [])

    function NovoAlunoPage() {
        navegar('/NovoAluno')
    }

    async function ExcluirAluno(id) {
        const confirmar = window.confirm('Deseja mesmo excluir o aluno?')

        if (!confirmar) {
            // Selecionou "Cancelar"
            return
        }

        const { error } = await supabase
            .from('alunos_academia')
            .delete()
            .eq('id', id)

        if (error) {
            setTipoMensagem('erro')
            setMensagem('Erro ao excluir aluno: ' + error.message)
        } else {
            setTipoMensagem('sucesso')
            setMensagem('Aluno excluído com sucesso!')

            // Atualiza a lista sem precisar buscar no banco de novo
            setAlunos(alunos.filter(aluno => aluno.id !== id))
        }
    }

    // Clicar no título de uma coluna ordena por ela.
    // Clicar de novo na mesma coluna inverte a ordem.
    function ordenarPor(coluna) {
        if (coluna === colunaOrdem) {
            setOrdemCrescente(!ordemCrescente)
        } else {
            setColunaOrdem(coluna)
            setOrdemCrescente(true)
        }
    }

    // Seta que aparece ao lado do título da coluna ordenada
    function seta(coluna) {
        if (coluna !== colunaOrdem) {
            return ''
        }

        return ordemCrescente ? ' ▲' : ' ▼'
    }

    function limparFiltros() {
        setBusca('')
        setFiltroObjetivo('')
    }

    // 1. Filtra pelo nome digitado e pelo objetivo escolhido
    const alunosFiltrados = alunos
        .filter(aluno => normalizarTexto(aluno.nome).includes(normalizarTexto(busca)))
        .filter(aluno => filtroObjetivo === '' || aluno.objetivo === filtroObjetivo)

    // 2. Ordena pela coluna escolhida (o [...] cria uma cópia antes de ordenar)
    const alunosOrdenados = [...alunosFiltrados].sort((a, b) => {
        let comparacao

        if (colunaOrdem === 'peso' || colunaOrdem === 'altura') {
            comparacao = a[colunaOrdem] - b[colunaOrdem]
        } else {
            comparacao = a[colunaOrdem].localeCompare(b[colunaOrdem], 'pt-BR')
        }

        return ordemCrescente ? comparacao : -comparacao
    })

    const temFiltro = busca !== '' || filtroObjetivo !== ''

    return (
        <PaginaLayout>
            <div className="pagina-lista">
                <div className="cabecalho-lista">
                    <h1>Alunos da academia</h1>

                    <button className="botao-novo" onClick={NovoAlunoPage}>
                        Novo aluno
                    </button>
                </div>

                <Mensagem tipo={tipoMensagem} texto={mensagem} />

                <div className="filtros-lista">
                    <input
                        type="search"
                        className="campo-busca"
                        value={busca}
                        onChange={(e) => setBusca(e.target.value)}
                        placeholder="Buscar aluno pelo nome..."
                    />

                    <select
                        value={filtroObjetivo}
                        onChange={(e) => setFiltroObjetivo(e.target.value)}
                    >
                        <option value="">Todos os objetivos</option>
                        {OBJETIVOS.map((objetivo) => (
                            <option key={objetivo} value={objetivo}>{objetivo}</option>
                        ))}
                    </select>

                    {temFiltro && (
                        <button className="botao-limpar" onClick={limparFiltros}>
                            Limpar filtros
                        </button>
                    )}
                </div>

                <p className="dica-lista">
                    Mostrando {alunosOrdenados.length} de {alunos.length} alunos.
                    Clique em um aluno para ver os detalhes ou no título de uma coluna para ordenar.
                </p>

                {/* A div deixa a tabela rolar para o lado em telas pequenas */}
                <div className="tabela-rolagem">
                    <table className="tabela-lista">
                        <thead>
                            <tr>
                                <th
                                    className="coluna-ordenavel"
                                    onClick={() => ordenarPor('nome')}
                                >
                                    Nome{seta('nome')}
                                </th>
                                <th
                                    className="coluna-ordenavel"
                                    onClick={() => ordenarPor('peso')}
                                >
                                    Peso (kg){seta('peso')}
                                </th>
                                <th
                                    className="coluna-ordenavel"
                                    onClick={() => ordenarPor('altura')}
                                >
                                    Altura (m){seta('altura')}
                                </th>
                                <th
                                    className="coluna-ordenavel"
                                    onClick={() => ordenarPor('objetivo')}
                                >
                                    Objetivo{seta('objetivo')}
                                </th>
                                <th>Ações</th>
                            </tr>
                        </thead>

                        <tbody>
                            {carregando ? (
                                <tr>
                                    <td colSpan="5">Carregando alunos...</td>
                                </tr>
                            ) : alunos.length === 0 ? (
                                <tr>
                                    <td colSpan="5">Nenhum aluno cadastrado.</td>
                                </tr>
                            ) : alunosOrdenados.length === 0 ? (
                                <tr>
                                    <td colSpan="5">Nenhum aluno encontrado com esses filtros.</td>
                                </tr>
                            ) : (
                                alunosOrdenados.map((aluno) => (
                                    <tr
                                        key={aluno.id}
                                        className="linha-clicavel"
                                        onClick={() => navegar('/Aluno/' + aluno.id)}
                                    >
                                        <td>{aluno.nome}</td>
                                        <td>{aluno.peso}</td>
                                        <td>{aluno.altura}</td>
                                        <td><span className="etiqueta">{aluno.objetivo}</span></td>
                                        <td>
                                            <button
                                                className="botao-acao"
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    navegar('/EditarAluno/' + aluno.id)
                                                }}
                                            >
                                                Editar
                                            </button>

                                            <button
                                                className="botao-acao botao-excluir"
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    ExcluirAluno(aluno.id)
                                                }}
                                            >
                                                Excluir
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </PaginaLayout>
    )
}

export default Alunos
