import React from 'react'

const CV = () => {
  // const [click,setClick]=useState('CV')
  //           const [Tab,setTab]=useState("CV")
  //           const list=[
  //             {Option:['Job title','Phone number','City','Professional summary', 'At least five skills', 'Work experience', 'Education', 'A project(optional)', 'Certifications(optional)', 'LinkedIn or portfolio link(optional)']},
  //           ]
  return (
    <div className="w-full flex flex-col gap-3  mt-22 pr-5 ml-7  ">
         <div>
            <h3 className="text-[#1B2340] font-extrabold text-3xl">My CV</h3>
 <p className="text-[#6B7391] text-medium py-3">Your CV is built from your profile,so you never start from zero.</p>
        </div>
        <div className=" bg-white rounded-xl px-5  w-full flex flex-col  gap-3 py-3 border border-gray-300">
                    <div className='flex justify-between items-center'>
                      <div>
                      <h3 className=" font-bold text-black text-[15px]">Your CV is 0% complete</h3>
                    <h3 className="  text-[#6B7391]  text-sm ">We built it from your profile.Add the missing details below to finsih it.</h3>
                    </div>
                    <div className='flex gap-3 '>
                      <button className="px-4 py-2.5 border border-gray-300 text-[#3D5AFE]  rounded-xl hover:bg-gray-50 bg-[#E8ECFF] font-bold">View My Cv</button>
                      <button className="px-4 py-2.5 border border-gray-300 text-[#3D5AFE]  rounded-xl hover:bg-gray-50 bg-[#E8ECFF] font-bold">Print / Save as pdf</button>
                      <button className="px-4 py-2.5 border border-gray-300 text-[#3D5AFE]  rounded-xl hover:bg-gray-50 bg-[#E8ECFF] font-bold">Copy text</button>

                    </div>
                    </div>
                    <div className="w-full rounded-full h-3 bg-gray-300  ">
                        <div className="w-[20%]  rounded-l-full h-full" ></div>
                    </div>
                        {/* <h3 className="  text-[#6B7391]  text-sm ">Save your CV and apply to a job to reach 100%</h3> */}


    </div>
    <div className=" bg-white rounded-xl px-5  w-full flex flex-col  gap-5 py-3 border border-gray-300">
                    <div className='flex justify-between items-center'>
                      <div>
                      <h3 className=" font-bold text-black text-[15px]">Do you have your own CV?</h3>
                    <h3 className="  text-[#6B7391]  text-sm ">Upload your own file(PDF or Word)if you prefer it.You can still use the CV we built from your profile.</h3>
                    <button className="px-4 py-2.5 border border-gray-300 text-[#3D5AFE]  rounded-xl hover:bg-gray-50 bg-[#E8ECFF] font-bold flex gap-5 ">Upload my CV</button>
                    <h3 className="  text-[#6B7391]  text-sm ">Demo:only the file name is saved in this browser.</h3>
                    </div>
                    </div>
                    </div>
                    <div className=" bg-white rounded-xl px-5  w-full flex flex-col  gap-5 py-3 border border-gray-300">
                    <div className='flex justify-between items-center'>
                      <div>
                            <h3 className=" font-bold text-black text-[15px]">Add what is missing</h3>

                      </div>
                      </div>
                      </div>
    </div>
  )
}

export default CV