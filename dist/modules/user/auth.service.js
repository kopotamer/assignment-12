"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class authenticationService {
    constructor() { }
    signup = (req, res, next) => {
        throw new Error("error in signup", { cause: 400 });
        {
        }
    };
    login = (req, res, next) => {
        return next(new Error("error in login", { cause: 400 }));
    };
}
exports.default = new authenticationService();
//# sourceMappingURL=auth.service.js.map