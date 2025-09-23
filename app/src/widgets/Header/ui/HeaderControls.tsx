import {HeaderSearch} from "@/features/CatalogFilters/ui";


export const HeaderControls = () => {
    return <div className="header-controls">
        <HeaderSearch />
        <div className="header-controls-pics">
            <div className="header-controls-pic header-controls-cart">
                <div className="header-controls-cart-full">1</div>
                <div className="header-controls-cart-menu"></div>
            </div>
        </div>
    </div>
}