import React from 'react'
import { createTheme } from '@mui/material/styles';
import useLanguageStore from './store/useLanguageStore';

const lightPalette = {
    mode: 'light',
    background:{
        default:'#f5f5f5'
    },
    
}

const darkPalette = {
    mode: 'dark',
    background:{
        default:'#121212'
    },
    
}


const getTheme = (mode) => createTheme({
        palette: mode === 'light' ? lightPalette : darkPalette,
        typography: {
            fontFamily: useLanguageStore.getState().language === 'ar' ? 'Cairo Variable' : 'Roboto',
            button:{
                textTransform:'none'
            }   
        },
        shape: {
            borderRadius: 8,
        },
        components: {
            MuiTextField: {
               defaultProps: { 
                    fullWidth: true,
                    margin: 'normal',
               }
            }
        }
  
})

export default getTheme;