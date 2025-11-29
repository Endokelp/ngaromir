"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, animate } from "framer-motion";

interface AnimatedCounterProps {
    value: number;
    suffix?: string;
    prefix?: string;
    duration?: number;
    decimals?: number;
    className?: string;
}

export function AnimatedCounter({ 
    value, 
    suffix = "", 
    prefix = "",
    duration = 2,
    decimals = 0,
    className = ""
}: AnimatedCounterProps) {
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [displayValue, setDisplayValue] = useState("0");

    useEffect(() => {
        if (isInView) {
            const controls = animate(0, value, {
                duration,
                ease: "easeOut",
                onUpdate: (latest) => {
                    if (decimals > 0) {
                        setDisplayValue(latest.toFixed(decimals));
                    } else {
                        setDisplayValue(Math.round(latest).toString());
                    }
                }
            });

            return () => controls.stop();
        }
    }, [isInView, value, duration, decimals]);

    return (
        <span ref={ref} className={className}>
            {prefix}{displayValue}{suffix}
        </span>
    );
}
