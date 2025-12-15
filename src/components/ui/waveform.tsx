
"use client"

import React, {
  useRef,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from "react"

import { cn } from "@/lib/utils"

// --- UTILITY FUNCTIONS ---

const getPixelRatio = () => (typeof window !== "undefined" ? window.devicePixelRatio : 1)
const getTimestamp = () => (typeof window !== "undefined" ? performance.now() : 0)

const animateBars = (
  canvas: HTMLCanvasElement,
  data: number[],
  barWidth: number,
  barGap: number,
  barRadius: number,
  barColor: string,
  height: number,
  isResizing: boolean,
  fadeEdges: boolean,
  fadeWidth: number
) => {
  const pixelRatio = getPixelRatio()
  const context = canvas.getContext("2d")
  if (!context) return

  const width = canvas.width / pixelRatio
  const bars = data.length

  context.clearRect(0, 0, canvas.width, canvas.height)
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
  context.imageSmoothingEnabled = false
  context.fillStyle = barColor

  const totalBarWidth = barWidth * bars
  const totalGapWidth = barGap * (bars - 1)
  const totalWidth = totalBarWidth + totalGapWidth
  const startX = (width - totalWidth) / 2

  for (let i = 0; i < bars; i++) {
    const barHeight = data[i] * height
    const x = startX + i * (barWidth + barGap)
    const y = (height - barHeight) / 2
    context.roundRect(x, y, barWidth, barHeight, barRadius)
  }
  context.fill()

  if (fadeEdges && width > totalWidth) {
    const fadeStart = startX - fadeWidth
    const fadeEnd = startX + totalWidth
    
    const root = document.documentElement
    const bgRgb = getComputedStyle(root).getPropertyValue('--background-rgb') || "255, 255, 255";


    const gradientLeft = context.createLinearGradient(
      fadeStart,
      0,
      startX,
      0
    )
    gradientLeft.addColorStop(0, `rgba(${bgRgb}, 1)`)
    gradientLeft.addColorStop(1, `rgba(${bgRgb}, 0)`)

    const gradientRight = context.createLinearGradient(
      fadeEnd,
      0,
      fadeEnd + fadeWidth,
      0
    )
    gradientRight.addColorStop(0, `rgba(${bgRgb}, 0)`)
    gradientRight.addColorStop(1, `rgba(${bgRgb}, 1)`)

    context.fillStyle = gradientLeft
    context.fillRect(fadeStart, 0, fadeWidth, height)

    context.fillStyle = gradientRight
    context.fillRect(fadeEnd, 0, fadeWidth, height)
  }
}

const useWaveform = (
  canvasRef: React.RefObject<HTMLCanvasElement>,
  initialData: number[],
  barWidth: number,
  barGap: number,
  barRadius: number,
  barColor: string,
  fadeEdges: boolean,
  fadeWidth: number,
  onBarClick?: (index: number, value: number) => void
) => {
  const dataRef = useRef(initialData)
  const animationFrameRef = useRef<number>()
  const [isResizing, setIsResizing] = useState(false)
  const [size, setSize] = useState({ width: 0, height: 128 })

  useEffect(() => {
    const root = document.documentElement
    const style = getComputedStyle(root)
    const background = style.getPropertyValue("--background").trim()
    
    const hslMatch = background.match(/^(\d+(\.\d+)?)\s+(\d+(\.\d+)?)%\s+(\d+(\.\d+)?)%$/)
    if (hslMatch) {
        const h = parseFloat(hslMatch[1])
        const s = parseFloat(hslMatch[3])
        const l = parseFloat(hslMatch[5])
        
        const s_norm = s / 100
        const l_norm = l / 100
        const c = (1 - Math.abs(2 * l_norm - 1)) * s_norm
        const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
        const m = l_norm - c / 2
        let r_temp = 0, g_temp = 0, b_temp = 0

        if (h >= 0 && h < 60) {
            r_temp = c; g_temp = x; b_temp = 0;
        } else if (h >= 60 && h < 120) {
            r_temp = x; g_temp = c; b_temp = 0;
        } else if (h >= 120 && h < 180) {
            r_temp = 0; g_temp = c; b_temp = x;
        } else if (h >= 180 && h < 240) {
            r_temp = 0; g_temp = x; b_temp = c;
        } else if (h >= 240 && h < 300) {
            r_temp = x; g_temp = 0; b_temp = c;
        } else if (h >= 300 && h < 360) {
            r_temp = c; g_temp = 0; b_temp = x;
        }
        
        const r = Math.round((r_temp + m) * 255);
        const g = Math.round((g_temp + m) * 255);
        const b = Math.round((b_temp + m) * 255);

        root.style.setProperty("--background-rgb", `${r}, ${g}, ${b}`);
    } else {
         root.style.setProperty("--background-rgb", "255, 255, 255");
    }
  }, [])

  const updateCanvasDimensions = useCallback(() => {
    if (canvasRef.current) {
      const { width, height } = canvasRef.current.getBoundingClientRect()
      setSize({ width, height })
      const pixelRatio = getPixelRatio()
      canvasRef.current.width = width * pixelRatio
      canvasRef.current.height = height * pixelRatio
    }
  }, [canvasRef])

  useEffect(() => {
    dataRef.current = initialData
  }, [initialData])

  useEffect(() => {
    updateCanvasDimensions()
    const resizeObserver = new ResizeObserver(() => {
      setIsResizing(true)
      updateCanvasDimensions()
      setIsResizing(false)
    })
    if (canvasRef.current) {
      resizeObserver.observe(canvasRef.current)
    }
    return () => resizeObserver.disconnect()
  }, [canvasRef, updateCanvasDimensions])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const render = () => {
      animateBars(
        canvas,
        dataRef.current,
        barWidth,
        barGap,
        barRadius,
        barColor,
        size.height,
        isResizing,
        fadeEdges,
        fadeWidth
      )
      animationFrameRef.current = requestAnimationFrame(render)
    }

    render()

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [
    canvasRef,
    barWidth,
    barGap,
    barRadius,
    barColor,
    size.height,
    isResizing,
    fadeEdges,
    fadeWidth,
  ])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !onBarClick) return

    const handleClick = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      const x = event.clientX - rect.left
      const bars = dataRef.current.length
      const totalBarWidth = barWidth * bars
      const totalGapWidth = barGap * (bars - 1)
      const totalWidth = totalBarWidth + totalGapWidth
      const startX = (rect.width - totalWidth) / 2
      const barIndex = Math.floor((x - startX) / (barWidth + barGap))

      if (
        barIndex >= 0 &&
        barIndex < bars &&
        x >= startX + barIndex * (barWidth + barGap) &&
        x <= startX + barIndex * (barWidth + barGap) + barWidth
      ) {
        onBarClick(barIndex, dataRef.current[barIndex])
      }
    }

    canvas.addEventListener("click", handleClick)
    return () => canvas.removeEventListener("click", handleClick)
  }, [canvasRef, barWidth, barGap, onBarClick])
}

