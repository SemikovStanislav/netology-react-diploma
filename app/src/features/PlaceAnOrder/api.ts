import { postJSON } from "@/shared/api/http"
import type { PlaceOrderDTO } from "./model"

export const OrderApi = {
    place(payload: PlaceOrderDTO, signal?: AbortSignal) {
        return postJSON("/api/order", payload, signal)
    },
}
