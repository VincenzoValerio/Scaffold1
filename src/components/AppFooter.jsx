import Logo from "./Logo";

export default function AppFooter() {

    const pastificioLinksObj = [
        { label: "Il Pastificio", href: "#" },
        { label: "Grano", href: "#" },
        { label: "Filiera", href: "#" },
        { label: "100 anni di pasta", href: "#" },
        { label: "Sartoria della pasta", href: "#" },
    ];

    const productsLinksObj = [
        { label: "Le classiche", href: "#" },
        { label: "Le Integrali", href: "#" },
        { label: "Le Speciali", href: "#" },
        { label: "Le Biologiche", href: "#" },
        { label: "Le Gluten-free", href: "#" },
    ];

    const pastificioLinks = pastificioLinksObj.map((link, index) => (
        <li key={index}>
            <a href={link.href}>{link.label}</a>
        </li>
    ));

    const productsLinks = productsLinksObj.map((link, index) => (
        <li key={index}>
            <a href={link.href}>{link.label}</a>
        </li>
    ));

    return (
        <footer className="container">
            <nav className="footer-nav">
                <div className="footer-col">
                    <Logo slogan="altro" />
                </div>
                <div className="footer-col">
                    <div>
                        <h4>Pastificio</h4>
                        <ul>{pastificioLinks}</ul>

                        {/* <ul>
                            <li><a href="#">Il Pastificio</a></li>
                            <li><a href="#">Grano</a></li>
                            <li><a href="#">Filiera</a></li>
                            <li><a href="#">100 anni di pasta</a></li>
                            <li><a href="#">Sartoria della pasta</a></li>
                        </ul> */}

                    </div>
                </div>
                <div className="footer-col">
                    <div>
                        <h4>Prodotti</h4>
                        <ul>{productsLinks}</ul>

                        {/* <ul>
                            <li><a href="#">Le classiche</a></li>
                            <li><a href="#">Le Integrali</a></li>
                            <li><a href="#">Le Speciali</a></li>
                            <li><a href="#">Le Biologiche</a></li>
                            <li><a href="#">Le Gluten-free</a></li>
                        </ul> */}

                    </div>
                </div>
            </nav>
        </footer>
    )
}