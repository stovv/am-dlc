import { TrainIcon } from '../components/icons/train-icon';
import type { ChipProps } from '../components/image-banner/chip';
import { CDN_URL } from '../constants';

export const VacationAbroad: {
  country: string;
  city: string;
  chips: ChipProps[];
  image: string;
}[] = [
  {
    country: 'Тайланд',
    city: 'Пхукет',
    image: `${CDN_URL}/assets/Card Travel_2.png`,
    chips: [
      {
        icon: TrainIcon,
        text: 'от 28 700 ₽',
      },
      {
        text: 'Кэшбэк 20%',
      },
    ],
  },
  {
    country: 'ОАЭ',
    city: 'Дубай',
    image: `${CDN_URL}/assets/Card Travel_3.png`,
    chips: [
      {
        icon: TrainIcon,
        text: 'от 4 600 ₽',
      },
      {
        text: 'Кэшбэк 10%',
      },
    ],
  },
  {
    country: 'Мальдивская Республика',
    city: 'Мале',
    image: `${CDN_URL}/assets/Card Travel_5.png`,
    chips: [
      {
        icon: TrainIcon,
        text: 'от 80 600 ₽',
      },
      {
        text: 'Кэшбэк 20%',
      },
    ],
  },
];
