import { NavLink } from "react-router-dom";
import "./Header.css";
import Logo from "@/shared/assets/images/logo.png";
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
            <nav className="navbar navbar-expand-sm navbar-light bg-light">
                <NavLink to="/" className="navbar-brand">
                    <img src={Logo} alt="Bosa Noga" />
                </NavLink>
                <div className="collapse navbar-collapse" id="navbarMain">
                    <ul className="navbar-nav mr-auto">
                        <NavItem to={"/"} label={"Главная"} />
                        <NavItem to={"/catalog"} label={"Каталог"} />
                        <NavItem to={"/about"} label={"О магазине"} />
                        <NavItem to={"/contacts"} label={"Контакты"} />
                    </ul>
                    <div className="header-buttons">
                        <i className="bi bi-search"></i>
                        <i className="bi bi-basket"></i>
                    </div>
                </div>
            </nav>
        </header>
    );
};