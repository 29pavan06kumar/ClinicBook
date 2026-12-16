
import clinic from "../config/clinic";

function Footer() {
  return (
    <footer className="footer">
      <div>
        <h3>{clinic.name}</h3>
        <p>{clinic.tagline}</p>
      </div>

      <p>© {new Date().getFullYear()} {clinic.name}. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
