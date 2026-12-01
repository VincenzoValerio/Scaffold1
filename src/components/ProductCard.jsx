// item è un {oggetto} con title e src

export default function ProductCard(props) {
    // const prodotto = props.item
    // return <div className="prod-card">
    //     <img src={prodotto.src} alt={prodotto.title} />
    //     <h3>{prodotto.title}</h3>
    // </div>

    // const image = props.item.src
    // const nome = props.item.title

    const prodotto = props.item
    const image = prodotto.src
    const nome = prodotto.title

    return <div className="prod-card">
        <img src={image} alt={nome} />
        <h3>{nome}</h3>
    </div>
}