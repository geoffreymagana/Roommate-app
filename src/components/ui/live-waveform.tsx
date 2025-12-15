/**
 * Live-Waveform: A real-time canvas-based audio waveform visualizer.
 *
 * Features:
 * - Real-time audio visualization from microphone input.
 * - Two rendering modes: 'static' (frequency bands) and 'scrolling' (volume history).
 * - Processing state animation for visual feedback while waiting for input.
 * - Customizable appearance (bar dimensions, color, etc.).
 * - Automatic microphone permission handling.
 * - HiDPI canvas rendering for crisp visuals.
 * - Efficient animation using requestAnimationFrame.
 * - Graceful cleanup of audio resources on component unmount.
 *
 * @component
 * @example
 * ```tsx
 * import { LiveWaveform } from "@/components/ui/live-waveform";
 *
 * // Static mode example
 * <LiveWaveform active={isRecording} mode="static" />
 *
 * // Scrolling mode example
 * <LiveWaveform active={isRecording} mode="scrolling" />
 * ```
 */
"use client"

import React, {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react"
import { cn } from "@/lib/utils"

const getPixelRatio = () =>
  typeof window !== "undefined" ? window.devicePixelRatio : 1

const getTimestamp = () =>
  typeof window !== "undefined" ? performance.now() : 0

interface LiveWaveformProps extends React.HTMLAttributes<HTMLDivElement> {
  active?: boolean
  processing?: boolean
  barWidth?: number
  barHeight?: number
  barGap?: number
  barRadius?: number
  barColor?: string
  fadeEdges?: boolean
  fadeWidth?: number
  height?: string | number
  sensitivity?: number
  smoothingTimeConstant?: number
  fftSize?: number
  historySize?: number
  updateRate?: number
  mode?: "scrolling" | "static"
  data?: number[] // Added to allow passing static data
  onRecordingComplete?: (blob: Blob, data: number[]) => void
  onError?: (error: Error) => void
  onStreamReady?: (stream: MediaStream) => void
  onStreamEnd?: () => void
}

const LiveWaveform = forwardRef<HTMLDivElement, LiveWaveformProps>(
  (
    {
      active = false,
      processing = false,
      barWidth = 3,
      barHeight = 4,
      barGap = 1,
      barRadius = 1.5,
      barColor,
      fadeEdges = true,
      fadeWidth = 24,
      height = 64,
      sensitivity = 1,
      smoothingTimeConstant = 0.8,
      fftSize = 256,
      historySize = 60,
      updateRate = 30,
      mode = "static",
      data: staticData,
      onRecordingComplete,
      onError,
      onStreamReady,
      onStreamEnd,
      className,
      ...props
    },
    ref
  ) => {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const [size, setSize] = useState({ width: 0, height: 0 })
    const animationFrameRef = useRef<number>()
    const audioContextRef = useRef<AudioContext | null>(null)
    const analyserRef = useRef<AnalyserNode | null>(null)
    const dataArrayRef = useRef<Uint8Array | null>(null)
    const streamRef = useRef<MediaStream | null>(null)
    const mediaRecorderRef = useRef<MediaRecorder | null>(null)
    const chunksRef = useRef<Blob[]>([])

    const [liveData, setLiveData] = useState<number[]>([])
    const lastUpdateTimeRef = useRef(getTimestamp())
    const barHistoryRef = useRef<number[]>([])
    const isMountedRef = useRef(true)

    const resolvedBarColor =
      barColor || `hsl(var(--foreground) / var(--tw-bg-opacity, 1))`

    const updateCanvasDimensions = useCallback(() => {
      const canvas = canvasRef.current
      if (canvas) {
        const parent = canvas.parentElement
        if (parent) {
          const { width, height } = parent.getBoundingClientRect()
          setSize({ width, height })
          const pixelRatio = getPixelRatio()
          canvas.width = width * pixelRatio
          canvas.height = height * pixelRatio
        }
      }
    }, [])

    useEffect(() => {
      isMountedRef.current = true
      updateCanvasDimensions()
      const resizeObserver = new ResizeObserver(updateCanvasDimensions)
      if (canvasRef.current) {
        resizeObserver.observe(canvasRef.current)
      }
      return () => {
        isMountedRef.current = false
        resizeObserver.disconnect()
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current)
        }
      }
    }, [updateCanvasDimensions])

    const cleanup = useCallback(() => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop())
        streamRef.current = null
        onStreamEnd?.()
      }
      if (
        audioContextRef.current &&
        audioContextRef.current.state !== "closed"
      ) {
        audioContextRef.current.close()
        audioContextRef.current = null
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
          mediaRecorderRef.current.stop()
      }
      mediaRecorderRef.current = null
      chunksRef.current = [];
    }, [onStreamEnd])

    useEffect(() => {
      const setupMicrophone = async () => {
        if (active) {
          try {
            const stream = await navigator.mediaDevices.getUserMedia({
              audio: true,
            })
            if (!isMountedRef.current) {
              stream.getTracks().forEach((track) => track.stop())
              return
            }
            streamRef.current = stream
            onStreamReady?.(stream)
            const audioContext = new (window.AudioContext ||
              (window as any).webkitAudioContext)()
            audioContextRef.current = audioContext
            const analyser = audioContext.createAnalyser()
            analyser.fftSize = fftSize
            analyser.smoothingTimeConstant = smoothingTimeConstant
            analyserRef.current = analyser
            const source = audioContext.createMediaStreamSource(stream)
            source.connect(analyser)
            dataArrayRef.current = new Uint8Array(
              analyser.frequencyBinCount
            )

            if (onRecordingComplete) {
                mediaRecorderRef.current = new MediaRecorder(stream)
                mediaRecorderRef.current.ondataavailable = (event) => {
                    chunksRef.current.push(event.data)
                }
                mediaRecorderRef.current.onstop = () => {
                    const blob = new Blob(chunksRef.current, { type: 'audio/webm' })
                    const data = [...barHistoryRef.current]
                    onRecordingComplete(blob, data)
                    chunksRef.current = []
                }
                mediaRecorderRef.current.start()
            }

          } catch (err) {
            if (isMountedRef.current) {
              onError?.(err as Error)
            }
            cleanup()
          }
        } else {
          cleanup()
        }
      }

      setupMicrophone()
      return cleanup
    }, [active, fftSize, smoothingTimeConstant, onError, onStreamReady, cleanup, onRecordingComplete])

    useEffect(() => {
      const render = () => {
        if (!isMountedRef.current) return

        const now = getTimestamp()
        const deltaTime = now - lastUpdateTimeRef.current

        if (active && analyserRef.current && dataArrayRef.current) {
          analyserRef.current.getByteFrequencyData(dataArrayRef.current)
          const newData = Array.from(dataArrayRef.current)
          const normalizedData = newData.map((value) =>
            Math.pow(value / 255, sensitivity)
          )
          setLiveData(normalizedData)

          if (mode === "scrolling" && deltaTime > updateRate) {
            lastUpdateTimeRef.current = now
            const avg =
              normalizedData.reduce((a, b) => a + b, 0) /
              (normalizedData.length || 1)
            barHistoryRef.current = [...barHistoryRef.current, avg].slice(
              -historySize
            )
          }
        } else {
          setLiveData([])
        }

        const canvas = canvasRef.current
        const context = canvas?.getContext("2d")
        if (!context || !canvas) {
          animationFrameRef.current = requestAnimationFrame(render)
          return
        }

        const pixelRatio = getPixelRatio()
        context.clearRect(0, 0, canvas.width, canvas.height)
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
        context.imageSmoothingEnabled = false
        context.fillStyle = resolvedBarColor

        let dataToRender: number[] = []

        if (staticData) {
          dataToRender = staticData
        } else if (mode === "scrolling") {
          dataToRender = barHistoryRef.current
        } else {
          dataToRender = liveData
        }

        if (processing && !active && dataToRender.length === 0) {
          const waveCount = 3
          for (let j = 0; j < waveCount; j++) {
            const progress = (now / 2000 + j / waveCount) % 1
            const alpha = Math.sin(progress * Math.PI) * 0.3
            context.fillStyle = `rgba(from ${resolvedBarColor} r g b / ${alpha})`

            const bars = historySize
            for (let i = 0; i < bars; i++) {
              const x = i / (bars - 1)
              const y =
                (Math.sin(x * 10 + progress * Math.PI * 2) * 0.2 + 0.3) *
                (1 - Math.pow(Math.abs(x - 0.5) * 2, 2))
              const barH = y * size.height
              const xPos = i * (barWidth + barGap)
              const yPos = (size.height - barH) / 2
              context.roundRect(xPos, yPos, barWidth, barH, barRadius)
            }
            context.fill()
          }
        } else if (dataToRender.length > 0) {
          const bars = dataToRender.length
          const totalBarWidth = bars * barWidth
          const totalGapWidth = bars > 1 ? (bars - 1) * barGap : 0
          const totalWidth = totalBarWidth + totalGapWidth
          const startX = (size.width - totalWidth) / 2

          for (let i = 0; i < bars; i++) {
            let barH = dataToRender[i] * size.height
            if (barH < barHeight) barH = barHeight

            const x = startX + i * (barWidth + barGap)
            const y = (size.height - barH) / 2
            context.roundRect(x, y, barWidth, barH, barRadius)
          }
          context.fill()

          if (fadeEdges && size.width > totalWidth) {
            const root = document.documentElement
            const bgRgb = getComputedStyle(root).getPropertyValue('--background-rgb') || "255, 255, 255";

            const fadeStart = startX - fadeWidth
            const fadeEnd = startX + totalWidth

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
            context.fillRect(fadeStart, 0, fadeWidth, size.height)

            context.fillStyle = gradientRight
            context.fillRect(fadeEnd, 0, fadeWidth, size.height)
          }
        }
        animationFrameRef.current = requestAnimationFrame(render)
      }
      render()
      return () => {
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current)
        }
      }
    }, [
      active,
      processing,
      barWidth,
      barGap,
      barRadius,
      resolvedBarColor,
      size,
      sensitivity,
      fftSize,
      mode,
      updateRate,
      historySize,
      fadeEdges,
      fadeWidth,
      staticData,
    ])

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
    }, []);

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

LiveWaveform.displayName = "LiveWaveform"

export { LiveWaveform }
export type { LiveWaveformProps }
