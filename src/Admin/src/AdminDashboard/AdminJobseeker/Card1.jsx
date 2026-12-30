import React, { useState } from 'react'
import Countup from "../../../../Countup"
import { useLocation } from "react-router-dom"
const Card1 = () => {
    const [jobseeker, setjobseeker] = useState(85)
    const [applications, setapplications] = useState(45)
    const location = useLocation()
    return (
        <div className="flex gap-2 w-full ">
            <div className='border w-1/2 border-gray-300 hover:shadow-xl hover:shadow-[#4A3AFF]/20 hover:scale-95 px-5 py-8 flex flex-col justify-center items-start gap-3 rounded-xl bg-white'>
                <h3 className='font-extrabold text-3xl text-[#1B2340]'><Countup key={location.key} users={jobseeker}></Countup></h3>
                <p className='text-[#6B7391] text-xs'>Job seeker</p>
            </div>
            <div className='border w-1/2 border-gray-300 hover:shadow-xl hover:shadow-[#4A3AFF]/20 hover:scale-95 px-5 py-8 flex flex-col justify-center items-start gap-3 rounded-xl bg-white'>
                <h3 className='font-extrabold text-3xl text-[#1B2340]'><Countup key={location.key} users={applications}></Countup></h3>
                <p className='text-[#6B7391] text-xs'>Applications</p>
            </div>
        </div>
    )
}

export default Card1