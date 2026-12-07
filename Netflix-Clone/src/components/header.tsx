import { Link, NavLink } from "react-router-dom";
import netflixLogo from "../assets/Netflix_Logo.png";
export default function Header() {
    const isActiveLink = ({ isActive }: { isActive: boolean }) => isActive ? "font-semibold text-white" : "text-gray-400 hover:text-white duration-900 ease-in";
    return <header className="border-b-2 py-2">
        <nav className="grid grid-cols-[200px_auto_200px] items-center">
            <section className="h-12">
                <Link to="/browse">
                    <img src={netflixLogo} alt="Netflix logo" className="h-full w-full object-contain" /></Link>
            </section>
            <section className="text-sm font-thin text-gray-300">
                <ul className="flex gap-4">
                    <li>
                        <NavLink className={isActiveLink} to="/browse">Home</NavLink>
                    </li>
                    <li>
                        <NavLink className={isActiveLink} to="/browse/genre">TV Shows</NavLink>
                    </li>
                    <li>
                        <NavLink className={isActiveLink} to="/browse/genre/movies">Movies</NavLink>
                    </li>

                    <li>
                        <NavLink className={isActiveLink} to="/latest">Latest</NavLink>
                    </li>
                </ul>
            </section>
            <section>
                userprofile login
            </section>
        </nav>
    </header>
}