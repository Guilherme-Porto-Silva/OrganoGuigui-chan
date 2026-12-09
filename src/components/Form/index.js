import { useState } from "react";
import Field from "../Field";
import Dropdown from "../Dropdown";

export default function Form(props) {
  const [member, setMember] = useState({
    name: "Guigui-chan",
    role: "Programador",
    image: "https://github.com/Guilherme-Porto-Silva.png",
    team: "", // time escolhido no dropdown
  });

  const [team, setTeam] = useState({
    name: "Escola de fazer tal coisa",
    color: "#ffffff",
  });

  // Atualiza UMA propriedade sem apagar as outras (imutável)
  const updateMember = (field) => (value) =>
    setMember((current) => ({ ...current, [field]: value }));

  const updateTeam = (field) => (value) =>
    setTeam((current) => ({ ...current, [field]: value }));

  function saveMember(event) {
    event.preventDefault();

    let image = member.image;
    const isImage = /\.(svg|png|jpe?g|pdf)$/i;
    if (image && !isImage.test(image)) image = `${image}.png`;

    props.onCadastrate({ ...member, image });
    setMember({ name: "", role: "", image: "", team: "" });
  }

  function saveTeam(event) {
    event.preventDefault();
    props.newTeam(team);
  }

  return (
    <main>
      <section className="wraping">
        <form onSubmit={saveTeam}>
          <h2>Preencha os dados do time</h2>
          <Field type="text" label="Nome" placeholder="Digite o nome do time" required value={team.name} whenChanged={updateTeam("name")} />
          <Field type="color" label="Cor" placeholder="Digite o identificador da cor do time" value={team.color} whenChanged={updateTeam("color")} />
          <button>Criar time</button>
        </form>

        <form onSubmit={saveMember}>
          <h2>Preencha os dados do membro</h2>
          <Field type="text" label="Nome" placeholder="Digite o nome do membro" required value={member.name} whenChanged={updateMember("name")} />
          <Field type="text" label="Cargo" placeholder="Digite o nome do cargo do membro" required value={member.role} whenChanged={updateMember("role")} />
          <Field type="text" label="Imagem" placeholder="Digite o endereço da imagem do membro" value={member.image} whenChanged={updateMember("image")} />
          <Dropdown label="Time" items={props.team} whenChanged={(value) => setMember((c) => ({ ...c, team: value }))} />
          <button>Criar card</button>
        </form>
      </section>
    </main>
  );
}
