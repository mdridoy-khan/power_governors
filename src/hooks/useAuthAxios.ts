import { useEffect, useMemo } from "react";
import config from "@/config";
import axios, { type AxiosInstance, type InternalAxiosRequestConfig, AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "@/lib/redux/store";

export default function useAuthAxios(): AxiosInstance {
    const navigate = useNavigate();
    const auth = useSelector((state: RootState) => state.auth);

    const axiosInstance = useMemo(() => {
        return axios.create({
            baseURL: config.apiUrl,
        });
    }, []);

    useEffect(() => {
        const requestInterceptor = axiosInstance.interceptors.request.use(
            (config: InternalAxiosRequestConfig) => {
                const token = auth.token;

                if (token) {
                    config.headers.Authorization = `Bearer ${token}`;
                }

                return config;
            }
        );

        const responseInterceptor = axiosInstance.interceptors.response.use(
            (response) => response,
            (error: AxiosError<any>) => {
                console.log("AXIOS ERROR:", error);

                if (error.response?.status === 401) {
                    if (error.config?.url !== "/my-personal-info") {
                        localStorage.removeItem("token");
                        navigate("/signin");
                    }
                }

                return Promise.reject(error);
            }
        );

        return () => {
            axiosInstance.interceptors.request.eject(requestInterceptor);
            axiosInstance.interceptors.response.eject(responseInterceptor);
        };
    }, [axiosInstance, auth.token, navigate]);

    return axiosInstance;
}