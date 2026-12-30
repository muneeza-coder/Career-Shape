import React, { Activity, useState } from 'react'
import AskAi from './AskAi'
import PlatfromSummary from "./PlatfromSummary"
import UnusaulActivity from './UnusaulActivity'
import AdminAgentContext, { AgentContext } from '../AdminContext/AdminAgentContext'

const AdminAgent = () => {
    const [btns, setbtns] = useState("askAi")

    return (
        <AdminAgentContext>
            <div className="flex flex-col gap-3 py-20 lg:px-5">
                <div className="flex gap-3  px-3 lg:px-0">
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
                <div className={`${btns === "askAi" ? "flex " : "hidden"}`}>
                    <AskAi />
                </div>
                <div className={`${btns === "summary" ? "flex px-3 lg:px-0" : "hidden"}`}>
                    <PlatfromSummary />
                </div>
                <div className={`${btns === "activity" ? "flex px-3 lg:px-0" : "hidden"}`}>
                    <UnusaulActivity />
                </div>

            </div>
        </AdminAgentContext>
    )
}

export default AdminAgent