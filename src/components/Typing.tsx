import { useEffect, useState } from 'react'

export default function Typing({ text, speed = 45, delay = 700 }: { text: string; speed?: number; delay?: number }) {
    const [count, setCount] = useState(() =>
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ? text.length : 0)
    const [ready, setReady] = useState(false)

    useEffect(() => { document.fonts.ready.then(() => setReady(true)) }, [])

    useEffect(() => {
        if (!ready || count >= text.length) return
        const id = setTimeout(() => setCount(count + 1), count === 0 ? delay : speed)
        return () => clearTimeout(id)
    }, [ready, count, text, speed, delay])

    return (
        <>
            <span className="sr-only">{text}</span>
            <span aria-hidden>
                {[...text].map((ch, i) => (
                    <span key={i} className={`relative ${i === Math.max(count - 1, 0) ? 'cursor' : ''}`}>
                        <span className={i < count ? '' : 'invisible'}>{ch}</span>
                    </span>
                ))}
            </span>
        </>
    )
}