const useMicrophone = (
  active: boolean,
  fftSize: number,
  smoothingTimeConstant: number,
  sensitivity: number,
  onError?: (error: Error) => void
) => {
  const audioContextRef = useRef<AudioContext | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const dataArrayRef = useRef<Uint8Array | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const [normalizedData, setNormalizedData] = useState<number[]>([])

  useEffect(() => {
    if (active) {
      navigator.mediaDevices
        .getUserMedia({ audio: true })
        .then((stream) => {
          streamRef.current = stream
          const audioContext = new (window.AudioContext ||
            (window as any).webkitAudioContext)()
          const analyser = audioContext.createAnalyser()
          analyser.fftSize = fftSize
          analyser.smoothingTimeConstant = smoothingTimeConstant
          const source = audioContext.createMediaStreamSource(stream)
          source.connect(analyser)
          audioContextRef.current = audioContext
          analyserRef.current = analyser
          dataArrayRef.current = new Uint8Array(analyser.frequencyBinCount)
        })
        .catch((err) => {
          if (onError) onError(err as Error)
        })
    } else {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop())
        streamRef.current = null
      }
      if (audioContextRef.current && audioContextRef.current.state !== "closed") {
        audioContextRef.current.close()
        audioContextRef.current = null
      }
    }

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop())
      }
      if (audioContextRef.current && audioContextRef.current.state !== "closed") {
        audioContextRef.current.close()
      }
    }
  }, [active, fftSize, smoothingTimeConstant, onError])

  useEffect(() => {
    let animationFrameId: number
    const update = () => {
      if (analyserRef.current && dataArrayRef.current) {
        analyserRef.current.getByteFrequencyData(dataArrayRef.current)
        const data = Array.from(dataArrayRef.current)
        setNormalizedData(
          data.map((value) => Math.pow(value / 255, sensitivity))
        )
      }
      animationFrameId = requestAnimationFrame(update)
    }
    if (active) {
      update()
    }
    return () => cancelAnimationFrame(animationFrameId)
  }, [active, sensitivity])

  return normalizedData
}

