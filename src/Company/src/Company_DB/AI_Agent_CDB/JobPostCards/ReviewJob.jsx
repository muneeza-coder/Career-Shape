import React, { useContext, useState } from 'react'
import {Context} from '../../../Company_Context/Company_Context.jsx'
const ReviewJob=()=>{
    const{publish,setPublish}=useContext(Context)
    const{ai_curr_act,setAi_curr_act}=useContext(Context)
       return(
        <div  className='flex flex-col gap-3 flex-wrap'>
            <h1 className='text-2xl text-[#1B2340] font-extrabold'>Review your job post</h1>
            <h4 className=' text-[#6B7391] '>Career Shape AI wrote this draft from your answers. Read it, edit anything you like then publish.</h4>
            <div className='w-full '>
                
                <div className=' flex flex-row gap-2 w-fit  '>
                    <button
                          className={`  flex flex-row  w-fit rounded-xl
                             cursor-pointer   p-3  items-center  justify-center
                              ${publish === "Post job" ?
                                "text-[#3D5AFE]  border-2  border-[#3D5AFE] bg-[#E8ECFF]" :
                                  "text-[#1B2340] bg-[#FFFFFF]  border-2 border-[#d4d5d6]"
                                }   
                              `}
                       onClick={() => setSelected("Post job")}>
                          <h1 className='font-semibold ' >Job post</h1>
                    </button>
                    <button
                            className={`  flex flex-row w-fit rounded-xl
                               cursor-pointer p-3  items-center justify-center
                                   ${publish === "Advertisement" ?
                                       "text-[#3D5AFE]  border-2  border-[#3D5AFE] bg-[#E8ECFF]" :
                                        "text-[#1B2340] bg-[#FFFFFF] border-2 border-[#d4d5d6]"
                                    }  `}
                           onClick={() => setSelected("Advertisement")}
                       >
                         <h1 className='font-semibold ' >Advertisement</h1>
                    </button>
                </div>
                <div>

                </div>
            </div>
            <div>
                 <button className='flex items-center py-3 px-5  font-semibold rounded-xl bg-[#E8ECFF]  text-[#3D5AFE]'
                           onClick={()=>setAi_curr_act('Job basics')}
                         >Change data</button>
            </div>    
            
        </div>
       )
}
export default ReviewJob