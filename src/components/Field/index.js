export default function field (props) {

    const ph = "" + props.placeholder

    const r = (props.required == 1)

    function whenTyped (change) {

        const valor = change.target.value

        props.whenChanged(valor)

        console.log("Houve uma alteração em " + valor)
    }

    return (

        <div style={{margin: "1rem 0"}}>

            <label>{props.label}</label>

            <input type={props.type} value={props.value} onChange={whenTyped} placeholder={ph} required={r} aria-required={r}/>

        </div>
    )
}