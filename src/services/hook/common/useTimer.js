import {useEffect, useMemo, useState} from "react";

const calculateTimeLeft = (period) => {
    const difference = period - +new Date();

    if (difference > 0) return {
        hasTimeOut: false,
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
    };

    return { hasTimeOut: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
}

const processExpireDate = (interval) => (interval + +new Date());

let hasReset = false;

const resetTimer = () => { hasReset = !hasReset; }

const useTimer = (period) => {
    const expireDate = useMemo(() => processExpireDate(period), [period, hasReset]);
    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(expireDate));

    useEffect(() => {
        const timer = setTimeout(() => {
            setTimeLeft(calculateTimeLeft(expireDate));
        }, 1000);

        return () => clearTimeout(timer);
    }, [expireDate]);

    return { timeLeft, resetTimer };
}

export { useTimer, resetTimer };
