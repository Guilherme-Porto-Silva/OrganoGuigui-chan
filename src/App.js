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
      members: []
    },
    {
      id: createUniqueId(),
      name: "Escola de Frontend",
      color: "#82CFFA",
      members: []
    },
    {
      id: createUniqueId(),
      name: "Escola de Data Science",
      color: "#A6D157",
      members: []
    },
    {
      id: createUniqueId(),
      name: "Escola de DevOps",
      color: "#E06B69",
      members: []
    },
    {
      id: createUniqueId(),
      name: "Escola de UX e Design",
      color: "#DB6EBF",
      members: []
    },
    {
      id: createUniqueId(),
      name: "Escola de Mobile",
      color: "#FFBA05",
      members: []
    },
    {
      id: createUniqueId(),
      name: "Inovação e gestão",
      color: "#FF8A29",
      members: {
        memberName: "",
        
        role: "",
        
        image: "",
        
        teamsList: ""
      }
    }
  ])

  function cadastrate (cadastratedOne) {

    setTeamState(teamsState.map(team => team.members = [...team.members, cadastratedOne]))

    console.log(`${cadastratedOne.nameState} está, oficialmente, adicionado ao time "${cadastratedOne.teamState}".`)
}

  function addNewTeam (newTeam) {

    setTeamState([...teamsState, {...newTeam, id: createUniqueId() }])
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