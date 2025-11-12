// src/routes/web.ts

import express, { Application, Router } from "express";

// 1. Import các hàm cụ thể từ homeController (vì nó đã là file .ts)
import {
    getHomePage,
    getAboutPage,
    getCRUD,
    postCRUD,
    getFindAllCrud,
    getEditCRUD,
    putCRUD,
    deleteCRUD
} from "../controllers/homeController";

const router: Router = express.Router();

// 2. Thêm kiểu 'Application' cho tham số 'app'
const initWebRoutes = (app: Application) => {

    // 3. Gán các hàm đã import vào route
    router.get('/', getHomePage);
    router.get('/about', getAboutPage);
    router.get('/crud', getCRUD);
    router.post('/post-crud', postCRUD);
    router.get('/get-crud', getFindAllCrud);
    router.get('/edit-crud', getEditCRUD);
    router.post('/put-crud', putCRUD);
    router.get('/delete-crud', deleteCRUD);

    return app.use("/", router);
}

// 4. Dùng 'export default'
export default initWebRoutes;