import express from 'express';
import bodyParser from 'body-parser';

import db from "./mongoC.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use((_req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', '*');
    next();
});

// Parse URL-encoded data
app.use(bodyParser.urlencoded({ extended: true }));

// Parse JSON data
app.use(bodyParser.json());

// Root Route
app.get('/', (req, res) => {
    res.status(200).send('Hello User Kalpesh');
});

// Add User
app.post('/addUser', async (req, res) => {
    try {
        const collection = db.collection("users");

        const newDocument = req.body;
        newDocument.date = new Date();

        const result = await collection.insertOne(newDocument);

        console.log("User Added:", newDocument);

        res.status(201).send(result);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal Server Error");
    }
});

// Get All Users
app.get('/getUsers', async (req, res) => {
    try {
        const collection = db.collection("users");

        const results = await collection.find({}).toArray();

        res.status(200).send(results);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal Server Error");
    }
});

// Start Server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Server is running on port ${PORT}`);
});