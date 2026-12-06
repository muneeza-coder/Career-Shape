import React, { useEffect, useState } from 'react'
import { useContext } from 'react'
import { jobseekeradcontext } from '../AdminContext/JobseekerContext'

const Card2 = () => {
    const { disablej, setdisablej, search, setsearch, activej, setactivej, allj, setallj, showCardsj, setshowCardsj } = useContext(jobseekeradcontext)

    const [list, setlist] = useState([
        { "Name": "Zainab Ilyas", "Applications": 0, "Email": "zainab@gmail.com", "Signedup": "4 Nov", "Lastlogin": "30 Nov", "Status": "active" },
        { "Name": "Iqra Bisam", "Applications": 0, "Email": "iqra@gmail.com", "Signedup": "5 Dec", "Lastlogin": "25 Dec", "Status": "active" },
        { "Name": "Shahbaz Ali", "Applications": 0, "Email": "shahbaz@gmail.com", "Signedup": "Earlier", "Lastlogin": "Earlier", "Status": "active" },

    ])
    useEffect(() => {
        setallj(list.length)
        setactivej(list.filter(el => el.Status === "active").length)
        setdisablej(list.filter(el => el.Status === "disable").length)
    }, [list])

    const filterList = list.filter(el =>
        //   showCardsj === "all" || (el.Name.toLowerCase().includes(search.toLowerCase()) && showCardsj === "all") || (el.Name.toLowerCase().includes(search.toLowerCase()) && showCardsj === el.Status)
        (el.Email.toLowerCase().includes(search.toLowerCase()) && showCardsj === "all") || (el.Name.toLowerCase().includes(search.toLowerCase()) && showCardsj === "all") || (el.Name.toLowerCase().includes(search.toLowerCase()) && showCardsj === el.Status) || (el.Email.toLowerCase().includes(search.toLowerCase()) && showCardsj === el.Status)

    )
    console.log(filterList)
    const [remove, setremove] = useState("")
    const [disable, setdisable] = useState("")
    const lowershowcards = showCardsj.toLowerCase()
    return (
        <div className={`flex flex-col `}>
            {filterList.length === 0 && (
                <p className="h-[200px] text-[#6B7391] rounded-xl text-lg  w-full flex items-center justify-center bg-white border border-gray-200">No {lowershowcards} companies available</p>
            )}
            <div className={`flex flex-col w-full lg:grid lg:grid-cols-2 xl:grid-cols-3  gap-4  md:justify-center lg:justify-between `}>
                {filterList.map((el, indx) => {
                    return <div className={` gap-4 p-5 h-[290px]  bg-white w-full border border-gray-200 rounded-xl  flex flex-col `}>

                        <div className="flex justify-between">
                            <div className="flex gap-3">
                                <div className="w-10 h-10 skrink-0 rounded-2xl bg-[#E8ECFF] text-[#3D5AFE] text-lg font-bold flex justify-center items-center">
                                    {el.Name[0]}
                                </div>
                                <div className="flex flex-col">
                                    <h5 className="text-lg text-[#1B2340] font-bold flex flex-wrap ">{el.Name}</h5>
                                    <p className="text-xs text-[#6B7391]">{el.Email}</p>
                                </div>
                            </div>
                            <div className="flex gap-2 h-8 bg-[#E8ECFF] rounded-full px-2 py-1 justify-between items-center">
                                <div className={`w-2 h-2 rounded-full  ${el.Status === "active" ? "bg-[#16B890]" : "bg-[#E5484D]"}`}></div>
                                <h6 className="text-xs font-semibold text-[#1B2340]">{el.Status}</h6>
                            </div>
                        </div>
                        <div className="flex gap-2">

                            <div className=" rounded-xl bg-gray-100 w-full h-20 flex flex-col gap-2 px-3 py-4">

                                <h6 className="text-[15px] font-bold text-[#1B2340]">{el.Applications}</h6>
                                <p className="text-xs text-[#6B7391]">Applications</p>
                            </div>
                            <div className=" rounded-xl bg-gray-100 w-full h-20 flex flex-col gap-2  px-3 py-4">

                                <h6 className="text-[15px] font-bold text-[#1B2340]">{el.Signedup}</h6>
                                <p className="text-xs text-[#6B7391]">Signed up</p>
                            </div>
                            <div className=" rounded-xl bg-gray-100 w-full h-20 flex flex-col gap-2  px-3 py-4">

                                <h6 className="text-[15px] font-bold text-[#1B2340]">{el.Lastlogin}</h6>
                                <p className="text-xs text-[#6B7391]">Last login</p>
                            </div>
                        </div>
                        <div className="flex gap-2 items-center">
                            <div className={`w-2 h-2 rounded-full  ${el.Status === "active" ? "bg-[#16B890]" : "bg-[#E5484D]"}`}></div>

                            <p className="text-xs text-[#6B7391]">No appliaction yet</p>

                        </div>
                        <div className="w-full flex justify-between gap-2">
                            <button onClick={() => {
                                setdisable(el.Name)
                                const newlist = [...list]
                                const indx = newlist.indexOf(el)
                                newlist[indx].Status = "disable"
                                setlist(newlist)

                            }} className="w-full py-3 items-center bg-[#E8ECFF] text-[#3D5AFE] justify-center font-bold rounded-xl">Disable</button>
                            <button onClick={() => {
                                setremove(el.Name)
                                const newlist = [...list]
                                const indx = newlist.indexOf(el)
                                newlist.splice(indx, 1)
                                setlist(newlist)

                            }} className="w-full py-3 items-center  text-[#E5484D] justify-center font-bold rounded-xl border border-[#E5484D]">Remove</button>

                        </div>
                    </div>
                })}
            </div>
        </div >
    )
}

export default Card2

