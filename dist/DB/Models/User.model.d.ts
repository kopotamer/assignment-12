import { Schema, Types } from "mongoose";
export declare enum GenderEnum {
    Male = "MALE",
    Female = "FEMALE"
}
export declare enum RoleEnum {
    USER = "USER",
    ADMIN = "ADMIN"
}
export interface IUser {
    _id: Types.ObjectId;
    firstName: string;
    lastName: string;
    email: string;
    confirmEmailOTP?: string;
    confirmAT?: Date;
    password: string;
    resetpasswordOTP?: string;
    changeCredintialsTime?: string;
    phone?: string;
    address?: string;
    gender: GenderEnum;
    role: RoleEnum;
    CreatedAt: Date;
    UpdatedAt?: Date;
}
export declare const userSchema: Schema<IUser, import("mongoose").Model<IUser, any, any, any, import("mongoose").Document<unknown, any, IUser, any, {}> & IUser & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, IUser, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<IUser>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<IUser> & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}>;
export declare const UserModel: import("mongoose").Model<any, {}, {}, {}, any, any> | import("mongoose").Model<IUser, {}, {}, {}, import("mongoose").Document<unknown, {}, IUser, {}, {}> & IUser & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=User.model.d.ts.map