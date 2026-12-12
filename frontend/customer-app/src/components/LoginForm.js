"use client";
import { Button, Form, InputGroup } from "react-bootstrap";
import Fontawesome from "./Fontawesome";

export default function LoginForm() {
    return (
        <Form className="w-80 mx-auto form">
            <InputGroup className="form-field-input-group rounded-20-px mb-3">
                <InputGroup.Text id="emailIcon" className="left-text">
                    <Fontawesome type="regular" icon="envelope" size={14} />
                </InputGroup.Text>
                <Form.Control
                    type="email"
                    placeholder="Email"
                    aria-label="Email"
                    aria-describedby="email-input"
                    id="email"
                />
            </InputGroup>
            <InputGroup className="form-field-input-group rounded-20-px mb-3">
                <InputGroup.Text id="lockIcon" className="left-text">
                    <Fontawesome type="solid" icon="lock" size={14} />
                </InputGroup.Text>
                <Form.Control
                    type="password"
                    placeholder="Password"
                    aria-label="Password"
                    aria-describedby="password-input"
                    id="password"
                />
                <InputGroup.Text id="eyeIcon" className="right-text">
                    <Fontawesome type="regular" icon="eye" size={12} />
                </InputGroup.Text>
            </InputGroup>
            <Button type="button" className="rounded-20-px w-100">Login</Button>
        </Form>
    )
}
