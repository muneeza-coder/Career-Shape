// import React, { useState } from 'react'
// import AppliedCard from './AppliedCard'
// import OferCard from './OferCard'
// import ScreenCard from './ScreenCard'
// import InterviewCard from './InterviewCard'

// const MainAppliacntsCard = () => {
//     const AppliedCandidate = [

//         {
//             'Name': "AliBaba",
//             'Jobtype': 'Sales manager',
//             'Experience': '4',
//             'MissingSkills': ['react', 'html'],
//             'Matchpercentage': '25'

//         },
//         {
//             'Name': "Ahmed Bilal",
//             'Jobtype': 'Sales manager',
//             'Experience': '2',
//             'MissingSkills': ['react', 'html'],
//             'Matchpercentage': '50'

//         },
//         {
//             'Name': "Bisma Noor",
//             'Jobtype': 'Sales manager',
//             'Experience': '3',
//             'MissingSkills': ['react', 'html'],
//             'Matchpercentage': '85'
//         }
//     ]
//     const ScreenedCandidate = [

//         {
//             'Name': "Muneeza Zia",
//             'Jobtype': 'Sales manager',
//             'Experience': '4',
//             'MissingSkills': ['react', 'html'],
//             'Matchpercentage': '65'
//         },
//         {
//             'Name': "Bisma Noor",
//             'Jobtype': 'Sales manager',
//             'Experience': '4',
//             'MissingSkills': ['react', 'html'],
//             'Matchpercentage': '60'
//         }
//     ]

//     const InterviewedCandidate = [

//         {
//             'Name': "Zainab Ilyas",
//             'Jobtype': 'Sales manager',
//             'Experience': '4',
//             'MissingSkills': ['react', 'html'],
//             'Matchpercentage': '85'
//         },
//         {
//             'Name': "Tahniat",
//             'Jobtype': 'Sales manager',
//             'Experience': '4',
//             'MissingSkills': ['react', 'html'],
//             'Matchpercentage': '70'
//         }
//     ]
//     const OfferedCandidate = [

//         {
//             'Name': "Bisma",
//             'Jobtype': 'Sales manager',
//             'Experience': '4',
//             'MissingSkills': ['react', 'html'],
//             'Matchpercentage': '90'

//         },
//     ]
//     const HiredCandidate = [
//         {
//             'Name': "Alya",
//             'Jobtype': 'Sales manager',
//             'Experience': '4',
//             'MissingSkills': ['react', 'html'],
//             'Matchpercentage': '85'

//         }
//     ]
//     return (
//         <div className="w-full min-w-0  overflow-hidden flex gap-2 overflow-x-auto">
//             <div className="w-[250px]  bg-gray-200 flex flex-col gap-3 rounded-xl px-2 py-4">
//                 {AppliedCandidate.map((el, indx) => {
//                     return <div key={indx}>
//                         <AppliedCard name={el.Name} Jobtype={el.Jobtype} Experience={el.Experience} Matchpercentage={el.Matchpercentage} MissingSkills={el.MissingSkills} />
//                     </div>
//                 })}
//             </div>
//             <div className="w-[250px] bg-gray-200 flex flex-col gap-3 rounded-xl px-2 py-4">
//                 {ScreenedCandidate.map((el, indx) => {
//                     return <div key={indx}>
//                         <ScreenCard />
//                     </div>
//                 })}
//             </div>
//             <div className="w-[250px] bg-gray-200 flex flex-col gap-3 rounded-xl px-2 py-4">
//                 {InterviewedCandidate.map((el, indx) => {
//                     return <div key={indx}>
//                         <InterviewCard />
//                     </div>
//                 })}
//             </div>
//             <div className="w-[250px] bg-gray-200 flex flex-col gap-3 rounded-xl px-2 py-4">
//                 {OfferedCandidate.map((el, indx) => {
//                     return <div key={indx}>
//                         <OferCard />
//                     </div>
//                 })}
//             </div>
//             <div className="w-[250px] bg-gray-200 flex flex-col gap-3 rounded-xl px-2 py-4">
//                 {HiredCandidate.map((el, indx) => {
//                     return <div key={indx}>
//                         <AppliedCard />
//                     </div>
//                 })}
//             </div>
//         </div>
//     )
// }

// export default MainAppliacntsCard


import React from 'react'
import AppliedCard from './AppliedCard'
import OferCard from './OferCard'
import ScreenCard from './ScreenCard'
import InterviewCard from './InterviewCard'
import HiredCard from './HiredCard'
"react",
    "css",
    "typescript",
    "testing"
