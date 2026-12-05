import { create } from "zustand";
const useThemeStore = create((set) => ({
  mode: localStorage.getItem('mode') || 'light',
  toggleMode: () =>{
    const CurrentMode = get().mode;
    const newMode = CurrentMode === 'light' ? 'dark' : 'light';
    localStorage.setItem('mode',newMode);
    set({mode:newMode});
  }
}));
export default useThemeStore;