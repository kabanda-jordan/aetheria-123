const prisma = require('./src/config/prisma');
const bcrypt = require('bcryptjs');

async function main() {
    // 1. Create Roles
    const adminRole = await prisma.role.upsert({
        where: { name: 'admin' },
        update: {},
        create: { name: 'admin' },
    });

    const managerRole = await prisma.role.upsert({
        where: { name: 'manager' },
        update: {},
        create: { name: 'manager' },
    });

    const viewerRole = await prisma.role.upsert({
        where: { name: 'viewer' },
        update: {},
        create: { name: 'viewer' },
    });

    // 2. Create Admin User
    const passwordHash = await bcrypt.hash('admin123', 10);
    await prisma.user.upsert({
        where: { email: 'admin@aetheria.com' },
        update: {},
        create: {
            name: 'System Admin',
            email: 'admin@aetheria.com',
            passwordHash,
            roleId: adminRole.id,
            emailVerified: true
        },
    });

    console.log('✅ Base roles and admin user seeded.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
