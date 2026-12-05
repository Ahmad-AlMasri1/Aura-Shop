import axios from "axios";
import useAuthStore from "../store/useAuthStore";
import useLanguageStore from "../store/useLanguageStore";
const authAxiosInstance = axios.create({

    baseURL:`${import.meta.env.VITE_BURL}`,

});

authAxiosInstance.interceptors.request.use((config)=>{
    config.headers["Accept-Language"]=useLanguageStore.getState().language;
    const token = useAuthStore.getState().token;
    if(token)
    config.headers["Authorization"]=`Bearer ${token}`;
    
    return config;
})
export default authAxiosInstance;