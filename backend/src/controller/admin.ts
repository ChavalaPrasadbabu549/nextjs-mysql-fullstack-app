import { Request, Response } from "express";
import Admin from "../model/admin";
import { hash } from "../utils/crypto";
import generateToken from "../utils/generateToken";

export async function signUp(req: Request, res: Response) {
    try {
        const { name, role, email, password } = req.body;

        if (!email || !password || !role || !name)
            return res.status(400).json({ success: false, code: 400, message: "Email, password, role, and name are required" });

        const admin = await Admin.findOne({ where: { email } });
        if (admin) return res.status(404).json({ success: false, code: 404, message: "User already exists" });

        // Hash password before saving
        const hashedPassword = hash(password);

        await Admin.create({ name, role, email, password: hashedPassword });
        return res.status(201).json({ success: true, code: 201, message: "registered successfully" });
    } catch (error: any) {
        console.error(error);
        return res.status(500).json({ success: false, code: 500, message: error.message });
    }

    // #swagger.tags = ['Admin']
    // #swagger.summary = 'Register a new admin'
    // #swagger.consumes = ['application/json']
    // #swagger.autoBody = false
    /* #swagger.parameters['body'] = {
        in: 'body',
        required: true,
        schema: {
            $ref: '#/definitions/SignUpAdmin'
        }
    } */
}

export async function signIn(req: Request, res: Response) {
    try {
        const { email, password } = req.body;

        if (!email || !password)
            return res.status(400).json({ success: false, code: 400, message: "Email and password are required" });

        const admin = await Admin.findOne({ where: { email } });
        if (!admin) return res.status(400).json({ success: false, code: 400, message: "user not found" });

        const status = admin.get('status') as boolean;
        if (!status)
            return res.status(403).json({ success: false, code: 403, message: "Account is inactive. Please contact support." });

        // Compare using the same hash function
        const dbPassword = admin.get('password') as string;
        const isPasswordValid = hash(password) === dbPassword;

        if (!isPasswordValid)
            return res.status(401).json({ success: false, code: 401, message: "Invalid email or password" });

        const adminId = admin.get('id') as number | string;
        const token = generateToken(adminId.toString());

        return res.status(200).json({
            success: true,
            code: 200,
            message: "logged in successfully",
            token,
            data: {
                id: adminId,
                name: admin.get('name'),
                email: admin.get('email'),
                role: admin.get('role'),
                status: admin.get('status')
            }
        });
    } catch (error: any) {
        console.error(error);
        return res.status(500).json({ success: false, code: 500, message: error.message });
    }

    // #swagger.tags = ['Admin']
    // #swagger.summary = 'Login as admin'
    // #swagger.consumes = ['application/json']
    // #swagger.autoBody = false
    /* #swagger.parameters['body'] = {
        in: 'body',
        required: true,
        schema: {
            $ref: '#/definitions/SignInAdmin'
        }
    } */
}

export async function getAdminById(req: Request, res: Response) {
    try {
        const { id } = req.params;
        const admin = await Admin.findOne({ where: { id } });
        if (!admin) return res.status(404).json({ success: false, code: 404, message: "User not found" });
        return res.status(200).json({ success: true, code: 200, data: admin });
    } catch (error: any) {
        return res.status(500).json({ success: false, code: 500, message: error.message });
    }

    // #swagger.tags = ['Admin']
    // #swagger.summary = 'Get admin by ID'
    // #swagger.consumes = ['application/json']
    // #swagger.autoBody = false
    /* #swagger.parameters['id'] = {
        in: 'path',
        required: true,
        type: 'string'
    } */
}

export async function updateAdmin(req: Request, res: Response) {
    try {
        const { id } = req.params;
        const { name, role, email } = req.body;

        const admin = await Admin.findOne({ where: { id } });
        if (!admin) return res.status(404).json({ success: false, code: 404, message: "User not found" });

        await admin.update({ name, role, email });

        return res.status(200).json({ success: true, code: 200, message: "updated successfully" });
    } catch (error: any) {
        return res.status(500).json({ success: false, code: 500, message: error.message });
    }

    // #swagger.tags = ['Admin']
    // #swagger.summary = 'Update admin'
    // #swagger.consumes = ['application/json']
    // #swagger.autoBody = false
    /* #swagger.parameters['id'] = {
        in: 'path',
        required: true,
        type: 'string'
    } */
    /* #swagger.parameters['body'] = {
        in: 'body',
        required: true,
        schema: {
            $ref: '#/definitions/UpdateAdmin'
        }
    } */
}

export async function deleteAdmin(req: Request, res: Response) {
    try {
        const { id } = req.params;
        const admin = await Admin.destroy({ where: { id } });
        if (!admin) return res.status(404).json({ success: false, code: 404, message: "User not found" });
        return res.status(200).json({ success: true, code: 200, message: "deleted successfully" });
    } catch (error: any) {
        return res.status(500).json({ success: false, code: 500, message: error.message });
    }

    // #swagger.tags = ['Admin']
    // #swagger.summary = 'Delete admin'
    // #swagger.consumes = ['application/json']
    // #swagger.autoBody = false
    /* #swagger.parameters['id'] = {
        in: 'path',
        required: true,
        type: 'string'
    } */
}

export async function changeStatus(req: Request, res: Response) {
    try {
        const { id } = req.params;

        const admin = await Admin.findOne({ where: { id } });
        if (!admin) return res.status(404).json({ success: false, code: 404, message: "User not found" });

        const currentStatus = admin.get('status') as boolean;
        const newStatus = !currentStatus;
        await admin.update({ status: newStatus });

        return res.status(200).json({
            success: true,
            code: 200,
            message: "status updated successfully",
            status: newStatus,
        });
    } catch (error: any) {
        return res.status(500).json({ success: false, code: 500, message: error.message });
    }

    // #swagger.tags = ['Admin']
    // #swagger.summary = 'Change admin status'
    // #swagger.consumes = ['application/json']
    // #swagger.autoBody = false
    /* #swagger.parameters['id'] = {
        in: 'path',
        required: true,
        type: 'string'
    } */
}

