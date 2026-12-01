// Questa componente richiede una props "slogan"

export default function Logo(props) {

    const stile = {
        //     "background-color": "crimson",
        //     backgroundColor: "crimson",
        padding: "1rem",
    }

    const slogan = props.slogan /* "Molisana, pasta sana!" */
    const sottotesto = props.sottotesto

    // const isLogged = false

    // const condizione = true // const per conditional rendering corto circuito AND

    const messaggioAlternativo = "Testo mancante!"

    // let elementoInBasso = null
    // if (sottotesto) {
    //     elementoInBasso = <p>{sottotesto}</p>
    // } else {
    //     elementoInBasso = <p>{messaggioAlternativo}</p>
    // }

    return (
        <figure>
            {/* 👇 conditional rendering corto circuito AND */}
            {/* {isLogged && <p> Benvenuto, Utente!</p>} */}

            <img src="/logo.png" alt="Logo" />
            <p className="prova" style={stile}>{props.slogan}</p>

            {/* <p>{props.sottotesto}</p> */}

            {/* {condizione ? <div>si</div> : <div>no</div>} */}

            {/* { sottotesto ? <p className="sottotesto">{sottotesto}</p> : <p className="sottotesto">Testo mancante!</p> } */}

            <p className="sottotesto">
                {/* 👇 conditional rendering corto circuito TERNARIO */}
                {/* {sottotesto ? sottotesto : messaggioAlternativo} */}

                {/* 👇 conditional rendering corto circuito OR */}
                {sottotesto || messaggioAlternativo}
            </p>

        </figure >
    )
}