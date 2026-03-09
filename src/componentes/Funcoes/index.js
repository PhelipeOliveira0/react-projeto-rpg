import Membro from "../Membro";
import "./Funcoes.css";
function Funcoes(props){
    return(
        props.membros.length > 0 ? <section className="funcao" style={{backgroundColor: props.corSecundaria}}>
            <h3 style={{borderBottom: `4px solid ${props.corPrimaria}`}}>{props.titulo}</h3>
            <div className="membros">
                {props.membros.map(membro=><Membro key={membro.valorNome} corPrimaria={props.corPrimaria} infos={membro}/>)}
            </div>
        </section> : ""
    )
}

export default Funcoes;