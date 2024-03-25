"use client";

// Dependencies
import React from "react";

import { colord } from "colord";
import { HexColorPicker } from "react-colorful";

// Fonts
import { Inter } from "next/font/google";
const interFont = Inter({
    subsets: ["latin"],
});

// Page
export default function Home() {
    const [selectedColor, setSelectedColor] = React.useState("#aabbcc");
    const [textColor, setTextColor] = React.useState("");

    // Check Last Color
    React.useEffect(() => {
        if (typeof window !== undefined) {
            const lastColor = localStorage.getItem("lastColor");

            if (lastColor && colord(lastColor).isValid()) {
                setSelectedColor(lastColor);
            }
        }
    }, []);

    // Set Last Color & Text Color
    React.useEffect(() => {
        if (selectedColor !== "#aabbcc") {
            localStorage.setItem("lastColor", selectedColor);
        }

        if (colord(selectedColor).isDark()) {
            setTextColor("#ffffff");
        } else {
            setTextColor("#000000");
        }
    }, [selectedColor]);

    return (
        <div
            style={{
                backgroundColor: selectedColor,
            }}
            className="h-[100vh] flex flex-col justify-center items-center align-middle"
        >
            <HexColorPicker color={selectedColor} onChange={setSelectedColor} />
            <p
                style={{
                    color: textColor,
                }}
                className={`${interFont.className} font-semibold pt-2`}
            >
                {selectedColor}
            </p>
        </div>
    );
}
