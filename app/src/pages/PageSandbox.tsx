import {ProductPreview} from "@/widgets/ProductPreview";
import Logo from "@/shared/assets/images/header-logo.png";
import {ProductGrid} from "@/widgets/ProductGrid";
import {TopSales} from "@/features/TopSales/ui/TopSales.tsx";

export const PageSandbox = () => {
    return (
        <>
            <TopSales/>
            <ProductPreview
                img={Logo}
                productName={"ProductName"}
                price={100}
                currency={"руб."}
                link={"#"}
            />
            <ProductGrid
                products={[
                    {
                        img: Logo,
                        productName: "ProductName",
                        price: 100,
                        currency: "<UNK>.",
                        link: "#",
                    },
                    {
                        img: Logo,
                        productName: "ProductName",
                        price: 100,
                        currency: "<UNK>.",
                        link: "#",
                    },
                    {
                        img: Logo,
                        productName: "ProductName",
                        price: 100,
                        currency: "<UNK>.",
                        link: "#",
                    },
                    {
                        img: Logo,
                        productName: "ProductName",
                        price: 100,
                        currency: "<UNK>.",
                        link: "#",
                    },
                    {
                        img: Logo,
                        productName: "ProductName",
                        price: 100,
                        currency: "<UNK>.",
                        link: "#",
                    },
                    {
                        img: Logo,
                        productName: "ProductName",
                        price: 100,
                        currency: "<UNK>.",
                        link: "#",
                    },
                    {
                        img: Logo,
                        productName: "ProductName",
                        price: 100,
                        currency: "<UNK>.",
                        link: "#",
                    },
                    {
                        img: Logo,
                        productName: "ProductName",
                        price: 100,
                        currency: "<UNK>.",
                        link: "#",
                    },
                    {
                        img: Logo,
                        productName: "ProductName",
                        price: 100,
                        currency: "<UNK>.",
                        link: "#",
                    },
                    {
                        img: Logo,
                        productName: "ProductName",
                        price: 100,
                        currency: "<UNK>.",
                        link: "#",
                    },
                    {
                        img: Logo,
                        productName: "ProductName",
                        price: 100,
                        currency: "<UNK>.",
                        link: "#",
                    },
                    {
                        img: Logo,
                        productName: "ProductName",
                        price: 100,
                        currency: "<UNK>.",
                        link: "#",
                    },
                ]}
            />
        </>
    )
}