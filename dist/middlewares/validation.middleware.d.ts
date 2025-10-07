import type { Request, Response, NextFunction } from "express";
import { ZodType } from "zod";
import { z } from "zod";
type ReqTypeKey = keyof Request;
type SchemaType = Partial<Record<ReqTypeKey, ZodType>>;
export declare const validation: (schema: SchemaType) => (req: Request, res: Response, next: NextFunction) => NextFunction;
export declare const generalFields: {
    username: z.ZodString;
    email: z.ZodEmail;
    password: z.ZodString;
    confirmPassword: z.ZodString;
};
export {};
//# sourceMappingURL=validation.middleware.d.ts.map