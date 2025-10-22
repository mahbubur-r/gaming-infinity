import React, { Suspense } from 'react';
import OurApp from '../OurApp/OurApp';
import { Link } from 'react-router';

const OurApps = ({ appsData }) => {
    // console.log(appsData);
    const top8Apps = appsData.slice(0, 8); // Show only first 8 apps

    return (
        <div>
            <h1 className='text-4xl font-bold text-center mt-15'>Trending Games</h1>
            <p className='text-lg text-center mt-1'>Explore All Trending Games on the Market developed by us</p>
            <Suspense fallback={<span>Loading...</span>}>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-10 p-3  md:max-w-[2500px] mx-auto'>
                    {
                        top8Apps.map(singleAppData => <OurApp singleAppData={singleAppData} key={singleAppData.id}></OurApp>)
                    }
                </div>
            </Suspense>
            <div className='text-center md:mt-10'>
                <Link to='/apps'><button className=" btn my-5 text-xl text-white bg-gradient-to-r from-[#b413e1] to-[#8a0cb0]"> Show All Games</button></Link>
            </div>
        </div>
    );
};

export default OurApps;