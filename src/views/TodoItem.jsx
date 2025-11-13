import { useEffect } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function TodoItem() {

    const [currentTime, setCurrentTime] = useState(0);
    const [startTime, setStartTime] = useState(0);
    const [isCounting, setIsCounting] = useState(false);

    useEffect(() => {
        let inteval;
        if (isCounting) {
            // Start the counter
            console.log("Timer has started", startTime)
            inteval = setInterval(() => {
                setCurrentTime(Date.now());
            }, 1000); // 1000 ms == 1 sec

            // setIsCounting(true);

            return () => clearInterval(inteval);
        }
        else {
            // setIsCounting(false)
        }
    }, [isCounting]);

    function handleStartStop() {
        if (!isCounting) {
            setStartTime(Date.now());
        }
        setIsCounting(!isCounting);
    }

    return (<>
        <h3>Timer</h3>

        <h4>
            {/* Culculate the Minutes */}
            {Math.floor((currentTime - startTime) / (1000 * 60) % 60).toString().padStart(2, "00")}
            :
            {/* Culculate the seconds */}
            {Math.floor((currentTime - startTime) / (1000) % 60).toString().padStart(2, "00")}
        </h4>

        <button onClick={handleStartStop}>
            {!isCounting ? "Start" : "Stop"}
        </button>
        <Link to={"/"}>Back</Link>
    </>);
}