import React from 'react'

const QuestionsAsk = () => {
    const Question = ["Give me today's system summary.", "Show total registered users.", "Show all registered companies.", "Show all jobseekers.", "Show all active job posts.", "Summarize applications and recruitment activity.", "Hel me manage tests.", "Generate a LinkdIn advertisement description.", "identify job posts with missing or unclear information.", "Show suspicious activities that need review."]
    return (
        <div className="w-full">
            <div className="w-full flex justify-center flex-col items-center gap-3 ">
                <div style={{ background: "linear-gradient(to right,#4A3AFF,#2B2299)" }} className="text-white text-[28px] flex w-15 h-15 shadow-lg shadow-[#3d5afe5c] rounded-full justify-center items-center">✦</div>
                <h6 className="text-xl font-bold text-[#1B2340]">Career Shape AI Assistant</h6>
                <p className="text-center px-30 text-[15px] text-[#6B7391]">Hello! I Career Shape AI Assistant. I can help you manage recruitment tasks, create
                    job descriptions, review applications, manage tests, analyze skills and understand your dashborad. How can I help you today?
                </p>
            </div>

        </div>
    )
}

export default QuestionsAsk