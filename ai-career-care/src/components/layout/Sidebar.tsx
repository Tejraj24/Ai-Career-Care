"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  User,
  Settings,
  LogOut,
} from "lucide-react";

export default function Sidebar() {
  
  const pathname = usePathname();

  const navItems = [
    {
      name: "Home",
      icon: Home,
      route: "/",
    },

    {
      name: "Profile",
      icon: User,
      route: "/profile",
    },

    {
      name: "Settings",
      icon: Settings,
      route:"/settings",
    },

    {
      name: "Logout",
      icon: LogOut,
      route: "/logout",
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

            <Link
              key={item.name}
              href={item.route}
              className={`flex items-center gap-2 px-4 py-2 rounded ${
                pathname === item.route
                  ? "bg-gray-800 font-semibold"
                  : "hover:bg-gray-200"
              }`}
            >

              <item.icon size={18} />

              {item.name}

            </Link>

          ))}

        </nav>

      </div>

    </div>
  );
} 