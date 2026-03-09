import './CampoTexto.css'

const CampoTexto = (props) => {

    const placeholderModificada = `${props.placeholder}...` 


    function aoDigitar(evento){
        props.aoAlterar(evento.target.value);
    }

    return (
        <div className="campo-texto">
            <label>
                {props.label}
            </label>
            <input value={props.valor} onChange={aoDigitar} placeholder={placeholderModificada} required={props.obrigatorio}/>
        </div>
    )
}

export default CampoTexto