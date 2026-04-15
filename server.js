const express = require('express')
const dotenv = require('dotenv');
const connectDB = require('./src/config/db');
dotenv.config();  //reads dotenv file
const app = express();


//built in middleware
app.use(express.json());
app.use(express.urlencoded({extended:true}))
connectDB()
app.get('/', (req, res) => {
    res.json({message: 'Product API is running!'});
});

//------------Start Server--------------
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
