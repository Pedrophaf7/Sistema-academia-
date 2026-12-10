import './Mensagem.css'

function Mensagem({ tipo, texto }) {
    // Sem texto, não mostra nada na tela
    if (!texto) {
        return null
    }

    return (
        <div className={'mensagem mensagem-' + tipo}>
            {texto}
        </div>
    )
}

export default Mensagem
