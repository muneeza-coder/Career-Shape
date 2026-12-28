import React from 'react'
const Job_writer=()=>{
    return(
        <div className='w-full h-fit flex flex-col gap-4 '>
            <div>
                <h1 className='text-3xl font-bold text-[#1B2340]'>Job description writer</h1>
            </div>
            <div className='w-full bg-white h-fit p-5 rounded-xl flex  flex-col gap-2 border border-gray-200'>
                <h2 className='font-bold'>AI job description generator</h2>
                <div className='flex flex-col gap-2'>
                    <h3 className='font-bold text-[14px]'>Job title</h3>
                    <input type='text' placeholder='e.g. Frontend developer' className=' w-full  flex  p-2   bg-[#F5F6FA] rounded-xl focus:border-[#3D5AFE] focus:ring-1 focus:ring-[#3D5AFE] outline-none border border-gray-200 '/>
                </div>
                <div className='flex flex-col gap-2'>
                    <h3 className='font-bold text-[14px]'>Key skills</h3>
                    <input type='text' placeholder='e.g. react, css, testing' className='w-full flex  p-2  bg-[#F5F6FA] rounded-xl focus:border-[#3D5AFE] focus:ring-1 focus:ring-[#3D5AFE] outline-none border border-gray-200'/>
                </div>
                <div className='flex flex-col p-4 gap-4 rounded-xl border-l-4 border-l-[#3D5AFE] border border-[#E4E7F1] '>
                   <h1 className='font-bold '>Generated description</h1>
                   {/* <input type='text' placeholder='e.g. ' className='w-full flex  p-2  bg-[#F5F6FA] rounded-xl focus:border-[#3D5AFE] focus:ring-1 focus:ring-[#3D5AFE] outline-none border border-gray-200'/> */}
                   <button className=' w-fit flex justify-center items-center rounded-xl bg-[#E8ECFF] text-[#3D5AFE] px-5 py-3 text-[15px]  font-semibold  hover:shadow-xl hover:shadow-[#4A3AFF]/20 hover:scale-95'>Run AI</button>
                </div>
            </div>
            
        </div>
    )
}
export default Job_writer