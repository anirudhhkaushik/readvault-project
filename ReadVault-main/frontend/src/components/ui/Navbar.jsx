import { useState } from "react";

function Navbar({ query, setQuery, countBooks }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const changeTheme = (theme) => {
    document.documentElement.classList.remove(
      "light-theme",
      "dark-theme",
      "solarized-theme",
      "forest-theme",
      "ocean-theme",
      "sunset-theme",
      "desert-theme",
      "midnight-theme",
      "pastel-theme",
      "neon-theme",
      "autumn-theme"
    );
    document.documentElement.classList.add(theme);
    setMenuOpen(false);
  };

  return (
    <div className="flex p-4 px-5 items-center bg-nav-900 text-text justify-between rounded-lg w-full max-sm:flex-col max-sm:gap-4 max-sm:px-0 max-sm:rounded-none">
      <div className="flex gap-2">
        <div className="text-lg text-text">📕</div>
        <div className="self-center text-xl max-sm:text-2xl text-white">
          ReadVault
        </div>
      </div>
      <div className="flex items-center gap-3 max-sm:w-full">
        <input
          type="text"
          placeholder="Search"
          className="border-0 p-2 px-4 rounded-lg focus:outline-none focus:-translate-y-0.5 transition ease-in-out delay-150 w-80 text-gray-800 bg-nav-700 text-white shadow-lg max-sm:w-full max-sm:mx-2 max-sm:text-lg"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div>
        <button
          onClick={toggleMenu}
          className="p-2 bg-nav-700 rounded-lg hover:bg-nav-600 transition text-white"
        >
          Themes
        </button>
        {menuOpen && (
          <div className="absolute mt-2 bg-white text-black rounded-lg shadow-lg p-4 z-50">
            <div
              className="cursor-pointer hover:bg-gray-200 p-2 rounded"
              onClick={() => changeTheme("light-theme")}
            >
              Light
            </div>
            <div
              className="cursor-pointer hover:bg-gray-200 p-2 rounded"
              onClick={() => changeTheme("dark-theme")}
            >
              Dark
            </div>
            <div
              className="cursor-pointer hover:bg-gray-200 p-2 rounded"
              onClick={() => changeTheme("solarized-theme")}
            >
              Solarized
            </div>
            <div
              className="cursor-pointer hover:bg-gray-200 p-2 rounded"
              onClick={() => changeTheme("forest-theme")}
            >
              Forest
            </div>
            <div
              className="cursor-pointer hover:bg-gray-200 p-2 rounded"
              onClick={() => changeTheme("ocean-theme")}
            >
              Ocean
            </div>
            <div
              className="cursor-pointer hover:bg-gray-200 p-2 rounded"
              onClick={() => changeTheme("sunset-theme")}
            >
              Sunset
            </div>
            <div
              className="cursor-pointer hover:bg-gray-200 p-2 rounded"
              onClick={() => changeTheme("desert-theme")}
            >
              Desert
            </div>
            <div
              className="cursor-pointer hover:bg-gray-200 p-2 rounded"
              onClick={() => changeTheme("midnight-theme")}
            >
              Midnight
            </div>
            <div
              className="cursor-pointer hover:bg-gray-200 p-2 rounded"
              onClick={() => changeTheme("pastel-theme")}
            >
              Pastel
            </div>
            <div
              className="cursor-pointer hover:bg-gray-200 p-2 rounded"
              onClick={() => changeTheme("neon-theme")}
            >
              Neon
            </div>
            <div
              className="cursor-pointer hover:bg-gray-200 p-2 rounded"
              onClick={() => changeTheme("autumn-theme")}
            >
              Autumn
            </div>
          </div>
        )}
      </div>
      <div className="max-sm:hidden text-white">Found {countBooks} results</div>
    </div>
  );
}

export default Navbar;
