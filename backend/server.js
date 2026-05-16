const express = require("express");

const cors = require("cors");

const app = express();

app.use(cors());

app.use(express.json());

let products = [];

app.get("/products", (req, res) => {

    res.json(products);

});

app.post("/products", (req, res) => {

    products.push(req.body);

    res.json({

        message: "Product Added"

    });

});

app.listen(5000, () => {

    console.log("Server Started On Port 5000");

});