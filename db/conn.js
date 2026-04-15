const mongoose = require('mongoose');

// const DBURL = "mongodb+srv://rishirajsinghrathore16_db_user:3hP0vdE28XiaZXaQ@cluster0.8okdu27.mongodb.net/EcommerceMernstack?appName=Cluster0"
const DBURL = process.env.DATABASE

mongoose.connect(DBURL)
    .then(() => { console.log("database connected successfully") })
    .catch((err) => { console.log("error in database connection", err.message) })

