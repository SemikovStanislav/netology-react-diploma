import "bootstrap-icons/font/bootstrap-icons.css";
import "./PageAbout.css";

export function PageAbout() {
    return (
        <div className="about-page">
            {/* Hero */}
            <section className="bg-light border rounded-3 py-5 mb-5">
                <div className="container">
                    <div className="row align-items-center g-4">
                        <div className="col-12 col-lg-7">
                            <h1 className="display-5 fw-bold mb-3">
                                BosaNoga — магазин обуви и аксессуаров, созданный с любовью к деталям
                            </h1>
                            <p className="lead text-secondary mb-4">
                                С 2009 года мы собираем в одном месте удобную, красивую и честную
                                продукцию от надёжных брендов — с понятным сервисом, быстрой доставкой
                                и поддержкой, которая действительно помогает.
                            </p>
                            <div className="d-flex flex-wrap gap-3">
                <span className="badge text-bg-dark px-3 py-2">
                  <i className="bi bi-shield-check me-2"></i>Официальные поставки
                </span>
                                <span className="badge text-bg-secondary px-3 py-2">
                  <i className="bi bi-truck me-2"></i>Доставка по всей России
                </span>
                                <span className="badge text-bg-success px-3 py-2">
                  <i className="bi bi-arrow-repeat me-2"></i>Лёгкий обмен/возврат 14 дней
                </span>
                            </div>
                        </div>
                        <div className="col-12 col-lg-5">
                            <div className="ratio ratio-16x9 rounded-3 overflow-hidden shadow-sm">
                                {/* Подставь своё изображение при желании */}
                                <img
                                    src="https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?q=80&w=1600&auto=format&fit=crop"
                                    alt="Наш шоурум и витрины"
                                    className="object-fit-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Цифры */}
            <section className="container mb-5">
                <div className="row text-center g-4">
                    {[
                        { n: "15+", t: "лет на рынке" },
                        { n: "480K+", t: "заказов доставлено" },
                        { n: "8K+", t: "позиций на складе" },
                        { n: "4.9/5", t: "средняя оценка сервиса" },
                    ].map((i, idx) => (
                        <div key={idx} className="col-6 col-md-3">
                            <div className="p-4 border rounded-3 h-100">
                                <div className="display-6 fw-bold">{i.n}</div>
                                <div className="text-secondary">{i.t}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Что мы ценим */}
            <section className="container mb-5">
                <h2 className="h3 fw-bold mb-4">Наши принципы</h2>
                <div className="row g-4">
                    {[
                        {
                            icon: "bi-heart",
                            title: "Забота о клиентах",
                            text:
                                "Каждое обращение — как к другу. Мы помогаем подобрать размер, даём честные рекомендации и не навязываем лишнее.",
                        },
                        {
                            icon: "bi-gem",
                            title: "Качество и подлинность",
                            text:
                                "Работаем только с официальными партнёрами. Все товары проходят ручную приёмку и повторную проверку перед отправкой.",
                        },
                        {
                            icon: "bi-lightning-charge",
                            title: "Скорость",
                            text:
                                "Отгружаем в день заказа. Курьеры и ПВЗ по всей стране, трекинг в личном кабинете и уведомления о каждом шаге.",
                        },
                        {
                            icon: "bi-recycle",
                            title: "Осознанность",
                            text:
                                "Поддерживаем local-бренды и экологичные коллекции. Предлагаем бережную упаковку без лишнего пластика.",
                        },
                    ].map((c, i) => (
                        <div className="col-12 col-md-6 col-lg-3" key={i}>
                            <div className="card h-100 shadow-sm">
                                <div className="card-body">
                                    <i className={`bi ${c.icon} fs-2 mb-3 d-inline-block`}></i>
                                    <h3 className="h5 mb-2">{c.title}</h3>
                                    <p className="text-secondary mb-0">{c.text}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* История / таймлайн */}
            <section className="container mb-5">
                <h2 className="h3 fw-bold mb-4">Как всё начиналось</h2>
                <div className="row">
                    <div className="col-12 col-lg-10">
                        <ul className="timeline list-unstyled">
                            {[
                                {
                                    year: "2009",
                                    title: "Старт проекта",
                                    text:
                                        "Открыли первый онлайн-витринник с коллекцией базовой обуви и минималистичным сервисом.",
                                },
                                {
                                    year: "2013",
                                    title: "Собственный склад",
                                    text:
                                        "Переехали на свою логистику, сократили брак до 0.6% и ускорили отгрузки в 2 раза.",
                                },
                                {
                                    year: "2017",
                                    title: "Шоурум и примерки",
                                    text:
                                        "Добавили офлайн-пространство и бесплатные примерки. Появились капсульные коллекции.",
                                },
                                {
                                    year: "2021",
                                    title: "Маркетплейс и партнёры",
                                    text:
                                        "Подключили локальные бренды и коллаборации, расширив ассортимент до 8 000+ SKU.",
                                },
                                {
                                    year: "2024→",
                                    title: "Умный сервис",
                                    text:
                                        "Личный кабинет, персональные рекомендации, предзаказы популярных моделей и быстрый обмен.",
                                },
                            ].map((e, i) => (
                                <li key={i} className="timeline-item">
                                    <div className="timeline-point"></div>
                                    <div className="timeline-content">
                                        <div className="small text-secondary">{e.year}</div>
                                        <div className="fw-semibold">{e.title}</div>
                                        <div className="text-secondary">{e.text}</div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* Почему мы */}
            <section className="container mb-5">
                <h2 className="h3 fw-bold mb-4">Почему у нас удобно</h2>
                <div className="row g-4">
                    {[
                        {
                            icon: "bi-rulers",
                            title: "Точная размерная сетка",
                            text:
                                "Собственная таблица замеров по колодкам и брендам + консультация перед заказом.",
                        },
                        {
                            icon: "bi-box-seam",
                            title: "Доставка на выбор",
                            text:
                                "Курьер, ПВЗ, почта. Бесплатно от определённой суммы — видно прямо в корзине.",
                        },
                        {
                            icon: "bi-credit-card",
                            title: "Любые способы оплаты",
                            text:
                                "Картой онлайн, рассрочка/СПБ, при получении. Все платежи защищены.",
                        },
                        {
                            icon: "bi-arrow-left-right",
                            title: "Обмен/возврат без нервов",
                            text:
                                "14 дней на обмен или возврат. Заполняешь форму — мы заберём и всё оформим.",
                        },
                    ].map((f, i) => (
                        <div className="col-12 col-md-6" key={i}>
                            <div className="d-flex align-items-start gap-3 p-3 border rounded-3 h-100">
                                <i className={`bi ${f.icon} fs-2 flex-shrink-0`}></i>
                                <div>
                                    <div className="fw-semibold">{f.title}</div>
                                    <div className="text-secondary">{f.text}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Отзывы */}
            <section className="container mb-5">
                <h2 className="h3 fw-bold mb-4">Отзывы покупателей</h2>
                <div className="row g-4">
                    {[
                        {
                            name: "Марина",
                            text:
                                "Заказ пришёл на следующий день, упаковано аккуратно, на размер сели идеально. Спасибо за консультацию в чате!",
                        },
                        {
                            name: "Илья",
                            text:
                                "Менял размер — всё заняло два дня. Приехал курьер, забрал и привёз новую пару. Очень удобно.",
                        },
                        {
                            name: "Дарья",
                            text:
                                "Нравятся локальные бренды у вас и капсульные коллекции. Выглядит дороже, чем стоит.",
                        },
                    ].map((r, i) => (
                        <div className="col-12 col-md-4" key={i}>
                            <div className="card h-100 shadow-sm">
                                <div className="card-body">
                                    <div className="d-flex align-items-center justify-content-between mb-2">
                                        <strong>{r.name}</strong>
                                        <div className="text-warning">
                                            <i className="bi bi-star-fill"></i>
                                            <i className="bi bi-star-fill"></i>
                                            <i className="bi bi-star-fill"></i>
                                            <i className="bi bi-star-fill"></i>
                                            <i className="bi bi-star-half"></i>
                                        </div>
                                    </div>
                                    <p className="mb-0 text-secondary">{r.text}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Доставка и оплата */}
            <section className="container mb-5">
                <h2 className="h3 fw-bold mb-4">Доставка и оплата</h2>
                <div className="row g-4">
                    <div className="col-12 col-lg-6">
                        <div className="p-4 border rounded-3 h-100">
                            <h3 className="h5 mb-3"><i className="bi bi-truck me-2"></i>Доставка</h3>
                            <ul className="mb-0 text-secondary">
                                <li>Курьер по городу: 1–2 дня, по РФ: 2–7 дней.</li>
                                <li>Пункты выдачи: более 12 000 ПВЗ.</li>
                                <li>Бесплатно от порога — показываем на этапе корзины.</li>
                                <li>Трек-номер и статусы в личном кабинете.</li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-12 col-lg-6">
                        <div className="p-4 border rounded-3 h-100">
                            <h3 className="h5 mb-3"><i className="bi bi-credit-card me-2"></i>Оплата</h3>
                            <ul className="mb-0 text-secondary">
                                <li>Банковские карты, СБП, наличными при получении.</li>
                                <li>Рассрочка — для выбранных категорий.</li>
                                <li>Все платежи защищены. Чек на e-mail и в ЛК.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ (без JS — нативный details/summary) */}
            <section className="container mb-5">
                <h2 className="h3 fw-bold mb-4">Частые вопросы</h2>
                <div className="row g-3">
                    {[
                        {
                            q: "Как подобрать размер?",
                            a: "Снимите длину стопы по стельке и сверяйтесь с нашей таблицей. Если сомневаетесь — напишите в чат, подскажем по конкретной модели.",
                        },
                        {
                            q: "Можно ли примерить перед оплатой?",
                            a: "В ПВЗ — да, у курьера — зависит от региона и службы. В любом случае у вас есть 14 дней на обмен/возврат.",
                        },
                        {
                            q: "Сколько идёт доставка?",
                            a: "По городу обычно 1–2 дня, по России 2–7 дней. Точные сроки увидите на этапе оформления.",
                        },
                    ].map((f, i) => (
                        <div className="col-12 col-md-4" key={i}>
                            <details className="faq border rounded-3 p-3">
                                <summary className="fw-semibold cursor-pointer">{f.q}</summary>
                                <div className="mt-2 text-secondary">{f.a}</div>
                            </details>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="container mb-5">
                <div className="p-4 p-md-5 rounded-3 border d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                    <div>
                        <h2 className="h4 fw-bold mb-1">Есть вопрос или нужен подбор?</h2>
                        <div className="text-secondary">
                            Напишите нам — подберём размер, альтернативы и оформим заказ за вас.
                        </div>
                    </div>
                    <div className="d-flex gap-3">
                        <a href="mailto:office@bosanoga.ru" className="btn btn-dark">
                            <i className="bi bi-envelope me-2"></i>Написать на почту
                        </a>
                        <a href="/contacts" className="btn btn-outline-dark">
                            <i className="bi bi-chat-dots me-2"></i>Контакты
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
