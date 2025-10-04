import { useState, useMemo } from "react"
import { useAppDispatch, useAppSelector } from "@/app/hooks"
import { selectCartItems, selectCartTotal } from "@/features/Cart/model"
import { clearCart } from "@/features/Cart/model"
import { OrderApi } from "@/features/PlaceAnOrder/api"
import type { PlaceOrderDTO } from "@/features/PlaceAnOrder/model"
import { Alert, PreLoader } from "@/shared/ui"
import {useNavigate} from "react-router-dom";

export const PlaceAnOrder = () => {
    const dispatch = useAppDispatch()
    const items = useAppSelector(selectCartItems)
    const total = useAppSelector(selectCartTotal)

    const [phone, setPhone] = useState("")
    const [address, setAddress] = useState("")
    const [agree, setAgree] = useState(false)

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const navigate = useNavigate()

    const itemsDTO = useMemo(
        () =>
            items.map(i => ({
                id: i.id,
                price: i.price,
                count: i.quantity,
            })),
        [items]
    )

    const canSubmit =
        !loading &&
        itemsDTO.length > 0 &&
        agree &&
        phone.trim().length >= 7 &&
        address.trim().length >= 3

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!canSubmit) return

        setError(null)
        setLoading(true)
        try {
            const payload: PlaceOrderDTO = {
                owner: {
                    phone,
                    address,
                },
                items: itemsDTO,
            }
            await OrderApi.place(payload)
            dispatch(clearCart())
            navigate("/order-placed")
        } catch (err: any) {
            console.log(err)
            setError(err?.message || "Не удалось оформить заказ")
        } finally {
            setLoading(false)
        }
    }

    return (
        <section className="order">
            <h2 className="text-center">Оформить заказ</h2>

            {loading && <PreLoader />}
            {error && <Alert type="danger" message="Не удалось оформить заказ"/>}

            <div className="card" style={{ maxWidth: "30rem", margin: "0 auto" }}>
                <form className="card-body" onSubmit={onSubmit}>
                    <div className="form-group">
                        <label htmlFor="phone">Телефон</label>
                        <input
                            className="form-control"
                            id="phone"
                            placeholder="+7xxxxxxxxxxx"
                            value={phone}
                            onChange={e => setPhone(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="address">Адрес доставки</label>
                        <input
                            className="form-control"
                            id="address"
                            placeholder="Адрес доставки"
                            value={address}
                            onChange={e => setAddress(e.target.value)}
                        />
                    </div>

                    <div className="form-group form-check">
                        <input
                            type="checkbox"
                            className="form-check-input"
                            id="agreement"
                            checked={agree}
                            onChange={e => setAgree(e.target.checked)}
                        />
                        <label className="form-check-label" htmlFor="agreement">
                            Согласен с правилами доставки
                        </label>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-outline-secondary"
                        disabled={!canSubmit}
                        title={!canSubmit ? "Заполните поля и подтвердите согласие" : ""}
                    >
                        Оформить
                    </button>

                    <div className="mt-3 text-muted">
                        Товаров: {items.length} &nbsp;|&nbsp; Сумма: {total.toLocaleString()} руб.
                    </div>
                </form>
            </div>
        </section>
    )
}
