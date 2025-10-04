import { useSelector, useDispatch } from "react-redux"
import {selectCartItems, selectCartTotal, selectCartCount, clearCart} from "@/features/Cart/model"
import { removeItem } from "@/features/Cart/model"

export const Cart = () => {
    const items = useSelector(selectCartItems)
    const total = useSelector(selectCartTotal)
    const count = useSelector(selectCartCount)
    const dispatch = useDispatch()

    return (
        <section className="cart">
            <h2 className="text-center">Корзина ({count})</h2>
            <table className="table table-bordered">
                <thead>
                <tr>
                    <th>#</th>
                    <th>Название</th>
                    <th>Размер</th>
                    <th>Кол-во</th>
                    <th>Стоимость</th>
                    <th>Итого</th>
                    <th>Действия</th>
                </tr>
                </thead>
                <tbody>
                {items.map((item, index) => (
                    <tr key={`${item.id}-${item.size}`}>
                        <th scope="row">{index + 1}</th>
                        <td>{item.title}</td>
                        <td>{item.size}</td>
                        <td>{item.quantity}</td>
                        <td>{item.price.toLocaleString()} руб.</td>
                        <td>{(item.price * item.quantity).toLocaleString()} руб.</td>
                        <td>
                            <button
                                className="btn btn-outline-danger btn-sm"
                                onClick={() => dispatch(removeItem({ id: item.id, size: item.size }))}
                            >
                                Удалить
                            </button>
                        </td>
                    </tr>
                ))}
                <tr>
                    <td colSpan={5} className="text-right">Общая стоимость</td>
                    <td>{total.toLocaleString()} руб.</td>
                    <td>
                        <button
                            className="btn btn-outline-primary btn-sm"
                            onClick={() => dispatch(clearCart())}
                        >
                            Очистить
                        </button>
                    </td>
                </tr>
                </tbody>
            </table>
        </section>
    )
}
