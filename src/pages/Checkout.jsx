import React from 'react'
import useCart from '../hooks/useCart.jsx';
import useAuthStore from '../store/useAuthStore.jsx';

import {Button, CircularProgress, Typography , Radio, RadioGroup, FormControlLabel, FormControl, FormLabel} from '@mui/material';

import { useState } from 'react';
import useCheckout from '../hooks/useCheckout.jsx';
import { toast } from 'react-toastify';

export default function Checkout() {

    const {data, isLoading, isError, error} = useCart(); 

    const [paymentMethod, setPaymentMethod] = useState('Cash');
   
    const {mutate : checkout, isPending : isPlacingOrder} = useCheckout();

    const handlePlaceOrder = ()=>{
        checkout(paymentMethod,{
            onSuccess:(data)=>{
                if(paymentMethod == "Visa"){
                    window.location.href = data.url;
                    return;
                }
                toast.success("Order Placed Successfully")
            },
            onError:(error)=>{
                console.log(error);
            }
        })
    }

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
             <FormControl component="fieldset">
                <FormLabel component="legend">
                    Payment Method
                </FormLabel>
                <RadioGroup
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                >
                    <FormControlLabel value="Cash" control={<Radio />} label="Cash on Delivery" />
                    <FormControlLabel value="Visa" control={<Radio />} label="Visa" />
                </RadioGroup>
                <Button variant="contained" onClick={handlePlaceOrder}>Place Order</Button>
            </FormControl>

        </>
    )
}
