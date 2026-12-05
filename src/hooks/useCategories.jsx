import React from 'react'
import { useQuery } from '@tanstack/react-query';
import axiosInstance from '../api/axiosInstance';
import useLanguageStore from '../store/useLanguageStore';
export default function useCategories() {
  const language = useLanguageStore((state)=>state.language);  
  const getCategories = async()=>{
            const response = await axiosInstance.get(`/Categories`)
                
            return response.data;
            
        }
    
        const query = useQuery({
            queryKey:['categories',language],
            queryFn:getCategories,
            staleTime:1000 *60 * 5
        })
    return query
}

