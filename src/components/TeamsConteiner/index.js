import Team from "../Team"

import "./et.css"

export default function TeamsConteiner (params) {

  function eraseMember (key) {
    
    params.setTeamState(params.teamsState[members].filter(member => member.key != key))
  }

  function setTeamColor (color, target) {
    
//  setTeamState existe apenas aqui em cima
    
    params.setTeamState(params.teamsState.map(team => {

          if (team.name == target) team.color = color

          return team

        }
      )
    )
  }
    
    return (

        (params.teamsState.length > 0)? <section className="teamsConteiner">

        {
          params.teamsState.map(
            
            team => <Team name={team.name} key={team.id} color={team.color}
        
            members={params.teamsState[members].filter(member => member.teamState == team.name)}
        
            onDelete={eraseMember} setColor={setTeamColor} memberKeyCreationMethod={params.createUniqueId} />
          )
        }

      </section> : <section className="teamlessConteiner">

        <h3>Nenhum time foi cadastrado até agora.</h3>

        <span>Utilize o formulário no começo da página para realizar o cadastro de times.</span>

      </section>
    )
}