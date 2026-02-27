import type { CSSProperties } from "react";

const Footer = () => {
  return (
    <footer style={styles.footer}>
      © 2026 Udemy Clone. All rights reserved.
    </footer>
  );
};

const styles: { footer: CSSProperties } = {
  footer: {
    textAlign: "center",
    padding: "20px",
    background: "#111",
    color: "white",
    marginTop: "50px",
  },
};

export default Footer;