import React from 'react'
const Candidate_insights=()=>{
    return(
        <div className='w-full h-fit flex flex-col gap-4 '>
            <h1 className='text-3xl font-bold text-[#1B2340]'>Candidate insights</h1>
            <input type='text' placeholder='e.g. ' className='w-full flex  p-2  bg-[#F5F6FA] rounded-xl focus:border-[#3D5AFE] focus:ring-1 focus:ring-[#3D5AFE] outline-none border border-gray-200'/>
            <div className='flex flex-col p-4 gap-4 hover:shadow-xl hover:shadow-[#4A3AFF]/20 hover:scale-100 rounded-xl bg-[#fff] border-l-4 border-l-[#3D5AFE] border border-[#E4E7F1] '>
                <h1 className='font-bold '>Match explanation</h1>
                {/* <input type='text' placeholder='e.g. ' className='w-full flex  p-2  bg-[#F5F6FA] rounded-xl focus:border-[#3D5AFE] focus:ring-1 focus:ring-[#3D5AFE] outline-none border border-gray-200'/> */}
                <button className=' w-fit flex justify-center items-center rounded-xl bg-[#E8ECFF] text-[#3D5AFE] px-5 py-3 text-[15px]  font-semibold  hover:shadow-xl hover:shadow-[#4A3AFF]/20 hover:scale-95'>Run AI</button>
            </div>
            <div className='flex flex-col p-4 gap-4 hover:shadow-xl hover:shadow-[#4A3AFF]/20 hover:scale-100 rounded-xl bg-[#fff] border-l-4 border-l-[#3D5AFE] border border-[#E4E7F1] '>
                <h1 className='font-bold '>Candidate summary</h1>
                {/* <input type='text' placeholder='e.g. ' className='w-full flex  p-2  bg-[#F5F6FA] rounded-xl focus:border-[#3D5AFE] focus:ring-1 focus:ring-[#3D5AFE] outline-none border border-gray-200'/> */}
                <button className=' w-fit flex justify-center items-center rounded-xl bg-[#E8ECFF] text-[#3D5AFE] px-5 py-3 text-[15px]  font-semibold  hover:shadow-xl hover:shadow-[#4A3AFF]/20 hover:scale-95'>Run AI</button>
            </div>
            <div className='flex flex-col p-4 gap-4 hover:shadow-xl hover:shadow-[#4A3AFF]/20 hover:scale-100  rounded-xl bg-[#fff] border-l-4 border-l-[#3D5AFE] border border-[#E4E7F1] '>
                <h1 className='font-bold '>Interview quetions</h1>
                {/* <input type='text' placeholder='e.g. ' className='w-full flex  p-2  bg-[#F5F6FA] rounded-xl focus:border-[#3D5AFE] focus:ring-1 focus:ring-[#3D5AFE] outline-none border border-gray-200'/> */}
                <button className=' w-fit flex justify-center items-center rounded-xl bg-[#E8ECFF] text-[#3D5AFE] px-5 py-3 text-[15px]  font-semibold  hover:shadow-xl hover:shadow-[#4A3AFF]/20 hover:scale-95'>Run AI</button>
            </div>
        </div>
    )
}
export default  Candidate_insights 