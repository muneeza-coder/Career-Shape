import React, { useContext } from 'react'
import Card1 from './Card1'
import { useState } from 'react'
import Card2 from './Card2'
import { jobseekeradcontext } from "../AdminContext/JobseekerContext"

const AdminJobseeker = () => {

    const { disablej, setdisablej, activej, setactivej, allj, setallj, showCardsj, setshowCardsj, search, setsearch } = useContext(jobseekeradcontext)
    return (
        <div className='flex flex-col px-8 py-20 gap-4 w-full mb-20'>
            <div className='flex flex-col gap-2'>
                <h3 className='font-extrabold text-[26px] text-[#1B2340]'>Job seekers</h3>
                <p className='text-[#6B7391] text-[15px]'>Job seekers who signed up or logged in on this website</p>
            </div>
            <Card1 />
            <div className="flex gap-3  flex-col lg:flex-row lg:items-center">
                <input className="  w-80 md:w-[400px] " value={search}
                    onChange={(e) => {
                        setsearch(e.target.value)
                        console.log(search)
                    }} type="text" placeholder="search by name or email"></input>
                <div className="flex gap-3">
                    <button className={`flex flex-wrap rounded-full h-8 px-3 justify-center items-center text-xs  font-extrabold ${showCardsj === "all" ? "border-none bg-[#3D5AFE] text-white" : "border border-[#3D5AFE] text-[#3D5AFE]"}`} onClick={() => {
                        setshowCardsj("all")

                    }}> All ({allj})</button>
                    <button onClick={() => {
                        setshowCardsj("active")

                    }} className={`flex flex-wrap rounded-full h-8 px-3 justify-center items-center text-xs  font-extrabold ${showCardsj === "active" ? "border-none bg-[#3D5AFE] text-white" : "border border-[#3D5AFE] text-[#3D5AFE]"}`} >Active ({activej})</button>
                    <button onClick={() => {
                        setshowCardsj("disable")
                    }} className={`flex flex-wrap rounded-full h-8 px-3 justify-center items-center text-xs  font-extrabold ${showCardsj === "disable" ? "border-none bg-[#3D5AFE] text-white" : "border border-[#3D5AFE] text-[#3D5AFE]"}`} >Disable ({disablej})</button>
                </div>


            </div>
            <Card2 />


        </div>
    )
}

export default AdminJobseeker