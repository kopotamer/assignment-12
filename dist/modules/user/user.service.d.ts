import type { Request, Response, NextFunction } from "express";
declare class authenticationService {
    constructor();
    signup: (req: Request, res: Response, next: NextFunction) => void;
    login: (req: Request, res: Response, next: NextFunction) => void;
}
declare const _default: authenticationService;
export default _default;
//# sourceMappingURL=user.service.d.ts.map