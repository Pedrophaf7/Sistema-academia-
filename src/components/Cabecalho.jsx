import './Cabecalho.css'

function Cabecalho() {
    return (
        <header className="cabecalho">
            <div className="logo">
                <span className="logo-icone">CM</span>
                <div>
                    <h1>Corpo em <span>Movimento</span></h1>
                    <p>Academia</p>
                </div>
            </div>

            <p className="cabecalho-frase">Treine. Evolua. Supere.</p>
        </header>
    )
}

export default Cabecalho
