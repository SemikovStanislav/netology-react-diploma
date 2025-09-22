import { Banner } from "@/widgets/Banner";
import BannerImg from "@/shared/assets/images/banner.png";
import {TopSales} from "@/features/TopSales/ui/TopSales.tsx";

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
                    {/* Заглушка   */}
                    <section className="catalog">
                        <h2 className="text-center">Каталог</h2>
                        <div className="preloader">
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}
