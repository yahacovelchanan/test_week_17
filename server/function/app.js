import express from "express";
import allRouter from './routes/routes.js'


const app = express();
const port = 3006;

app.use(express.json());


app.use("/",allRouter)



app.listen(port, () => {
    console.log(`server runing on http://localhost:${port}`);
})