const MainAppliacntsCard = () => {
    const AppliedCandidate = [
        {
            'Name': "Ali Imran",
            'Jobtype': 'Sales manager',
            'Experience': '4',
            'Skills': ['react', 'css', "typescript", "testing"],
            'Matchpercentage': '90'
        },
        {
            'Name': "Ahmed Bilal",
            'Jobtype': 'Sales manager',
            'Experience': '2',
            'Skills': ['react', "testing"],

            'Matchpercentage': '25'
        },
        {
            'Name': "Bisma Noor",
            'Jobtype': 'Sales manager',
            'Experience': '3',
            'Skills': ['react', "typescript", "testing"],
            'Matchpercentage': '85'
        }
    ]

    const ScreenedCandidate = [
        {
            'Name': "Muneeza Zia",
            'Jobtype': 'Sales manager',
            'Experience': '4',
            'Skills': ['react', 'testing'],
            'Matchpercentage': '65'
        },
        {
            'Name': "Bisma Noor",
            'Jobtype': 'Sales manager',
            'Experience': '4',
            'Skills': ['react', 'css'],
            'Matchpercentage': '60'
        }
    ]

    const InterviewedCandidate = [
        {
            'Name': "Zainab Ilyas",
            'Jobtype': 'Sales manager',
            'Experience': '4',
            'Skills': ['react', 'css', "typescript", "testing"],
            'Matchpercentage': '85'
        },
        {
            'Name': "Tahniat",
            'Jobtype': 'Sales manager',
            'Experience': '4',
            'Skills': ['react', 'css', "testing"],

            'Matchpercentage': '70'
        }
    ]

    const OfferedCandidate = [
        {
            'Name': "Bisma",
            'Jobtype': 'Sales manager',
            'Experience': '4',
            'Skills': ['react', 'css', "typescript", "testing"],
            'Matchpercentage': '90'
        },
    ]

    const HiredCandidate = [
        {
            'Name': "Alya",
            'Jobtype': 'Sales manager',
            'Experience': '4',
            'Skills': ['react', 'css', "typescript", "testing"],
            'Matchpercentage': '85'
        }
    ]

    return (
        <div className="w-full min-w-0 flex gap-3 overflow-x-auto pb-4 items-start">
            {/* Applied Column */}

            <div className="w-[250px] shrink-0 max-h-[600px] overflow-y-auto bg-gray-200 flex flex-col gap-3 rounded-xl px-2 py-4">
                <h6 className="font-bold text-[16px] text-[#1B2340] ">Applied</h6>
                {AppliedCandidate.map((el, indx) => (
                    <div key={indx}>
                        <AppliedCard
                            name={el.Name}
                            Jobtype={el.Jobtype}
                            Experience={el.Experience}
                            Matchpercentage={el.Matchpercentage}
                            MissingSkills={el.Skills}
                        />
                    </div>
                ))}
            </div>

            {/* Screened Column */}
            <div className="w-[250px] shrink-0 max-h-[600px] overflow-y-auto bg-gray-200 flex flex-col gap-3 rounded-xl px-2 py-4">
                <h6 className="font-bold text-[16px] text-[#1B2340] ">Screening</h6>

                {ScreenedCandidate.map((el, indx) => (
                    <div key={indx}>
                        <ScreenCard name={el.Name}
                            Jobtype={el.Jobtype}
                            Experience={el.Experience}
                            Matchpercentage={el.Matchpercentage}
                            MissingSkills={el.Skills} />
                    </div>
                ))}
            </div>

            {/* Interviewed Column */}
            <div className="w-[250px] shrink-0 max-h-[600px] overflow-y-auto  bg-gray-200 flex flex-col gap-3 rounded-xl px-2 py-4">
                <h6 className="font-bold text-[16px] text-[#1B2340] ">Interview</h6>

                {InterviewedCandidate.map((el, indx) => (
                    <div key={indx}>
                        <InterviewCard name={el.Name}
                            Jobtype={el.Jobtype}
                            Experience={el.Experience}
                            Matchpercentage={el.Matchpercentage}
                            MissingSkills={el.Skills} />
                    </div>
                ))}
            </div>

            {/* Offered Column */}
            <div className="w-[250px] shrink-0 max-h-[600px] overflow-y-auto bg-gray-200 flex flex-col gap-3 rounded-xl px-2 py-4">
                <h6 className="font-bold text-[16px] text-[#1B2340] ">Offer</h6>

                {OfferedCandidate.map((el, indx) => (
                    <div key={indx}>
                        <OferCard name={el.Name}
                            Jobtype={el.Jobtype}
                            Experience={el.Experience}
                            Matchpercentage={el.Matchpercentage}
                            MissingSkills={el.Skills} />
                    </div>
                ))}
            </div>

            {/* Hired Column */}
            <div className="w-[250px] shrink-0 max-h-[600px] overflow-y-auto bg-gray-200 flex flex-col gap-3 rounded-xl px-2 py-4">
                <h6 className="font-bold text-[16px] text-[#1B2340] ">Hired</h6>
                {HiredCandidate.map((el, indx) => (
                    <div key={indx}>
                        <HiredCard name={el.Name}
                            Jobtype={el.Jobtype}
                            Experience={el.Experience}
                            Matchpercentage={el.Matchpercentage}
                            MissingSkills={el.Skills} />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default MainAppliacntsCard
