import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import Mensagem from '../components/Mensagem'
import { validarAluno } from '../validacoes'
import './Formulario.css'

function EditarAluno() {
    const { id } = useParams()
    const navegar = useNavigate()

    const [nome, setNome] = useState('')
    const [peso, setPeso] = useState('')
    const [altura, setAltura] = useState('')
    const [objetivo, setObjetivo] = useState('')

    const [erro, setErro] = useState('')
    const [salvando, setSalvando] = useState(false)

    // Ao abrir a página, busca os dados atuais do aluno
    useEffect(() => {
        async function buscarAluno() {
            const { data, error } = await supabase
                .from('alunos_academia')
                .select('*')
                .eq('id', id)
                .single()

            if (error) {
                setErro('Erro ao consultar aluno: ' + error.message)
            } else {
                setNome(data.nome)
                setPeso(String(data.peso))
                setAltura(String(data.altura))
                setObjetivo(data.objetivo)
            }
        }

        buscarAluno()
    }, [id])

    async function atualizarAluno(e) {
        e.preventDefault()

        const mensagemErro = validarAluno(nome, peso, altura, objetivo)

        if (mensagemErro !== '') {
            setErro(mensagemErro)
            return
        }

        setErro('')
        setSalvando(true)

        // PATCH: altera só o aluno com este id
        const { error } = await supabase
            .from('alunos_academia')
            .update({
                nome: nome.trim(),
                peso: Number(peso),
                altura: Number(altura),
                objetivo: objetivo
            })
            .eq('id', id)

        setSalvando(false)

        if (error) {
            setErro('Erro ao atualizar aluno: ' + error.message)
        } else {
            navegar('/alunos', {
                state: { mensagem: 'Aluno atualizado com sucesso!' }
            })
        }
    }

    return (
        <PaginaLayout>
            <div className="pagina-formulario">
                <h1>Editar aluno</h1>

                <Mensagem tipo="erro" texto={erro} />

                <form onSubmit={atualizarAluno}>
                    <div className="campo-formulario">
                        <label>Nome do aluno *</label>
                        <input
                            type="text"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                        />
                    </div>

                    <div className="campo-formulario">
                        <label>Peso (kg) *</label>
                        <input
                            type="number"
                            step="0.1"
                            value={peso}
                            onChange={(e) => setPeso(e.target.value)}
                        />
                    </div>

                    <div className="campo-formulario">
                        <label>Altura (m) *</label>
                        <input
                            type="number"
                            step="0.01"
                            value={altura}
                            onChange={(e) => setAltura(e.target.value)}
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
                        {salvando ? 'Salvando...' : 'Salvar alterações'}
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

export default EditarAluno
