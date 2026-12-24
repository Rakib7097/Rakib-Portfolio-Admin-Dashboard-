// Usage: npm run hash-password -- "your-strong-password"
// Paste the output into ADMIN_PASSWORD_HASH (local .env + Vercel env vars).
import bcrypt from 'bcryptjs';

const password = process.argv[2];
if (!password || password.length < 8) {
  console.error('Usage: npm run hash-password -- "your-strong-password" (min. 8 characters)');
  process.exit(1);
}
console.log(await bcrypt.hash(password, 12));
