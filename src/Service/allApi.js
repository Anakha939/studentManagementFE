import axiosConfig from "./AxiosConfig";
import { baseUrl } from "./BaseURL";

export const addApi = async(reqBody)=>{
    return await axiosConfig('post',`${baseUrl}/students`,reqBody)
}

export const getApi = async()=>{
    return await axiosConfig('get',`${baseUrl}/students`,"")
}

export const editApi = async(id,reqBody)=>{
    return await axiosConfig('put',`${baseUrl}/students/${id}`,reqBody)
}

export const deleteApi = async(id)=>{
    return await axiosConfig('delete',`${baseUrl}/students/${id}`,{})
}