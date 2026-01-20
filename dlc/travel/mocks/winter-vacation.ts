import { TrainIcon } from '../components/icons/train-icon';
import type { ChipProps } from '../components/image-banner/chip';
import { CDN_URL } from '../constants';

export const WinterVacation: {
  country: string;
  city: string;
  chips: ChipProps[];
  image: string;
}[] = [
  {
    country: 'Россия',
    city: 'Сочи',
    image: `${CDN_URL}/assets/Card Travel.png`,
    chips: [
      {
        icon: TrainIcon,
        text: 'от 3 450 ₽',
      },
      {
        text: 'Кэшбэк 10%',
      },
    ],
  },
  {
    country: 'Россия',
    city: 'Санкт-Петербург',
    image: `${CDN_URL}/assets/Card Travel_1.png`,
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
    country: 'Россия',
    city: 'Тула',
    image: `${CDN_URL}/assets/Card Travel_6.png`,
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
];
