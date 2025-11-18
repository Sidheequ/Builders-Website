import React from 'react'
import './Home.css'
import banner from '../../assets/banner.png'
const Home = () => {
  return (
    <div className="home">
        <div className="home-container">
            <div className="home-banner">
                <img src={banner} alt="banner" />
            </div>
        </div>
    </div>
  )
}

export default Home