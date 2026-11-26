import { useEffect, useRef } from 'react'
import { FluidGrid2D } from './solver/Fluid'

function App() {
    const gridSize = 256
    const iter = 4

    const fluid = new FluidGrid2D(gridSize, 0.1, 0, 0, iter)

    const ref = useRef(null)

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
        fluid.addDensity(x, y, 100)
    }

    useEffect(() => {
        const canvas = ref.current
        // @ts-ignore
        const ctx: CanvasRenderingContext2D = canvas?.getContext('2d')
    }, [])

    return (
        <>
            <div
                onMouseMove={handleMouseMove}
                style={{ width: 300, height: 300, backgroundColor: 'blue' }}
            />
        </>
    )
}

export default App
