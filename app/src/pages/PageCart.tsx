import {PlaceAnOrder} from "@/features/PlaceAnOrder";
import {Cart} from "@/features/Cart";

export const PageCart = () => {
    return (
        <main className="container">
            <div className="row">
                <div className="col">
                    <Cart />
                    <PlaceAnOrder />
                </div>
            </div>
        </main>
    )
}