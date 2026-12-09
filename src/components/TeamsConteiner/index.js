import Team from "../Team"

import "./et.css"



export default function TeamsConteiner (params) {



  function eraseMember(id) {

  params.setTeamState((teams) =>

    teams.map((team) => ({...team, members: team.members.filter((m) => m.id != id),})));
}



function setTeamColor(color, target) {

  params.setTeamState((teams) => teams.map((team) => (team.name == target? { ...team, color } : team)) );
}



function switchFavorite(id, value) {

  params.setTeamState(
    
    (teams) => 
      
      teams.map(
        
        (team) => (
          
          {...team, members: team.members.map((m) => 
            
            m.id == id? { ...m, favorite: value }: m),
          }
        )
      )
    );
}

  function onFavorite (id) { switchFavorite(id, true) }

  function onUnfavorite (id) { switchFavorite(id, false) }
    

  
    return (

        (params.teamsState.length > 0)? <section className="teamsConteiner">

        {
          params.teamsState.map(team =>
          
          <Team
            name={team.name}
            key={team.id}
            color={team.color}
            members={team.members}
            onDelete={eraseMember}
            setColor={setTeamColor}
            onFavorite={onFavorite}
            onUnfavorite={onUnfavorite}
           />
          )
        }

      </section> : <section className="teamlessConteiner">

        <h3>Nenhum time foi cadastrado até agora.</h3>

        <span>Utilize o formulário no começo da página para realizar o cadastro de times.</span>

      </section>
    )
}