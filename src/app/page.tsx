import { Suspense } from "react";

import ColorPickerApp from "@/components/ColorPickerApp";
import LoadingScreen from "@/components/LoadingScreen";

export default function Home() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <ColorPickerApp />
    </Suspense>
  );
}
