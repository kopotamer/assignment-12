import type { Request, Response, NextFunction } from "express"
import { ZodError, ZodType } from "zod";
import { BadRequestException } from "../utils/response/error.response";
import { z } from "zod";


type ReqTypeKey=keyof Request;
type SchemaType= Partial <Record <ReqTypeKey,ZodType>>

export const validation = (schema:SchemaType)=>{
    return (req:Request,res:Response,next:NextFunction):NextFunction=>{
       
        const validationErrors:Array<{
            key:ReqTypeKey,
            issue:Array<{message:string,path:(string|number|symbol)[]}>
        }>=[];
       
        for (const key of Object.keys(schema) as ReqTypeKey[] ) {
            
            if (!schema[key]) continue;
                
            const validationResult = schema[key].safeParse(req[key]);
            if (!validationResult.success) {
                const errors =validationResult.error as ZodError;
                validationErrors.push({
                    key,
                    issue:errors.issues.map((issue)=>{
                        return{message:issue.message,path:issue.path}
                    })
                })
            }
            if (validationErrors.length>0) {
                throw new BadRequestException("validation Error",{cause:validationErrors,})
            }
        }
        
        
     


        return next() as unknown as NextFunction;
    }
};

export const generalFields={
    username:z.string({
            error:"username must be a string"})
            .min(3,{error:"min length must be 3 "})
            .max(25,{error:"max length must be 25"}),
            email:z.email({error:"invalid email"}),
            password:z.string({error:"password must be a string"}),
            confirmPassword:z.string({error:"confirm password must be a string"})
}