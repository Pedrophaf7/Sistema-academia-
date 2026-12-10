import './MenuLateral.css'
import { useNavigate, useLocation } from 'react-router-dom'
import { supabase } from '../supabase'

function MenuLateral() {

    const navegar = useNavigate()
    const location = useLocation()

    // Endereço atual em minúsculas, para descobrir qual item do menu destacar
    const pagina = location.pathname.toLowerCase()

    async function sair() {
        const { error } = await supabase.auth.signOut()
        console.log("Usuario fez logout no Supabase")

        if (error) {
            alert('Erro ao sair do sistema!')
            return
        }

        navegar('/')
    }

    function PaginaDashboard() {
        navegar('/dashboard')
    }

    function PaginaAluno() {
        navegar('/alunos')
    }

    function PaginaTreinador() {
        navegar('/treinadores')
    }

    return (
        <aside className="menu-lateral">
            <h2>Menu</h2>
            <ul>
                <li>
                    <a
                        href="#"
                        className={pagina === '/dashboard' ? 'ativo' : ''}
                        onClick={PaginaDashboard}
                    >
                        Dashboard
                    </a>
                </li>
                <li>
                    <a
                        href="#"
                        className={pagina.includes('aluno') ? 'ativo' : ''}
                        onClick={PaginaAluno}
                    >
                        Alunos
                    </a>
                </li>
                <li>
                    <a
                        href="#"
                        className={pagina.includes('treinador') ? 'ativo' : ''}
                        onClick={PaginaTreinador}
                    >
                        Treinadores
                    </a>
                </li>
            </ul>

            <button onClick={sair}>
                Sair
            </button>
        </aside>
    )
}

export default MenuLateral
