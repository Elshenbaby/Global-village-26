import { useEffect, useState } from 'react'

export type CountdownValues = {
  days: number
  hours: number
  minutes: number
  seconds: number
  isPast: boolean
}

function pad(n: number) {
  return n.toString().padStart(2, '0')
}

export function useCountdown(targetISO: string): CountdownValues {
  const [values, setValues] = useState<CountdownValues>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPast: false,
  })

  useEffect(() => {
    const tick = () => {
      const now = Date.now()
      const target = new Date(targetISO).getTime()
      const diff = target - now

      if (diff <= 0) {
        setValues({ days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true })
        return
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
      const minutes = Math.floor((diff / (1000 * 60)) % 60)
      const seconds = Math.floor((diff / 1000) % 60)

      setValues({ days, hours, minutes, seconds, isPast: false })
    }

    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [targetISO])

  return { ...values, days: values.days, hours: values.hours, minutes: values.minutes, seconds: values.seconds }
}

export function formatCountdownUnit(value: number) {
  return pad(value)
}
