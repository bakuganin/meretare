/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, RestaurantTable } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: 'Черный чесночный хлеб с малосольным сигом',
    description: 'Традиционный эстонский ржаной хлеб с кремом из ферментированного чеснока, ломтиками нежного сига и пряными травами.',
    price: '11.00 €',
    category: 'starters',
    isLocalAsset: true,
  },
  {
    id: 2,
    name: 'Тартар из балтийского лосося со свежим хреном',
    description: 'Нарезанное филе дикого лосося с маринованным луком-шалот, укропным маслом, каперсами и муссом из домашнего хрена.',
    price: '14.00 €',
    category: 'starters'
  },
  {
    id: 3,
    name: 'Похлебка из местных морепродуктов и балтийской рыбы',
    description: 'Ароматный томатно-сливочный бульон с судаком, окунем, балтийской камбалой, мидиями и свежей зеленью из местных теплиц.',
    price: '12.50 €',
    category: 'starters'
  },
  {
    id: 4,
    name: 'Запечённый на гриле балтийский судак',
    description: 'Подается с картофельным пюре со свежим укропом, кремом из дикой черемши, запеченной спаржей и сливочно-лимонным соусом.',
    price: '22.00 €',
    category: 'mains',
    isLocalAsset: true,
  },
  {
    id: 5,
    name: 'Филе камбалы из Нарвского залива с лисичками',
    description: 'Обжаренное до хрустящей корочки филе камбалы с соусом из лесных лисичек, запеченным молодым картофелем и брусничной пастой.',
    price: '19.50 €',
    category: 'mains'
  },
  {
    id: 6,
    name: 'Медленно томленое филе оленины с можжевеловым соусом',
    description: 'Подается с муссом из пастернака, маринованной свеклой, сублимированной клюквой и соусом на основе ягод лесного можжевельника.',
    price: '26.00 €',
    category: 'mains'
  },
  {
    id: 7,
    name: 'Эстонский бруснично-ржаной десерт',
    description: 'Слои карамелизированного ржаного хлеба с брусничным муссом, взбитыми деревенскими сливками и свежими таежными ягодами.',
    price: '8.00 €',
    category: 'desserts'
  },
  {
    id: 8,
    name: 'Павлова с дикой облепихой Narva-Jõesuu',
    description: 'Хрустящее безе со сливочным кремом, начинкой из местной терпкой облепихи и веточками мяты.',
    price: '9.00 €',
    category: 'desserts',
    isLocalAsset: true,
  }
];

export const INITIAL_TABLES: RestaurantTable[] = [
  // Fireplace area (Left side of the image, close to the fire)
  {
    id: 1,
    name: 'Стол 1 (Каминный)',
    capacity: 2,
    status: 'available',
    x: 18,
    y: 65,
    area: 'fireplace',
    areaDescription: 'Уютный столик прямо у теплого камина',
  },
  {
    id: 2,
    name: 'Стол 2 (Каминная ложа)',
    capacity: 4,
    status: 'available',
    x: 12,
    y: 80,
    area: 'fireplace',
    areaDescription: 'Семейный стол рядом с камином на первом плане',
  },
  {
    id: 3,
    name: 'Стол 3 (Каминный)',
    capacity: 4,
    status: 'reserved',
    x: 24,
    y: 48,
    area: 'fireplace',
    areaDescription: 'Атмосферный стол для теплой компании',
  },

  // Center area (Active interior, warm chandelier)
  {
    id: 4,
    name: 'Стол 4 (Центральный)',
    capacity: 4,
    status: 'available',
    x: 42,
    y: 50,
    area: 'center',
    areaDescription: 'Столик в центре уютного зала',
  },
  {
    id: 5,
    name: 'Стол 5 (Зал)',
    capacity: 2,
    status: 'available',
    x: 55,
    y: 82,
    area: 'center',
    areaDescription: 'Уютный столик в центре на первом плане',
  },

  // Window area (Right side, overlooking the beach sunset)
  {
    id: 6,
    name: 'Стол 6 (Панорамный)',
    capacity: 2,
    status: 'available',
    x: 62,
    y: 54,
    area: 'window',
    areaDescription: 'Вид на закат над Нарвским заливом',
  },
  {
    id: 7,
    name: 'Стол 7 (Панорамный)',
    capacity: 4,
    status: 'available',
    x: 77,
    y: 65,
    area: 'window',
    areaDescription: 'Прямо у панорамного окна лицом к пляжу и морю',
  },
  {
    id: 8,
    name: 'Стол 8 (Золотой Закат)',
    capacity: 2,
    status: 'available',
    x: 90,
    y: 54,
    area: 'window',
    areaDescription: 'Премиум столик с лучшим романтическим видом на закат',
  },
];

export const AVAILABLE_DATES = [
  'Сегодня, 27 мая',
  'Завтра, 28 мая',
  'Пятница, 29 мая',
  'Суббота, 30 мая',
  'Воскресенье, 31 мая',
  'Понедельник, 1 июня',
];

export const AVAILABLE_TIMES = [
  '12:00', '13:30', '15:00', '16:30', '18:00', '19:30', '20:30', '21:30'
];
