import { Request, Response } from "express";
import Customer from "../model/customer";
import { setOtp } from "../middleware/otpstore";
import jwt from "jsonwebtoken";
import crypto from "crypto";

const generateOtp = () => crypto.randomInt(1000, 9999).toString();

export const signUp = async (req: Request, res: Response) => {

    try {
        const { firstName, lastName, email, phone, gender } = req.body;

        const image = req.file ? req.file.path : "";

        if (!firstName || !email || !phone || !gender) {
            return res.status(400).json({
                status: false,
                code: 400,
                message: "All fields are required"
            });
        }

        const customer = await Customer.findOne({ where: { email, phone } });

        if (customer) {
            const status = customer.get('status') as boolean;
            if (!status) {
                return res.status(403).json({
                    success: false,
                    code: 403,
                    message: "Account is inactive. Please contact support."
                });
            }
            return res.status(400).json({
                status: false,
                code: 400,
                message: "user already exists"
            });
        }

        const newCustomer = await Customer.create({
            firstName,
            lastName,
            email,
            phone,
            gender,
            status: true,
            image: image
        });

        res.status(201).json({
            status: true,
            code: 201,
            message: "registered successfully",
            data: newCustomer
        });
    } catch (error: any) {
        console.error(" registered Error:", error);
        res.status(500).json({
            status: false,
            code: 500,
            message: "Failed to registered",
            error: error.message
        });
    }

    // #swagger.tags = ['Customer']
    // #swagger.summary = 'Register a new customer'
    // #swagger.consumes = ['multipart/form-data']
    // #swagger.autoBody = false
    /* #swagger.parameters['image'] = {
        in: 'formData',
        type: 'file',
        required: false,
        description: 'Customer profile image'
    } */
    /* #swagger.parameters['firstName'] = { in: 'formData', required: true } */
    /* #swagger.parameters['lastName'] = { in: 'formData', required: false } */
    /* #swagger.parameters['email'] = { in: 'formData', required: true } */
    /* #swagger.parameters['phone'] = { in: 'formData', required: true } */
    /* #swagger.parameters['gender'] = { in: 'formData', required: true, enum: ['Male', 'Female', 'Other'] } */
};

export const sendOtp = async (req: Request, res: Response) => {
    try {
        const { phone } = req.body;
        const customer = await Customer.findOne({ where: { phone } });
        if (!customer) return res.status(404).json({ success: false, code: 404, message: "User not found" });
        const status = customer.get('status') as boolean;
        if (!status) {
            return res.status(403).json({
                success: false,
                code: 403,
                message: "Account is inactive. Please contact support."
            });
        }
        const otp = generateOtp();
        const customerId = customer.getDataValue("id");
        setOtp(phone, otp, { customerId, phone });
        //    await Sendotpmail(email, otp); //otp service
        console.log(`OTP sent to ${phone}: ${otp}`);
        return res.status(200).json({ success: true, code: 200, message: "OTP sent successfully" });
    } catch (error: any) {
        console.error("sendOtp Error:", error);
        return res.status(500).json({ success: false, code: 500, message: error.message });
    }

    // #swagger.tags = ['Customer']
    // #swagger.summary = 'Send OTP to customer'
    // #swagger.consumes = ['application/json']
    // #swagger.autoBody = false
    /* #swagger.parameters['phone'] = { in: 'formData', required: true } */
};

export const verifyOtp = async (req: Request, res: Response) => {
    try {
        const { phone, otp } = req.body;
        const data = verifyOtp(phone, otp);
        if (!data) return res.status(400).json({ success: false, code: 400, message: "Invalid or expired OTP" });
        const customer = await Customer.findOne({ where: { phone } });
        if (!customer) return res.status(404).json({ success: false, code: 404, message: "User not found" });
        const status = customer.get('status') as boolean;
        if (!status) {
            return res.status(403).json({
                success: false,
                code: 403,
                message: "Account is inactive. Please contact support."
            });
        }
        const token = jwt.sign(
            { id: customer.getDataValue("id"), phone: customer.getDataValue("phone") },
            process.env.JWT_SECRET || "secret",
            { expiresIn: "1d" }
        );
        return res.status(200).json({ success: true, code: 200, message: "OTP verified successfully", token });
    } catch (error: any) {
        console.error("verifyOtp Error:", error);
        return res.status(500).json({ success: false, code: 500, message: error.message });
    }

    // #swagger.tags = ['Customer']
    // #swagger.summary = 'Verify OTP'
    // #swagger.consumes = ['application/json']
    // #swagger.autoBody = false
    /* #swagger.parameters['phone'] = { in: 'formData', required: true } */
    /* #swagger.parameters['otp'] = { in: 'formData', required: true } */
};

export const getallcustomers = async (req: Request, res: Response) => {
    try {
        const customers = await Customer.findAll();
        return res.status(200).json({ success: true, code: 200, message: "customers fetched successfully", data: customers });
    } catch (error: any) {
        console.error("getallcustomers Error:", error);
        return res.status(500).json({ success: false, code: 500, message: error.message });
    }

    // #swagger.tags = ['Customer']
    // #swagger.summary = 'Get all customers'
    // #swagger.consumes = ['application/json']
    // #swagger.autoBody = false
}

export const getcutomerById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const customer = await Customer.findOne({ where: { id } });
        if (!customer) return res.status(404).json({ success: false, code: 404, message: "User not found" });
        return res.status(200).json({ success: true, code: 200, data: customer });
    } catch (error: any) {
        console.error("getcutomerById Error:", error);
        return res.status(500).json({ success: false, code: 500, message: error.message });
    }

    // #swagger.tags = ['Customer']
    // #swagger.summary = 'Get customer by ID'
    // #swagger.consumes = ['application/json']
    // #swagger.autoBody = false
    /* #swagger.parameters['id'] = {
        in: 'path',
        required: true,
        type: 'string'
    } */
}

export const deletecustomer = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const customer = await Customer.destroy({ where: { id } });
        if (!customer) return res.status(404).json({ success: false, code: 404, message: "User not found" });
        return res.status(200).json({ success: true, code: 200, message: "deleted successfully" });
    } catch (error: any) {
        console.error("deletecustomer Error:", error);
        return res.status(500).json({ success: false, code: 500, message: error.message });
    }

    // #swagger.tags = ['Customer']
    // #swagger.summary = 'Delete customer by ID'
    // #swagger.consumes = ['application/json']
    // #swagger.autoBody = false
    /* #swagger.parameters['id'] = {
        in: 'path',
        required: true,
        type: 'string'
    } */
}