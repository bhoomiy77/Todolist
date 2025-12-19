const connection = require('../../Model/Dbconnect')


const gettodo = (req, res) => {
    let query = 'SELECT * FROM todos';

    connection.query(query, function(error, result){
        if (error){
            console.log("Error...", error.sqlMessage);
        }
        else{
            res.send(result);
        }
    })
}

const posttodo = (req, res) =>{
    const data = req.body;
    const query = "INSERT INTO todos SET ?";

    connection.query(query, data, function(error, result){
        if (error){
            console.log("Error", error.sqlMessage);
        }
        else{
            res.send(result)
        }
    })
}

const deletetodo = (req, res) => {
    const data = req.params.todo_id
    const query = 'DELETE FROM todos WHERE todo_id = ?'

    connection.query(query, data, function(error, result){
        if (error){
            console.log("Error...", error.sqlMessage);
        }
        else{
            res.send(result);
        }
    })
}


const patchtodo = (req, res) => {
    const data = [req.body.status, req.params.todo_id]
    const query = "UPDATE todos SET status = ? WHERE todo_id = ? "

    connection.query(query, data, function(error, result){
        if (error){
            console.log("Error...", error.sqlMessage);
        }
        else{
            res.send(result);
        }
    })
}

const puttodo = (req, res) => {

    const data = [req.body.title, req.body.description, req.body.priority, req.body.status, req.body.category, req.body.due_date, req.params.todo_id];

    let query = ` UPDATE todos  SET title = ?, description = ?, priority = ?,  status = ?, category = ?, due_date = ?  WHERE todo_id = ?  `;

    connection.query(query, data, function(error, result){
        if (error){
            console.log("Error...", error.sqlMessage);
        }
        else{
            res.send(result);
        }
    })
}


module.exports = {  gettodo,  posttodo,  patchtodo, deletetodo, puttodo}
