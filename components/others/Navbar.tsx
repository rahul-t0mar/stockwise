import React from "react";
import { ThemeToggle } from "./ThemeToggle";
import { SearchBar } from "./SearchBar";
import { NotificationButton } from "./Notification";
import MobileNav from "../common/MobileNav";

const Navbar = () => {
  return (
    <nav className="w-full sticky top-0 bg-sidebar-accent/15 flex items-center justify-between px-4 py-3">
      <div>
        <SearchBar />
      </div>
      <div className="flex items-center gap-3">
        <NotificationButton />
        <ThemeToggle />
        <div className="lg:hidden">
          <MobileNav />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
