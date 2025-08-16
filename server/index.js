import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());

app.get('/api/message', (req, res) => {
  res.json({ message: 'This is my first Next.js project.' });
});

app.listen(4000, () => console.log('Server running on http://localhost:4000'));