export default function CardButton({ children, id='', className='', highlighted=0}) {
  return (
    <div className={`md:w-fit h-fit rounded-xl shadow border-gray-800 border hover:bg-amber-300 m-1 ${className} ${highlighted ? "bg-yellow-300" : "bg-gray-800"} duration-250 cursor-pointer`} id={id}>
      {children}
    </div>
  );
}