require('dotenv').config();
const express = require('express');
const app = express();
const cors = require('cors')

require('./db/conn')
const port = 4009;

app.use(cors());
app.use(express.json());

const adminAuthroutes = require("./routes/admin/adminAuthRoutes");
app.use("/adminauth/api", adminAuthroutes);



app.get('/', (req, res) => {
    res.status(200).json("Server chal raha hai` 🚀");
});

app.listen(port, () => {
    console.log(`Server start at http://localhost:${port}`);
    console.log("backend running confirmed")
});