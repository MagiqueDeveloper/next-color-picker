"use client";
// Dependencies
import { Suspense } from "react";

// Components
import MainPage from "../components/MainPage";

export default function () {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <MainPage />
        </Suspense>
    );
}
