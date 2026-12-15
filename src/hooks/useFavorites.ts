import { TEXTS } from 'constants/common';
import { useAppDispatch, useAppSelector } from 'hooks/store';
import { setSaved } from 'store/slices/catalog';
import { notify } from 'store/slices/notification';

export const useFavorites = (id: string) => {
  const dispatch = useAppDispatch();
  const saved = useAppSelector((state) => state.catalog.saved);
  const active = saved.includes(id);
  const handleToggle = () => {
    const next = active ? saved.filter((value) => value !== id) : [...saved, id];
    dispatch(setSaved(next));
    try {
      localStorage.setItem('saved', JSON.stringify(next));
      dispatch(notify(active ? TEXTS.removed : TEXTS.added));
    } catch {
      dispatch(notify(TEXTS.storageUnavailable));
    }
  };
  return { active, handleToggle };
};
