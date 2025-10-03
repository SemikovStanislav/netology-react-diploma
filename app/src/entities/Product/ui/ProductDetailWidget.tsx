import type {ProductDetail} from "@/entities/Product";

interface IProductDetailWidget {
    product: ProductDetail
    children?: React.ReactNode;
}
export const ProductDetailWidget: React.FC<IProductDetailWidget> = (
    {
        product,
        children
    }) => {

    return <>
        <h2 className="text-center">{product.title}</h2>
        <div className="row">
            <div className="col-5">
                <img src={product.image} className="img-fluid" alt={product.title}/>
            </div>
            <div className="col-7">
                <table className="table table-bordered">
                    <tbody>
                    <tr>
                        <td>Артикул</td>
                        <td>{product.sku}</td>
                    </tr>
                    <tr>
                        <td>Производитель</td>
                        <td>{product.manufacturer}</td>
                    </tr>
                    <tr>
                        <td>Цвет</td>
                        <td>{product.color}</td>
                    </tr>
                    <tr>
                        <td>Материалы</td>
                        <td>{product.material}</td>
                    </tr>
                    <tr>
                        <td>Сезон</td>
                        <td>{product.season}</td>
                    </tr>
                    <tr>
                        <td>Повод</td>
                        <td>{product.reason}</td>
                    </tr>
                    </tbody>
                </table>
                {children}
            </div>
        </div>
    </>
}