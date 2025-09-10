import Image from "next/image";
import searchIcon from "../../public/assets/search.png";
const HeaderContents = () => {
  return (
    <div className="flex justify-center items-center ">
      <div className=" shadow-lg w-[880px] rounded-full border-gray-600 flex items-center bg-white">
        <div className="text-sm text-left w-[240px] hover:bg-gray-200 hover:rounded-full">
          <div className="py-2 pl-5">
            <p className="">Where</p>
            <p className="text-gray-600 ">Search destination</p>
          </div>
        </div>
        <div className="border-l border-gray-300 mx-2 h-10"></div>
        <div className="text-sm text-left w-[208px]  hover:bg-gray-200 hover:rounded-full">
          <div className="py-2 pl-5">
            <p>Check in</p>
            <p className="text-gray-600">Add dates</p>
          </div>
        </div>
       <div className="border-l border-gray-300 mx-2 h-10"></div>
        <div className="text-sm text-left w-[208px] hover:bg-gray-200 hover:rounded-full">
          <div className="py-2 pl-5">
            <p>Check out</p>
            <p className="text-gray-600">Add dates</p>
          </div>
        </div>
        <div className="border-l border-gray-300 mx-2 h-10"></div>
        <div className="text-sm flex items-center pr-2 justify-between text-left w-[218px] hover:bg-gray-200 hover:rounded-full">
          <div className="py-2 pl-5">
            <p>Who</p>
            <p className="text-gray-600">add guests</p>
          </div>
          <div className=" flex justify-end   hover:bg-red-300 text-white rounded-full">
            <Image
              className="bg-red-400 p-3 text-white rounded-full"
              src={searchIcon}
              height={48}
              width={48}
              alt="searchICON"
            ></Image>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderContents;
