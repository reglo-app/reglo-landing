import { type ReactNode } from "react";

import { INTRO_SCRIPT } from "@/components/intro/intro";
import { Opening } from "@/components/intro/opening";

/** Goes around the home page, which it opens like a stage. */
export function PageIntro({ children }: { children: ReactNode }) {
    return (
        <>
            <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
            <Opening>{children}</Opening>
        </>
    );
}
