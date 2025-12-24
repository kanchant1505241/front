import React from 'react'
import { Link } from 'react-router-dom'
import { Button } from './ui/button'

const NavBar = () => {
    return (
        <div>
         

            <nav className="flex items-top justify-center ">

                <img src="./logo.png" className="w-40 cursor-pointer  " alt="logo" />
                <ul className="flex-1 text-center">

                    <li className="list-none inline-block px-5">
                      <Link to="/form" className="no-underline text-white px-2">Form</Link>
                    </li>

                    <li className="list-none inline-block px-5">
                      <Link to="/product" className="no-underline text-white px-2">Product</Link>
                    </li>

                    <li className="list-none inline-block px-5">
                      <Link to="/contact" className="no-underline text-white px-2">Contact</Link>
                    </li>

                    <li className="list-none inline-block px-5">
                      <Link to="/productdetails" className="no-underline text-white px-2">Details</Link>
                    </li>

                </ul>
             <Button>Helo</Button>

            </nav>
        </div>

    )
}

export default NavBar
