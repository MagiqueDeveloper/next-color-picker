"use client";
// Dependencies
import React from "react";
import delay from "delay";

import { colord } from "colord";
import { HexColorPicker } from "react-colorful";
import { motion } from "framer-motion";
import { Snippet } from "@nextui-org/react";

import { useSearchParams } from "next/navigation";

// Fonts
import { Inter } from "next/font/google";
const interFont = Inter({
    subsets: ["latin"],
});

// Page
export default function MainPage() {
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
    }, [searchParams]);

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
                transition: colorLoaded ? "0s" : "2s",
            }}
        >
            <motion.div
                animate={{ opacity: colorLoaded ? 1 : 0 }}
                initial={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="h-[100vh] flex flex-col justify-center items-center align-middle"
            >
                <HexColorPicker
                    color={selectedColor}
                    onChange={setSelectedColor}
                />
                <p
                    style={{
                        color: textColor,
                    }}
                    className={`${interFont.className} text-center font-semibold pt-2`}
                >
                    {selectedColor}
                </p>

                <Snippet
                    hideSymbol
                    className="mt-6"
                    tooltipProps={{
                        content: "Copy Shareable URL",
                    }}
                >
                    {`https://colors.qvgk.org/?color=${selectedColor.replace(
                        "#",
                        ""
                    )}`}
                </Snippet>
            </motion.div>
        </div>
    );
}
