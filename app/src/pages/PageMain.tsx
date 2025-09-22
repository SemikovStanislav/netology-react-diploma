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
                    <div>
                        <h5>Content</h5>
                    </div>

                    {/* Заглушка   */}
                    <section className="top-sales">
                        <h2 className="text-center">Хиты продаж!</h2>
                        <div className="preloader">
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </section>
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
