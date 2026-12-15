import type { FC } from 'react';

type EmptyProps = { title: string; reset?: () => void };

export const Empty: FC<EmptyProps> = ({ title, reset }) => {
  return (
    <div className="empty">
      <h3>{title}</h3>
      {reset ?
        <button className="primary" data-reset="" onClick={reset}>
          Сбросить поиск
        </button>
      : <a className="primary" href="#home">
          Открыть каталог
        </a>
      }
    </div>
  );
};
