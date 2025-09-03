import { Link } from "react-router-dom";
import PaymentMethods from "@/shared/assets/images/payment-methods.png"
import "./Footer.css"

export const Footer = () => {
    return (
        <footer className="bg-light border-top mt-5 pt-4">
            <div className="container">
                {/* Верхняя зона */}
                <div className="row g-4 align-items-start">
                    {/* Левая колонка — меню */}
                    <div className="col-12 col-md-4">
                        <h5 className="mb-3">Информация</h5>
                        <ul className="list-unstyled mb-0">
                            <li><Link to="/about" className="link-secondary text-decoration-none">О магазине</Link></li>
                            <li><Link to="/catalog" className="link-secondary text-decoration-none">Каталог</Link></li>
                            <li><Link to="/contacts" className="link-secondary text-decoration-none">Контакты</Link></li>
                        </ul>
                    </div>

                    {/* Средняя колонка — способы оплаты */}
                    <div className="col-12 col-md-4">
                        <h5 className="mb-3">Принимаем к оплате:</h5>
                        <div className="d-flex flex-wrap align-items-center gap-3">
                            <img src={PaymentMethods} alt="Payment Methods" className="footer-logo" />
                        </div>
                        <p className="small text-muted mt-3 mb-0">
                            2009–2025 © BosaNoga.ru — модный интернет-магазин обуви и аксессуаров. Все права защищены.
                            Доставка по всей России!
                        </p>
                    </div>

                    {/* Правая колонка — контакты */}
                    <div className="col-12 col-md-4 text-md-end">
                        <h5 className="mb-3">Контакты:</h5>
                        <div className="small mb-1">+7 495 79 03 5 03</div>
                        <div className="small mb-1">
                            <span className="text-muted">Ежедневно:</span> с 09:00 до 21:00
                        </div>
                        <a
                            href="mailto:office@bosanoga.ru"
                            className="d-block small mb-2 link-secondary text-decoration-none"
                        >
                            office@bosanoga.ru
                        </a>
                        <div className="d-flex justify-content-md-end gap-3">
                            <a href="#" aria-label="Facebook" className="text-dark fs-5">
                                <i className="bi bi-facebook"></i>
                            </a>
                            <a href="#" aria-label="Twitter" className="text-dark fs-5">
                                <i className="bi bi-twitter"></i>
                            </a>
                            <a href="#" aria-label="Instagram" className="text-dark fs-5">
                                <i className="bi bi-instagram"></i>
                            </a>
                        </div>
                    </div>

                </div>
            </div>
        </footer>
    );
}
