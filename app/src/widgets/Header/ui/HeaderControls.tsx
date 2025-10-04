import {HeaderSearch} from "@/features/CatalogFilters/ui";
import {NavigateToCartButton} from "@/widgets/NavigateToCartButton";


export const HeaderControls = () => {
    return <div className="header-controls">
        <HeaderSearch />
        <NavigateToCartButton />
    </div>
}