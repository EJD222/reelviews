import elmaliaImage from '../assets/images/member-elmalia.png';
import joshuaImage from '../assets/images/member-joshua.jpg';
import kristineImage from '../assets/images/member-kristine.jpg';
import paulImage from '../assets/images/member-paul.jpg';

const member = (name, image, links) => ({
  name,
  image,
  links,
  role: 'Front-End Developer',
  section: 'BSIT 3A',
});

export const TEAM = [
  member('Elmalia Jane Diaz', elmaliaImage, {
    instagram: 'https://www.instagram.com/ejd222/',
    facebook: 'https://www.facebook.com/elj.diaz2',
    github: 'https://github.com/EJD222',
  }),
  member('Kristine Angeli Basilio', kristineImage, {
    instagram: 'https://www.instagram.com/tineabsl/',
    facebook: 'https://www.facebook.com/basiliotine',
    github: 'https://github.com/tinebasilio',
  }),
  member('Joshua Benneth Daguio', joshuaImage, {
    instagram: 'https://www.instagram.com/boshieeee/',
    facebook: 'https://www.facebook.com/boshieeee',
    github: 'https://github.com/JoshDaguio',
  }),
  member('Paul Trustan Yumang', paulImage, {
    instagram: 'https://www.instagram.com/paulymng7/',
    facebook: 'https://www.facebook.com/paultrustan.yumang',
    github: 'https://github.com/paulyumang',
  }),
];
