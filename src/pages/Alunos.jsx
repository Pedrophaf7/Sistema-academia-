import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import Mensagem from '../components/Mensagem'
import './Lista.css'

function Alunos() {
    const navegar = useNavigate()
    const location = useLocation()

    const [alunos, setAlunos] = useState([])
    const [carregando, setCarregando] = useState(true)

    // Mensagem que pode ter vindo da página de cadastro ou edição
    const [mensagem, setMensagem] = useState(location.state?.mensagem || '')
    const [tipoMensagem, setTipoMensagem] = useState('sucesso')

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

                <p className="dica-lista">Clique em um aluno para ver os detalhes.</p>

                {/* A div deixa a tabela rolar para o lado em telas pequenas */}
                <div className="tabela-rolagem">
                    <table className="tabela-lista">
                        <thead>
                            <tr>
                                <th>Nome</th>
                                <th>Peso (kg)</th>
                                <th>Altura (m)</th>
                                <th>Objetivo</th>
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
                            ) : (
                                alunos.map((aluno) => (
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
