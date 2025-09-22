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
