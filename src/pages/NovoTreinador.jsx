import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import Mensagem from '../components/Mensagem'
import { validarTreinador } from '../validacoes'
import './Formulario.css'

function NovoTreinador() {
    const navegar = useNavigate()

    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [especialidade, setEspecialidade] = useState('')

    const [erro, setErro] = useState('')
    const [salvando, setSalvando] = useState(false)

    async function cadastrarTreinador(e) {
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
            .insert({
                nome: nome.trim(),
                email: email.trim(),
                especialidade: especialidade.trim()
            })

        setSalvando(false)

        if (error) {
            setErro('Erro ao cadastrar treinador: ' + error.message)
        } else {
            navegar('/treinadores', {
                state: { mensagem: 'Treinador cadastrado com sucesso!' }
            })
        }
    }

    return (
        <PaginaLayout>
            <div className="pagina-formulario">
                <h1>Novo treinador</h1>

                <Mensagem tipo="erro" texto={erro} />

                <form onSubmit={cadastrarTreinador}>
                    <div className="campo-formulario">
                        <label>Nome *</label>
                        <input
                            type="text"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            placeholder="Digite o nome completo"
                        />
                    </div>

                    <div className="campo-formulario">
                        <label>E-mail *</label>
                        <input
                            type="text"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="nome@email.com"
                        />
                    </div>

                    <div className="campo-formulario">
                        <label>Especialidade *</label>
                        <input
                            type="text"
                            value={especialidade}
                            onChange={(e) => setEspecialidade(e.target.value)}
                            placeholder="Ex.: Musculação"
                        />
                    </div>

                    <button type="submit" disabled={salvando}>
                        {salvando ? 'Salvando...' : 'Cadastrar'}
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

export default NovoTreinador
