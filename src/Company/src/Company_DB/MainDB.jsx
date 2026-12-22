import React, { useContext, useState } from 'react'
import logo from '../../../assets/logo1.svg'
import Profile from './Profile_CDB/Profile.jsx'
import Overview from './Overview_CDB/Overview.jsx'
import Candidates from './Candidates_CDB/Candidates.jsx'
import Jobs from './Jobs_CDB/Jobs.jsx'
import AIAgent from './AI_Agent_CDB/MainAIAgent.jsx'
import Post_job from './AI_Agent_CDB/PostJob.jsx'
import { LayoutDashboard, UserRound, Bot, ArrowLeft, LogOut } from "lucide-react"
import { LuBriefcaseBusiness } from "react-icons/lu";
import { FaUsers } from "react-icons/fa";
import { Context } from '../Company_Context/Company_Context.jsx'
import { NavLink, useNavigate } from 'react-router-dom'
const Sidebar = () => {
    const navigate = useNavigate()
    const { Company_tab_click, setCompany_tab_Click } = useContext(Context)
    const { Tab, setTab } = useContext(Context)
    const { PostJob_active, setPostJob_active } = useContext(Context)
    const list = [
        { name: 'Profile', icon: <UserRound size={17} strokeWidth={1.5} /> },
        { name: 'Overview', icon: <LayoutDashboard size={17} strokeWidth={1.5} /> },
        { name: 'Candidates', icon: <FaUsers size={17} strokeWidth={1.5} /> },
        { name: 'Jobs', icon: <LuBriefcaseBusiness size={17} strokeWidth={1.5} /> },
        { name: 'AI Agent', icon: <Bot size={17} strokeWidth={1.5} /> },
        { name: 'Website', icon: <ArrowLeft size={17} strokeWidth={1.5} /> },
        { name: 'Logout', icon: <LogOut size={17} strokeWidth={1.5} /> }

    ]
    return (

        <div className='flex fixed w-full h-screen'>
            <div className={`${PostJob_active === 'Not' ? "w-full flex" : "hidden"}`}>
                <div
                    className='md:w-57.5 overflow-x-auto  overflow-y-hidden w-full gap-1 justify-evenly md:justify-start  z-50 bg-white md:h-screen md:overflow-y-auto fixed bottom-0 md:overflow-x-visible md:bottom-auto md:top-0 left-0 md:py-6 px-3 py-3 flex flex-row  flex-nowrap md:flex-col md:gap-3'
                // 'md:w-[230px] w-full gap-1 justify-evenly md:justify-start flex-nowrap z-50 bg-blue-500 md:h-screen md:overflow-y-auto fixed bottom-0 md:overflow-x-visible md:bottom-auto md:top-0 left-0 md:py-6 px-3 py-3 flex flex-row  flex-nowrap md:flex-col md:gap-3'
                >
                    <img src={logo} className='hidden sm:flex h-10  w-40  mb-3'></img>
                    {/* <div className='w-full h-1 bg-[#3D5AFE]'></div> */}
                    {/* <NavLink to={'/Company_Dashboard/Company_profile'}
                  className={`
                               text-xs md:text-[15px] flex-1 min-w-max md:w-full flex flex-nowrap  flex-col items-center justify-center 
                               md:items-start md:justify-start md:flex-row gap-3 rounded-xl px-4 py-3 font-bold hover:cursor-pointer  
                               ${({ isActive }) =>isActive ?" bg-[#E8ECFF]  text-[#3D5AFE]  " : "text-[#6B7391] "} `} 
                             >Profile</NavLink> 
                  <NavLink to={'/Company_Dashboard/Company_overview'}
                  className={`
                               text-xs md:text-[15px] flex-1 min-w-max md:w-full flex flex-nowrap  flex-col items-center justify-center 
                               md:items-start md:justify-start md:flex-row gap-3 rounded-xl px-4 py-3 font-bold hover:cursor-pointer  
                               ${({ isActive }) =>isActive  ?" bg-[#E8ECFF]  text-[#3D5AFE]  " : "text-[#6B7391] "} `} 
                               >Overview</NavLink>
                  <NavLink to={'/Company_Dashboard/Company_candidates'}
                  className={`
                               text-xs md:text-[15px] flex-1 min-w-max md:w-full flex flex-nowrap  flex-col items-center justify-center 
                               md:items-start md:justify-start md:flex-row gap-3 rounded-xl px-4 py-3 font-bold hover:cursor-pointer  
                               ${({ isActive }) =>isActive  ?" bg-[#E8ECFF]  text-[#3D5AFE]  " : "text-[#6B7391] "} `} 
                               >Candidates</NavLink>
                  <NavLink to={'/Company_Dashboard/Company_jobs'}
                  className={`
                               text-xs md:text-[15px] flex-1 min-w-max md:w-full flex flex-nowrap  flex-col items-center justify-center 
                               md:items-start md:justify-start md:flex-row gap-3 rounded-xl px-4 py-3 font-bold hover:cursor-pointer  
                               ${({ isActive }) =>isActive  ?" bg-[#E8ECFF]  text-[#3D5AFE]  " : "text-[#6B7391] "} `} 
                               >Jobs</NavLink>
                  <NavLink to={'/Company_Dashboard/Company_AIagent'}
                  className={`
                               text-xs md:text-[15px] flex-1 min-w-max md:w-full flex flex-nowrap  flex-col items-center justify-center 
                               md:items-start md:justify-start md:flex-row gap-3 rounded-xl px-4 py-3 font-bold hover:cursor-pointer  
                               ${({ isActive }) =>isActive  ?" bg-[#E8ECFF]  text-[#3D5AFE]  " : "text-[#6B7391] "} `} 
                               >AI Agent</NavLink>
                  <NavLink to={'/'}
                  className={`
                               text-xs md:text-[15px] flex-1 min-w-max md:w-full flex flex-nowrap  flex-col items-center justify-center 
                               md:items-start md:justify-start md:flex-row gap-3 rounded-xl px-4 py-3 font-bold hover:cursor-pointer  
                               ${({ isActive }) =>isActive  ?" bg-[#E8ECFF]  text-[#3D5AFE]  " : "text-[#6B7391] "} `} >Website</NavLink> */}
                    {list.map((elem) => {
                        return (
                            <div key={elem.name}>
                                <button onClick={() => {
                                    setCompany_tab_Click(elem.name)
                                    setTab(elem.name)

                                    if (elem.name === 'Profile') {
                                        navigate('Company_Profile')
                                    }
                                    else
                                        if (elem.name === 'Overview') {
                                            navigate('Company_Overview')
                                        }
                                        else
                                            if (elem.name === 'Jobs') {
                                                navigate('Company_Jobs')
                                            }
                                            else
                                                if (elem.name === 'AI Agent') {
                                                    navigate('Company_AI_Agent')
                                                }
                                                else
                                                    if (elem.name === 'Candidates') {
                                                        navigate('Company_Candidates')
                                                    }
                                                    else
                                                        if (elem.name === 'Website') {
                                                            navigate('/home')
                                                        }

                                }}

                                    className={`
                               text-xs md:text-[15px] flex-1 min-w-max md:w-full flex flex-nowrap  flex-col items-center justify-center md:items-start md:justify-start md:flex-row gap-3 rounded-xl px-4 py-3 font-bold hover:cursor-pointer  ${Company_tab_click === elem.name ? " bg-[#E8ECFF]  text-[#3D5AFE]  " : "text-[#6B7391] "} `}
                                >
                                    <p>{elem.icon}</p>
                                    <h2 >{elem.name}</h2>
                                </button>


                            </div>
                        )
                    })}




                </div>
                <div className={`${Tab === 'Profile' ? " flex w-full md:ml-60" : "hidden"}`} >
                    <Profile />
                </div>
                <div className={`${Tab === 'Overview' ? " flex w-full md:ml-60" : "hidden"}`}>
                    <Overview />
                </div>
                <div className={`${Tab === 'Candidates' ? " flex w-full md:ml-60" : "hidden"}`}>
                    <Candidates />
                </div>
                <div className={`${Tab === 'Jobs' ? " flex w-full md:ml-60" : "hidden"}`}>
                    <Jobs />
                </div>
                <div className={`${Tab === 'AI Agent' ? " flex w-full md:ml-60" : "hidden"}`}>
                    <AIAgent />
                </div>
            </div>

            <div className={`${PostJob_active === 'Active' ? " flex w-full " : "hidden"}`}>
                <Post_job />
            </div>




        </div>

    )
}
export default Sidebar