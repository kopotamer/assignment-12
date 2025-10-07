import { models } from "mongoose";
import {model,Schema,Types} from "mongoose";


export enum GenderEnum{
    Male="MALE",
    Female="FEMALE"
}
export enum RoleEnum{
    USER="USER",
    ADMIN="ADMIN"
}
export interface IUser {
    _id:Types.ObjectId;
    firstName:string;
    lastName:string;

    email:string;
    confirmEmailOTP?:string;
    confirmAT?:Date;

    password:string;
    resetpasswordOTP?:string;
    changeCredintialsTime?:string;

    phone?:string;
    address?:string;

    gender:GenderEnum;
    role:RoleEnum;
    
    CreatedAt:Date;
    UpdatedAt?:Date;
}

export const userSchema = new Schema<IUser>(
    {
        firstName:{
            type:String,
            required:true,
            minLength:3,
            maxLength:25
        },
        lastName:{
            type:String,
            required:true,
            minLength:3,
            maxLength:25
        },
        email:{
            type:String,
            required:true,
            unique:true
        },
        confirmEmailOTP:String,
        confirmAT:Date,

        password:{
            type:String,
            required:true,
        },
        resetpasswordOTP:String,
        changeCredintialsTime:String,
        phone:String,
        address:String,
        gender:{
            type:String,
            enum:Object.values(GenderEnum),
            default:GenderEnum.Male
        },
        role:{
            type:String,
            enum:Object.values(RoleEnum),
            default:RoleEnum.USER,
        }
},
    { timestamps:true , toJSON:{virtuals:true} , toObject:{virtuals:true} }
);

userSchema
.virtual("fullName")
.set(function(value:string){
 const [firstName,lastName] =   value.split(" ")|| [];
 this.set({firstName,lastName})
}).get(function(){
    return `${this.firstName} ${this.lastName}`;
});

export const UserModel =models.User|| model <IUser> ("User",userSchema)