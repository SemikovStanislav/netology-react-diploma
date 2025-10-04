import { NavLink } from "react-router-dom";
import Logo from "@/shared/assets/images/header-logo.png";
import * as React from "react";
import {HeaderControls} from "./HeaderControls";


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
        <header className="container bg-light">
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
                                <NavItem to={"/cart"} label={"Корзина"} />
                            </ul>
                            <HeaderControls />
                        </div>
                    </nav>
                </div>
            </div>
        </header>
    )
};