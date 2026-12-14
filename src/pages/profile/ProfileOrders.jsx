import React from 'react'
import useProfile from '../../hooks/useProfile'

export default function ProfileOrder() {
  const {data,isPending} = useProfile();
  
  if(isPending) return <CircularProgress />;
    
  return (
    <div>ProfileOrder</div>
  )
}
