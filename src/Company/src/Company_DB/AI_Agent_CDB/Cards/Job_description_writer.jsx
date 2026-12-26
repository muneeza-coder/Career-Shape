import React from 'react'
const Job_writer=()=>{
    return(
        <div className='w-full h-fit'>
              <div>
                <h1 className='text-3xl font-bold text-[#1B2340]'>Job description writer</h1>
              </div>
              <div className='w-full bg-white h-fit'>
                <h2>AI job description generator</h2>
                <div>
                    <h3>Job title</h3>
                    <input type='text' placeholder='e.g. Frontend developer' className='w-full border border-gray-100 '/>
                </div>
                 <div>
                    <h3>Key skills</h3>
                    <input type='text' placeholder='e.g. Frontend developer' className='w-full border border-gray-100 '/>
                </div>
              </div>
        </div>
    )
}
export default Job_writer