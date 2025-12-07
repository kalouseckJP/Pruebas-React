export default function Column({ children }) {
  return (
    <div className='min-h-screen shadow w-full bg-black/50 border-gray-800 flex flex-col pt-14 px-4'>
      {children}
    </div>
  );
}