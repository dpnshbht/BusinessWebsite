import { Typography } from "@material-tailwind/react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-secondary dark:bg-gray-950 transition-colors duration-300 text-white p-8">
      <div className="container mx-auto flex flex-row flex-wrap items-center justify-center gap-y-6 gap-x-12 bg-secondary dark:bg-gray-950 text-center md:justify-between px-4">
        <Typography color="white" className="font-bold text-xl tracking-tight">
          TechFlow Solutions
        </Typography>
        <ul className="flex flex-wrap items-center gap-y-2 gap-x-8 text-gray-300">
          <li>
            <Typography
              as="a"
              href="#about"
              color="white"
              className="font-normal transition-colors hover:text-primary focus:text-primary"
            >
              About Us
            </Typography>
          </li>
          <li>
            <Typography
              as="a"
              href="#services"
              color="white"
              className="font-normal transition-colors hover:text-primary focus:text-primary"
            >
              Services
            </Typography>
          </li>
          <li>
            <Typography
              as="a"
              href="#contact"
              color="white"
              className="font-normal transition-colors hover:text-primary focus:text-primary"
            >
              Contact Us
            </Typography>
          </li>
        </ul>
      </div>
      <span className="block my-8 border-t border-gray-600 dark:border-gray-800" />
      <Typography color="white" className="text-center font-normal text-gray-300">
        &copy; {currentYear} TechFlow Solutions. All rights reserved.
      </Typography>
    </footer>
  );
}
