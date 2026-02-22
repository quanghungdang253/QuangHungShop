import React from "react";
import TitleIcon from "./components/TitleIcon";
import Menu from "./components/Menu";
import Map from "./components/Map";
import Search from "./components/Search";
import Cart from "./components/Cart";
import Login from "./components/Login";
import ContentMenu from "./components/ContentMenu";
function Header ()
{
    return (
  <div>   
     <div className="w-full  bg-[#d70018]"> 
        <div className="mx-auto w-[1280px] h-[72px] flex items-center gap-2">
                <TitleIcon/>
                <Menu />
                <Map />
                <Search />
                <Cart />
                <Login/>

        </div>
        </div>
         <div className="mx-auto w-[1280px]">
                <ContentMenu />
         </div>

     </div>
    )
}

export default Header;