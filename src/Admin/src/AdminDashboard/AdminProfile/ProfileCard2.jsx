import React, { useState } from 'react'
import CountUp from '../../../../Countup'
import { useLocation } from "react-router-dom"
const ProfileCard2 = () => {
    //     1. useLocation() gets the current navigation location.
    // 2. location.key changes when React Router creates a new location entry.
    // 3. The changed key makes React create a fresh CountUp component.
    // 4. useState(0) starts the counter from zero.
    // 5. setInterval() increases the number every 20 milliseconds.         otherwise on page going it ocount not work
    const [verify, setverify] = useState(24)
    const [review, setreview] = useState(18)
    const [flags, setflags] = useState(3)
    const [requests, setrequests] = useState(7)
    const location = useLocation()
    return (
        // <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 '>
        <div className='grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3 '>

            {/* // <div className='w-full flex flex-wrap gap-3 sm:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 '> */}
            <div className='border border-gray-300 p-5  hover:shadow-xl hover:shadow-[#4A3AFF]/20 hover:scale-95 flex flex-col justify-center items-start gap-2 rounded-xl bg-white'>
                <h3 className='font-extrabold text-3xl text-[#1B2340]'><CountUp key={location.key} users={verify}></CountUp></h3>
                <p className='text-[#6B7391] text-xs'>Companies verified</p>
            </div>
            <div className='border border-gray-300 p-5  hover:shadow-xl hover:shadow-[#4A3AFF]/20 hover:scale-95 flex flex-col justify-center items-start gap-2 rounded-xl bg-white'>
                <h3 className='font-extrabold text-3xl text-[#1B2340]'><CountUp key={location.key} users={review}></CountUp></h3>
                <p className='text-[#6B7391] text-xs'>Posting reviewed</p>
            </div>
            <div className='border border-gray-300 p-5  hover:shadow-xl hover:shadow-[#4A3AFF]/20 hover:scale-95 flex flex-col justify-center items-start gap-2 rounded-xl bg-white'>
                <h3 className='font-extrabold text-3xl text-[#1B2340]'><CountUp key={location.key} users={flags}></CountUp></h3>
                <p className='text-[#6B7391] text-xs'>Flags resolved</p>
            </div>
            <div className='border border-gray-300 p-5  hover:shadow-xl hover:shadow-[#4A3AFF]/20 hover:scale-95 flex flex-col justify-center items-start gap-2 rounded-xl bg-white'>
                <h3 className='font-extrabold text-3xl text-[#1B2340]'><CountUp key={location.key} users={requests}></CountUp></h3>
                <p className='text-[#6B7391] text-xs'>Open requests</p>
            </div>

        </div>
    )
}

export default ProfileCard2
