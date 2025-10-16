/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { FaGithub } from "react-icons/fa";
const Header = () => {
  return (
    <div className="w-full py-4 flex items-center px-4 gap-6">
      <div className="inline-flex gap-6 items-center">
        <Link href="/">
          <a className="flex gap-2 items-center">
            <img
              src="/icons/svg-icon.svg"
              alt="CodeToImg Logo"
              className="w-9 h-9"
            />
            <p>
              <span className="font-bold text-xl text-white">jsrs.net</span>
            </p>
          </a>
        </Link>
      </div>
    </div>
  );
};

export default Header;
