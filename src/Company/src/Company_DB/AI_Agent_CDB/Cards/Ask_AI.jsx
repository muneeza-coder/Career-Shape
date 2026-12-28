import React from 'react'
import logo from '../../../assets/logo.jpeg'
const Ask_AI=()=>{
    const AI_question=[{'question':['Create a new job post','improve your job description','Show my published jobs']}]
    return(
        <div className='flex gap-5 flex-col'>
            <div className='bg-white  flex flex-col md:flex-row full p-3 rounded-xl border border-gray-200 border-t-4  border-t-[#3D5AFE] justify-between'>
                
                <div className='flex gap-5 p-2'>
                    <div className='shrink-0'>
                        <img src={logo} className='  h-10  w-10 shrink-0 '></img>
                    </div>
                    <div>
                        <h1 className='text-xl font-bold text-[#1B2340] rounded-xl'>Career Shape AI Assistant</h1>
                        <h4 className='text-[13px] text-gray-400 '>Your intelligent assistant for recruitment,
                             job managment skill matching and system support</h4>
                    </div>
                   
                </div>
                <div className=' '>
                    <button className='py-2 px-4   bg-[#E8ECFF] text-[#1B2340] rounded-xl font-bold'> + New chat</button>
                </div>
               
            </div>
            <div className='rounded-xl bg-white  border border-gray-200'>
                <div className='p-5 flex gap-3 flex-col items-center justify-center'>
                    <h2 className='text-[#1B2340] text-2xl font-bold'>Career Shape AI Assistant</h2>
                    <h4 className='text-gray-500 text-[14px]'>Hello! I am Career Shape AI Assistant. I can help you create job posts, 
                        improve job descriptions, review applicants, create job-related tests, 
                        find the skills a position needs, and understand your recruitment statistics.
                         How can I help you today?</h4>
                         <div className='grid  gap-5 w-full'>
                           {AI_question.map((elem,index)=>{
                            return(
                                // <button key={index} className='rounded-xl p-3 border border-gray-100 text-[#1B2340] bg-amber-200 '>{elem.question}</button>
                                <div className='flex  gap-4 '>
                                    {elem.question.map((elem,index)=>{
                                        return(
                                            <button key={index} className='rounded-xl p-3 hover:bg-[#E8ECFF] hover:border-[#3D5AFE] hover:border border border-gray-200 text-[#1B2340] text-sm font-semibold '>{elem}</button>
                                        )
                                    })}
                                    </div>
                            )
                           })}
                         </div>
                </div>
                <div className='w-full bg-white p-3 mb-2 mt-2 border-t border-t-gray-200 flex gap-4'>
                    <input placeholder='Search for jobs, jobseekers, job applications  ' 
                           className=' w-full flex  p-2  bg-[#F5F6FA] rounded-xl focus:border-[#3D5AFE] focus:ring-1 focus:ring-[#3D5AFE] outline-none border border-gray-200 '/>
                    <button className='py-2 px-4 rounded-full font-bold shrink-0 text-white  bg-[#3D5AFE]'>Send</button>
                </div>

            </div>
        </div>
    )
}
export default Ask_AI