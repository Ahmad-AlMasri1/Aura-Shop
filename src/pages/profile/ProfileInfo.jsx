import React from 'react'
import useProfile from '../../hooks/useProfile'
import { CircularProgress } from '@mui/material';

export default function ProfileInfo() {
  const {data,isPending} = useProfile();
  if(isPending) {
  return <CircularProgress /> ;
    }
  return (
    <div>ProfileInfo</div>
  )
}
