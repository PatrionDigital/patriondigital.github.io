import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/500.css';
import '@fontsource/ibm-plex-sans/600.css';
import '@fontsource/ibm-plex-sans/700.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '../../index.css';
import './marketing.css';
import { PicturesContext } from '@/hooks/usePictureUrl';
import GamePage from './GamePage.jsx';

export function mountGame(game, Hero, pictures) {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <PicturesContext value={pictures}>
        <GamePage game={game} hero={Hero} />
      </PicturesContext>
    </StrictMode>,
  );
}
