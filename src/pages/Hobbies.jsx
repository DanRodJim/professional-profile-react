import { useTranslation } from 'react-i18next';
import Slider from '../components/Slider';

import travelImg from '../assets/images/travel.webp';
import soccerImg from '../assets/images/soccer.webp';
import gamingImg from '../assets/images/videogames.webp';
import animeImg from '../assets/images/animemanga.webp';
import travelImgSmall from '../assets/images/travel-640.webp';
import soccerImgSmall from '../assets/images/soccer-640.webp';
import gamingImgSmall from '../assets/images/videogames-640.webp';
import animeImgSmall from '../assets/images/animemanga-640.webp';
import PageTitle from '../components/PageTitle';

function Hobbies() {
  const { t } = useTranslation();
  
  const hobbiesSlides = [
    {
      image: travelImg,
      srcSet: `${travelImgSmall} 640w, ${travelImg} 900w`,
      title: 'Travel',
      description: 'I have visited some different countries like Japan, Denmark, Switzerland, among others.'
    },
    {
      image: soccerImg,
      srcSet: `${soccerImgSmall} 640w, ${soccerImg} 880w`,
      title: 'Soccer',
      description: 'I frequently play soccer with friends and watch professional matches when my favorite teams play.'
    },
    {
      image: gamingImg,
      srcSet: `${gamingImgSmall} 640w, ${gamingImg} 900w`,
      title: 'Gaming',
      description: 'I relax from long days playing some of my favorite video games. My favorite one is Dota 2.'
    },
    {
      image: animeImg,
      srcSet: `${animeImgSmall} 640w, ${animeImg} 900w`,
      title: 'Anime and Manga',
      description: 'I have watched anime and read manga since my childhood and I still enjoy it a lot.'
    }
  ];
  
  return (
    <div className="content-main">
      <PageTitle page="Hobbies" />
      <h2>{t('My Hobbies & Interests')}</h2>
      <Slider slides={hobbiesSlides} />
    </div>
  );
}

export default Hobbies;