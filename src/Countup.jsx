import React, { useState, useEffect } from "react";

function CountUp({ users }) {//users is here props

    const [count, setCount] = useState(0);

    useEffect(() => {
        setCount(0)
        const interval = setInterval(() => {

            setCount((prev) => {
                if (prev >= users) {
                    clearInterval(interval);//stops the repeated execution.
                    return users;
                }

                return prev + 1;
            });

        }, 20);//20 = 0.02 seconds

        return () => clearInterval(interval);//This stops the interval when the component is removed from the screen. It prevents unnecessary background execution.

    }, [users]);

    return (
        <span>{count}</span>
    );
}

export default CountUp;
