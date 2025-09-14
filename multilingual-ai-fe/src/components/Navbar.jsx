import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center shadow">
      <h1 className="text-xl font-bold">🌐 Multilingual AI</h1>
      <div className="flex space-x-4">
        <Link to="/" className="hover:text-blue-400">
          Home
        </Link>
        {/* <Link to="/text" className="hover:text-blue-400">
          Text
        </Link>
        <Link to="/speech" className="hover:text-blue-400">
          Speech
        </Link>
        <Link to="/upload" className="hover:text-blue-400">
          Upload
        </Link> */}
        <Link to="/about" className="hover:text-blue-400">
          About
        </Link>
        <Link to="/contact" className="hover:text-blue-400">
          Contact
        </Link>
      </div>
    </nav>
  );
}
