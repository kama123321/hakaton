import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { HashRouter } from 'react-router-dom';

import { App } from 'containers/App';
import { store } from 'store';
import 'styles/fonts.pcss';
import 'styles/common.pcss';

const root = document.getElementById('root');
if (root)
  createRoot(root).render(
    <Provider store={store}>
      <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </HashRouter>
    </Provider>,
  );
