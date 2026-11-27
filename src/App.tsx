import { useEffect, useRef } from 'react'
import { FluidGrid2D } from './solver/Fluid'
import { renderFluidGrid } from './solver/utils'

function App() {
    const CANVAS_WIDTH = 400
    const CANVAS_HEIGHT = 400

    const gridSize = 100
    const iter = 4

    const fluid = new FluidGrid2D(gridSize, 0.1, 0, 0.0000001, iter)

    const canvasRef = useRef(null)
    const stateRef = useRef({ t: 0 /* your mutable sim state */ })
    const rafRef = useRef(0)

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        // Coordinates relative to the element's padding edge
        const x = e.nativeEvent.offsetX
        const y = e.nativeEvent.offsetY

        // Coordinates relative to the viewport
        const clientX = e.clientX
        const clientY = e.clientY

        // Coordinates relative to the whole document
        const pageX = e.pageX
        const pageY = e.pageY

        console.log({ x, y, clientX, clientY, pageX, pageY })

        fluid.addDensity(x, y, 500)
        const xVelocity = Math.floor(Math.random() * 51) - 25
        const yVelocity = Math.floor(Math.random() * 51) - 25
        fluid.addVelocity(x, y, xVelocity, yVelocity)
        console.log(fluid)
    }

    useEffect(() => {
        const canvas = canvasRef.current
        // @ts-ignore
        const ctx: CanvasRenderingContext2D = canvas?.getContext('2d')

        const loop = (timestamp: number) => {
            // 1. Evaluate your calculation (mutate stateRef.current)
            const s = stateRef.current
            s.t = timestamp
            // ...your math here...
            fluid.step()
            // 2. Redraw the canvas
            ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)

            renderFluidGrid(
                ctx,
                CANVAS_WIDTH,
                CANVAS_HEIGHT,
                gridSize,
                gridSize,
                fluid.density,
                200
            )
            fluid.fadeDensity(1, 0, 500)

            // 3. Schedule next frame
            rafRef.current = requestAnimationFrame(loop)
        }

        rafRef.current = requestAnimationFrame(loop)

        return () => cancelAnimationFrame(rafRef.current) // cleanup
    }, []) // run once on mount

    return (
        <>
            <div
                onMouseMove={handleMouseMove}
                style={{
                    width: gridSize,
                    height: gridSize,
                    backgroundColor: 'blue',
                }}
            ></div>
            <canvas
                className="render-fluid"
                width={CANVAS_WIDTH}
                height={CANVAS_HEIGHT}
                ref={canvasRef}
            ></canvas>
        </>
    )
}

export default App
