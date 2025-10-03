import {SpringShoesBanner} from "@/widgets/SpringShoesBanner";

import {useParams} from "react-router-dom";
import {ProductDetail} from "@/features/ProductDetail/ui/ProductDetail.tsx";
import {TopSales} from "@/features/TopSales/ui";


export const PageProduct = () => {
    const {product_id} = useParams();


    return <>
        <main className="container">
            <div className="row">
                <div className="col">
                    <SpringShoesBanner />
                    <ProductDetail productId={product_id}/>
                    <TopSales />
                </div>
            </div>
        </main>
    </>
}