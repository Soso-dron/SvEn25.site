// Новые постройки добавляй в начало списка. На главной видны первые две.
// Замени примерный размер и убери example: true у готовой записи.
// Для нескольких строителей укажи builders: ['SvEn25', 'Alex', 'Max'],
const projects = [
  {
    id: 'castle', title: 'Японский замок', category: 'Архитектура',
    builders: ['SvEn25'],
    url: 'Japanese_Castle.html', folder: 'photos/Japanes_castle/',
    description: 'Замок на холме с бирюзовыми крышами и длинной лестницей. Пройди от главного входа до спальни на пятом этаже.',
    example: true, version: '26.3', size: '64 × 80 блоков',
    photos: [
      ['Japanse_castle.png', 'Общий вид замка'],
      ['In_1.png', 'Первый этаж · Вид от входа'],
      ['In_2.png', 'Первый этаж · Вид от лестницы'],
      ['In_3.png', 'Второй этаж'],
      ['In_4.png', 'Третий этаж'],
      ['In_5.png', 'Пятый этаж · Вход в спальню'],
      ['In_6.png', 'Спальня']
    ]
  },
  {
    id: 'hand', title: 'Каменная рука', category: 'Порталы',
    builders: ['SvEn25'],
    url: 'Hand_portal.html', folder: 'photos/Hand_portal/',
    description: 'Гигантская каменная ладонь скрывает портал в Нижний мир. Посмотри, как выглядит проход снаружи и изнутри.',
    example: true, version: '26.3', size: '32 × 40 блоков',
    photos: [
      ['Hand_Portal_fronted.png', 'Вид спереди'],
      ['hand_portal_Backend.png', 'Вид сзади'],
      ['Hand_portal_in_portal.png', 'Вид изнутри']
    ]
  }
];
