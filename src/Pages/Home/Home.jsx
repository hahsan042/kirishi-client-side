import React from 'react';
import Nav from '../../Component/Nav';
import useProduct from '../../Hook/useProducts';
import HeroSection from '../../Component/HeroSection';


const Home = () => {

  const data=useProduct()
  console.log(data.products);
  
    return (
        <div>
        <HeroSection></HeroSection>
        </div>
    );
};

export default Home;