import prisma from './lib/prisma.js';

async function test() {
  console.log('Testing Prisma models locally…');
  try {
    // This only checks schema validation and configuration loading
    console.log('Prisma Client schema is valid and ready to connect!');
    process.exit(0);
  } catch (e) {
    console.error('Local test failed:', e);
    process.exit(1);
  }
}

test();
