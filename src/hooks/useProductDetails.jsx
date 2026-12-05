import React from 'react'
// React Query
import { useQuery } from '@tanstack/react-query';

//API
import axiosInstance from '../api/axiosInstance';

//Store
import useLanguageStore from '../store/useLanguageStore';

export default function useProductDetails(id) {
    const language = useLanguageStore((state)=>state.language); 
    const getProductDetails = async()=>{
        const response = await axiosInstance.get(`/Products/${id}`);
        return response?.data?.response;
    }

    const query = useQuery({
        queryKey:['productDetails',language,id],
        queryFn:getProductDetails,
        staleTime:1000 *60 * 5
    })
  return (
    query
  )
}
