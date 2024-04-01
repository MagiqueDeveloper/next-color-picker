"use client";

// Dependencies
import React from "react";
import delay from "delay";

import { colord } from "colord";
import { HexColorPicker } from "react-colorful";
import { motion } from "framer-motion";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

// Fonts
import { Inter } from "next/font/google";
const interFont = Inter({
    subsets: ["latin"],
});

// Page
export default function Home() {
    const searchParams = useSearchParams();

    const [selectedColor, setSelectedColor] = React.useState("#aabbcc");
    const [textColor, setTextColor] = React.useState("");
    const [colorLoaded, setColorLoaded] = React.useState(false);

    // Check Last Color
    React.useEffect(() => {
        async function complete() {
            if (typeof window !== undefined) {
                const queryColor = searchParams.get("color");
                const lastColor = localStorage.getItem("lastColor");

                if (queryColor && colord(`#${queryColor}`).isValid()) {
                    console.log("Valid Query");
                    setSelectedColor(`#${queryColor}`);
                } else if (lastColor && colord(lastColor).isValid()) {
                    console.log("Valid Last");
                    setSelectedColor(lastColor);
                }

                await delay(1000);

                setColorLoaded(true);
            }
        }
        complete();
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
        <Suspense>
            <div
                style={{
                    backgroundColor: selectedColor,
                    transition: colorLoaded ? "0s" : "2s",
                }}
                className="h-[100vh] flex flex-col justify-center items-center align-middle"
            >
                <motion.div
                    animate={{ opacity: colorLoaded ? 1 : 0 }}
                    initial={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <HexColorPicker
                        color={selectedColor}
                        onChange={setSelectedColor}
                    />
                </motion.div>
                <motion.p
                    style={{
                        color: textColor,
                    }}
                    animate={{ opacity: colorLoaded ? 1 : 0 }}
                    initial={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className={`${interFont.className} font-semibold pt-2`}
                >
                    {selectedColor}
                </motion.p>
            </div>
        </Suspense>
    );
}
