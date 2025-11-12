import mongoose, {Document, Schema, Model} from 'mongoose';

export interface IUser extends Document {
    email: string;
    password?: string;
    firstName: string;
    lastName: string;
    address?: string;
    phoneNumber?: string;
    gender?: boolean;
    image?: string;
    roleId?: string;
    positionId?: string;
}

const userSchema: Schema = new mongoose.Schema(
    {
        email: {
            type: String,
            required: true,
            unique: true
        },
        password: {
            type: String,
            required: true,
            select: false
        },
        firstName: {
            type: String,
            required: true
        },
        lastName: {
            type: String,
            required: true
        },
        address: {type: String},
        phoneNumber: {type: String},
        gender: {type: Boolean},
        image: {type: String},
        roleId: {type: String},
        positionId: {type: String}
    },
    {
        timestamps: true
    }
);

const User: Model<IUser> = mongoose.model<IUser>('User', userSchema);

export default User;