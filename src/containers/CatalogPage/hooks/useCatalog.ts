import { kinds } from 'constants/catalog';
import { TEXTS } from 'constants/common';
import { useAppDispatch, useAppSelector } from 'hooks/store';
import { useTravelData } from 'hooks/useTravelData';
import { setActive } from 'store/slices/catalog';
import { unique } from 'utils/format';

export const useCatalog = (section: keyof typeof kinds) => {
  const { tours } = useTravelData();
  const active = useAppSelector((state) => state.catalog.active);
  const dispatch = useAppDispatch();
  const field = section === 'crafts' ? 'category' : 'region';
  const label = section === 'crafts' ? TEXTS.allCrafts : TEXTS.allRegions;
  const items = tours.filter((tour) => tour.kind === kinds[section]);
  const selected = active[section];
  const options = ['', ...unique(items.map((tour) => tour[field]))];
  const filtered = items.filter((tour) => !selected || tour[field] === selected);
  const handleSelect = (value: string) => dispatch(setActive({ ...active, [section]: value }));
  return { label, options, selected, filtered, handleSelect };
};
