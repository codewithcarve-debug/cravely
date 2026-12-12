
"use client";

import { useState, useEffect } from "react";
import { Button, Form } from "react-bootstrap";
import PhoneInput from "react-phone-number-input";
import OtpVerification from "./OtpVerification";

export default function MobileLogin({ togglwMobileBackButton}) {

    const [phone, setPhone] = useState();
    const [country, setCountry] = useState(null);
    const [showOtp, setShowOtp] = useState(false);

    useEffect(() => {
        const detectCountry = async () => {
            try {
                const response = await fetch("https://ipapi.co/json/");
                const data = await response.json();

                setCountry(data.country_code || "IN");
            } catch (error) {
                console.error("Country detection failed:", error);
                setCountry("IN");
            }
        };

        detectCountry();
    }, []);

    const handleSendOtp = () => {
        console.log("Dummy OTP: 123456");
        setShowOtp(true);
        togglwMobileBackButton(false)
    };

    if (showOtp) {
        return (
            <OtpVerification
                phone={phone}
                onBack={() => {
                    setShowOtp(false)
                    togglwMobileBackButton(true)
                }}
            />
        );
    }

    return (
        <Form className="w-80 mx-auto form">

            {country && (
                <PhoneInput
                    international
                    defaultCountry={country}
                    countryCallingCodeEditable={false}
                    value={phone}
                    onChange={setPhone}
                    placeholder="Enter phone number"
                    className="mobile-field mb-3"
                    limitMaxLength
                />
            )}

            <Button
                type="button"
                className="rounded-20-px w-100"
                disabled={!phone}
                onClick={handleSendOtp}
            >
                Send OTP
            </Button>

        </Form>
    );
}
