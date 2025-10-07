import type { NextFunction } from "express";
declare class authenticationService {
    constructor();
    signup: (req: request, res: response, next: NextFunction) => void;
    login: (req: request, res: response, next: NextFunction) => void;
}
declare const _default: authenticationService;
export default _default;
//# sourceMappingURL=auth.service.d.ts.map