import React, { useContext } from 'react'
import { useState } from 'react'
import { Context } from '../../Company_Context/Company_Context.jsx'
import Ask_AI from './Cards/Ask_AI.jsx'

const MainAIAgent=()=>{
 const{PostJob_active,setPostJob_active}=useContext(Context)
 const[AI_mode_selection,setAI_mode_selection]=useState('Ask AI')

    return(
    
         <div className='w-full  flex  flex-col  px-18 py-10 gap-10 '>
            <div className='w-full flex flex-wrap justify-between'>
                <div className='flex gap-2'>
                    <button className={`p-2 rounded-xl text-sm font-bold shrink-0 ${AI_mode_selection==='Ask AI' ?" text-white  bg-[#3D5AFE] ":" bg-[#E8ECFF]  text-[#3D5AFE] "}`}
                            onClick={()=>{setAI_mode_selection('Ask AI')}}
                             >Ask AI</button>
                    <button  className={`p-2 rounded-xl text-sm font-bold shrink-0 ${AI_mode_selection==='Job description' ?" text-white  bg-[#3D5AFE] ":" bg-[#E8ECFF]  text-[#3D5AFE] "}`}
                            onClick={()=>{setAI_mode_selection('Job description')}}
                            >Job description</button>
                    <button  className={`p-2 rounded-xl text-sm font-bold shrink-0 ${AI_mode_selection==='Shortlist' ?" text-white  bg-[#3D5AFE] ":" bg-[#E8ECFF]  text-[#3D5AFE] "}`}
                            onClick={()=>{setAI_mode_selection('Shortlist')}}
                            >Shortlist</button>
                    <button  className={`p-2 rounded-xl text-sm font-bold shrink-0  ${AI_mode_selection==='Candidate insights' ?" text-white  bg-[#3D5AFE] ":" bg-[#E8ECFF]  text-[#3D5AFE] "}`}
                            onClick={()=>{setAI_mode_selection('Candidate insights')}}
                            >Candidate insights</button>
                </div>
               
                <div className=''>
                    <button className='text-white  bg-[#3D5AFE] p-3 rounded-xl text-sm font-bold '
                            onClick={()=>{setPostJob_active('Active')}}>Post a job</button>
                </div>
            </div>
            <div className='w-full'>
                <div><Ask_AI/></div>

            </div>
               
                
        </div>
 
    )
}
export default MainAIAgent