import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "#about" },
    { name: "Academics", href: "#academics" },
    { name: "Admissions", href: "#admissions" },
    { name: "Departments", href: "#departments" },
    { name: "Student Life", href: "#student-life" },
    { name: "Placement", href: "#placement" },
    { name: "e-Office", href: "#e-office" },
    { name: "Career", href: "#career" },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground py-2 px-4 text-xs md:text-sm">
        <div className="container mx-auto flex justify-between items-center flex-wrap gap-2">
          <div className="flex gap-4 flex-wrap">
            <span>DYPCET E-INVENTORY</span>
            <span>CITIZEN'S CHARTER</span>
            <span>ONLINE STUDENT GRIEVANCE REDRESSAL</span>
            <span>IQAC</span>
            <span>NIRF</span>
            <span>STAFF / STUDENT LOGIN</span>
            <span>ALUMNI</span>
            <span>हिंदी संस्करण</span>
            <span>AICTE MANDATORY DISCLOSURE</span>
            <span>OBE</span>
            <span>CONTACT</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-background border-b sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                  {/* <span className="text-primary-foreground font-bold text-xl">DYP</span> */}
                              <img
              src="./dyp_logo.png"
              alt="D Y Patil College"
              className="rounded-lg shadow-lg w-full"
            />
                </div>
                <div>
                  <h1 className="font-bold text-primary text-lg md:text-xl leading-tight">
                    D Y PATIL
                  </h1>
                  <p className="text-xs md:text-sm text-foreground leading-tight">
                    COLLEGE OF ENGINEERING & TECHNOLOGY
                  </p>
                  <p className="text-xs text-muted-foreground">AN AUTONOMOUS INSTITUTE</p>
                </div>
              </div>
            </div>

            {/* Badges */}
            <div className="hidden lg:flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-primary">40</span>
                <div className="text-xs">
                  <p className="font-semibold">of Excellence in</p>
                  <p>Technical Education</p>
                </div>
              </div>
              <div className="flex gap-2">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                  <span className="text-xs text-primary-foreground font-bold">AICTE</span>
                </div>
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                  <span className="text-xs text-primary-foreground font-bold">NAAC</span>
                </div>
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                  <span className="text-xs text-primary-foreground font-bold">NBA</span>
                </div>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>

          {/* Navigation */}
          <nav className={`${isMenuOpen ? "block" : "hidden"} lg:block mt-4`}>
            <ul className="flex flex-col lg:flex-row gap-1 lg:gap-0 lg:justify-center">
              {navItems.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="block px-4 py-2 hover:bg-secondary transition-colors text-sm font-medium text-foreground"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
};

export default Header;
