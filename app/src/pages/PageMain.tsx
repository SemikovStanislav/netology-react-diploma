import { Banner } from "@/widgets/Banner";
import BannerImg from "@/shared/assets/images/banner.png";
import {TopSales} from "@/features/TopSales/ui/TopSales.tsx";

export const PageMain = () => {
    return (
        <div>
            <Banner
                src={BannerImg}
                alt="Обувь весенняя"
                title="К весне готовы!"
                rightOffset="5%"
                vAlign="center"
                dimBackground={true}
            />

            <TopSales/>
            <div>
                <h5>Content</h5>
            </div>
        </div>
    );
}
