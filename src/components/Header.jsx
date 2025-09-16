import React from 'react'


import { Button, Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";
function Header() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      <Navbar fluid  className="bg-white text-gray-900 m-0 p-7">
      <NavbarBrand href="https://flowbite-react.com">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3BWNYDtgru6DYpCGCOT1zupVf_QG-GbTAYg&s" className="mr-3 h-6 sm:h-9" alt="Flowbite React Logo" />
        <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">Discount Calculator</span>
      </NavbarBrand>
      <div className="flex md:order-2">
       
        <NavbarToggle />
      </div>
     
    </Navbar>
    </div>
  )
}

export default Header
