import Image from "next/image";
import Link from "next/link";
import logo from "../../../public/airbnblogo.png";
import home from "../../../public/assets/home.png";
import experience from "../../../public/assets/experience.png";
import services from "../../../public/assets/service.png";
import world from "../../../public/assets/world.png";
import menu from "../../../public/assets/menu.png";
import interrogation from "../../../public/assets/interrogation.png";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../ui/navigation-menu";
import { Badge } from "../ui/badge";
import DropdownMenu from "../DropdownMenu";
import HeaderContents from "../HeaderContents";
const Navbar = () => {
  return (
    <header className="bg-[#F7F7F7] pb-8">
      <nav className="max-w-full mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between">
        {/* logo */}
        <div>
          <Image src={logo} width={100} height={100} alt="logo"></Image>
        </div>
        {/* menu */}
        <div>
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem className="flex items-center space-x-2">
                <NavigationMenuLink href="/">
                  <span className="flex justify-center items-center font-bold text-[16px]">
                    <Image
                      alt="home menu logo"
                      src={home}
                      width={50}
                      height={50}
                    ></Image>
                    Homes
                  </span>
                  <div>
                    <hr className="border-0 h-1 bg-black rounded-2xl" />
                  </div>
                </NavigationMenuLink>

                <NavigationMenuLink href="/">
                  <span className="flex justify-center items-center font-bold text-[16px]">
                    <Image
                      alt="experiences menu logo"
                      src={experience}
                      width={45}
                      height={45}
                      className="transition-transform duration-200 hover:scale-130"
                    ></Image>
                    <sup className="">
                      <Badge
                        className="bg-blue-950 text-white font-bold"
                        variant="secondary"
                      >
                        new
                      </Badge>
                    </sup>
                    Experiences
                  </span>
                </NavigationMenuLink>
                <NavigationMenuLink href="/">
                  <span className="flex justify-center items-center font-bold text-[16px]">
                    <Image
                      alt="service menu logo"
                      src={services}
                      width={52}
                      height={52}
                      className="transition-transform duration-200 hover:scale-130"
                    ></Image>
                    <sup className="">
                      <Badge
                        className="bg-blue-950 text-white font-bold"
                        variant="secondary"
                      >
                        new
                      </Badge>
                    </sup>
                    <p>Services</p>
                  </span>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
        {/* buttons */}
        <div className="flex items-center ">
          <button className="mr-2 bg-slate-100 p-2 hover:bg-slate-300 rounded-2xl">
            Become a host
          </button>
          <button className="mr-3 bg-slate-200 hover:bg-slate-300 p-2 rounded-2xl">
            <Image
              src={world}
              alt="world language"
              width={20}
              height={20}
            ></Image>
          </button>
          {/* dropdown menu right */}
          <DropdownMenu></DropdownMenu>
         
        </div>
      </nav>

      <HeaderContents></HeaderContents>
    </header>
  );
};

export default Navbar;
