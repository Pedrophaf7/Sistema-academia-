import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import Mensagem from '../components/Mensagem'
import './Login.css'

function Login() {
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [erro, setErro] = useState('')

    const navegar = useNavigate()

    // Testa o acesso à sessão do Supabase ao abrir o login
    useEffect(() => {

        async function testarConexao() {

            const { data, error } = await supabase.auth.getSession()

            if (error) {
                console.log('Erro ao consultar o Supabase:', error.message)
            } else {
                console.log('Cliente Supabase inicializado!')
                console.log('Sessão atual:', data.session)
            }
        }

        testarConexao()

    }, [])

    async function entrar(evento) {
        evento.preventDefault()

        // Apaga o erro da tentativa anterior
        setErro('')

        const { error } = await supabase.auth.signInWithPassword({
            email: email,
            password: senha
        })

        if (error) {
            setErro('E-mail ou senha incorretos. Confira e tente de novo.')
            return
        }

        navegar('/dashboard')
    }

    return (
        <div className="pagina-login">
            <section className="login-destaque">
                <p className="login-marca">Academia Corpo em Movimento</p>
                <h1>
                    Treine.<br />
                    Evolua.<br />
                    <span>Supere.</span>
                </h1>
                <p className="login-texto">
                    Sistema de gestão de alunos e treinadores da academia.
                </p>
            </section>

            <form className="formulario-login" onSubmit={entrar}>
                <h2>Entrar</h2>
                <p className="login-subtitulo">Acesse com seu e-mail e senha.</p>

                <Mensagem tipo="erro" texto={erro} />

                <CampoTexto
                    label="E-mail"
                    tipo="text"
                    value={email}
                    onChange={(evento) => setEmail(evento.target.value)}
                />

                <CampoTexto
                    label="Senha"
                    tipo="password"
                    value={senha}
                    onChange={(evento) => setSenha(evento.target.value)}
                />

                <Botao type="submit">Entrar</Botao>
            </form>
        </div>
    )
}

export default Login
