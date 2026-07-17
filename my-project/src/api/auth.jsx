import axiosIntence from "./axiosInstance";
import { jwtDecode } from "jwt-decode";

export async function SignUpApi(formData){
    try{
        const response = await axiosIntence.post("/Signup", formData);
        const data = response.data;

        if(data.name && data.email) {
            localStorage.setItem('details', JSON.stringify({ name: data.name, email: data.email }));
        }

        return data
    }catch (error){
        console.error("Signup Unsuccessfully", error.message);
        throw error
    }
};

export async function LoginApi(formData){
    try{
        const response = await axiosIntence.post("/Login", formData);
        const data = response.data;

        if(data.token){
            localStorage.setItem("token", data.token);
            const jwt_decode = jwtDecode(data.token);
            const expiryTime = jwt_decode.exp * 1000;
            console.log("Calculated expiryTime:", expiryTime); 
            console.log(new Date(1784345918000).toString());

            localStorage.setItem("expiryTime", expiryTime);
        };

        return data
    }catch (error){
        console.error("Login Unsuccessfully", error.message);
        throw error
    }
};