import { Link } from "react-router-dom"
import { useAppSelector } from "@/app/hooks.ts"
import { selectCartCount } from "@/features/Cart/model"

export const NavigateToCartButton = () => {
    const amount = useAppSelector(selectCartCount)

    return (
        <div className="header-controls-pics">
            <Link to="/cart" className="header-controls-pic header-controls-cart">
                {amount ? <div className="header-controls-cart-full">{amount}</div> : null}
                <div className="header-controls-cart-menu"></div>
            </Link>
        </div>
    )
}
