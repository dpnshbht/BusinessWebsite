import React, { useState, useEffect } from "react";
import { Navbar, MobileNav, Typography, Button, IconButton } from "@material-tailwind/react";
import { Bars3Icon, XMarkIcon, SunIcon, MoonIcon } from "@heroicons/react/24/outline";

export function Nav() {
  const [openNav, setOpenNav] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check local storage or system preference
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
      setIsDark(true);
    }
  };

  useEffect(() => {
    window.addEventListener(
      "resize",
      () => window.innerWidth >= 960 && setOpenNav(false),
    );
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navList = (
    <ul className="mb-4 mt-2 flex flex-col gap-2 lg:mb-0 lg:mt-0 lg:flex-row lg:items-center lg:gap-6">
      {["Services", "About", "Testimonials", "Portfolio", "Contact"].map((item) => (
        <Typography
          key={item}
          as="li"
          variant="small"
          color="inherit"
          className="p-1 font-normal"
        >
          <a href={`#${item.toLowerCase()}`} className="flex items-center hover:text-primary dark:hover:text-indigo-400 transition-colors">
            {item}
          </a>
        </Typography>
      ))}
    </ul>
  );

  return (
    <Navbar 
      className={`fixed top-0 z-[100] h-16 max-w-full rounded-none px-4 py-2 lg:px-8 lg:py-4 transition-all duration-300 ${
        isScrolled ? "bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-md border-b border-gray-100 dark:border-gray-800" : "bg-transparent border-none shadow-none"
      }`}
      color="transparent"
      blurred={false}
    >
      <div className="container mx-auto flex items-center justify-between text-blue-gray-900 dark:text-white">
        <Typography
          as="a"
          href="#"
          className="mr-4 cursor-pointer py-1.5 font-bold tracking-tight text-xl dark:text-indigo-100 dark:drop-shadow-sm"
          color="inherit"
        >
          TechFlow Solutions
        </Typography>
        <div className="hidden lg:block">{navList}</div>
        <div className="flex items-center gap-4">
          <IconButton variant="text" color="inherit" onClick={toggleTheme} className="text-current border border-gray-200 dark:border-gray-700 rounded-full h-10 w-10">
            {isDark ? <SunIcon className="h-5 w-5 text-yellow-500" /> : <MoonIcon className="h-5 w-5 text-indigo-500" />}
          </IconButton>
          <Button variant="gradient" size="sm" className="hidden lg:inline-block bg-primary" color="indigo">
            <span>Get Consultation</span>
          </Button>
          <IconButton
            variant="text"
            className="ml-auto h-6 w-6 text-inherit hover:bg-transparent focus:bg-transparent active:bg-transparent lg:hidden"
            ripple={false}
            onClick={() => setOpenNav(!openNav)}
          >
            {openNav ? (
              <XMarkIcon className="h-6 w-6" strokeWidth={2} />
            ) : (
              <Bars3Icon className="h-6 w-6" strokeWidth={2} />
            )}
          </IconButton>
        </div>
      </div>
      <MobileNav open={openNav}>
        <div className="container mx-auto bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg p-4 shadow-lg mt-2 border border-gray-100 dark:border-gray-700">
          {navList}
          <Button variant="gradient" size="sm" fullWidth className="mb-2 bg-primary" color="indigo">
            <span>Get Consultation</span>
          </Button>
        </div>
      </MobileNav>
    </Navbar>
  );
}
