import { chameleons } from '@/content/marketing/chameleons';
import { chameleonsPictures } from '@/pictures/chameleons';
import ChameleonsHero from './marketing/ChameleonsHero.jsx';
import { mountGame } from './marketing/mountGame.jsx';

mountGame(chameleons, ChameleonsHero, chameleonsPictures);
