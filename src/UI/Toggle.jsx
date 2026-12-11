function Toggle() {
  return (
    <>
      <section className="h-screen bg-[#1b0c66] px-5">
        <nav className=" w-full h-20 pt-25 flex  justify-between items-end ">
          <div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="2em"
              height="2em"
              viewBox="0 0 24 24"
            >
              <title>baseline-arrow-back-ios</title>
              <path
                fill="#ffffff"
                d="M11.67 3.87L9.9 2.1L0 12l9.9 9.9l1.77-1.77L3.54 12z"
              />
            </svg>
          </div>
          <div className="text-white text-2xl">Wallet</div>
          <div>
            <img
              className="h-10 rounded-full"
              alt=""
              src="https://media.licdn.com/dms/image/v2/D4D03AQGUc2iV-1lEsA/profile-displayphoto-scale_100_100/B4DZzI9tmMHcAc-/0/1772898156401?e=1798675200&amp;v=beta&amp;t=HJKqkHI7p2H7TL6Cs5xIIjgsZs7qSZWtnMEjpnHAwus"
              data-loaded="true"
            ></img>
          </div>
        </nav>

        <div className="h-65 rounded-2xl bg-white/15 backdrop-blur-xl relative z-20 shadow-[0_8px_32px_rgba(0,0,0,0.12)] inset-shadow-xs inset-shadow-white/40 mt-5">
          <section className="p-5">
            <div className="flex w-full  items-center  h-10 ">
              <div className="bg-red-500/80 shadow-xl w-7 rounded-full h-7"></div>
              <div className="bg-yellow-500/70 w-7 m-[-0.5rem] rounded-full h-7">
                <h2 className="text-white ml-10 pt-1">MasterCard</h2>
              </div>
            </div>
          </section>
        </div>

        <div className="border relative z-10 mt-[-13rem] mx-5 h-63 rounded-3xl bg-linear-to-r from-fuchsia-600 to-blue-500"></div>
      </section>
    </>
  );
}

export default Toggle;
