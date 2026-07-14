import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // 1. Seed Menu Items
  const menuItems = [
    {
      title: 'River-Catch Tiger Prawns Balchão',
      description: 'Fresh giant prawns sourced from Terekhol River, cooked in a spicy, tangy red chili and coconut vinegar paste. A Goan classic.',
      price: 680,
      calories: 320,
      allergens: ['Shellfish', 'Vinegar'],
      category: 'seafood',
      isPopular: true,
      isChefSpecial: true,
      image: 'https://images.unsplash.com/photo-1559742811-822873691df8?w=800&auto=format&fit=crop&q=80'
    },
    {
      title: 'Traditional Pomfret Recheado',
      description: 'Whole silver pomfret stuffed with a fiery, tangy Goan spice paste made of red chilies, garlic, and vinegar, pan-fried to perfection.',
      price: 750,
      calories: 380,
      allergens: ['Fish'],
      category: 'goan',
      isPopular: true,
      isChefSpecial: false,
      image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=800&auto=format&fit=crop&q=80'
    },
    {
      title: 'Woodfired Wild Mushroom Xacuti',
      description: 'Goan jungle mushrooms simmered in a rich, roasted coconut gravy flavored with 18 hand-ground spices.',
      price: 460,
      calories: 280,
      allergens: ['Coconut'],
      category: 'vegetarian',
      isPopular: true,
      isChefSpecial: false,
      image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=800&auto=format&fit=crop&q=80'
    },
    {
      title: 'Woodfired Bebinca with Vanilla Pod Gelato',
      description: 'Traditional 7-layered Goan coconut cake sweetened with palm jaggery, baked fresh daily, served warm with vanilla pod gelato.',
      price: 380,
      calories: 420,
      allergens: ['Dairy', 'Gluten', 'Egg'],
      category: 'desserts',
      isPopular: true,
      isChefSpecial: true,
      image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&auto=format&fit=crop&q=80'
    }
  ];

  for (const item of menuItems) {
    await prisma.menuItem.create({
      data: item
    });
  }

  // 2. Seed Admin User
  await prisma.user.create({
    data: {
      name: 'Chef Rohan',
      email: 'rohan.chef@canopydeck.com',
      role: 'ADMIN',
      points: 0,
      tier: 'PLATINUM'
    }
  });

  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
