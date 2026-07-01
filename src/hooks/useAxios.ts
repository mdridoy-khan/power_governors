import config from "@/config";
import axios, { type AxiosInstance } from "axios";

export default function useAxios(): AxiosInstance {

    const axiosInstance = axios.create({
        baseURL: config.apiUrl,
    });

    return axiosInstance;
}