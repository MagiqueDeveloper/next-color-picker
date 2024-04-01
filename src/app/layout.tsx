// Dependencies
import type { Metadata } from "next";

// CSS
import "../css/globals.css";

// Metadata
export const metadata: Metadata = {
    title: "Color Picker",
    description: "A simple color picker created in NextJS.",
};

// Layout
export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
