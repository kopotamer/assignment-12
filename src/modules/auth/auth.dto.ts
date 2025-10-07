import z from "zod";
import { signupschema } from "./auth.validation";


export type ISignUpDTO = z.infer<typeof signupschema.body>