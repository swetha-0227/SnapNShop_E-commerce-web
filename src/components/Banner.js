import React from 'react';
import './Banner.css';
import Offer from '../Images/Offer.png'

function Banner(){
    return(
        <div className="banner">
            <img src={Offer} alt ="Banner image"/>
            <marquee >
                <b>Get Sale ready | Exciting offers on the way. The sale is live now at 50% off for all groceries. Automotive essentials | Up to 80% off.</b>
            </marquee>
        </div>
    );
}

export default React.memo(Banner);