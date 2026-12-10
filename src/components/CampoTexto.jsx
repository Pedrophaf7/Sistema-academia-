import './CampoTexto.css'

function CampoTexto({ label, tipo, value, onChange }) {
    return (
        <div className="campo-texto">
            <label>{label}</label>
            <input
                type={tipo}
                value={value}
                onChange={onChange}
                required
            />
        </div>
    )
}

export default CampoTexto
