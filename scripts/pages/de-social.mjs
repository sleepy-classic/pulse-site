/* German pages for PULSE: Profil, Freunde, Verlauf, Meine Daten and the four new 2.4.0 pages.
   The builders share the same structure and drawn cards as the English pages, with German copy. */
import { historyPage } from './social.mjs';
import { profilePage, friendsPage, myDataPage } from './social2.mjs';
import { profileCardPage, boardsPage, whatYouSharePage, shareCardsPage } from './people.mjs';
import { differentPage, firstMinutePage } from './different.mjs';

export const deProfile = () => profilePage('de');
export const deFriends = () => friendsPage('de');
export const deHistory = () => historyPage('de');
export const deMyData = () => myDataPage('de');
export const deProfileCard = () => profileCardPage('de');
export const deBoards = () => boardsPage('de');
export const deWhatYouShare = () => whatYouSharePage('de');
export const deShareCards = () => shareCardsPage('de');
export const deDifferent = () => differentPage('de');
export const deFirstMinute = () => firstMinutePage('de');
