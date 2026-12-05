import { create } from "zustand"

const useLanguageStore = create((set,get) => ({
    language : localStorage.getItem('language') || 'en',

    toggleLanguage: ()=>{
        const newLanguage = get().language === 'en' ? 'ar' : 'en';
        set({languae: newLanguage})
        localStorage.setItem('language', newLanguage);
        }
    })
)
export default  useLanguageStore