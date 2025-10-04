import {useAppDispatch} from "@/app/hooks.ts";
import {addItem} from "@/features/Cart/model";
import {useNavigate} from "react-router-dom";

interface IAddToCartButton {
    id: number,
    title: string,
    size: string,
    price: number,
    quantity: number
}

export const AddToCartButton: React.FC<IAddToCartButton> = (props) => {
    const dispatch = useAppDispatch()
    const navigate = useNavigate();

    const handleAddToCart = () => {
        dispatch(addItem(props))
        navigate("/cart")
    }

    return (
        <button className="btn btn-danger btn-block btn-lg" onClick={handleAddToCart}>
            В корзину
        </button>
    )
}