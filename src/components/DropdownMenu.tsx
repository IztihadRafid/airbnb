"use client";
import Image from "next/image";
import menu from "../../public/assets/menu.png";
import interrogation from "../../public/assets/interrogation.png";
import woman from "../../public/assets/woman.png";
import { useState } from "react";

const DropdownMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleDropdownMenu = () => {
    setIsOpen(!isOpen);
  };
  return (
    <>
      <button
        onClick={toggleDropdownMenu}
        className="mr-3 bg-slate-200 hover:bg-slate-300 p-2 rounded-2xl "
      >
        <Image src={menu} alt="menu" width={20} height={20}></Image>
        {isOpen && (
          <div className="absolute right-13  mt-3 p-2 w-64 bg-white rounded-lg shadow-lg z-10">
            <ul className="py-2">
              <li className="flex items-center justify-start p-2 space-x-2 mb-2">
                <Image
                  src={interrogation}
                  width={20}
                  height={20}
                  alt="interogation mark"
                ></Image>
                <p className="">Help Center</p>
              </li><hr />
              <li className="flex items-center justify-start p-2 space-x-2 mb-2">
                <div className=" text-left">
                  <h1>Become a host</h1>
                  <p className="text-sm text-gray-500">
                    It's easy to start hosting and earn extra income
                  </p>
                </div>
                <Image
                  src={woman}
                  width={50}
                  height={50}
                  alt="interogation mark"
                ></Image>
              </li><hr />
             <li className="flex justify-start p-2 flex-col text-left mb-2">
                <li className="mb-2">Refer a Host</li>
                <li className="mb-2">Find CO-host</li>
                <li className="mb-2">Gift Cards</li>
              </li><hr />
               <li className="flex justify-start p-2 space-x-2 text-left mb-2">
                <p className="cursor-pointer">Log in</p>
                <p>or</p>
                <p className="cursor-pointer">Sign up</p>
              </li><hr />
            </ul>
          </div>
        )}
      </button>
    </>
  );
};

export default DropdownMenu;
