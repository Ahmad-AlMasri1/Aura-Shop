import React from 'react'

import useCart from '../hooks/useCart.jsx';
import useAuthStore from '../store/useAuthStore.jsx';

import { CircularProgress, Typography , Button } from '@mui/material';
import { Link } from 'react-router-dom';

export default function Cart() {

    const {data, isLoading, isError, error} = useCart(); 


    if(isLoading){
    return <CircularProgress/>
    }
    if(isError){
        return <div>Error: {error.message}</div>
    }
    
    return (
        <>
            {data?.items?.map((item) => (

                <div key={item.id}>
                    <Typography>{item.productName}</Typography>
                    <Typography>{item.count}</Typography>
                    <Typography>${item.totalPrice.toFixed(2)}</Typography>
                </div>
                
            ))}

            <Button variant="contained" component={Link} to="/checkout">Proceed to Checkout</Button>
        </>
    )
}
