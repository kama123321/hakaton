import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { defaults, type Filters, type Preferences } from './utils/selection';
import { readSaved } from './utils/saved';
import type { State } from './types';

// Состояние каталога сохраняется при переходах между страницами.
function useCatalogState() {
  const [draft, setDraft] = useState(defaults);
  const [filters, setFilters] = useState<Filters | null>(null);
  const [preferences, setPreferences] = useState<Preferences | null>(null);
  const [active, setActive] = useState({ crafts: '', tours: '' });
  const [order, setOrder] = useState('');
  const [frame, setFrame] = useState(0);
  const [saved, setSaved] = useState(readSaved);
  const [notice, setNotice] = useState<{ message: string } | null>(null);
  const notify = (message: string) => setNotice({ message });
  useEffect(() => {
    if (!notice) return;
    const id = setTimeout(() => setNotice(null), 3000);
    return () => clearTimeout(id);
  }, [notice]);

  function toggleFavorite(id: string) {
    const remove = saved.includes(id);
    const next = remove ? saved.filter((value) => value !== id) : [...saved, id];
    setSaved(next);
    try {
      localStorage.setItem('saved', JSON.stringify(next));
      notify(remove ? 'Удалено из избранного' : 'Добавлено в избранное');
    } catch {
      notify('Избранное доступно до обновления страницы.');
    }
  }

  return {
    draft,
    setDraft,
    filters,
    setFilters,
    preferences,
    setPreferences,
    active,
    setActive,
    order,
    setOrder,
    frame,
    setFrame,
    saved,
    toggleFavorite,
    notice,
    notify,
  };
}

const CatalogContext = createContext<ReturnType<typeof useCatalogState> | null>(null);
export function CatalogProvider({ children }: { children: ReactNode }) {
  const catalog = useCatalogState();
  return <CatalogContext.Provider value={catalog}>{children}</CatalogContext.Provider>;
}
export function useCatalog() {
  const catalog = useContext(CatalogContext);
  if (!catalog) throw new Error('Не подключён CatalogProvider');
  return catalog;
}

// Страницы доступны только после загрузки расписания.
export const TravelContext = createContext<(State & { refresh: () => void }) | null>(null);
export function useTravel() {
  const travel = useContext(TravelContext);
  if (!travel) throw new Error('Расписание ещё не загружено');
  return travel;
}
