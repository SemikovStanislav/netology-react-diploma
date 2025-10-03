import ImageNotAvailable from "@/shared/assets/images/image_not_available.png";

export interface ProductDTO {
    id: number;
    title: string;
    price: number;
    images?: string[];
}

export interface Product {
    id: number;
    title: string;
    price: number;
    image: string;
}

export const mapProduct = (dto: ProductDTO): Product => ({
    id: dto.id,
    title: dto.title,
    price: dto.price,
    image: dto.images?.[0] ?? ImageNotAvailable,
});

export interface ProductSize {
    size: string;
    available: boolean;
}

export interface ProductDetailDTO {
    id: number;
    category: number;
    title: string;
    images?: string[];
    sku: string;
    manufacturer: string;
    color: string;
    material: string;
    reason: string;
    season: string;
    heelSize: string;
    price: number;
    sizes: ProductSize[]
}

export interface ProductDetail {
    id: number;
    category: number;
    title: string;
    image: string;
    sku: string;
    manufacturer: string;
    color: string;
    material: string;
    reason: string;
    season: string;
    price: number;
    sizes: ProductSize[]
}

export const mapProductDetail = (dto: ProductDetailDTO): ProductDetail => ({
    id: dto.id,
    category: dto.category,
    title: dto.title,
    image: dto.images?.[0] ?? ImageNotAvailable,
    sku: dto.sku,
    manufacturer: dto.manufacturer,
    color: dto.color,
    material: dto.material,
    reason: dto.reason,
    season: dto.season,
    price: dto.price,
    sizes: dto.sizes
});