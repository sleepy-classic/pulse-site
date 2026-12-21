/* German pages for PULSE 2.0.0: Profil, Freunde, Verlauf, Datenschutz / Meine Daten.
   The builders share the same structure and drawn cards as the English pages, with German copy. */
import { profilePage, friendsPage, historyPage, myDataPage } from './social.mjs';

export const deProfile = () => profilePage('de');
export const deFriends = () => friendsPage('de');
export const deHistory = () => historyPage('de');
export const deMyData = () => myDataPage('de');
