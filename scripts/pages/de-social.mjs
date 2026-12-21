/* German pages for PULSE: Profil, Freunde, Verlauf, Datenschutz / Meine Daten and the two 2.1.0 pages.
   The builders share the same structure and drawn cards as the English pages, with German copy. */
import { profilePage, friendsPage, historyPage, myDataPage } from './social.mjs';
import { differentPage, firstMinutePage } from './different.mjs';

export const deProfile = () => profilePage('de');
export const deFriends = () => friendsPage('de');
export const deHistory = () => historyPage('de');
export const deMyData = () => myDataPage('de');
export const deDifferent = () => differentPage('de');
export const deFirstMinute = () => firstMinutePage('de');
