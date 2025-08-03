import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "https://saleor-kombee.onrender.com/graphql/",
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
});

export default axiosInstance;
