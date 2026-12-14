import React from 'react'
import authAxiosInstance from '../api/authAxiosInstace';
import { useQuery } from '@tanstack/react-query';

export default function useProfile() {

  const getProfile = async ()=>{
        const response = await authAxiosInstance.get(`/Profile`);
        return response?.data;
    }  

  const query = useQuery({
  
          queryKey:['profile'],
          queryFn:getProfile,
          staleTime:1000 *60 * 5
          
      })  
  return query;
}
