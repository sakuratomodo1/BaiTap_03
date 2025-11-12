import {Request, Response} from 'express';
import * as CRUDService from '../services/CRUDService';

export const getHomePage = async (req: Request, res: Response) => {
    return res.send("Bùi Đức Lộc - 22110177");
}

export const getAboutPage = (req: Request, res: Response) => {
    return res.render('test/about.ejs');
}

export const getCRUD = (req: Request, res: Response) => {
    return res.render('crud.ejs');
}

export const postCRUD = async (req: Request, res: Response) => {
    let message = await CRUDService.createNewUser(req.body);
    console.log(message);
    return res.send('Post crud to server');
}

export const getFindAllCrud = async (req: Request, res: Response) => {
    let data = await CRUDService.getAllUser();
    return res.render('users/findAllUser.ejs', {
        datalist: data
    });
}

export const getEditCRUD = async (req: Request, res: Response) => {
    let userId = req.query.id as string;

    if (userId) {
        let userData = await CRUDService.getUserInfoById(userId);
        return res.render('users/editUser.ejs', {
            data: userData
        });
    } else {
        return res.send('Không lấy được id');
    }
}

export const putCRUD = async (req: Request, res: Response) => {
    let data = req.body; // Tương tự, 'data' nên có 1 interface
    let data1 = await CRUDService.updateUser(data);
    return res.render('users/findAllUser.ejs', {
        datalist: data1
    });
}

export const deleteCRUD = async (req: Request, res: Response) => {
    let id = req.query.id as string;
    if (id) {
        await CRUDService.deleteUserById(id);
        return res.send('Deleted...!!!!!!!!!!!!');
    } else {
        return res.send('Not find user');
    }
}