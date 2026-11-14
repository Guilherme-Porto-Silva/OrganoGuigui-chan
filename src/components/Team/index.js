import "./team.css"

import hexToRgba from "hex-to-rgba"

import MemberCard from "../MemberCard";

export default function Team (params) {

    const color = hexToRgba(params.color, "0.6")

//  renderização condicional

    return (

        (params.members.length > 0)? <section className="team" style={{backgroundColor: color }}>

            <input type="color" className="colorInput" value={params.color} onChange={(change) => params.setColor(change.target.value, params.name)} />

            <h3 style={{borderColor: "black"}}>{params.name}</h3>

            <div className="cardLine">

                {
                    params.members.map(member => 
                    
                        <MemberCard

                            key={`${params.memberKeyCreationMethod()}`}
                        
                            name={member.nameState} role={member.roleState}
                            
                            image={member.imageState} backgroundColor={params.color}
                            
                            onDelete={params.onDelete}
                        />
                    )
                }
                
            </div>

        </section> : <section className="emptyTeam" style={{backgroundColor: color}}>

            <input type="color" className="colorInput" value={params.color} onChange={(change) => params.setColor(change.target.value, params.name)} />
            
            <h3 style={{borderColor: "black"}} >{params.name} </h3>
            
            <p>{params.name} ainda não tem membros. Utilize o formulário no começo da página para cadastrar membros ao time.</p>
            
        </section>

    )
}