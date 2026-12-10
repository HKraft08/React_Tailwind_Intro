import colleagues from "../assets/images/colleagues.jpg";

export default function Content() {
  return (
    <>
      <div className="flex items-center h-120 px-[20%] ">
        <div className="flex flex-col w-1/2">
          <div className="font-semibold text-3xl mb-10">
            <span className="underline decoration-green-400 underline-offset-20 decoration-5">We</span> are FNC
          </div>

          <div className="mb-10 text-lg/8">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa
            tenetur eveniet sunt, inventore blanditiis consectetur, magnam
            voluptas at omnis cumque expedita corporis, eaque hic dolorum
            officiis sit? Facere, ipsa autem?
          </div>

          <div className="bg-green-400 text-sm rounded-full uppercase px-10 py-3 text-white self-start :hover cursor-pointer ">
            read more
          </div>
        </div>

        <div>
          <img src={colleagues} alt="Colleagues" />
        </div>
      </div>
    </>
  );
}
