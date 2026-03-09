import './Membro.css';
function Membro(props){
    let imagem = "./../../../imagens/user.png";
    if(props.valorImagem === null){
        imagem = props.valorImagem;
    }
    return(
        <div className="membro">
            <div className="cabecalho" style={{backgroundColor: props.corPrimaria}}> 
                <img src={imagem} alt="imagem do user"/>
            </div>
            <div className="rodape">
                <h4>{props.infos.valorNome}</h4>
                <h5>{props.infos.valorDescricao}</h5>
            </div>
        </div>
    )
}

export default Membro;