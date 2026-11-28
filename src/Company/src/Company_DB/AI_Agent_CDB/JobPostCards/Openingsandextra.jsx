import React, { useContext, useState } from 'react'
import {Context} from '../../../Company_Context/Company_Context.jsx'
const Openingsandextra=()=>{
    const{ai_curr_act,setAi_curr_act}=useContext(Context)
    return(
        <div className='flex flex-col gap-3 flex-wrap'>
              <h2 className='text-2xl text-[#1B2340] font-extrabold'>Openings and extras</h2>
              <h4 className=' text-[#6B7391] '>Last step. Then I will write your job post.</h4>
               <div className='flex w-full flex-col gap-1'>
                    <h4 className='text-sm text-[#1B2340] font-semibold'>How many openings are there, and what is the last date to apply?</h4>
                    <div className='w-full flex flex-col md:flex-row gap-5'>
                         <input type='text' placeholder='Openings '   onChange={(e)=>{(e.target.value)}}
                             className='w-full rounded-xl flex p-2 border  border-gray-200
                              focus:border-[#3D5AFE] focus:ring-1 focus:ring-[#3D5AFE] outline-none bg-[#F5F6FA]'/>
                         <input type='date'   onChange={(e)=>{(e.target.value)}}
                           className='w-full rounded-xl flex p-2 border  border-gray-200
                               focus:border-[#3D5AFE] focus:ring-1 focus:ring-[#3D5AFE] outline-none bg-[#F5F6FA]'/>
                    </div>
                   
                </div>
                <div>
                   <h4 className='text-sm text-[#1B2340] font-semibold'>Anything else candidates should know?(Optional)</h4>
                    <textarea type='text' rows={3}  placeholder='e.g.free lunch ,flexible hours' onChange={(e)=>{}}
                           className='w-full rounded-xl flex p-2 border  border-gray-200
                               focus:border-[#3D5AFE] focus:ring-1 focus:ring-[#3D5AFE] outline-none bg-[#F5F6FA]'/>
                </div>
                 <div className='flex justify-between items-center'>
                         <button className='flex items-center py-3 px-5  font-semibold rounded-xl bg-[#E8ECFF]  text-[#3D5AFE]'
                           onClick={()=>setAi_curr_act('skillsandpay')}
                         >Back</button>
                        <button className='flex items-center py-3 px-5  font-semibold rounded-xl bg-[#3D5AFE] text-white'
                          onClick={()=>setAi_curr_act('Review job')}
                        >Write my job post</button>
                </div>

        </div>
    )
}
export default Openingsandextra