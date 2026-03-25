cd backend
npm install

MONGODB_URI=mongodb://localhost:27017/fullstackapp
JWT_SECRET=your_jwt_secret_key_here
PORT=5000

cd frontend
npm install

mongod

cd backend
npm run dev

cd frontend
npm start
