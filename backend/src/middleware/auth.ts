import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import Admin from "../model/admin";
import Customer from "../model/customer";

interface DecodedToken {
    id: string | number | undefined;
}

declare global {
    namespace Express {
        interface Request {
            user?: any;
        }
    }
}

const coustmerpath = ['/coustmer/signup', '/coustmer/signin']
const adminpath = ['/admin/signup', '/admin/signin']

export const auth = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];
        if (!token) return res.status(401).json({ success: false, code: 401, message: "Unauthorized" });
        const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as DecodedToken;
        req.user = decoded;
        if (coustmerpath.includes(req.path)) {
            const coustmer = await Customer.findOne({ where: { id: decoded.id } });
            if (!coustmer) return res.status(404).json({ success: false, code: 404, message: "User not found" });
            req.user = coustmer;
        } else if (adminpath.includes(req.path)) {
            const admin = await Admin.findOne({ where: { id: decoded.id } });
            if (!admin) return res.status(404).json({ success: false, code: 404, message: "User not found" });
            req.user = admin;
        }
        next();
    } catch (error: any) {
        return res.status(500).json({ success: false, code: 500, message: error.message });
    }
}
