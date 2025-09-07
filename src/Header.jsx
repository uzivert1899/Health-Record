import React, { useContext } from "react";
import { AppContext } from "./AppContext";
import { Link } from "react-router-dom";

function Header() {
  const { theme, setTheme, language, setLanguage } = useContext(AppContext);

  return (
    <header
      className={`${
        theme === "dark" ? "bg-gray-900" : "bg-blue-200"
      } py-3 px-6 flex justify-between items-center`}
    >
      <Link
        to="/"
        className={`text-xl font-bold ${
          theme === "dark" ? "text-white" : "text-gray-900"
        } tracking-wide flex-1`}
      >
        Digital Health Record Portal
      </Link>
      <div className="flex items-center gap-4">
        <select
          className={`${
            theme === "dark"
              ? "bg-gray-700 text-white"
              : "bg-white text-gray-900"
          } px-2 py-1 rounded`}
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="en">English</option>
          <option value="hi">हिंदी</option>
          <option value="ml">മലയാളം</option>
        </select>
        <button
          className={`${
            theme === "dark" ? "bg-blue-700" : "bg-blue-500"
          } text-white px-4 py-2 rounded`}
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? "Light Mode" : "Dark Mode"}
        </button>
        <div
          className={`rounded-full w-8 h-8 flex items-center justify-center font-bold text-xl ${
            theme === "dark"
              ? "bg-blue-800 text-white"
              : "bg-blue-300 text-blue-900"
          }`}
        >
          {(language && language.toUpperCase()[0]) || "?"}
        </div>
      </div>
    </header>
  );
}
export default Header;
