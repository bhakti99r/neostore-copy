import MenuTab from "./navbarComponent/menuTab"
import Search from "./navbarComponent/search"
import "./navbar.scss";
export const Navbar = () => {
  return (
    <nav className="flex flex-col items-center justify-between gap-5 md:flex-row">
         <MenuTab/>
         <Search/>
    </nav>
  )
}
