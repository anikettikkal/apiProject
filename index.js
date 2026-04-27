
const express = require("express");
const db = require("./Database/db")
const app = express();
app.use(express.json());

const PORT = 8000;

// get method
app.get('/api/users', (req, res) => {
    //res.send("Fetch Data From Database!");
    db.query("SELECT * from emp", function (error, results, fields) {
        if (error) throw error;
        res.send(results);
    });
})

//post
app.post('/api/users', (req, res) => {
    //console.log(req.body);
    db.query(`insert into emp(empno,ename,sal) values(${req.body.empno},'${req.body.ename}',${req.body.sal})`, function (error, results, fields) {
        if (error) throw error;
        res.send("User Created Successfully");
    });
})

//put
app.put('/api/users', (req, res) => {
    res.send("Updating User !");
})

//delete
app.delete('/api/users', (req, res) => {
    res.send("Delete Data of User !");
})

app.listen(PORT, () => {
    console.log(`App run on port ${PORT}`);
});