"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.signupschema = void 0;
const zod_1 = __importDefault(require("zod"));
const validation_middleware_1 = require("../../middlewares/validation.middleware");
exports.signupschema = {
    body: zod_1.default.strictObject({
        username: validation_middleware_1.generalFields.username,
        email: validation_middleware_1.generalFields.email,
        password: validation_middleware_1.generalFields.password,
        confirmPassword: validation_middleware_1.generalFields.confirmPassword
    })
        .superRefine((data, ctx) => {
        console.log(data, ctx);
        if (data.password !== data.confirmPassword) {
            ctx.addIssue({
                code: "custom",
                path: [`confirmPassword`],
                message: "password mismatch"
            });
        }
    })
};
//# sourceMappingURL=auth.validation.js.map