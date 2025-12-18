import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Créer un événement
  const event = await prisma.event.create({
    data: {
      name: 'Secret Santa AGL 2024',
      description: 'Échange de cadeaux de fin d\'année',
      giftDate: new Date('2024-12-25'),
      allowedDomains: ['aglgroup.com'],
      drawCompleted: false,
    },
  });

  console.log('✅ Event created:', event.name);

  // Créer des participants
  const participants = await Promise.all([
    prisma.participant.create({
      data: {
        eventId: event.id,
        name: 'Michelle NGAMI',
        email: 'ext.michelle.ngami@aglgroup.com',
        role: 'ADMIN',
        magicToken: 'test-token-michelle-' + Date.now(),
        tokenExpiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 jours
      },
    }),
    prisma.participant.create({
      data: {
        eventId: event.id,
        name: 'Jean Dupont',
        email: 'jean.dupont@aglgroup.com',
        role: 'PARTICIPANT',
        magicToken: 'test-token-jean-' + Date.now(),
        tokenExpiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      },
    }),
    prisma.participant.create({
      data: {
        eventId: event.id,
        name: 'Marie Martin',
        email: 'marie.martin@aglgroup.com',
        role: 'PARTICIPANT',
        magicToken: 'test-token-marie-' + Date.now(),
        tokenExpiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      },
    }),
  ]);

  console.log('✅ Created participants:');
  participants.forEach(p => console.log(`   - ${p.name} (${p.email})`));

  console.log('\n🎉 Seeding completed!');
  console.log('\n📧 Vous pouvez maintenant tester avec ces emails:');
  console.log('   - ext.michelle.ngami@aglgroup.com (ADMIN)');
  console.log('   - jean.dupont@aglgroup.com');
  console.log('   - marie.martin@aglgroup.com');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
