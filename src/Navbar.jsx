import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="w-full bg-white shadow-md rounded-t-2xl px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-0">
      <div className="text-xl font-bold text-violet-400 select-none">
        LOGO <span className="text-violet-600">NAME</span>
      </div>
      <ul className="flex flex-col md:flex-row gap-2 md:gap-6 items-start md:items-center font-medium">
        <li>
          <NavLink to="/" end className={({isActive}) => isActive ? 'bg-violet-100 text-violet-600 rounded-full px-4 py-1' : 'text-violet-400 hover:text-violet-600 px-4 py-1 rounded-full transition'}>Home</NavLink>
        </li>
        <li>
          <NavLink to="/about" className={({isActive}) => isActive ? 'bg-violet-100 text-violet-600 rounded-full px-4 py-1' : 'text-violet-400 hover:text-violet-600 px-4 py-1 rounded-full transition'}>About</NavLink>
        </li>
        <li>
          <NavLink to="/service" className={({isActive}) => isActive ? 'bg-violet-100 text-violet-600 rounded-full px-4 py-1' : 'text-violet-400 hover:text-violet-600 px-4 py-1 rounded-full transition'}>Service</NavLink>
        </li>
        <li>
          <NavLink to="/contact" className={({isActive}) => isActive ? 'bg-violet-100 text-violet-600 rounded-full px-4 py-1' : 'text-violet-400 hover:text-violet-600 px-4 py-1 rounded-full transition'}>Contact</NavLink>
        </li>
      </ul>
      <div className="text-xl text-violet-400 ml-auto md:ml-0">
        <span role="img" aria-label="search">🔍</span>
      </div>
    </nav>
  );
}

export default Navbar;
