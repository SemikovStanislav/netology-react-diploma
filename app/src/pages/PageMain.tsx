import {TopSales} from "@/features/TopSales/ui/TopSales.tsx";
import {Catalog} from "@/features/Catalog";
import {SpringShoesBanner} from "@/widgets/SpringShoesBanner";

export const PageMain = () => {
    return (
        <main className="container">
            <div className="row">
                <div className="col">
                    <SpringShoesBanner/>
                    <TopSales/>
                    <Catalog/>
                </div>
            </div>
        </main>
    );
}
