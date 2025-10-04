export interface PlaceOrderItemDTO {
    id: number
    price: number
    count: number
}

export interface PlaceOrderDTO {
    owner: { phone: string; address: string }
    items: PlaceOrderItemDTO[]
}