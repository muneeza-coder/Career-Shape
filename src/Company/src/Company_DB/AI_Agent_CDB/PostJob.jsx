import React, { useContext } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import JobBasic from './JobPostCards/JobBasic1.jsx'
import JobInfoCard from './JobPostCards/JobInfoCard.jsx'
import logo from '../../../../assets/logo1.svg'
import { Context } from '../../Company_Context/Company_Context'
import Employment_detail from './JobPostCards/Employment_details.jsx'
import Requirements from './JobPostCards/Requirements.jsx'
import SkillsandPay from './JobPostCards/Skills&Pay.jsx'
import Openingandextra from './JobPostCards/Openingsandextra.jsx'
import ReviewJob from './JobPostCards/ReviewJob.jsx'
const PostJob=()=>{
    const navigate=useNavigate()
      const{ai_curr_act,setAi_curr_act}=useContext(Context)
      const {Company_tab_click,setCompany_tab_Click}=useContext(Context)
      const {Tab,setTab}=useContext(Context)
       const{PostJob_active,setPostJob_active}=useContext(Context)
       const[count,setCount]=useState(1)
    return(
        <div  className='w-full flex  flex-col  px-18 py-4'>
            <div className='flex w-full  items-end justify-end'>
                    <button className='text-[#1B2340] text-3xl  bg-white border border-gray-300 rounded-full h-9 w-9 '
                      onClick={()=>{setPostJob_active('Not')
                                 setTab('AI Agent')
                                 setCompany_tab_Click('AI Agent')
                                 navigate('Company_AI_Agent')

                      }}
                     >×</button>
                       
            </div>
            <div className='w-full px-23  flex flex-col gap-5'>  
              <div className='flex flex-col flex-wrap gap-2  '>
                 <div>
                 <img src={logo} className='hidden sm:flex h-10  w-40  mb-3'></img>
               
                 </div>
                 <div className='h-[8px] w-full bg-amber-500 rounded-full'></div>
                 <h4 className='text-[13px] font-sm text-gray-500'> Step {count} of 5</h4>
                 
              </div>

              <div className=' w-full flex flex-wrap gap-10 flex-col xl:flex-row items-start justify-start'>
                  <div className=' w-[630px] h-fit flex flex-wrap flex-col rounded-xl border border-gray-200 bg-white p-5'>
                    <div className={`${ai_curr_act==='Job basics'?'':'hidden'}`}> <JobBasic/></div>
                    <div className={`${ai_curr_act==='employment_detail'?'':'hidden'}`}> <Employment_detail/></div>
                    <div className={`${ai_curr_act==='Requirements'?'':'hidden'}`}> <Requirements/></div>
                    <div className={`${ai_curr_act==='skillsandpay'?'':'hidden'}`}> <SkillsandPay/></div>
                    <div className={`${ai_curr_act==='openingandextra'?'':'hidden'}`}> < Openingandextra/></div>
                    <div className={`${ai_curr_act==='Review job'?'':'hidden'}`}> < ReviewJob/></div>
       
                  </div>
                  <div className=' w-[260px] h-fit flex flex-col rounded-xl border border-gray-200 bg-white p-2'>
                     <JobInfoCard/>
                  </div>
              </div>
            </div>  
        </div>
    )
}
export default PostJob