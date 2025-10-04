import {useAppDispatch} from "@/app/hooks.ts";
import {addItem} from "@/features/Cart/model";

interface IAddToCartButton {
    id: number,
    title: string,
    size: string,
    price: number,
    quantity: number
}

export const AddToCartButton: React.FC<IAddToCartButton> = (props) => {
    const dispatch = useAppDispatch()

    const handleAddToCart = () => {
        dispatch(addItem(props))
    }

    return (
        <button className="btn btn-danger btn-block btn-lg" onClick={handleAddToCart}>
            В корзину
        </button>
    )
}