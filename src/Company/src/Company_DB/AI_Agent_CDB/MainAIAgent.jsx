import React, { useContext } from 'react'
import { useState } from 'react'
import { Context } from '../../Company_Context/Company_Context.jsx'
import Ask_AI from './Cards/Ask_AI.jsx'
import Job_writer from './Cards/Job_description_writer.jsx'
import Shortlisted from './Cards/Shortlisted.jsx'
import Candidate_insights from './Cards/Candidates_insight.jsx'
import { useNavigate } from 'react-router-dom'

const MainAIAgent=()=>{
    const navigate=useNavigate()
 const{PostJob_active,setPostJob_active}=useContext(Context)
 const[AI_mode_selection,setAI_mode_selection]=useState('Ask AI')

    return(
    
         <div className='w-full  flex  flex-col  px-10 py-10 gap-10 '>
            <div className='w-full flex flex-col lg:flex-row justify-between gap-5'>
                <div className='flex flex-wrap gap-2'>
                    <button className={`py-1 px-3 rounded-xl text-[12px] font-bold shrink-0 ${AI_mode_selection==='Ask AI' ?" text-white  bg-[#3D5AFE] ":" bg-[#E8ECFF]  text-[#3D5AFE] "}`}
                            onClick={()=>{setAI_mode_selection('Ask AI')}}
                             >Ask AI</button>
                    <button  className={`py-1 px-3 rounded-xl text-[12px] font-bold shrink-0 ${AI_mode_selection==='Job description' ?" text-white  bg-[#3D5AFE] ":" bg-[#E8ECFF]  text-[#3D5AFE] "}`}
                            onClick={()=>{setAI_mode_selection('Job description')}}
                            >Job description</button>
                    <button  className={`py-1 px-3 rounded-xl text-[12px] font-bold shrink-0 ${AI_mode_selection==='Shortlist' ?" text-white  bg-[#3D5AFE] ":" bg-[#E8ECFF]  text-[#3D5AFE] "}`}
                            onClick={()=>{setAI_mode_selection('Shortlist')}}
                            >Shortlist</button>
                    <button  className={`py-1 px-3 rounded-xl text-[12px] font-bold shrink-0  ${AI_mode_selection==='Candidate insights' ?" text-white  bg-[#3D5AFE] ":" bg-[#E8ECFF]  text-[#3D5AFE] "}`}
                            onClick={()=>{setAI_mode_selection('Candidate insights')}}
                            >Candidate insights</button>
                </div>
               
                <div className=''>
                    <button className='text-white w-full sm:w-fit bg-[#3D5AFE] py-2 px-4 rounded-xl text-sm font-bold '
                            onClick={()=>{setPostJob_active('Active')
                                 navigate('Company_AI_Agent/Post_Job')
                            }
                                      
                                        }>+ Post a job</button>
                </div>
            </div>
            <div className='w-full'>
                <div className={`${AI_mode_selection==='Ask AI'?"":"hidden"}`}><Ask_AI/></div>
                <div className={`${AI_mode_selection==='Job description'?"":"hidden"}`}><Job_writer/></div>
                <div className={`${AI_mode_selection==='Shortlist'?"":"hidden"}`}><Shortlisted/></div>
                <div className={`${AI_mode_selection==='Candidate insights'?"":"hidden"}`}><Candidate_insights/></div>
            </div>
               
                
        </div>
 
    )
}
export default MainAIAgent