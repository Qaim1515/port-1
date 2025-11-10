import { FaGithub, FaFacebook, FaTiktok } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="p-6 bg-gray-800 text-white text-center">
      <p>© {new Date().getFullYear()} My Portfolio. All rights reserved.</p>
      <div className="flex justify-center gap-4 mt-2">
        <a href="https://github.com" target="_blank"><FaGithub size={20} /></a>
        <a href="https://facebook.com" target="_blank"><FaFacebook size={20} /></a>
        <a href="https://tiktok.com" target="_blank"><FaTiktok size={20} /></a>
      </div>
    </footer>
  );
};

export default Footer;
