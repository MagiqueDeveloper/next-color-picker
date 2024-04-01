"use client";
// Dependencies
import { Suspense } from "react";

// Components
import MainPage from "@/components/MainPage";
import LoadingBG from "@/components/LoadingBG";

export default function HomePage() {
    return (
        <Suspense fallback={<LoadingBG />}>
            <MainPage />
        </Suspense>
    );
}
