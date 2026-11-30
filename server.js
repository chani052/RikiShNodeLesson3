import dbConnect from "./dal/mongoConnect.js";
import express from "express";
import cors from "cors";
import router from "./routes/router.js";
await dbConnect();

const port = process.env.PORT || 3000;

const app = express();
app.use(express.json());
app.use(cors());
app.use('/router', router);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

