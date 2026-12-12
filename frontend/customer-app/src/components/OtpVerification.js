
"use client";

import { useState, useRef } from "react";
import { Button, Form } from "react-bootstrap";

export default function OtpVerification({ phone, onBack }) {

    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const otpRefs = useRef([]);

    // OTP input change
    const handleOtpChange = (value, index) => {
        if (!/^\d?$/.test(value)) return;

        const updatedOtp = [...otp];
        updatedOtp[index] = value;
        setOtp(updatedOtp);

        if (value && index < 5) {
            otpRefs.current[index + 1]?.focus();
        }
    };

    // Keyboard navigation
    const handleOtpKeyDown = (e, index) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            otpRefs.current[index - 1]?.focus();
        }

        if (e.key === "ArrowLeft" && index > 0) {
            otpRefs.current[index - 1]?.focus();
        }

        if (e.key === "ArrowRight" && index < 5) {
            otpRefs.current[index + 1]?.focus();
        }
    };

    // Paste OTP
    const handleOtpPaste = (e) => {
        e.preventDefault();

        const pastedOtp = e.clipboardData
            .getData("text")
            .replace(/\D/g, "")
            .slice(0, 6);

        if (!pastedOtp) return;

        const updatedOtp = Array.from(
            { length: 6 },
            (_, index) => pastedOtp[index] || ""
        );

        setOtp(updatedOtp);

        const nextIndex = Math.min(pastedOtp.length, 5);
        otpRefs.current[nextIndex]?.focus();
    };

    // Verify OTP
    const handleVerifyOtp = () => {
        if (otp.join("") === "123456") {
            console.log("OTP Verified!");
        } else {
            console.log("Invalid OTP");
        }
    };

    return (
        <Form className="w-80 mx-auto form">

            <p className="text-muted small mb-3">
                We've sent a verification code to
                <br />
                <strong>{phone}</strong>
            </p>

            <div className="otp-inputs d-flex gap-2 justify-content-center mb-3">
                {otp.map((digit, index) => (
                    <Form.Control
                        key={index}
                        ref={(el) => (otpRefs.current[index] = el)}
                        type="text"
                        inputMode="numeric"
                        autoComplete={index === 0 ? "one-time-code" : "off"}
                        maxLength={1}
                        value={digit}
                        className="form-field text-center otp-input rounded-20-px"
                        onChange={(e) =>
                            handleOtpChange(e.target.value, index)
                        }
                        onKeyDown={(e) =>
                            handleOtpKeyDown(e, index)
                        }
                        onPaste={handleOtpPaste}
                    />
                ))}
            </div>

            <Button
                type="button"
                className="rounded-20-px w-100 mb-3"
                disabled={otp.join("").length !== 6}
                onClick={handleVerifyOtp}
            >
                Verify & Continue
            </Button>

            <div className="d-flex justify-content-between align-items-center">
                <Button
                    variant="link"
                    className="p-0 text-decoration-none text-dark"
                    onClick={onBack}
                >
                    Change Number
                </Button>

                <Button
                    variant="link"
                    className="p-0 text-decoration-none text-dark"
                    onClick={() => setOtp(["", "", "", "", "", ""])}
                >
                    Resend OTP
                </Button>
            </div>

        </Form>
    );
}
