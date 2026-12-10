import './Botao.css'

function Botao({ children, type = 'submit' }) {
    return (
        <button className="botao" type={type}>
            {children}
        </button>
    )
}

export default Botao
