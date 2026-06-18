import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>TecnoShop</h2>
      <div>
        <Link to="/">Inicio</Link>
        <Link to="/category/gaming">Gaming</Link>
        <Link to="/category/audio">Audio</Link>
        <Link to="/category/tecnologia">Tecnología</Link>
      </div>
    </nav>
  );
}