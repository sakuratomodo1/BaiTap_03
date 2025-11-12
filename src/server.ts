import dotenv from "dotenv";
import express, {Application} from "express";
import configViewEngine from "./config/viewEngine";
import {connectDB} from "./config/db";
import initWebRoutes from "./routes/web";
import {getAllUser} from "./services/CRUDService";

dotenv.config();

const app: Application = express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));

configViewEngine(app);
connectDB();
initWebRoutes(app);

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
    console.log(`✅ Server is running at http://localhost:${PORT}`);
});

