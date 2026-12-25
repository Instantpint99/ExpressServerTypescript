import express from 'express';

const app = express();

const port : number = 3001;

app.get('/' , (req,res) => {
    res.send("connectend!");
});

app.listen(port , () => {
    console.log("The server is up and running on port no ", port);
    console.log("To exit press ctrl + c");
})

