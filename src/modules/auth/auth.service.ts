import type { NextFunction, Request, Response } from "express";
import type { ISignUpDTO } from "./auth.dto";
 class authenticationService {
  constructor() {}

  signup= async (
    req:Request, 
    res:Response, 
    next:NextFunction
  ): Promise<Response>=>{
      const {username,email,password}:ISignUpDTO=req.body;
      console.log(username,email,password);
      


    return res.status(201).json({ message: "user created successfully" });
  };

  login = (req:Request, res:Response) :Response=>{
     
    return res.status(200).json({ message: "user logged in successfully" });
 }};
    export default new authenticationService();


//data transfer object