import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="flex justify-center gap-6 p-4 bg-gray-100 shadow">
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/projects">Projects</Link>
      <Link href="/contact">Contact</Link>
    </nav>
  );
};

export default Navbar;
