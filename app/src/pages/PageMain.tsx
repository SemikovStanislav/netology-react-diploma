import { Banner } from "@/widgets/Banner";
import BannerImg from "@/shared/assets/images/banner.png";
import {TopSales} from "@/features/TopSales/ui/TopSales.tsx";
import {Catalog} from "@/features/Catalog";

export const PageMain = () => {
    return (
        <main className="container">
            <div className="row">
                <div className="col">
                    <Banner
                        src={BannerImg}
                        alt="Обувь весенняя"
                        title="К весне готовы!"
                    />
                    <TopSales/>
                    <Catalog/>
                </div>
            </div>
        </main>
    );
}
