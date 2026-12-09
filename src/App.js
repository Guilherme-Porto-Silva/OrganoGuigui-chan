import { useState } from "react"

import { v4 as createUniqueId } from "uuid";

import Banner from "./components/Banner"

import Form from "./components/Form"

import TeamsConteiner from "./components/TeamsConteiner"

import Footer from "./components/Footer"



export default function App () {

//Funções declaradas aqui em cima porque o formulário tem que conversar com os times.

//Não posso fazer membersState.push() porque o useState() cria uma variavel para eu ler e outra para eu escrever.

//Se eu fizer variavelParaEuLer.push(), React não saberá que é para ganchá-la novamente.

  const [teamsState, setTeamState] = useState([

    {
      id: createUniqueId(),
      name: "Escola de programação",
      color: "#57C278",
      members: [
          {
          memberName: "Exemplo da Silva",

          favorite: false,
          
          role: "Demonstrador de Estrutura de JSON",
          
          image: "/logo192.png"
        }
      ]
    },

    {
      id: createUniqueId(),
      name: "Escola de Frontend",
      color: "#82CFFA",
      members: [
          {
          memberName: "Exemplo da Silva",

          favorite: false,
          
          role: "Demonstrador de Estrutura de JSON",
          
          image: "/logo192.png"
        }
      ]
    },

    {
      id: createUniqueId(),
      name: "Escola de Data Science",
      color: "#A6D157",
      members: [
          {
          memberName: "Exemplo da Silva",

          favorite: false,
          
          role: "Demonstrador de Estrutura de JSON",
          
          image: "/logo192.png"
        }
      ]
    },

    {
      id: createUniqueId(),
      name: "Escola de DevOps",
      color: "#E06B69",
      members: [
          {
          memberName: "Exemplo da Silva",

          favorite: false,
          
          role: "Demonstrador de Estrutura de JSON",
          
          image: "/logo192.png"
        }
      ]
    },

    {
      id: createUniqueId(),
      name: "Escola de UX e Design",
      color: "#DB6EBF",
      members: [
          {
          memberName: "Exemplo da Silva",

          favorite: false,
          
          role: "Demonstrador de Estrutura de JSON",
          
          image: "/logo192.png"
        }
      ]
    },

    {
      id: createUniqueId(),
      name: "Escola de Mobile",
      color: "#FFBA05",
      members: [
          {
          memberName: "Exemplo da Silva",

          favorite: false,
          
          role: "Demonstrador de Estrutura de JSON",
          
          image: "/logo192.png"
        }
      ]
    },

    {
      id: createUniqueId(),
      name: "Inovação e gestão",
      color: "#FF8A29",
      members: [
          {
          memberName: "Exemplo da Silva",

          favorite: false,
          
          role: "Demonstrador de Estrutura de JSON",
          
          image: "/logo192.png"
        }
      ]
    }
  ])



  function cadastrate (member) {

  setTeamState((currentTeams) =>

    currentTeams.map((team) =>

      team.name === member.team? { ...team, members: [...team.members, { ...member, id: createUniqueId(), favorite: false }] }: team
    )
  );

  console.log(`${member.name} está, oficialmente, adicionado ao time "${member.team}".`);
}



  function addNewTeam (newTeam) {
 
    setTeamState((current) => [...current, { ...newTeam, id: createUniqueId(), members: [] }]);
}



  return (//parênteses para fazer um retorno de múltiplas linhas
    
    <div className="App">

      <Banner />

      <Form onCadastrate={cadastratedOne => cadastrate(cadastratedOne)} team={teamsState.map(t => t.name)} newTeam={addNewTeam} />
    
      <TeamsConteiner teamsState={teamsState} setTeamState={setTeamState} createUniqueId={createUniqueId} />

      <Footer />

    </div>
  )
}