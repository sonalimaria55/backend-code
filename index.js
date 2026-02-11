const express = require("express")
const app = express()
const port = 3000
const cors = require("cors")
const mongoose = require("mongoose")
const useRoute = require("./routes/userRoute.js")


app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))


mongoose.connect("mongodb+srv://sonali:sonali@cluster0.fo1x4ee.mongodb.net/student?appName=Cluster0")
   

    .then(() => {
        console.log("DB connected")
    })
    .catch(err => {
        console.log(err)
    })


app.use("/", useRoute)

app.listen(port, () => console.log("server is running on port", port))