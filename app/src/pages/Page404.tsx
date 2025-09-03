import {NavLink} from "react-router-dom";


export const Page404 = () => {
    return (
        <main className="d-flex flex-column align-items-center justify-content-center text-center"
              style={{ minHeight: "60vh" }}>
            <h1 className="display-4 mb-3">404</h1>
            <p className="lead mb-4">Страница не найдена</p>

            <div className="d-flex gap-3">
                <NavLink to="/" className="btn btn-primary">
                    На главную
                </NavLink>
                <NavLink to="/catalog" className="btn btn-outline-secondary">
                    В каталог
                </NavLink>
            </div>
        </main>
    );
}