import { useContext, useEffect, useRef, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import { useLocation } from "react-router-dom";

function SearchBar() {
  const { search, setSearch, showSearch, setShowSearch } =
    useContext(ShopContext);
  const [visible, setVisible] = useState(false);
  const searchInput = useRef(null);
  const location = useLocation();

  useEffect(() => {
    if (location.pathname.includes("collection")) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [location]);

  useEffect(() => {
    if (showSearch && visible) {
      searchInput.current?.focus();
    }
  }, [showSearch, visible]);

  const isOpen = showSearch && visible;

  return (
    <div
      className={`overflow-hidden text-center transition-all duration-300 ease-out ${
        isOpen
          ? "max-h-24 translate-y-0 opacity-100"
          : "pointer-events-none max-h-0 -translate-y-2 opacity-0"
      }`}
      aria-hidden={!isOpen}
    >
      <div className="inline-flex items-center justify-center border border-gray-400 px-5 py-2 my-5 mx-3 rounded-full w-3/4 sm:w-1/2">
        <input
          ref={searchInput}
          className="flex-1 outline-none bg-inherit text-sm"
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          onClick={() => setShowSearch(false)}
          className="inline w-3 cursor-pointer"
          type="button"
          aria-label="Close search"
        >
          <img src={assets.cross_icon} alt="" />
        </button>
      </div>
    </div>
  );
}

export default SearchBar;
