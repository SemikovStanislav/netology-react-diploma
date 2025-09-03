import { Banner } from "@/widgets/Banner";
import BannerImg from "@/shared/assets/images/banner.png";

export function PageMain() {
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

            {/* остальной контент страницы */}
            <div>
                <h5>Content</h5>
            </div>
        </div>
    );
}
