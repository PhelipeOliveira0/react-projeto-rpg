import './ListaSuspensa.css';

function ListaSuspensa(props){
    function aoEscolher(evento){
        props.aoAlterar(evento.target.value);
    }
    
    return(
        <div className='lista-suspensa'>
            <label>{props.label}</label>
            <select required={props.obrigatorio} value={props.valor} onChange={aoEscolher}>
                <option key="vazio">Escolha a função</option>
                {props.itens.map(item => <option key={item}>{item}</option>)}
            </select>
        </div>
    )
}

export default ListaSuspensa;