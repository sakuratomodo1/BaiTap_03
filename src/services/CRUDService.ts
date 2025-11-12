import bcrypt from 'bcryptjs';
import User, {IUser} from '../models/user';

const salt = bcrypt.genSaltSync(10);

export const hashUserPassword = (password: string): Promise<string> => {
    return new Promise(async (resolve, reject) => {
        try {
            let hashPassword = await bcrypt.hashSync(password, salt);
            resolve(hashPassword);
        } catch (e) {
            reject(e);
        }
    })
}

export const createNewUser = (data: any): Promise<string> => {
    return new Promise(async (resolve, reject) => {
        try {
            let hashPasswordFromBcrypt = await hashUserPassword(data.password);

            await User.create({
                email: data.email,
                password: hashPasswordFromBcrypt,
                firstName: data.firstName,
                lastName: data.lastName,
                address: data.address,
                phoneNumber: data.phoneNumber,
                gender: data.gender === '1' ? true : false,
                roleId: data.roleId
            });

            resolve('OK create a new user successfull');
        } catch (e) {
            reject(e);
        }
    });
}

export const getAllUser = (): Promise<IUser[]> => {
    return new Promise(async (resolve, reject) => {
        try {
            // 1. Chỉ cần xóa .lean() ở đây
            let users: IUser[] = await User.find({});
            resolve(users);
        } catch (e) {
            reject(e);
        }
    });
}

export const getUserInfoById = (userId: string): Promise<IUser | []> => {
    return new Promise(async (resolve, reject) => {
        try {
            let user: IUser | null = await User.findById(userId);

            if (user) {
                resolve(user);
            } else {
                resolve([]);
            }
        } catch (e) {
            reject(e);
        }
    });
}

export const updateUser = (data: any): Promise<IUser[]> => {
    return new Promise(async (resolve, reject) => {
        try {
            // Nên dùng findByIdAndUpdate(id, data, { new: true })
            await User.findByIdAndUpdate(data.id, {
                firstName: data.firstName,
                lastName: data.lastName,
                address: data.address,
            });

            let allUsers: IUser[] = await User.find({});
            resolve(allUsers);
        } catch (e) {
            reject(e);
        }
    });
}

export const deleteUserById = (userId: string): Promise<void> => {
    return new Promise(async (resolve, reject) => {
        try {
            await User.findByIdAndDelete(userId);
            resolve(); // Promise<void> không trả về gì
        } catch (e) {
            reject(e);
        }
    });
}
