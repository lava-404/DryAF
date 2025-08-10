const express = require('express')
const authRoute = require('./routes/authRoute')
const cors = require('cors');
const app = express();
const generatePlanRoute = require("./routes/generatePlanRoute")
const planRoute = require("./routes/planRoute")
const mailRoute = require("./routes/mailRoute")

const mongoose = require('mongoose')
require('dotenv').config();
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }))


mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection failed:', err));

app.use(cors());


app.get('/', (req, res) => {
  res.send("home")
})

app.use('/auth', authRoute)

app.use('/generate-plan', generatePlanRoute)

app.use('/plan', planRoute )

app.use('/send-reminder', mailRoute)

app.listen(5667, () => {
  console.log("Server listening on port 5667")
})