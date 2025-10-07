import  z from "zod";
import { generalFields } from "../../middlewares/validation.middleware";


export const signupschema ={
    body:z.strictObject({
        username:generalFields.username,
        email:generalFields.email,
        password:generalFields.password,
            confirmPassword:generalFields.confirmPassword
    })
    .superRefine((data,ctx)=>{
        console.log(data,ctx);
        if (data.password!==data.confirmPassword) {
            ctx.addIssue({
                code:"custom",
                path:[`confirmPassword`],
                message:"password mismatch"
            })
        }
        
    })
   

   
}