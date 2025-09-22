import { NavLink } from "react-router-dom";
import "./Header.css";
import Logo from "@/shared/assets/images/header-logo.png";
import * as React from "react";


interface INavItem {
    to: string
    label: string
}

const NavItem: React.FC<INavItem> = ({to, label}) => {
    return <li className="nav-item">
        <NavLink
            to={to}
            className={({ isActive }) =>
                isActive ? " nav-link active" : "nav-link"
            }
            state={{ internalTransition: true }}
        >
            {label}
        </NavLink>
    </li>
}


export const Header = () => {
    return (
        <header className="header-container bg-light">
            <div className="row">
                <div className="col">
                    <nav className="navbar navbar-expand-sm navbar-light bg-light">
                        <a className="navbar-brand" href="/">
                            <img src={Logo} alt="Bosa Noga"/>
                        </a>
                        <div className="collapse navbar-collapse" id="navbarMain">
                            <ul className="navbar-nav mr-auto">
                                <NavItem to={"/"} label={"Главная"} />
                                <NavItem to={"/catalog"} label={"Каталог"} />
                                <NavItem to={"/about"} label={"О магазине"} />
                                <NavItem to={"/contacts"} label={"Контакты"} />
                            </ul>
                            <div>
                                <div className="header-controls-pics">
                                    <div data-id="search-expander"
                                         className="header-controls-pic header-controls-search"></div>
                                    {/* TODO: Do programmatic navigation on click to /cart.html*/}
                                    <div className="header-controls-pic header-controls-cart">
                                        <div className="header-controls-cart-full">1</div>
                                        <div className="header-controls-cart-menu"></div>
                                    </div>
                                </div>
                                <form data-id="search-form"
                                      className="header-controls-search-form form-inline invisible">
                                    <input className="form-control" placeholder="Поиск"/>
                                </form>
                            </div>
                        </div>
                    </nav>
                </div>
            </div>
        </header>
    )
};