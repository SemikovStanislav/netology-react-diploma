import { NavLink, Link } from "react-router-dom";
import Logo from "@/shared/assets/images/header-logo.png";
import * as React from "react";
import { HeaderControls } from "./HeaderControls";

interface INavItem {
    to: string;
    label: string;
}

const NavItem: React.FC<INavItem> = ({ to, label }) => {
    return (
        <li className="nav-item w-100 w-lg-auto">
            <NavLink
                to={to}
                className={({ isActive }) =>
                    "nav-link " + (isActive ? " active" : "")
                }
                state={{ internalTransition: true }}
            >
                {label}
            </NavLink>
        </li>
    );
};

export const Header: React.FC = () => {
    return (
        <header className="bg-light border-bottom">
            <nav className="navbar navbar-expand-lg navbar-light container px-3">
                <Link className="navbar-brand d-flex align-items-center" to="/">
                    <img className="header-logo img-fluid" src={Logo} alt="Bosa Noga" />
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarMain"
                    aria-controls="navbarMain"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon" />
                </button>

                <div className="collapse navbar-collapse" id="navbarMain">
                    <ul className="navbar-nav gap-1 my-3 my-lg-0 flex-column flex-lg-row min-w-0">
                        <NavItem to={"/"} label={"Главная"} />
                        <NavItem to={"/catalog"} label={"Каталог"} />
                        <NavItem to={"/about"} label={"О магазине"} />
                        <NavItem to={"/contacts"} label={"Контакты"} />
                    </ul>

                    <div className="ms-lg-auto w-100 w-lg-auto pt-2 pt-lg-0">
                        <HeaderControls />
                    </div>
                </div>
            </nav>
        </header>
    );
};
