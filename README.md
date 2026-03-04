git clone https://github.com/TON_USER/TON_REPO.git
cd TON_REPO
npm install
npx prisma generate
npx prisma migrate dev
npm run seed
npm run dev
