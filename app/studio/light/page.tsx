import StudioPreview from "../page";
import styles from "./light.module.css";

export { metadata } from "../page";

export default function LightPreview() {
  return (
    <div className={styles.light}>
      <StudioPreview />
    </div>
  );
}
