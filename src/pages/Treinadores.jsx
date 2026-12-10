import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import Mensagem from '../components/Mensagem'
import './Lista.css'

function Treinadores() {
    const navegar = useNavigate()
    const location = useLocation()

    const [treinadores, setTreinadores] = useState([])
    const [carregando, setCarregando] = useState(true)

    const [mensagem, setMensagem] = useState(location.state?.mensagem || '')
    const [tipoMensagem, setTipoMensagem] = useState('sucesso')

    useEffect(() => {
        async function buscarTreinadores() {
            const { data, error } = await supabase
                .from('treinadores')
                .select('*')
                .order('nome')

            if (error) {
                setTipoMensagem('erro')
                setMensagem('Erro ao consultar treinadores: ' + error.message)
            } else {
                setTreinadores(data)
            }

            setCarregando(false)
        }

        buscarTreinadores()
    }, [])

    function NovoTreinadorPage() {
        navegar('/NovoTreinador')
    }

    async function ExcluirTreinador(id) {
        const confirmar = window.confirm('Deseja mesmo excluir o treinador?')

        if (!confirmar) {
            return
        }

        const { error } = await supabase
            .from('treinadores')
            .delete()
            .eq('id', id)

        if (error) {
            setTipoMensagem('erro')
            setMensagem('Erro ao excluir treinador: ' + error.message)
        } else {
            setTipoMensagem('sucesso')
            setMensagem('Treinador excluído com sucesso!')
            setTreinadores(treinadores.filter(treinador => treinador.id !== id))
        }
    }

    return (
        <PaginaLayout>
            <div className="pagina-lista">
                <div className="cabecalho-lista">
                    <h1>Treinadores</h1>

                    <button className="botao-novo" onClick={NovoTreinadorPage}>
                        Novo treinador
                    </button>
                </div>

                <Mensagem tipo={tipoMensagem} texto={mensagem} />

                {/* A div deixa a tabela rolar para o lado em telas pequenas */}
                <div className="tabela-rolagem">
                    <table className="tabela-lista">
                        <thead>
                            <tr>
                                <th>Nome</th>
                                <th>E-mail</th>
                                <th>Especialidade</th>
                                <th>Ações</th>
                            </tr>
                        </thead>

                        <tbody>
                            {carregando ? (
                                <tr>
                                    <td colSpan="4">Carregando treinadores...</td>
                                </tr>
                            ) : treinadores.length === 0 ? (
                                <tr>
                                    <td colSpan="4">Nenhum treinador cadastrado.</td>
                                </tr>
                            ) : (
                                treinadores.map((treinador) => (
                                    <tr key={treinador.id}>
                                        <td>{treinador.nome}</td>
                                        <td>{treinador.email}</td>
                                        <td><span className="etiqueta">{treinador.especialidade}</span></td>
                                        <td>
                                            <button
                                                className="botao-acao"
                                                onClick={() => navegar('/EditarTreinador/' + treinador.id)}
                                            >
                                                Editar
                                            </button>

                                            <button
                                                className="botao-acao botao-excluir"
                                                onClick={() => ExcluirTreinador(treinador.id)}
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

export default Treinadores
