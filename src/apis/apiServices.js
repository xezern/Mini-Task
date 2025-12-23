import { axiosInstance } from "./index";

export async function getAllProducts(limit = 10, skip = 1, delay = 0) {
    try {
        const res = await axiosInstance.get(`/products?limit=${limit}&skip=${skip}&delay=${delay}`)
        return res.data;
    } catch (error) {
        throw new Error(error);
        return;
    }
}
