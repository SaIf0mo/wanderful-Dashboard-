import React from "react";
import { useState, useEffect } from "react";
// import { useTheme } from "../Context/Themes";

export default function DarkBtn() {
  const [darkMode, setDarkMode] = useState(false);
  //   const {darkMode,toggleTheme} = useTheme();
  useEffect(() => {
    darkMode
      ? document.documentElement.classList.add("dark")
      : document.documentElement.classList.remove("dark");
  }, [darkMode]);
  return (
    <button
      onClick={() => setDarkMode((prev) => !prev)}
      className={"p-2 rounded-full bg-white/20 dark:bg-gray-700 cursor-pointer"}
    >
      {darkMode ? "🌙" : "☀️"}
    </button>
  );
}
