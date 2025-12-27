import React from 'react'

function Navbar() {
  return (
    <div>
         <nav className="flex justify-between items-center px-8 py-4 bg-gray-100 shadow-md">
      {/* Left Side - Logo / Title */}
      <div className="text-xl font-bold text-gray-800">
        full stack web development
      </div>
      <ul className="flex gap-6 list-none text-block-300 font-medium">
        <li className="hover:text-blue-600 cursor-pointer ">Home</li>
        <li className="hover:text-blue-600 cursor-pointer">About</li>
        <li className="hover:text-blue-600 cursor-pointer">Products</li>
        <li className="hover:text-blue-600 cursor-pointer">Contact</li>
      </ul>
    </nav>
          

                  
      
    </div>
  )
}

export default Navbar

