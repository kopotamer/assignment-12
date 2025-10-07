"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class authenticationService {
    constructor() { }
    signup = async (req, res, next) => {
        const { username, email, password } = req.body;
        console.log(username, email, password);
        return res.status(201).json({ message: "user created successfully" });
    };
    login = (req, res) => {
        return res.status(200).json({ message: "user logged in successfully" });
    };
}
;
exports.default = new authenticationService();
//# sourceMappingURL=auth.service.js.map