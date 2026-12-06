import React, { useContext, useEffect } from 'react'
import { jobseekeradcontext } from '../AdminContext/JobseekerContext'

const InterviewCard = (props) => {
    // 'Name': "Alya",
    //             'Jobtype': 'Sales manager',
    //             'Experience': '4',
    //             'MissingSkills': ['react', 'html'],
    //             'Matchpercentage': '85'
    const { job, setjob } = useContext(jobseekeradcontext)
    // console.log(job[0].skills)
    const list = []
    job[0].skills.forEach(element => {
        if (!props.MissingSkills.includes(element)) {
            list.push(element)
        }
    })
    console.log(list)
    return (
        <div className="p-3 w-full gap-3 bg-white rounded-xl flex flex-col">
            <div className="flex items-center gap-2">
                <p className="font-bold text-[16px] text-green-800 bg-green-200 h-10 w-10 rounded-full flex justify-center items-center ">{props.name?.at(0)}{props.name?.includes(" ") ? props.name?.charAt(props.name?.lastIndexOf(" ") + 1) : ""}</p>
                <h6 className="font-bold text-[16px] text-[#1B2340]">{props.name}</h6>
            </div>
            <div className="flex justify-between text-[#6B7391] ">
                <p className="text-sm ">{props.Jobtype}</p>
                <p className="text-sm ">.{props.Experience}(exp)</p>
            </div>
            <div className="flex gap-2 flex-wrap leading-3">
                {/* <p className="flex gap-2 flex-wrap">Missing skills:
                    {props.MissingSkills?.map((el) => {
                        return <p>{el}</p>
                    })}</p> */}
                <p className="text-sm flex gap-2 flex-wrap  text-[#6B7391]">Skills:</p>
                {props.MissingSkills?.map((el) => {
                    return <h6 className='rounded px-2 py-1 bg-[#16B890]/20  text-[#16B890] text-xs'>{el}</h6>
                })}
                {list.map((el) => {
                    return <h6 className='rounded px-2 py-1 border border-dashed  text-[#6B7391] border-[#6B7391] text-xs'>{el}</h6>

                })}
            </div>
            <h6 className={` w-13 py-1  items-center flex font-bold justify-center  rounded-full text-sm ${props.Matchpercentage < 30 ? "bg-red-300 text-red-900" : props.Matchpercentage < 90 ? "bg-[#FFF1D6] text-[#e39a12]" : "bg-[#16B890]/20  text-[#16B890] "}`}>{props.Matchpercentage}%</h6>
            <select>
                <option>Screening</option>
            </select>
        </div>
    )
}

export default InterviewCard