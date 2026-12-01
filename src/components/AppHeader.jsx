import Logo from "./Logo";
import linksObjects from "../data/header.link"

export default function AppHeader() {

    // const LinksLabels = [
    //     "Home",
    //     "Prodotti",
    //     "Chi Siamo",
    //     "Contatti",
    // ]

    // const linksObjects = [
    //     { id: 1, text: 'Home', url: '#', current: true },
    //     { id: 2, text: 'Prodotti', url: '/prodotti', current: false },
    //     { id: 3, text: 'Chi Siamo', url: '/about', current: false },
    //     { id: 4, text: 'Contatti', url: '/contatti', current: false },
    // ]

    const links = linksObjects.map(elemento => {

        // const classi = elemento.isActive && "active" // conditional class con corto circuito AND
        const classi = elemento.isActive ? "active" : "" // conditional class con TERNARIO

        // return <li key={elemento.id}><a href={elemento.url}>{elemento.text}</a></li>

        // return (
        //     <li key={elemento.id}>
        //         <a href={elemento.url} className={classi}>{elemento.isActive ? "si" : "no"}</a>
        //     </li>
        // )

        // // Conditional class con if...else
        // let classi = ""

        // if (elemento.isActive) {
        //     classi = "active"
        // }

        return <li key={elemento.id}><a href={elemento.url} className={classi}>{elemento.text}</a></li>

    })

    return (
        <header>
            <Logo slogan="titolone" sottotesto="testo corsivo" />
            <nav>
                <ul>
                    {links}
                </ul>
            </nav>
        </header>
    )
}