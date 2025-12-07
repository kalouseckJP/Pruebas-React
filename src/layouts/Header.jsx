export default function Header({ sidebarToggle }) {
  return (
    <div className='z-10 bg-gray-500 border-gray-800 min-w-full grid items-center absolute top-0 left-0'>
      <button type='button' className="cursor-pointer m-2 p-2 w-fit h-fit" onClick={sidebarToggle} title="Sidebar">
        <span>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="white" className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </span>
      </button>
    </div>
  );
}