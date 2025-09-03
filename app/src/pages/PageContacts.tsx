import "bootstrap-icons/font/bootstrap-icons.css";
import "./PageContacts.css";

export function PageContacts() {
    return (
        <div className="contact-page">
            {/* Hero */}
            <section className="bg-light border rounded-3 py-5 mb-5">
                <div className="container">
                    <div className="row align-items-center g-4">
                        <div className="col-12 col-lg-7">
                            <h1 className="display-6 fw-bold mb-2">Контакты</h1>
                            <p className="lead text-secondary mb-0">
                                Свяжитесь с нами удобным способом — поможем с подбором размера, статусом
                                заказа и обменом. Отвечаем быстро: <span className="fw-semibold">09:00–21:00 ежедневно</span>.
                            </p>
                        </div>
                        <div className="col-12 col-lg-5">
                            <div className="d-flex gap-3 justify-content-lg-end">
                                <a className="btn btn-dark" href="tel:+74957903503">
                                    <i className="bi bi-telephone me-2"></i>Позвонить
                                </a>
                                <a className="btn btn-outline-dark" href="mailto:office@bosanoga.ru">
                                    <i className="bi bi-envelope me-2"></i>Написать
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Карта + карточка контактов */}
            <section className="container mb-5">
                <div className="row g-4">
                    <div className="col-12 col-lg-7">
                        <div className="ratio ratio-4x3 rounded-3 overflow-hidden border shadow-sm">
                            {/* Подставь свой адрес/координаты при необходимости */}
                            <iframe
                                title="Карта офиса BosaNoga"
                                src="https://www.openstreetmap.org/export/embed.html?bbox=37.618423%2C55.749792%2C37.638423%2C55.759792&layer=mapnik&marker=55.754%2C37.628"
                                className="border-0"
                                loading="lazy"
                            />
                        </div>
                    </div>
                    <div className="col-12 col-lg-5">
                        <div className="card shadow-sm h-100">
                            <div className="card-body">
                                <h2 className="h5 fw-bold mb-3">Как с нами связаться</h2>

                                <div className="d-flex align-items-start gap-3 mb-3">
                                    <i className="bi bi-telephone fs-4 flex-shrink-0"></i>
                                    <div className="small">
                                        <div className="text-muted mb-1">Телефон</div>
                                        <a href="tel:+74957903503" className="link-dark text-decoration-none fw-semibold">
                                            +7 495 79 03 5 03
                                        </a>
                                    </div>
                                </div>

                                <div className="d-flex align-items-start gap-3 mb-3">
                                    <i className="bi bi-envelope fs-4 flex-shrink-0"></i>
                                    <div className="small">
                                        <div className="text-muted mb-1">Почта</div>
                                        <a href="mailto:office@bosanoga.ru" className="link-dark text-decoration-none fw-semibold">
                                            office@bosanoga.ru
                                        </a>
                                    </div>
                                </div>

                                <div className="d-flex align-items-start gap-3 mb-3">
                                    <i className="bi bi-geo-alt fs-4 flex-shrink-0"></i>
                                    <div className="small">
                                        <div className="text-muted mb-1">Адрес шоурума</div>
                                        <div className="fw-semibold">
                                            Москва, ул. Примерная, 10, Бизнес-центр «Noga», эт. 2
                                        </div>
                                        <div className="text-muted">Вход по пропускам, просьба договориться о визите заранее</div>
                                    </div>
                                </div>

                                <div className="d-flex align-items-start gap-3 mb-3">
                                    <i className="bi bi-clock fs-4 flex-shrink-0"></i>
                                    <div className="small">
                                        <div className="text-muted mb-1">График работы поддержки</div>
                                        <div className="fw-semibold">Ежедневно: 09:00–21:00</div>
                                    </div>
                                </div>

                                <div className="d-flex align-items-center gap-3">
                                    <a href="#" aria-label="Facebook" className="text-dark fs-4">
                                        <i className="bi bi-facebook"></i>
                                    </a>
                                    <a href="#" aria-label="Twitter" className="text-dark fs-4">
                                        <i className="bi bi-twitter"></i>
                                    </a>
                                    <a href="#" aria-label="Instagram" className="text-dark fs-4">
                                        <i className="bi bi-instagram"></i>
                                    </a>
                                    <a href="#" aria-label="VK" className="text-dark fs-4">
                                        <i className="bi bi-vk"></i>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Быстрый контакт-форм */}
            <section className="container mb-5">
                <div className="row g-4">
                    <div className="col-12 col-lg-7">
                        <div className="p-4 border rounded-3">
                            <h2 className="h5 fw-bold mb-3">Задать вопрос</h2>
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    alert("Спасибо! Мы свяжемся с вами по указанным контактам.");
                                }}
                                className="row g-3"
                            >
                                <div className="col-12 col-md-6">
                                    <label className="form-label small text-muted">Имя</label>
                                    <input className="form-control" placeholder="Как к вам обращаться" required />
                                </div>
                                <div className="col-12 col-md-6">
                                    <label className="form-label small text-muted">Телефон</label>
                                    <input className="form-control" type="tel" placeholder="+7 ___ ___ __ __" />
                                </div>
                                <div className="col-12">
                                    <label className="form-label small text-muted">E-mail</label>
                                    <input className="form-control" type="email" placeholder="name@email.ru" required />
                                </div>
                                <div className="col-12">
                                    <label className="form-label small text-muted">Сообщение</label>
                                    <textarea className="form-control" rows={4} placeholder="Опишите вопрос" required />
                                </div>
                                <div className="col-12 d-flex align-items-center justify-content-between">
                                    <div className="form-check small">
                                        <input className="form-check-input" type="checkbox" id="agree" required />
                                        <label className="form-check-label" htmlFor="agree">
                                            Согласен(а) на обработку персональных данных
                                        </label>
                                    </div>
                                    <button className="btn btn-dark">
                                        <i className="bi bi-send me-2"></i>Отправить
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Реквизиты / быстрые ответы */}
                    <div className="col-12 col-lg-5">
                        <div className="p-4 border rounded-3 h-100">
                            <h2 className="h6 text-uppercase text-muted mb-3">Реквизиты</h2>
                            <ul className="list-unstyled small mb-4">
                                <li><span className="text-muted">ООО</span> «Боса Нога»</li>
                                <li>ИНН 7700000000 / ОГРН 1100000000000</li>
                                <li>Банк ПАО «Пример-Банк»</li>
                                <li>Р/с 40702 810 0 0000 0000000</li>
                                <li>К/с 30101 810 4 0000 0000000, БИК 044525225</li>
                            </ul>

                            <h2 className="h6 text-uppercase text-muted mb-3">Быстрые ответы</h2>
                            <ul className="small text-secondary mb-0">
                                <li>Обмен/возврат — <b>14 дней</b> без объяснения причин.</li>
                                <li>Доставка по РФ — <b>2–7 дней</b>, по городу — <b>1–2 дня</b>.</li>
                                <li>Онлайн-оплата защищена, чек приходит на e-mail.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default PageContacts;