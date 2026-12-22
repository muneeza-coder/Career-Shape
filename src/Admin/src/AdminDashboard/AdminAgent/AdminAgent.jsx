import React, { Activity, useState } from 'react'
import AskAi from './AskAi'
import Activityapp from './Activityapp'
import PlatfromSummary from "./PlatfromSummary"

const AdminAgent = () => {
    const [btns, setbtns] = useState("askAi")
    return (
        <div className="flex flex-col gap-3 py-20 px-8">
            <div className="flex gap-3  ">
                <button onClick={() => {
                    setbtns("askAi")
                }} className={`flex justify-center rounded-xl items-center px-3 py-2 text-[12px] font-bold ${btns === "askAi" ? "bg-[#3D5AFE] text-white" : "bg-[#E8ECFF] text-[#3D5AFE] "}`}>Ask AI</button>
                <button onClick={() => {
                    setbtns("summary")
                }
                } className={`flex justify-center rounded-xl items-center px-3 py-2 text-[12px] font-bold ${btns === "summary" ? "bg-[#3D5AFE] text-white" : "bg-[#E8ECFF] text-[#3D5AFE] "}`}>Platform summary</button>
                <button onClick={() => {
                    setbtns("activity")
                }} className={`flex justify-center rounded-xl items-center px-3 py-2 text-[12px] font-bold ${btns === "activity" ? "bg-[#3D5AFE] text-white" : "bg-[#E8ECFF] text-[#3D5AFE] "}`}>Unusual Activity</button>
            </div>
            <div className={`${btns === "askAi" ? "flex" : "hidden"}`}>
                <AskAi />
            </div>
            <div className={`${btns === "summary" ? "flex" : "hidden"}`}>
                <PlatfromSummary />
            </div>
            <div className={`${btns === "activity" ? "flex" : "hidden"}`}>
                <Activityapp />
            </div>

        </div>
    )
}

export default AdminAgent