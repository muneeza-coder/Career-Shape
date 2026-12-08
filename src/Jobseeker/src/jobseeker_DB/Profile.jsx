import React, { useState } from 'react'

const Profile = () => {
  const[edit,setEdit]=useState('Not')
  return (
    
        <div className="w-full flex flex-col gap-3 ml-7 mt-22 pr-5 mb-50 ">
         <div>
               <h3 className="text-[#1B2340] font-extrabold text-3xl">My Profile</h3>
               <p className="text-[#6B7391] text-medium ">Your personal details.</p>
         </div>
         {/* <div  className='bg-white w-full flex flex-col  justify-between border border-gray-200 px-2 py-4  lg:p-4 rounded-xl '> */}
         <div className='bg-white w-full flex flex-col sm:flex-row items-center justify-between border border-gray-200 px-2 py-4 lg:p-4 rounded-xl'>
                <div className='flex flex-row  '>
                    <div className=' w-25 h-25 sm:w-30 sm:h-30 text-4xl flex flex-nowrap  bg-blue-200 text-[#1B2340] rounded-full p-4 items-center justify-center' >
                        <h1 >R</h1>
                    </div>
                    <div className='flex flex-col px-2 xl:px-4 py-2 gap-2'>
                        <h3 className='text-[#1B2340] text-2xl font-bold'>rfft</h3>
                        <h3 className='text-[#6B7391]'>Add your details below.</h3>
                     
                        <div className='flex flex-row gap-2 '>
                            <h4 className='bg-green-200 rounded text-green-600 px-2 py-1 text-[80%] '>Job seeker</h4>
                            <h4 className='bg-blue-100 rounded text-blue-500 px-2 py-1 text-[80%]'>Active</h4>
                        </div>
                     
                    </div>
                    
                </div>  
                <div className='flex items-center flex-row  justify-end sm:justify-end gap-2'>
                          <button className={`${edit==='Not'?"bg-blue-500 text-white px-3 py-2 rounded-xl text-sm font-semibold":"hidden"}`}
                           onClick={()=>{setEdit('Edit')}}
                          >Edit profile</button>
                          <button className={`${edit==='Edit'?"bg-blue-500 text-white px-3 py-2 rounded-xl text-sm font-semibold":"hidden"}`}
                            onClick={()=>{setEdit('Not')}}
                            >Cancel</button>
                          <button className={`${edit==='Edit'?"bg-blue-500 text-white  px-3 py-2 rounded-xl text-sm font-semibold":"hidden"}`}
                              onClick={()=>{setEdit('Not')}}
                          >Save changes</button>
                </div>   
          </div>
          <div className=' grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3  w-full '>
                  <div className='border border-gray-300 hover:shadow-xl hover:shadow-[#4A3AFF]/20 hover:scale-95 p-5 flex flex-col justify-center items-start gap-2 rounded-xl bg-white'>
                        <h3 className="text-[#1B2340] font-extrabold text-3xl">0</h3>
                        <p className="text-[#6B7391] text-sm mt-3">Applications</p>
                  </div>
                  <div className='border border-gray-300 hover:shadow-xl hover:shadow-[#4A3AFF]/20 hover:scale-95 p-5 flex flex-col justify-center items-start gap-2 rounded-xl bg-white'>
                        <h3 className="text-[#1B2340] font-extrabold text-3xl">0</h3>
                         <p className="text-[#6B7391] text-sm mt-3">In interview</p>
                   </div>
                   <div className='border border-gray-300 hover:shadow-xl hover:shadow-[#4A3AFF]/20 hover:scale-95 p-5 flex flex-col justify-center items-start gap-2 rounded-xl bg-white'>
                        <h3 className="text-[#1B2340] font-extrabold text-3xl">0</h3>
                        <p className="text-[#6B7391] text-sm mt-3">Skills</p>
                   </div>
        
                 </div>
                
                  <div className='flex w-full gap-3'>
                    <div className='w-full flex flex-col lg:flex-row '>
                <div className='w-full flex flex-col bg-white gap-10 px-3 py-7 rounded-xl border border-gray-200'>
                  <div className='w-full '>
                    <h1  className='text-2xl font-semibold text-[#1B2340]'>Personal information</h1>
                  </div>

                  <div className='w-full flex flex-col lg:flex-row gap-10 lg:gap-2'>
                       <div className='w-full flex flex-col lg:w-1/2 gap-2 '>
                           <h1 className='text-sm font-bold text-[#1B2340]'>Full Name</h1>
                           <input type='text' className={`${edit==="Edit" ? "  flex  p-2 text-sm  bg-[#F5F6FA] rounded-xl focus:border-[#3D5AFE] focus:ring-1 focus:ring-[#3D5AFE] outline-none border border-gray-200":"hidden"}`}/>
                           <h1 className={`${edit==="Not" ? "text-sm  text-[#1B2340] ":"hidden"}`}> rfft</h1>
                       </div>
                       <div className='w-full flex flex-col lg:w-1/2 gap-2  '>
                           <h1  className='text-sm font-bold text-[#1B2340]'>Email</h1>
                           <input type="text" className={`${edit==="Edit" ? "  flex p-2 text-sm bg-[#F5F6FA] rounded-xl focus:border-[#3D5AFE] focus:ring-1 focus:ring-[#3D5AFE] outline-none border border-gray-200":"hidden"}`}/>
                           <h1 className={`${edit==="Not" ? "text-sm  text-[#1B2340]  ":"hidden"}`}>CC company</h1>
                       </div>
                  </div>

                   <div className='w-full flex flex-col lg:flex-row gap-10 lg:gap-2'>
                       <div className='w-full flex flex-col lg:w-1/2 gap-2 '>
                           <h1  className='text-sm font-bold text-[#1B2340]'>Phone</h1>
                           <input type='email' className={`${edit==="Edit" ? "  flex p-2 text-sm bg-[#F5F6FA] rounded-xl focus:border-[#3D5AFE] focus:ring-1 focus:ring-[#3D5AFE] outline-none border border-gray-200":"hidden"}`}/>
                           <h1 className={`${edit==="Not" ? "text-sm  text-[#1B2340]  ":"hidden"}`}>Not added</h1>
                       </div>
                       <div className='w-full flex flex-col lg:w-1/2 gap-2 '>
                           <h1  className='text-sm font-bold text-[#1B2340]'>City</h1>
                           <input type='number' className={`${edit==="Edit" ? "  flex p-2 text-sm bg-[#F5F6FA] rounded-xl focus:border-[#3D5AFE] focus:ring-1 focus:ring-[#3D5AFE] outline-none border border-gray-200":"hidden"}`}/>
                           <h1 className={`${edit==="Not" ? " text-sm  text-[#1B2340] ":"hidden"}`}>Not added</h1>
                       </div>
                  </div>
                  <div className='w-full flex flex-col lg:flex-row gap-10 lg:gap-2'>
                       <div className='w-full flex flex-col lg:w-1/2 gap-2 '>
                           <h1  className='text-sm font-bold text-[#1B2340]'>Job title you want</h1>
                           <input type="text" className={`${edit==="Edit" ? "  flex p-2 text-sm bg-[#F5F6FA] rounded-xl focus:border-[#3D5AFE] focus:ring-1 focus:ring-[#3D5AFE] outline-none border border-gray-200":"hidden"}`}/>
                           <h1 className={`${edit==="Not" ? "text-sm  text-[#1B2340]  ":"hidden"}`}>Not added</h1>
                       </div>
                       <div className='w-full flex flex-col lg:w-1/2 gap-2  '>
                           <h1  className='text-sm font-bold text-[#1B2340]'>Expected month salary</h1>
                           <input type="text" className={`${edit==="Edit" ? "  flex p-2 text-sm bg-[#F5F6FA] rounded-xl focus:border-[#3D5AFE] focus:ring-1 focus:ring-[#3D5AFE] outline-none border border-gray-200":"hidden"}`}/>
                           <h1 className={`${edit==="Not" ? " text-sm  text-[#1B2340] ":"hidden"}`}>Not added</h1>
                       </div>
                  </div>
                   <div className='w-full flex flex-col lg:flex-row gap-10 lg:gap-2'>
                       <div className='w-full  flex flex-col lg:w-1/2 gap-2 '>
                           <h1  className='text-sm font-bold text-[#1B2340]'>About me</h1>
                           <input type="text" className={`${edit==="Edit" ? "  flex p-2 text-sm bg-[#F5F6FA] rounded-xl focus:border-[#3D5AFE] focus:ring-1 focus:ring-[#3D5AFE] outline-none border border-gray-200":"hidden"}`}/>
                           <h1 className={`${edit==="Not" ? "text-sm  text-[#1B2340]  ":"hidden"}`}>Not added</h1>
                       </div>
                       {/* <div className='w-full flex flex-col lg:w-1/2 gap-2 '>
                           <h1  className='text-sm font-bold text-[#1B2340]'>Company size</h1>
                           <input type="number" className={`${edit==="click" ? "  flex p-2 text-sm bg-[#F5F6FA] rounded-xl focus:border-[#3D5AFE] focus:ring-1 focus:ring-[#3D5AFE] outline-none border border-gray-200":"hidden"}`}/>
                           <h1 className={`${edit==="not" ? " text-sm  text-[#1B2340] ":"hidden"}`}>CC company</h1>
                       </div> */}
                  </div>
                   {/* <div className='w-full flex flex-col lg:flex-row '>
                       <div className='w-full flex flex-col  gap-2 '>
                           <h1  className='text-sm font-bold text-[#1B2340]'>About company</h1>
                           <textarea row={3} type="text" className={`${edit==="click" ? "  flex p-2 text-sm bg-[#F5F6FA] rounded-xl focus:border-[#3D5AFE] focus:ring-1 focus:ring-[#3D5AFE] outline-none border border-gray-200":"hidden"}`}/>
                           <h1 className={`${edit==="not" ? "text-sm  text-[#1B2340]  ":"hidden"}`}> BB company</h1>
                       </div>
                      
                  </div> */}
                </div>
                </div>
                <div className='w-full flex flex-col gap-3'>
                 <div className=' w-full  h-fit flex flex-col gap-3 p-3 bg-white rounded-xl border border-gray-200'>
                    <div className='w-full pb-3 '>
                        <h1 className='text-2xl font-semibold text-[#1B2340]'>Account</h1>
                    </div>
                    <div className='w-full flex flex-col justify-between gap-3'>
                        <div className='w-full flex justify-between items-center'>
                            <div className='flex flex-col gap-2'>
                               <h1  className=' font-bold text-[rgb(27,35,64)]'>Account type</h1>
                               <h5  className='text-sm text-[#6B7391]'>Job seeker</h5>                          
                            </div>
                               <p className=' text-sm font-normal text-blue-500 rounded-lg bg-blue-100  px-2 py-1'>Seeker</p>

                        </div>
                         {/* <div  className='flex flex-col justify-center items-center' >
                            <button className='text-[#3D5AFE] bg-blue-100  px-3 py-2 rounded-xl  text-sm font-semibold'>Seeker</button>
                         </div> */}
                        
                        <div className='w-full flex flex-col gap-3 border-t border-t-gray-200 p-2' >
                                <h1 className=' font-bold text-[#1B2340]'>Email</h1>
                                <h2 className='text-sm text-[#6B7391]'>demo@careershop.com</h2>
                        </div>
                        <div className='w-full flex flex-col border-t border-t-gray-200 gap-3 p-2'>
                                <h1 className=' font-bold text-[#1B2340]'>Last login</h1>
                                <h3 className='text-sm text-[#6B7391]'></h3>
                        </div>
                    </div>
                </div>
                <div className=' w-full  h-fit flex flex-col gap-3 p-3 bg-white rounded-xl border border-gray-200'>
                   <div className='w-full pb-3 '>
                        <h1 className='text-2xl font-semibold text-[#1B2340]'>My skills</h1>
                        <p className='text-sm text-[#6B7391] py-5 '>No skills yet</p>
                        <p className='text-sm text-[#6B7391]'>Edit your skills in the CV tab</p>
                    </div>
                </div>
            </div>
                    {/* <div className=' w-full  h-fit flex flex-col gap-3 p-3 bg-white rounded-xl border border-gray-200'>
                <div className='w-full pb-3 '>
                        <h1 className='text-2xl font-semibold text-[#1B2340]'>My skills</h1>
                        <p className='text-sm text-[#6B7391] py-5 '>No skills yet</p>
                        <p className='text-sm text-[#6B7391]'>Edit your skills in the CV tab</p>
                     </div>
                     </div> */}
                    </div>
                   
                     

    </div>
    
    
  )
}

export default Profile