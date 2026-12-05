import React from 'react';
import i18n from "i18next";
import { createRoot } from 'react-dom/client'
import { useTranslation, initReactI18next } from 'react-i18next'
import useLanguageStore from './store/useLanguageStore';
import en from './locales/en.json'
import ar from './locales/ar.json'

i18n
    .use(initReactI18next) 
    .init({
        resources:{
            en:{translation:en},
            ar:{translation:ar},
        },

        lng:useLanguageStore.getState().language,

        fallbackLng:'en',
    })
    export default i18n;