// Prisma client singleton with optional database support
let PrismaClient: any = null;
let prisma: any = null;

try {
    // Try to import and initialize Prisma
    const { PrismaClient: PC } = require('@prisma/client');
    PrismaClient = PC;

    const globalForPrisma = globalThis as unknown as {
        prisma: any | undefined;
    };

    prisma = globalForPrisma.prisma ?? new PrismaClient();

    if (process.env.NODE_ENV !== 'production') {
        globalForPrisma.prisma = prisma;
    }
} catch (error) {
    console.log('⚠️ Prisma not available - running in demo mode without database');
    // Create a mock prisma object that returns empty results
    prisma = {
        sectionBlueprint: {
            findMany: async () => [],
            findUnique: async () => null,
        },
        project: {
            create: async () => ({ id: 'demo-' + Date.now() }),
            findUnique: async () => null,
            update: async () => null,
            delete: async () => null,
        },
        user: {
            findUnique: async () => null,
        },
    };
}

export { prisma };