// --- WAVEFORM COMPONENTS ---

type WaveformProps = React.HTMLAttributes<HTMLDivElement> & {
  data: number[]
  barWidth?: number
  barHeight?: number
  barGap?: number
  barRadius?: number
  barColor?: string
  fadeEdges?: boolean
  fadeWidth?: number
  height?: string | number
  onBarClick?: (index: number, value: number) => void
}

const Waveform = React.forwardRef<HTMLDivElement, WaveformProps>(
  (
    {
      data,
      barWidth = 4,
      barGap = 2,
      barRadius = 2,
      barColor,
      fadeEdges = true,
      fadeWidth = 24,
      height = 128,
      className,
      onBarClick,
      ...props
    },
    ref
  ) => {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const resolvedBarColor =
      barColor || `hsl(var(--foreground) / var(--tw-bg-opacity, 1))`

    useWaveform(
      canvasRef,
      data,
      barWidth,
      barGap,
      barRadius,
      resolvedBarColor,
      fadeEdges,
      fadeWidth,
      onBarClick
    )

    return (
      <div
        ref={ref}
        className={cn("relative w-full", className)}
        style={{ height }}
        {...props}
      >
        <canvas ref={canvasRef} className="h-full w-full" />
      </div>
    )
  }
)
Waveform.displayName = "Waveform"

type ScrollingWaveformProps = Omit<WaveformProps, "data" | "onBarClick"> & {
  speed?: number
  barCount?: number
}

const ScrollingWaveform = React.forwardRef<
  HTMLDivElement,
  ScrollingWaveformProps
>(({ speed = 50, barCount = 60, ...props }, ref) => {
  const [data, setData] = useState<number[]>(() =>
    Array(barCount).fill(0.01)
  )
  const lastUpdateTimeRef = useRef(getTimestamp())

  useEffect(() => {
    let animationFrameId: number
    const update = () => {
      const now = getTimestamp()
      const deltaTime = now - lastUpdateTimeRef.current
      if (deltaTime > speed) {
        lastUpdateTimeRef.current = now
        setData((prevData) => {
          const newData = [...prevData]
          const newBar = Math.random() * 0.05 + 0.01 // Add a small random value
          newData.shift()
          newData.push(newBar)
          return newData
        })
      }
      animationFrameId = requestAnimationFrame(update)
    }
    update()
    return () => cancelAnimationFrame(animationFrameId)
  }, [speed])

  return <Waveform ref={ref} data={data} {...props} />
})
ScrollingWaveform.displayName = "ScrollingWaveform"

type AudioScrubberProps = WaveformProps & {
  currentTime: number
  duration?: number
  onSeek?: (time: number) => void
  showHandle?: boolean
}

