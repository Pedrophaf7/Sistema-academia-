import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import Mensagem from '../components/Mensagem'
import { validarAluno } from '../validacoes'
import { OBJETIVOS } from '../utilidades'
import './Formulario.css'

function NovoAluno() {
    const navegar = useNavigate()

    // Um estado para cada campo do formulário
    const [nome, setNome] = useState('')
    const [peso, setPeso] = useState('')
    const [altura, setAltura] = useState('')
    const [objetivo, setObjetivo] = useState('')
    const [telefone, setTelefone] = useState('')
    const [dataNascimento, setDataNascimento] = useState('')
    const [observacao, setObservacao] = useState('')

    const [erro, setErro] = useState('')
    const [salvando, setSalvando] = useState(false)

    async function cadastrarAluno(e) {
        e.preventDefault()

        // 1. Valida os dados antes de enviar
        const mensagemErro = validarAluno(nome, peso, altura, objetivo, telefone, dataNascimento)

        if (mensagemErro !== '') {
            setErro(mensagemErro)
            return
        }

        setErro('')
        setSalvando(true)

        // 2. Envia para o Supabase (POST)
        // Campos opcionais vazios são enviados como null (sem valor)
        const { error } = await supabase
            .from('alunos_academia')
            .insert({
                nome: nome.trim(),
                peso: Number(peso),
                altura: Number(altura),
                objetivo: objetivo,
                telefone: telefone.trim() || null,
                data_nascimento: dataNascimento || null,
                observacao: observacao.trim() || null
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

                    <div className="linha-campos">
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
                            placeholder="Ex.: lesão no joelho direito, evitar agachamento profundo"
                        />
                        <small className="contador">{observacao.length}/500</small>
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
