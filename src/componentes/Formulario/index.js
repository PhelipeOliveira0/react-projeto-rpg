import CampoTexto from '../CampoTexto';
import Botao from '../Botao';
import ListaSuspensa from '../ListaSuspensa';
import './Formulario.css';
import { useState } from 'react';



const Formulario = (props) => {


    const [valorNome, setValorNome] = useState('');
    const [valorDescricao, setValorDescricao] = useState('');
    const [valorImagem, setValorImagem] = useState('');
    const [valorPosicao, setValorPosicao] = useState('');

function aoEnviar(evento){
    evento.preventDefault();
    props.aoCadastrarMembro({
        valorNome, valorDescricao, valorImagem, valorPosicao
    });
    setValorNome('');
    setValorDescricao('');
    setValorImagem('');
    setValorPosicao('Escolha a função');
}


    return (
        <section className="formulario" onSubmit={aoEnviar}>
            <form>
                <h2>Preencha os dados para criar o card do colaborador</h2>
                <CampoTexto obrigatorio={true} aoAlterar={valor=>setValorNome(valor)} valor={valorNome} label="Nome" placeholder="Digite seu nome" />
                <CampoTexto obrigatorio={true} aoAlterar={valor=>setValorDescricao(valor)} valor={valorDescricao} label="Descriçao" placeholder="Digite sua descrição" />
                <CampoTexto label="Imagem" aoAlterar={valor=>setValorImagem(valor)} valor={valorImagem} placeholder="Digite o endereço da imagem" />
                <ListaSuspensa itens={props.funcoes} aoAlterar={valor=>setValorPosicao(valor)} label="Funções de membros" valor={valorPosicao}/>
                <Botao>Adicione um card</Botao>
            </form>
        </section>
    )
}

export default Formulario