import React from 'react';

import { Outlet } from 'react-router';
import Footer from '../Pages/Footer/Footer';
import Nav from '../Component/Nav';

const Mainlayout = () => {
    return (
      <div className='flex flex-col min-h-screen'>
       <div className="sticky top-0 z-50">   <Nav></Nav></div>
        <div className=' flex-1'> 
            <Outlet></Outlet>
        </div>
            <Footer></Footer>
      </div>
    );
};

export default Mainlayout;