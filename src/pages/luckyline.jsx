import { luckyline } from '@/content/marketing/luckyline';
import { luckylinePictures } from '@/pictures/luckyline';
import LuckyLineHero from './marketing/LuckyLineHero.jsx';
import { mountGame } from './marketing/mountGame.jsx';
import '@fontsource/doto/900.css';

mountGame(luckyline, LuckyLineHero, luckylinePictures);
