import type { NextFunction, Request, Response } from "express";
declare class authenticationService {
    constructor();
    signup: (req: Request, res: Response, next: NextFunction) => Promise<Response>;
    login: (req: Request, res: Response) => Response;
}
declare const _default: authenticationService;
export default _default;
//# sourceMappingURL=auth.service.d.ts.map