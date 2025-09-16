import React from 'react';
import {
  Footer as FlowbiteFooter,
  FooterBrand,
  FooterCopyright,
  FooterDivider,
  FooterIcon,
  FooterLink,
  FooterLinkGroup,
  FooterTitle,
} from 'flowbite-react';

function Footer() {
  return (
    <FlowbiteFooter container className="rounded-none fixed bottom-0 left-0 right-0 z-50">
      <div className="w-full">
        <div className="grid w-full justify-between sm:flex sm:justify-between md:flex md:grid-cols-1">
          <div>
            <FooterBrand
              href="https://flowbite.com"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3BWNYDtgru6DYpCGCOT1zupVf_QG-GbTAYg&s"
              alt="Flowbite Logo"
              name="DiscountCalculator"
            />
          </div>
          <div className="grid grid-cols-2 gap-8 sm:mt-4 sm:grid-cols-3 sm:gap-6">
            <div>
            
            </div>
            <div>
            
            </div>
            <div>
              
            </div>
          </div>
        </div>

        <FooterDivider />

        <div className="w-full sm:flex sm:items-center sm:justify-between">
          <FooterCopyright
            href="#"
            by="DiscountApp™"
            year={2025}
          />
       
        </div>
      </div>
    </FlowbiteFooter>
  );
}

export default Footer;
