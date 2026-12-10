import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import Mensagem from '../components/Mensagem'
import { validarAluno } from '../validacoes'
import './Formulario.css'

function NovoAluno() {
    const navegar = useNavigate()

    // Um estado para cada campo do formulário
    const [nome, setNome] = useState('')
    const [peso, setPeso] = useState('')
    const [altura, setAltura] = useState('')
    const [objetivo, setObjetivo] = useState('')

    const [erro, setErro] = useState('')
    const [salvando, setSalvando] = useState(false)

    async function cadastrarAluno(e) {
        e.preventDefault()

        // 1. Valida os dados antes de enviar
        const mensagemErro = validarAluno(nome, peso, altura, objetivo)

        if (mensagemErro !== '') {
            setErro(mensagemErro)
            return
        }

        setErro('')
        setSalvando(true)

        // 2. Envia para o Supabase (POST)
        const { error } = await supabase
            .from('alunos_academia')
            .insert({
                nome: nome.trim(),
                peso: Number(peso),
                altura: Number(altura),
                objetivo: objetivo
            })

        setSalvando(false)

        // 3. Mostra o resultado
        if (error) {
            setErro('Erro ao cadastrar aluno: ' + error.message)
        } else {
            navegar('/alunos', {
                state: { mensagem: 'Aluno cadastrado com sucesso!' }
            })
        }
    }

    return (
        <PaginaLayout>
            <div className="pagina-formulario">
                <h1>Novo aluno</h1>

                <Mensagem tipo="erro" texto={erro} />

                <form onSubmit={cadastrarAluno}>
                    <div className="campo-formulario">
                        <label>Nome do aluno *</label>
                        <input
                            type="text"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            placeholder="Digite o nome completo"
                        />
                    </div>

                    <div className="campo-formulario">
                        <label>Peso (kg) *</label>
                        <input
                            type="number"
                            step="0.1"
                            value={peso}
                            onChange={(e) => setPeso(e.target.value)}
                            placeholder="Ex.: 72.5"
                        />
                    </div>

                    <div className="campo-formulario">
                        <label>Altura (m) *</label>
                        <input
                            type="number"
                            step="0.01"
                            value={altura}
                            onChange={(e) => setAltura(e.target.value)}
                            placeholder="Ex.: 1.75"
                        />
                    </div>

                    <div className="campo-formulario">
                        <label>Objetivo *</label>
                        <select
                            value={objetivo}
                            onChange={(e) => setObjetivo(e.target.value)}
                        >
                            <option value="">Selecione...</option>
                            <option value="Emagrecimento">Emagrecimento</option>
                            <option value="Hipertrofia">Hipertrofia</option>
                            <option value="Condicionamento físico">Condicionamento físico</option>
                            <option value="Saúde e qualidade de vida">Saúde e qualidade de vida</option>
                        </select>
                    </div>

                    <button type="submit" disabled={salvando}>
                        {salvando ? 'Salvando...' : 'Cadastrar'}
                    </button>

                    <button
                        type="button"
                        className="botao-voltar"
                        onClick={() => navegar('/alunos')}
                    >
                        Voltar
                    </button>
                </form>
            </div>
        </PaginaLayout>
    )
}

export default NovoAluno
