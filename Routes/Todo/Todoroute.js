const express = require('express');
const todorouter = express.Router();

const {gettodo ,posttodo ,patchtodo ,deletetodo ,puttodo} = require('../../Controller/Todo/Todolist');


todorouter.get('/get', gettodo);
todorouter.post('/post', posttodo);
todorouter.patch('/patch/:todo_id', patchtodo);
todorouter.put('/put/:todo_id', puttodo);
todorouter.delete('/delete/:todo_id', deletetodo);

module.exports = todorouter;