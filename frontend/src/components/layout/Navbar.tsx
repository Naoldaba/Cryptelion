import React from 'react'
import Link from 'next/link'
import logo from '../../assets/cryptelion_logo.png'
import Image from 'next/image'
import { useAuth } from '@/context/AuthContext'

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth()

  return (
    <div>
      <header className="p-4 text-white navbarr">
        <div className="container flex justify-between h-16 mx-auto">
          <div className="flex justify-between w-full">
            <Link href="/" aria-label="Back to homepage" className="flex items-center pl-10">
              <Image src={logo} className='heroCaroImage w-20' alt='logo' />
            </Link>
            <ul className="items-stretch hidden space-x-3 lg:flex">
              <li className="flex">
                <Link href="/" className="flex cursor-pointer items-center px-4 -mb-1 font-semibold text-white hover:text-gray-300">Home</Link>
              </li>
              <li className="flex">
                <Link href="/portfolio" className="flex cursor-pointer items-center px-4 -mb-1 font-semibold text-white hover:text-gray-300">Portfolio</Link>
              </li>
              <li className="flex">
                <Link href="/alerts" className="flex cursor-pointer items-center px-4 -mb-1 font-semibold text-white hover:text-gray-300">Alerts</Link>
              </li>
            </ul>
          </div>

          <div className="hidden lg:flex items-center gap-3 pr-10 whitespace-nowrap">
            {isAuthenticated ? (
              <>
                <span className="font-semibold text-sm">{user?.name || user?.email}</span>
                <button
                  onClick={logout}
                  className="px-4 py-1.5 rounded bg-white text-black font-semibold text-sm hover:bg-gray-200 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="font-semibold text-sm hover:text-gray-300">Login</Link>
                <Link
                  href="/register"
                  className="px-4 py-1.5 rounded bg-white text-black font-semibold text-sm hover:bg-gray-200 transition"
                >
                  Sign up
                </Link>
              </>
            )}
          </div>

          <button className="p-0 relative left-4 lg:hidden">
            <div className="dropdown">
              <label tabIndex={0} className="btn btn-ghost btn-circle text-white">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" /></svg>
              </label>
              <div className='w-32 sm:w-56'>
                <ul tabIndex={0} className="menu menu-compact dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52">
                  <li><Link className="text-black" href="/">Home</Link></li>
                  <li><Link className="text-black" href="/portfolio">Portfolio</Link></li>
                  <li><Link className="text-black" href="/alerts">Alerts</Link></li>
                  {isAuthenticated ? (
                    <li><a className="text-black" onClick={logout}>Logout</a></li>
                  ) : (
                    <>
                      <li><Link className="text-black" href="/login">Login</Link></li>
                      <li><Link className="text-black" href="/register">Sign up</Link></li>
                    </>
                  )}
                </ul>
              </div>
            </div>
          </button>
        </div>
      </header>
    </div>
  )
}

export default Navbar
