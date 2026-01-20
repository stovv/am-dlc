import { CDN_URL } from '../constants';

export type OrderStatus = 'active' | 'past' | 'cancelled';

export type OrderType = 'avia' | 'rail' | 'hotel' | 'bus' | 'tour';

export interface Order {
  id: string;
  status: OrderStatus;
  type: OrderType;
  title: string;
  description: string;
  price: string;
  cashback: string;
  cashbackCancelled?: boolean;
  icon: string;
  date: Date;
}

export const ordersData: Order[] = [
  // Активные заказы (январь-февраль 2026)
  {
    id: '1',
    status: 'active',
    type: 'avia',
    title: 'Москва → Сочи',
    description: 'Авиа • 25 янв в 08:30',
    price: '15 500,00 Р',
    cashback: '+775 Р',
    icon: `${CDN_URL}/assets/avia-icon.png`,
    date: new Date('2026-01-25'),
  },
  {
    id: '2',
    status: 'active',
    type: 'hotel',
    title: 'Azimut Hotel Sochi',
    description: 'Отели • 25 янв 2026 – 30 янв 2026, Сочи',
    price: '22 000,00 Р',
    cashback: '+1 100 Р',
    icon: `${CDN_URL}/assets/hotel-icon.png`,
    date: new Date('2026-01-25'),
  },
  {
    id: '3',
    status: 'active',
    type: 'rail',
    title: 'Москва → Казань',
    description: 'Ж/Д • 5 фев в 14:20',
    price: '4 200,00 Р',
    cashback: '+210 Р',
    icon: `${CDN_URL}/assets/rail-icon.png`,
    date: new Date('2026-02-05'),
  },
  {
    id: '4',
    status: 'active',
    type: 'tour',
    title: 'Тур по Золотому кольцу',
    description: 'Туры • 15 фев 2026 – 20 фев 2026, Россия',
    price: '28 000,00 Р',
    cashback: '+1 400 Р',
    icon: `${CDN_URL}/assets/tour-icon.png`,
    date: new Date('2026-02-15'),
  },

  // Прошедшие заказы (декабрь 2025 - январь 2026)
  {
    id: '5',
    status: 'past',
    type: 'avia',
    title: 'Санкт-Петербург → Москва',
    description: 'Авиа • 19 дек в 12:00',
    price: '18 000,00 Р',
    cashback: '+900 Р',
    icon: `${CDN_URL}/assets/avia-icon.png`,
    date: new Date('2025-12-19'),
  },
  {
    id: '6',
    status: 'past',
    type: 'rail',
    title: 'Москва → Санкт-Петербург',
    description: 'Ж/Д • 22 дек в 18:00',
    price: '6 000,00 Р',
    cashback: '+500 Р',
    icon: `${CDN_URL}/assets/rail-icon.png`,
    date: new Date('2025-12-22'),
  },
  {
    id: '7',
    status: 'past',
    type: 'hotel',
    title: 'Grand Hotel Anapa',
    description: 'Отели • 30 дек 2025 – 3 янв 2026, Анапа',
    price: '18 000,00 Р',
    cashback: '+900 Р',
    icon: `${CDN_URL}/assets/hotel-icon.png`,
    date: new Date('2025-12-30'),
  },
  {
    id: '8',
    status: 'past',
    type: 'bus',
    title: 'Санкт-Петербург ⇆ Москва',
    description: 'Автобус • 10 янв в 09:00',
    price: '2 500,00 Р',
    cashback: '+125 Р',
    icon: `${CDN_URL}/assets/avia-icon.png`, // заглушка
    date: new Date('2026-01-10'),
  },
  {
    id: '9',
    status: 'past',
    type: 'tour',
    title: 'Тур',
    description: 'Туры • 5 янв 2026 – 14 янв 2026, Кавказ',
    price: '12 000,00 Р',
    cashback: '+150 Р',
    icon: `${CDN_URL}/assets/tour-icon.png`,
    date: new Date('2026-01-05'),
  },

  // Отмененные заказы (ноябрь-декабрь 2025)
  {
    id: '10',
    status: 'cancelled',
    type: 'avia',
    title: 'Москва → Владивосток',
    description: 'Авиа • 15 ноя в 06:00',
    price: '32 000,00 Р',
    cashback: '+1 600',
    cashbackCancelled: true,
    icon: `${CDN_URL}/assets/avia-icon.png`,
    date: new Date('2025-11-15'),
  },
  {
    id: '11',
    status: 'cancelled',
    type: 'hotel',
    title: 'Hilton Moscow',
    description: 'Отели • 20 ноя 2025 – 25 ноя 2025, Москва',
    price: '25 000,00 Р',
    cashback: '+1 250',
    cashbackCancelled: true,
    icon: `${CDN_URL}/assets/hotel-icon.png`,
    date: new Date('2025-11-20'),
  },
  {
    id: '12',
    status: 'cancelled',
    type: 'rail',
    title: 'Казань → Екатеринбург',
    description: 'Ж/Д • 1 дек в 16:30',
    price: '8 500,00 Р',
    cashback: '+425',
    cashbackCancelled: true,
    icon: `${CDN_URL}/assets/rail-icon.png`,
    date: new Date('2025-12-01'),
  },
  {
    id: '13',
    status: 'cancelled',
    type: 'tour',
    title: 'Новогодний тур в Карелию',
    description: 'Туры • 28 дек 2025 – 5 янв 2026, Карелия',
    price: '45 000,00 Р',
    cashback: '+2 250',
    cashbackCancelled: true,
    icon: `${CDN_URL}/assets/tour-icon.png`,
    date: new Date('2025-12-28'),
  },
  {
    id: '14',
    status: 'cancelled',
    type: 'avia',
    title: 'Москва → Владивосток',
    description: 'Авиа • 15 ноя в 06:00',
    price: '32 000,00 Р',
    cashback: '+1 600',
    cashbackCancelled: true,
    icon: `${CDN_URL}/assets/avia-icon.png`,
    date: new Date('2025-11-15'),
  },
  {
    id: '15',
    status: 'cancelled',
    type: 'hotel',
    title: 'Hilton Moscow',
    description: 'Отели • 20 ноя 2025 – 25 ноя 2025, Москва',
    price: '25 000,00 Р',
    cashback: '+1 250',
    cashbackCancelled: true,
    icon: `${CDN_URL}/assets/hotel-icon.png`,
    date: new Date('2025-11-20'),
  },
  {
    id: '16',
    status: 'cancelled',
    type: 'rail',
    title: 'Казань → Екатеринбург',
    description: 'Ж/Д • 1 дек в 16:30',
    price: '8 500,00 Р',
    cashback: '+425',
    cashbackCancelled: true,
    icon: `${CDN_URL}/assets/rail-icon.png`,
    date: new Date('2025-12-01'),
  },
  {
    id: '17',
    status: 'cancelled',
    type: 'tour',
    title: 'Новогодний тур в Карелию',
    description: 'Туры • 28 дек 2025 – 5 янв 2026, Карелия',
    price: '45 000,00 Р',
    cashback: '+2 250',
    cashbackCancelled: true,
    icon: `${CDN_URL}/assets/tour-icon.png`,
    date: new Date('2025-12-28'),
  },
  {
    id: '18',
    status: 'cancelled',
    type: 'avia',
    title: 'Москва → Владивосток',
    description: 'Авиа • 15 ноя в 06:00',
    price: '32 000,00 Р',
    cashback: '+1 600',
    cashbackCancelled: true,
    icon: `${CDN_URL}/assets/avia-icon.png`,
    date: new Date('2025-11-15'),
  },
  {
    id: '19',
    status: 'cancelled',
    type: 'hotel',
    title: 'Hilton Moscow',
    description: 'Отели • 20 ноя 2025 – 25 ноя 2025, Москва',
    price: '25 000,00 Р',
    cashback: '+1 250',
    cashbackCancelled: true,
    icon: `${CDN_URL}/assets/hotel-icon.png`,
    date: new Date('2025-11-20'),
  },
  {
    id: '20',
    status: 'cancelled',
    type: 'rail',
    title: 'Казань → Екатеринбург',
    description: 'Ж/Д • 1 дек в 16:30',
    price: '8 500,00 Р',
    cashback: '+425',
    cashbackCancelled: true,
    icon: `${CDN_URL}/assets/rail-icon.png`,
    date: new Date('2025-12-01'),
  },
  {
    id: '21',
    status: 'cancelled',
    type: 'tour',
    title: 'Новогодний тур в Карелию',
    description: 'Туры • 28 дек 2025 – 5 янв 2026, Карелия',
    price: '45 000,00 Р',
    cashback: '+2 250',
    cashbackCancelled: true,
    icon: `${CDN_URL}/assets/tour-icon.png`,
    date: new Date('2025-12-28'),
  },
];

// Функция для группировки заказов по месяцам
export const groupOrdersByMonth = (orders: Order[]) => {
  const grouped: { [key: string]: Order[] } = {};

  orders.forEach((order) => {
    const date = order.date;
    const year = date.getFullYear();
    const month = date.getMonth();

    const monthNames = [
      'Январь',
      'Февраль',
      'Март',
      'Апрель',
      'Май',
      'Июнь',
      'Июль',
      'Август',
      'Сентябрь',
      'Октябрь',
      'Ноябрь',
      'Декабрь',
    ];

    const monthKey = year === 2026 ? `${monthNames[month]}, ${year}` : monthNames[month];

    if (!grouped[monthKey]) {
      grouped[monthKey] = [];
    }

    grouped[monthKey].push(order);
  });

  return Object.entries(grouped)
    .map(([month, orders]) => ({
      month,
      orders: orders.sort((a, b) => b.date.getTime() - a.date.getTime()),
    }))
    .sort((a, b) => {
      // Сортируем по дате первого заказа в группе
      return b.orders[0].date.getTime() - a.orders[0].date.getTime();
    });
};
