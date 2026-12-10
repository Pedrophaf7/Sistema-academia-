import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import Mensagem from '../components/Mensagem'
import { validarTreinador } from '../validacoes'
import './Formulario.css'

function EditarTreinador() {
    const { id } = useParams()
    const navegar = useNavigate()

    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [especialidade, setEspecialidade] = useState('')

    const [erro, setErro] = useState('')
    const [salvando, setSalvando] = useState(false)

    useEffect(() => {
        async function buscarTreinador() {
            const { data, error } = await supabase
                .from('treinadores')
                .select('*')
                .eq('id', id)
                .single()

            if (error) {
                setErro('Erro ao consultar treinador: ' + error.message)
            } else {
                setNome(data.nome)
                setEmail(data.email)
                setEspecialidade(data.especialidade)
            }
        }

        buscarTreinador()
    }, [id])

    async function atualizarTreinador(e) {
        e.preventDefault()

        const mensagemErro = validarTreinador(nome, email, especialidade)

        if (mensagemErro !== '') {
            setErro(mensagemErro)
            return
        }

        setErro('')
        setSalvando(true)

        const { error } = await supabase
            .from('treinadores')
            .update({
                nome: nome.trim(),
                email: email.trim(),
                especialidade: especialidade.trim()
            })
            .eq('id', id)

        setSalvando(false)

        if (error) {
            setErro('Erro ao atualizar treinador: ' + error.message)
        } else {
            navegar('/treinadores', {
                state: { mensagem: 'Treinador atualizado com sucesso!' }
            })
        }
    }

    return (
        <PaginaLayout>
            <div className="pagina-formulario">
                <h1>Editar treinador</h1>

                <Mensagem tipo="erro" texto={erro} />

                <form onSubmit={atualizarTreinador}>
                    <div className="campo-formulario">
                        <label>Nome *</label>
                        <input
                            type="text"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                        />
                    </div>

                    <div className="campo-formulario">
                        <label>E-mail *</label>
                        <input
                            type="text"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="campo-formulario">
                        <label>Especialidade *</label>
                        <input
                            type="text"
                            value={especialidade}
                            onChange={(e) => setEspecialidade(e.target.value)}
                        />
                    </div>

                    <button type="submit" disabled={salvando}>
                        {salvando ? 'Salvando...' : 'Salvar alterações'}
                    </button>

                    <button
                        type="button"
                        className="botao-voltar"
                        onClick={() => navegar('/treinadores')}
                    >
                        Voltar
                    </button>
                </form>
            </div>
        </PaginaLayout>
    )
}

export default EditarTreinador
