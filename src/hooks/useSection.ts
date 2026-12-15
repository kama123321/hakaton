import { useLocation } from 'react-router-dom';

export const useSection = () => useLocation().pathname.split('/')[1] || 'home';