const AudioScrubber = React.forwardRef<HTMLDivElement, AudioScrubberProps>(
  (
    {
      data,
      currentTime,
      duration = 100,
      onSeek,
      showHandle = true,
      className,
      ...props
    },
    ref
  ) => {
    const progress = (currentTime / duration) * 100
    const [isDragging, setIsDragging] = useState(false)
    const containerRef = useRef<HTMLDivElement>(null)

    const handleSeek = (event: React.MouseEvent<HTMLDivElement>) => {
      if (!onSeek) return
      const rect = event.currentTarget.getBoundingClientRect()
      const x = event.clientX - rect.left
      const percentage = (x / rect.width) * 100
      onSeek((percentage / 100) * duration)
    }

    const handleMouseDown = (event: React.MouseEvent<HTMLDivElement>) => {
      setIsDragging(true)
      handleSeek(event)
    }

    const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
      if (isDragging) {
        handleSeek(event)
      }
    }

    const handleMouseUp = () => {
      setIsDragging(false)
    }

    useEffect(() => {
      const handleMouseUpGlobal = () => setIsDragging(false)
      window.addEventListener("mouseup", handleMouseUpGlobal)
      return () => window.removeEventListener("mouseup", handleMouseUpGlobal)
    }, [])

    return (
      <div
        ref={containerRef}
        className={cn("relative cursor-pointer", className)}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <Waveform
          ref={ref}
          data={data}
          {...props}
          className="pointer-events-none"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ width: `${progress}%` }}
        >
          <Waveform
            data={data}
            {...props}
            barColor={props.barColor || `hsl(var(--primary))`}
            className="opacity-50"
          />
        </div>
        {showHandle && (
          <div
            className="absolute top-0 bottom-0 w-1 bg-primary rounded-full pointer-events-none"
            style={{ left: `calc(${progress}% - 2px)` }}
          />
        )}
      </div>
    )
  }
)
AudioScrubber.displayName = "AudioScrubber"

type MicrophoneWaveformProps = Omit<WaveformProps, "data"> & {
  active?: boolean
  fftSize?: number
  smoothingTimeConstant?: number
  sensitivity?: number
  onError?: (error: Error) => void
}

const MicrophoneWaveform = React.forwardRef<
  HTMLDivElement,
  MicrophoneWaveformProps
>(
  (
    {
      active = false,
      fftSize = 256,
      smoothingTimeConstant = 0.8,
      sensitivity = 1,
      onError,
      ...props
    },
    ref
  ) => {
    const data = useMicrophone(
      active,
      fftSize,
      smoothingTimeConstant,
      sensitivity,
      onError
    )
    const slicedData = useMemo(() => data.slice(0, data.length / 4), [data])
    return <Waveform ref={ref} data={slicedData} {...props} />
  }
)
MicrophoneWaveform.displayName = "MicrophoneWaveform"

type StaticWaveformProps = Omit<WaveformProps, "data"> & {
  bars?: number
  seed?: number
}

const StaticWaveform = React.forwardRef<HTMLDivElement, StaticWaveformProps>(
  ({ bars = 40, seed = 42, ...props }, ref) => {
    const data = useMemo(() => {
      let x = Math.sin(seed) * 10000
      return Array.from({ length: bars }, () => {
        x = Math.sin(x) * 10000
        return 0.2 + (x - Math.floor(x)) * 0.8
      })
    }, [bars, seed])

    return <Waveform ref={ref} data={data} {...props} />
  }
)
StaticWaveform.displayName = "StaticWaveform"

type LiveMicrophoneWaveformProps = ScrollingWaveformProps & {
  active?: boolean
  historySize?: number
  updateRate?: number
  enableAudioPlayback?: boolean
  playbackRate?: number
  savedHistoryRef?: React.MutableRefObject<number[]>
  dragOffset?: number
  setDragOffset?: (offset: number) => void
}

const LiveMicrophoneWaveform = React.forwardRef<
  HTMLDivElement,
  LiveMicrophoneWaveformProps
