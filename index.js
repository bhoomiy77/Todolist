const express = require('express');
const cors = require('cors'); 
const app = express();

app.use(cors());
app.use(express.json());

const todoroute = require('./Routes/Todo/Todoroute');
app.use('/', todoroute);

const port = 5002;

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
