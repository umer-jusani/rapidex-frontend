// src/components/Header.js
import Link from "next/link";
import styles from "./Header.module.css"; // Import the CSS module for styling
import logo from "../../../public/sidebar-log.png";
import Image from "next/image";
const Header = () => {
  return (
    <header className={styles.header}>
      <nav className={styles.navbar}>
        <div className={styles.sectionLogo}>
          <Link href="/">
            <Image src={logo} alt="logo"/>
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;
