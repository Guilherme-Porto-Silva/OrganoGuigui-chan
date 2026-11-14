import "./form.css"

import { useState } from "react";

import Field from "../Field"

import Dropdown from "../Dropdown"

export default function Form (props) {

    const [memberNameState, setMemberNameState] = useState("Guigui-chan")

    const [roleState, setRoleState] = useState("Programador")

    const [imageState, setImageState] = useState("https://github.com/Guilherme-Porto-Silva.png")

    const [teamsListState, setTeamsListState] = useState("Escolha seu time")

    const [teamNameState, setTeamNameState] = useState("Escola de fazer tal coisa")

    const [colorState, setColorState] = useState("#ffffff")

    function clean () {

        setMemberNameState("")

        setRoleState("")

        setImageState("")

        setTeamsListState("")
    }

//  "{memberNameState, roleState, imageState, teamsListState}" é uma forma mais inxuta de escrever um objeto JavaScript.

//  Eu poderia ter feito algo parecido com os dicionários do Python e com o J.S.O.N.

//  Eu poderia colocar isso no argumento da declaração de uma função, para quebrar o props/params.

    function saveMember (event) {

        event.preventDefault()

        if (!(imageState.includes(".svg") || imageState.includes(".png") || imageState.includes(".jpg") || imageState.includes(".jpeg") || imageState.includes(".pdf")))

            setImageState(`${imageState}.png`)

        const saved = {memberNameState, roleState, imageState, teamsListState}

        props.onCadastrate(saved)

        console.log(`Cadastrei alguém assim: ${saved.memberNameState}, ${saved.roleState}, ${saved.imageState}, ${saved.teamsListState}`)

        clean()
    }

    function saveTeam (event) {

        event.preventDefault()

        props.newTeam({teamNameState, colorState})

        console.log(`Cadastrei o time ${teamNameState} com a cor ${colorState}!`)
    }

//  Em "whenChanged={state => setImageState(state)}", state é uma variavel criada agora.

//  Seu nome poderia ser "jabuticaba", desde que seja o mesmo à esquerda e à direita da seta.

    return (

        <main>

            <section className="wraping">

                <form onSubmit={saveTeam}>

                    <h2>Preencha os dados do time</h2>

                    <Field type="text" label="Nome" placeholder="Digite o nome do time" required="1" value={teamNameState} whenChanged={state => setMemberNameState(state)} />

                    <Field type="color" label="Cor" placeholder="Digite o identificador da cor do time" required="0" value={colorState} whenChanged={state => setColorState(state)} />

                    <button>Criar time</button>

                </form>

                <form onSubmit={saveMember}>

                    <h2>Preencha os dados do membro</h2>

                    <Field type="text" label="Nome" placeholder="Digite o nome do membro" required="1" value={memberNameState}
                    
                        whenChanged={state => setMemberNameState(state)} />

                    <Field type="text" label="Cargo" placeholder="Digite o nome do cargo do membro" required="1" value={roleState}
                    
                        whenChanged={state => setRoleState(state)} />

                    <Field type="text" label="Imagem" placeholder="Digite o endereço da imagem do membro" required="0" value={imageState}
                    
                        whenChanged={state => setImageState(state)} />

                    <Dropdown label="Time" items={props.team} whenChanged={tagValue => setTeamsListState(tagValue)}/>

                    <button>Criar card</button>

                </form>

            </section>

        </main>
    )
}