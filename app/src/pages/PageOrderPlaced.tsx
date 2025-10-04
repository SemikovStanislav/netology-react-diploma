import { Link } from "react-router-dom"

export const PageOrderPlaced = () => {
    return (
        <main className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="card text-center shadow-sm">
                        <div className="card-body">
                            <h2 className="card-title text-success mb-4">🎉 Спасибо за заказ!</h2>
                            <p className="card-text lead">
                                Ваш заказ успешно оформлен и передан в обработку.
                            </p>
                            <p className="text-muted">
                                В ближайшее время наш менеджер свяжется с вами для уточнения деталей доставки.
                            </p>

                            <div className="my-4">
                                <Link to="/catalog" className="btn btn-primary mx-2">
                                    Продолжить покупки
                                </Link>
                                <Link to="/cart" className="btn btn-outline-secondary mx-2">
                                    Вернуться в корзину
                                </Link>
                            </div>
                        </div>
                        <div className="card-footer text-muted">
                            Если у вас возникли вопросы — напишите в раздел{" "}
                            <Link to="/contacts">Контакты</Link>.
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}
