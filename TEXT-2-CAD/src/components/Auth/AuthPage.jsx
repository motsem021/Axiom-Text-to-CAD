import { useRef } from "react";
import useThreeScene from "../../hooks/useThreeScene";
import { authScene } from "../../three/scenes/auth.js";
import SceneBackground from "../EngineerLanding/SceneBackground";
import Header from "../EngineerLanding/Header";
import AuthCard from "./AuthCard";
import "../EngineerLanding/EngineerLanding.css";
import "./Auth.css";

async function handleAuthSubmit(mode, formData) {
    const endpoint =
        mode === "login"
            ? "http://localhost:8080/api/Account/login"
            : "http://localhost:8080/api/Account/register";

    try {
        const response = await fetch(endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
        });

        const contentType = response.headers.get("content-type");
        let data = {};

        if (contentType && contentType.includes("application/json")) {
            data = await response.json();
        } else {
            data = { message: await response.text() };
        }

        if (!response.ok) {
            throw new Error(data.message || data.title || `Server error: ${response.status}`);
        }

        if (data.token || data.accessToken) {
            const token = data.token || data.accessToken;
            localStorage.setItem("jwt_token", token);
        }

        // التوجيه فوراً للصفحة الرئيسية
        window.location.href = "/";

        return "Success!";
    } catch (error) {
        console.error("Auth error:", error);
        throw error;
    }
}

export default function AuthPage({ mode, onSubmit = handleAuthSubmit }) {
    const root = useRef(null);
    const canvasRef = useThreeScene(root, authScene);

    return (
        <div className="eng" ref={root}>
            <SceneBackground canvasRef={canvasRef} />
            <Header />
            <main className="eng-auth">
                <AuthCard mode={mode} onSubmit={onSubmit} />
            </main>
        </div>
    );
}