import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import Mensagem from '../components/Mensagem'
import { validarAluno } from '../validacoes'
import { OBJETIVOS } from '../utilidades'
import './Formulario.css'

function EditarAluno() {
    const { id } = useParams()
    const navegar = useNavigate()

    const [nome, setNome] = useState('')
    const [peso, setPeso] = useState('')
    const [altura, setAltura] = useState('')
    const [objetivo, setObjetivo] = useState('')
    const [telefone, setTelefone] = useState('')
    const [dataNascimento, setDataNascimento] = useState('')
    const [observacao, setObservacao] = useState('')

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

                // Campos opcionais podem vir null do banco: o ?? '' troca por texto vazio
                setTelefone(data.telefone ?? '')
                setDataNascimento(data.data_nascimento ?? '')
                setObservacao(data.observacao ?? '')
            }
        }

        buscarAluno()
    }, [id])

    async function atualizarAluno(e) {
        e.preventDefault()

        const mensagemErro = validarAluno(nome, peso, altura, objetivo, telefone, dataNascimento)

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
                objetivo: objetivo,
                telefone: telefone.trim() || null,
                data_nascimento: dataNascimento || null,
                observacao: observacao.trim() || null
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

                    <div className="linha-campos">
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
                    </div>

                    <div className="campo-formulario">
                        <label>Objetivo *</label>
                        <select
                            value={objetivo}
                            onChange={(e) => setObjetivo(e.target.value)}
                        >
                            <option value="">Selecione...</option>
                            {OBJETIVOS.map((item) => (
                                <option key={item} value={item}>{item}</option>
                            ))}
                        </select>
                    </div>

                    <div className="linha-campos">
                        <div className="campo-formulario">
                            <label>Telefone <span className="opcional">(opcional)</span></label>
                            <input
                                type="tel"
                                value={telefone}
                                onChange={(e) => setTelefone(e.target.value)}
                                placeholder="(11) 91234-5678"
                            />
                        </div>

                        <div className="campo-formulario">
                            <label>Data de nascimento <span className="opcional">(opcional)</span></label>
                            <input
                                type="date"
                                value={dataNascimento}
                                onChange={(e) => setDataNascimento(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="campo-formulario">
                        <label>Observação <span className="opcional">(opcional)</span></label>
                        <textarea
                            rows="3"
                            maxLength="500"
                            value={observacao}
                            onChange={(e) => setObservacao(e.target.value)}
                        />
                        <small className="contador">{observacao.length}/500</small>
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
