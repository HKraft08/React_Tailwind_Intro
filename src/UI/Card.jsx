export default function Card({ image, title, description, buttonText }) {
  return (
    <div className="flex flex-col w-[20%] h-80 m-5 bg-gray-200 rounded-2xl shadow-xl">
      <div className="w-full overflow-hidden h-30">
        <img src={image} alt={title} className="w-full h-full rounded-2xl object-cover"/>
      </div>

      <div className="p-4 text-2xl">{title}</div>

      <div className="p-4 text-sm">{description}</div>

      <div className="bg-green-400 text-sm rounded-full uppercase px-10 py-3 text-white self-center :hover cursor-pointer">
        {buttonText}
      </div>
    </div>
  );
}
