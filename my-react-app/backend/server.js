import express from 'express';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Backend Server is Running!');
});
app.post('/products', (req, res) => {
    const product = req.body;

    res.status(201).json({
        message: 'Product added successfully!',
        data: product
    });
});app.get('/products', (req, res) => {
    res.json([
        {
            id: 1,
            name: 'Floor Tiles',
            price: 500
        },
        {
            id: 2,
            name: 'Wall Tiles',
            price: 700
        }
    ]);
});

app.listen(5000, () => {
    console.log('Server running on port 5000');
});