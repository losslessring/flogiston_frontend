import { useEffect, useRef } from 'react'
import { FluidGrid2D } from './solver/Fluid'
import { renderFluidGrid } from './solver/utils'

function App() {
    const VIEW_SCALE = 4
    const GRID_SIZE = 100

    const CANVAS_WIDTH = VIEW_SCALE * GRID_SIZE
    const CANVAS_HEIGHT = VIEW_SCALE * GRID_SIZE

    const iter = 1

    const fluid = new FluidGrid2D(GRID_SIZE, 0.1, 0, 0.0000001, iter)

    const canvasRef = useRef(null)
    const stateRef = useRef({ t: 0 /* your mutable sim state */ })
    const rafRef = useRef(0)

    const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
        // Coordinates relative to the element's padding edge
        // console.log(e)
        const x = Math.floor(e.nativeEvent.offsetX / VIEW_SCALE)
        const y = Math.floor(e.nativeEvent.offsetY / VIEW_SCALE)

        fluid.addDensity(x, y, 500)
        const xVelocity = Math.floor(Math.random() * 51) - 25
        const yVelocity = Math.floor(Math.random() * 51) - 25
        fluid.addVelocity(x, y, xVelocity, yVelocity)
        // console.log(fluid)
    }

    useEffect(() => {
        const canvas = canvasRef.current
        // @ts-ignore
        const ctx: CanvasRenderingContext2D = canvas?.getContext('2d')

        const targetFPS = 30 // Try a very low FPS first to see if CPU drops
        const interval = 1000 / targetFPS
        let lastUpdate = 0

        const loop = (timestamp: number) => {
            if (timestamp - lastUpdate >= interval) {
                lastUpdate = timestamp
                // 1. Evaluate your calculation (mutate stateRef.current)
                const s = stateRef.current
                s.t = timestamp
                // ...your math here...
                fluid.addDensity(50, 50, 500)
                const xVelocity = Math.floor(Math.random() * 11) - 5
                const yVelocity = Math.floor(Math.random() * 11) - 5
                fluid.addVelocity(50, 50, xVelocity, yVelocity)

                fluid.step()
                // 2. Redraw the canvas
                ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)

                renderFluidGrid(
                    ctx,
                    CANVAS_WIDTH,
                    CANVAS_HEIGHT,
                    GRID_SIZE,
                    GRID_SIZE,
                    fluid.density,
                    200
                )
                fluid.fadeDensity(1, 0, 500)

                // 3. Schedule next frame
                // rafRef.current = requestAnimationFrame(loop)
            }

            rafRef.current = requestAnimationFrame(loop)
        }

        rafRef.current = requestAnimationFrame(loop)

        return () => cancelAnimationFrame(rafRef.current) // cleanup
    }, []) // run once on mount

    return (
        <>
            <canvas
                className="render-fluid"
                width={CANVAS_WIDTH}
                height={CANVAS_HEIGHT}
                ref={canvasRef}
                onMouseMove={handleMouseMove}
            ></canvas>
        </>
    )
}

export default App
