import type {Request, Response, NextFunction} from "express";

 class authenticationService {
  constructor() {}

  signup =(req:Request, res:Response,next:NextFunction) :void =>{
    throw new Error("error in signup",{cause:400}); {
      
  }
    }
    login =(req:Request, res:Response,next:NextFunction) :void =>{
     return next(new Error("error in login",{cause:400}));   
    }
 }
    export default new authenticationService();