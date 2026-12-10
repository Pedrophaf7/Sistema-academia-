import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CartaoIndicador from '../components/CartaoIndicador'
import './Dashboard.css'

function Dashboard() {
    const navegar = useNavigate()

    const [totalAlunos, setTotalAlunos] = useState('...')
    const [totalTreinadores, setTotalTreinadores] = useState('...')

    useEffect(() => {
        async function buscarTotais() {
            // head: true = traz só a contagem, sem os registros
            const alunos = await supabase
                .from('alunos_academia')
                .select('*', { count: 'exact', head: true })

            const treinadores = await supabase
                .from('treinadores')
                .select('*', { count: 'exact', head: true })

            setTotalAlunos(alunos.count ?? 0)
            setTotalTreinadores(treinadores.count ?? 0)
        }

        buscarTotais()
    }, [])

    return (
        <PaginaLayout>
            <section className="banner-dashboard">
                <p className="banner-etiqueta">Painel da academia</p>
                <h2>Bom treino!</h2>
                <p>Acompanhe os números da academia e cadastre alunos e treinadores.</p>

                <div className="atalhos">
                    <button onClick={() => navegar('/NovoAluno')}>+ Novo aluno</button>
                    <button
                        className="atalho-secundario"
                        onClick={() => navegar('/NovoTreinador')}
                    >
                        + Novo treinador
                    </button>
                </div>
            </section>

            <div className="indicadores">
                <CartaoIndicador
                    titulo="Total de alunos"
                    valor={totalAlunos}
                />

                <CartaoIndicador
                    titulo="Total de treinadores"
                    valor={totalTreinadores}
                />
            </div>
        </PaginaLayout>
    )
}

export default Dashboard
