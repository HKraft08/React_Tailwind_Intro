import logo from '../assets/images/logo.png';
import Button from '../UI/Button';
function Navbar() {
  return (
    <nav>
      <div className="w-full  h-20 px-[20%] flex items-center justify-between ">
        <div>
          <img src={logo} alt="logo Image" />
        </div>

        <div className="  flex text-sm ">
          <div className="pr-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="2.5em"
              height="2.5em"
              viewBox="0 0 24 24"
              fill="#b9b9b9"
            >
              <title fill="#b9b9b9">direct-message</title>
              <path
                fill="none"
                stroke="#b9b9b9"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="m20.5 3.5l-17 7l7 3l3 7Zm-10 10l10-10"
              />
            </svg>
          </div>
          <div>
            +27 (0)71 532 9364
            <div>java@gmail.com</div>
          </div>
        </div>

        <div className="  flex text-sm ">
          <div className="pr-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="2.5em"
              height="2.5em"
              viewBox="0 0 20 20"
            >
              <title>location-pin</title>
              <path
                fill="#b9b9b9"
                d="M10 2.009c-2.762 0-5 2.229-5 4.99c0 4.774 5 11 5 11s5-6.227 5-11c0-2.76-2.238-4.99-5-4.99m0 7.751a2.7 2.7 0 1 1 0-5.4a2.7 2.7 0 0 1 0 5.4"
              />
            </svg>
          </div>
          <div>
            4 avenue Alexandra
            <div>cnr jorisson and 1st</div>
          </div>
        </div>

        <div>
          {/* <div className=" border-3 border-green-400 text-sm rounded-full uppercase px-5 py-2 :hover cursor-pointer">
            Contact us
          </div> */}

          <Button />
          
          
        </div>
      </div>

      <div className="w-full px-[20%] h-15 bg-green-400 flex   text-white items-center uppercase  ">
        <div className="border-l border-gray-300 px-6">Home</div>
        <div className="border-l border-gray-300 px-6">About</div>
        <div className="border-l border-gray-300 px-6">Services</div>
        <div className="border-l border-gray-300 px-6">Cases</div>
        <div className="border-l border-gray-300 px-6">News</div>
        <div className="border-l border-gray-300 px-6">Pages</div>
        <div className="border-l border-gray-300 px-6">Contact us</div>

        <div className="border ml-auto p-1 bg-amber-50 rounded-full">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            viewBox="0 0 16 16"
          >
            <title>magnifier</title>
            <path
              fill="#2af96a"
              fill-rule="evenodd"
              d="M11.5 7a4.5 4.5 0 1 1-9 0a4.5 4.5 0 0 1 9 0m-.82 4.74a6 6 0 1 1 1.06-1.06l2.79 2.79a.75.75 0 1 1-1.06 1.06z"
              clip-rule="evenodd"
            />
          </svg>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
