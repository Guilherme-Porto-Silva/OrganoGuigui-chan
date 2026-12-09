import "./memberCard.css"

export default function MemberCard (params) {
    
    return (

        <div className="memberCard" style={{ background: `linear-gradient(to bottom, ${params.backgroundColor} 40%, #F2F2F2 40%)` }}>

            <button className="eraseButton" onClick={() => params.onDelete(params.id)}>

                <img src="/images/X.svg" alt={`Apagar ${params.name}`}/>

            </button>

            <div>

                <img src={params.image} alt={`Foto de perfil de ${params.name}`}/>

                <h4>{params.name}</h4>

                <p>{params.role}</p>

                <div className="favorite">

                    {
                        params.favorite? <button onClick={() => params.onUnfavorite(params.id)}>
                            
                            <img src="/images/S2.svg" alt="" />
                            
                        </button>:

                        <button onClick={() => params.onFavorite(params.id)}>
                            
                            <img src="/images/emptyS2.svg" alt="" />
                            
                        </button>
                    }

                </div>

            </div>

        </div>
    )
}