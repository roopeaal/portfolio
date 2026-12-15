import type { Metadata } from "next";
import HomePage from "../page";
import styles from "./studio.module.css";

// Render the same portfolio at a separate, unlisted URL. Only the diagram
// is styled here. Device interactions and dialogs are shared with the home page.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function StudioPreview() {
  return (
    <div className={styles.studio}>
      <HomePage />
    </div>
  );
}
