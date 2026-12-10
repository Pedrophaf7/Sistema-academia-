import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import Mensagem from '../components/Mensagem'
import './DetalhesAluno.css'

function DetalhesAluno() {
    const { id } = useParams()
    const navegar = useNavigate()

    const [aluno, setAluno] = useState(null)
    const [erro, setErro] = useState('')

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
                setAluno(data)
            }
        }

        buscarAluno()
    }, [id])

    // Enquanto o aluno não chega do banco, mostra um aviso
    if (!aluno) {
        return (
            <PaginaLayout>
                <div className="pagina-detalhes">
                    <Mensagem tipo="erro" texto={erro} />
                    {erro === '' && <p>Carregando aluno...</p>}
                </div>
            </PaginaLayout>
        )
    }

    // IMC = peso / (altura x altura)
    const imc = aluno.peso / (aluno.altura * aluno.altura)

    const classificacao =
        imc < 18.5 ? 'Abaixo do peso'
            : imc < 25 ? 'Peso normal'
                : imc < 30 ? 'Sobrepeso'
                    : 'Obesidade'

    return (
        <PaginaLayout>
            <div className="pagina-detalhes">
                <button className="detalhes-voltar" onClick={() => navegar('/alunos')}>
                    &larr; Voltar para alunos
                </button>

                <h1>{aluno.nome}</h1>
                <span className="etiqueta">{aluno.objetivo}</span>

                <p className="detalhes-data">
                    Aluno desde {new Date(aluno.created_at).toLocaleDateString('pt-BR')}
                </p>

                <div className="numeros-aluno">
                    <div className="numero">
                        <span>Peso</span>
                        <strong>{aluno.peso}</strong><small>kg</small>
                    </div>

                    <div className="numero">
                        <span>Altura</span>
                        <strong>{aluno.altura}</strong><small>m</small>
                    </div>

                    <div className="numero numero-imc">
                        <span>IMC</span>
                        <strong>{imc.toFixed(1)}</strong>
                        <p>{classificacao}</p>
                    </div>
                </div>

                <button
                    className="botao-editar"
                    onClick={() => navegar('/EditarAluno/' + aluno.id)}
                >
                    Editar aluno
                </button>
            </div>
        </PaginaLayout>
    )
}

export default DetalhesAluno
