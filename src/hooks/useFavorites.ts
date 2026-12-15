import { useAppDispatch, useAppSelector } from 'hooks/store';
import { setSaved } from 'store/slices/catalog';
import { notify } from 'store/slices/notification';

export const useFavorites = (id: string) => {
  const dispatch = useAppDispatch();
  const saved = useAppSelector((state) => state.catalog.saved);
  const active = saved.includes(id);
  const toggle = () => {
    const next = active ? saved.filter((value) => value !== id) : [...saved, id];
    dispatch(setSaved(next));
    try {
      localStorage.setItem('saved', JSON.stringify(next));
      dispatch(notify(active ? 'Удалено из избранного' : 'Добавлено в избранное'));
    } catch {
      dispatch(notify('Избранное доступно до обновления страницы.'));
    }
  };
  return { active, toggle };
};
