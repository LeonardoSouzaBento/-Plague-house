import { createRoot } from 'react-dom/client';
import '@/design-system/styles/reset.css';
import '@/design-system/styles/global.css';
import '@/design-system/styles/components.css';
import '@/ui/styles/game-ui.css';
import { applyTheme } from '@/design-system/themes/dark-atmospheric.js';
import App from './app/App';

applyTheme();

createRoot(document.getElementById('root')!).render(<App />);

