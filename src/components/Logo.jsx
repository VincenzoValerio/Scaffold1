// Questa componente richiede una props "slogan"

export default function Logo(props) {

    const stile = {
        //     "background-color": "crimson",
        //     backgroundColor: "crimson",
        padding: "1rem",
    }

    const slogan = props.slogan /* "Molisana, pasta sana!" */
    const sottotesto = props.sottotesto

    return (
        <figure>
            <img src="/logo.png" alt="Logo" />
            <p className="prova" style={stile}>{props.slogan}</p>

            {/* <p>{props.sottotesto}</p> */}

            {/* { condizione ? <div>si</div> : <div>no</div>} */}

            {/* { sottotesto ? <p className="sottotesto">{sottotesto}</p> : <p className="sottotesto">Testo mancante!</p> } */}

            <p className="sottotesto">
                {sottotesto ? sottotesto : "Testo mancante"}
            </p>

        </figure >
    )
}