"use client";

import { useState } from "react";

import {
  Home,
  User,
  Settings,
  LogOut,
} from "lucide-react";

export default function Sidebar() {

  const [activeItem, setActiveItem] = useState("Home");

  const navItems = [
    {
      name: "Home",
      icon: Home,
    },

    {
      name: "Profile",
      icon: User,
    },

    {
      name: "Settings",
      icon: Settings,
    },

    {
      name: "Logout",
      icon: LogOut,
    },
  ];

  return (
    <div className="w-full md:w-64 min-h-screen border-r p-4">

      <div className="space-y-6">

        {/* Sidebar Title */}
        <h1 className="text-2xl font-bold">
          AI Career Copilot
        </h1>

        {/* Navigation */}
        <nav className="space-y-2">

          {navItems.map((item) => (

            <a
              key={item.name}
              href="#"
              onClick={() => setActiveItem(item.name)}
              className={`flex items-center gap-2 px-4 py-2 rounded ${
                activeItem === item.name
                  ? "bg-gray-800 font-semibold"
                  : "hover:bg-gray-200"
              }`}
            >

              <item.icon size={18} />

              {item.name}

            </a>

          ))}

        </nav>

      </div>

    </div>
  );
} 