>(
  (
    {
      active = false,
      historySize = 150,
      updateRate = 50,
      enableAudioPlayback = true,
      playbackRate = 1,
      savedHistoryRef,
      dragOffset,
      setDragOffset,
      ...props
    },
    ref
  ) => {
    const [history, setHistory] = useState<number[]>([])
    const [isPlaying, setIsPlaying] = useState(false)
    const [playbackTime, setPlaybackTime] = useState(0)
    const liveData = useMicrophone(active, 256, 0.8, 1.5)
    const audioContextRef = useRef<AudioContext | null>(null)
    const audioBufferRef = useRef<AudioBuffer | null>(null)

    useEffect(() => {
      if (active) {
        const interval = setInterval(() => {
          const avg =
            liveData.reduce((a, b) => a + b, 0) / (liveData.length || 1)
          setHistory((prev) => [...prev, avg].slice(-historySize))
        }, updateRate)
        return () => clearInterval(interval)
      }
    }, [active, liveData, historySize, updateRate])

    useEffect(() => {
      if (!active && history.length > 0 && savedHistoryRef) {
        savedHistoryRef.current = history
      }
    }, [active, history, savedHistoryRef])

    const dataToDisplay =
      active || !enableAudioPlayback
        ? history
        : savedHistoryRef
          ? savedHistoryRef.current
          : history

    const handleSeek = (time: number) => {
      setPlaybackTime(time)
    }

    if (enableAudioPlayback && !active) {
      return (
        <AudioScrubber
          data={dataToDisplay}
          currentTime={playbackTime}
          duration={dataToDisplay.length}
          onSeek={handleSeek}
          {...props}
        />
      )
    }

    return (
      <Waveform
        ref={ref}
        data={dataToDisplay}
        barWidth={props.barWidth}
        barGap={props.barGap}
        barRadius={props.barRadius}
        barColor={props.barColor}
        fadeEdges={props.fadeEdges}
        fadeWidth={props.fadeWidth}
        height={props.height}
        className={props.className}
      />
    )
  }
)
LiveMicrophoneWaveform.displayName = "LiveMicrophoneWaveform"

type RecordingWaveformProps = Omit<WaveformProps, "data"> & {
  recording?: boolean
  onRecordingComplete?: (data: number[]) => void
  showHandle?: boolean
  updateRate?: number
}

const RecordingWaveform = React.forwardRef<
  HTMLDivElement,
  RecordingWaveformProps
>(
  (
    {
      recording = false,
      onRecordingComplete,
      showHandle = true,
      updateRate = 50,
      ...props
    },
    ref
  ) => {
    const [history, setHistory] = useState<number[]>([])
    const [playbackTime, setPlaybackTime] = useState(0)
    const liveData = useMicrophone(recording, 256, 0.8, 1.5)

    useEffect(() => {
      if (recording) {
        const interval = setInterval(() => {
          const avg =
            liveData.reduce((a, b) => a + b, 0) / (liveData.length || 1)
          setHistory((prev) => [...prev, avg])
        }, updateRate)
        return () => clearInterval(interval)
      } else {
        if (history.length > 0 && onRecordingComplete) {
          onRecordingComplete(history)
        }
        setHistory([])
      }
    }, [recording, liveData, updateRate, history, onRecordingComplete])

    return (
      <AudioScrubber
        ref={ref}
        data={history}
        currentTime={playbackTime}
        duration={history.length}
        onSeek={setPlaybackTime}
        showHandle={showHandle}
        {...props}
      />
    )
  }
)
RecordingWaveform.displayName = "RecordingWaveform"

export {
  AudioScrubber,
  LiveMicrophoneWaveform,
  MicrophoneWaveform,
  RecordingWaveform,
  ScrollingWaveform,
  StaticWaveform,
  Waveform,
}
export type {
  AudioScrubberProps,
  LiveMicrophoneWaveformProps,
  MicrophoneWaveformProps,
  RecordingWaveformProps,
  ScrollingWaveformProps,
  StaticWaveformProps,
  WaveformProps,
}

    
