import { useState } from 'react';
import Banner from './componentes/Banner';
import Formulario from './componentes/Formulario';
import Funcoes from './componentes/Funcoes';

function App() {

const funcoes = [
{
    nome: 'Guerreiro',
    corPrimaria: '#82CFFA',
    corSecundaria: '#E8F8FF',
},
{
    nome: 'Healer',
    corPrimaria: '#A6D157',
    corSecundaria: '#F0F8E2',
},
{
    nome: 'Crafter',
    corPrimaria: '#E06B69',
    corSecundaria: '#FDE7E8',
},

  ]

  const [membros, setMembros] = useState([]);
  function aoAdicionarMembro(membro){
    setMembros([...membros, membro])
    console.log(membros)
  }

  return (
    <div className="App">
      <Banner />
      <Formulario funcoes={funcoes.map(funcao=>funcao.nome)} aoCadastrarMembro={membro=> aoAdicionarMembro(membro)}/>
      {funcoes.map(funcao=><Funcoes key={funcao.nome} membros={membros.filter(membro => membro.valorPosicao === funcao.nome)} titulo={funcao.nome} corPrimaria={funcao.corPrimaria} corSecundaria={funcao.corSecundaria}/>)}
    </div>
  );
}

export default App;
