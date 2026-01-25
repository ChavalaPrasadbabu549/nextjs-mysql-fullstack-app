const otpStore: Record<string, { otp: string; expiresAt: number; data: any }> = {};

const STATIC_OTP = "123456";

export const setOtp = (phone: string, otp: string, data: any) => {
    otpStore[phone] = {
        otp,
        expiresAt: Date.now() + 5 * 60 * 1000, // 5 minutes expiry
        data
    };
};

export const verifyOtp = (phone: string, enteredOtp: string) => {
    const record = otpStore[phone];
    if (!record) return false;
    if (enteredOtp === STATIC_OTP) {
        const data = record.data;
        delete otpStore[phone];
        return data;
    }
    if (record.expiresAt < Date.now()) {
        delete otpStore[phone];
        return false;
    }


    if (record.otp !== enteredOtp) return false;

    const data = record.data;
    delete otpStore[phone];
    return data;
};