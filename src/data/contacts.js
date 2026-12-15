import whatsappIcon from '../assets/images/whatsapp-icon.svg';
import instagramIcon from '../assets/images/instagram-icon.svg';
import locationIcon from '../assets/images/location-icon.svg';
import emailIcon from '../assets/images/email-icon.svg';
import { site } from './site';

// Cards de contato da seção "Vamos Conversar?".
// Os dados vêm de site.js; aqui só associamos os ícones.
export const contacts = [
  { ...site.contact.whatsapp, icon: whatsappIcon },
  { ...site.contact.email, icon: emailIcon },
  { ...site.contact.location, icon: locationIcon },
  { ...site.contact.instagram, icon: instagramIcon },
];
