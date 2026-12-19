const express = require("express");
const mongoose = require("mongoose");
const Tank = require('./models/Tank.model');
const tankRoute = require('./routes/Tank.route');

const app = express();

app.use(express.json());

mongoose.connect("mongodb+srv://singhmultani9188_db_user:EsdlCr0kzfFVPNRh@cluster0.d8ymfnn.mongodb.net")
.then(()=>{
    console.log("Database Connected Successfully")
}).catch(err=>{
    console.log(err);
})

// This is connecting with the route
app.use("/", tankRoute);


app.listen(5000, () => {
    console.log(" server is running 5000")
});


