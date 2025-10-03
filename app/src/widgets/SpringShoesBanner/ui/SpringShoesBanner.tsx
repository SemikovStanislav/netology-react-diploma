import BannerImg from "@/shared/assets/images/banner.png";
import {Banner} from "@/widgets/Banner";

export const SpringShoesBanner = () => {
    return <Banner
        src={BannerImg}
        alt="Обувь весенняя"
        title="К весне готовы!"
    />
}