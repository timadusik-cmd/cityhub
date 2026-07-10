import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.news.create({
    data: {
      title: 'CityHub запускает бета-тестирование!',
      content: 'Мы рады сообщить о запуске нашей новой платформы, которая объединит весь город в одном месте. Следите за обновлениями!',
      imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085',
    }
  });

  await prisma.news.create({
    data: {
      title: 'Новая кофейня открылась в центре',
      content: 'Уютное место для встреч с друзьями и работы. Лучшие бариста города уже ждут вас.',
      imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93',
    }
  });

  await prisma.event.create({
    data: {
      title: 'Городской IT Форум 2026',
      description: 'Главное событие года для всех айтишников региона. Спикеры из топ-компаний.',
      date: new Date('2026-08-15T10:00:00Z'),
      location: 'Дворец Спорта',
      imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87',
    }
  });

  await prisma.event.create({
    data: {
      title: 'Фестиваль уличной еды',
      description: 'Более 50 участников представят свои лучшие блюда. Приходите голодными!',
      date: new Date('2026-07-20T12:00:00Z'),
      location: 'Центральный Парк',
      imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1',
    }
  });

  await prisma.banner.create({
    data: {
      imageUrl: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b',
      link: '/category/tech',
      status: 'ACTIVE'
    }
  });

  await prisma.banner.create({
    data: {
      imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5',
      link: '/category/food',
      status: 'ACTIVE'
    }
  });

  console.log('Seed completed for News, Events, and Banners!');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
