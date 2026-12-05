import {
    advect,
    advectCalc,
    diffuse,
    diffuseCalc,
    project,
    projectCalc,
    xyToIndex,
} from './utils'

export class FluidGrid2D {
    size: number
    dt: number
    diff: number
    visc: number

    iter: number

    s: number[]
    density: number[]

    Vx: number[]
    Vy: number[]

    Vx0: number[]
    Vy0: number[]

    constructor(
        size: number,
        dt: number,
        diffusion: number,
        viscosity: number,
        iteration: number
    ) {
        this.size = size
        this.dt = dt
        this.diff = diffusion
        this.visc = viscosity
        this.iter = iteration

        this.s = Array<number>(size * size).fill(0)

        this.density = Array<number>(size * size).fill(0)

        this.Vx = Array<number>(size * size).fill(0)
        this.Vy = Array<number>(size * size).fill(0)

        this.Vx0 = Array<number>(size * size).fill(0)
        this.Vy0 = Array<number>(size * size).fill(0)
    }

    addDensity(x: number, y: number, amount: number) {
        const index = xyToIndex(x, y, this.size)
        this.density[index] += amount
    }

    addVelocity(x: number, y: number, amountX: number, amountY: number) {
        const index = xyToIndex(x, y, this.size)
        this.Vx[index] += amountX
        this.Vy[index] += amountY
    }

    step() {
        let N = this.size
        let visc = this.visc
        let diff = this.diff
        let dt = this.dt
        let Vx = this.Vx
        let Vy = this.Vy
        let Vx0 = this.Vx0
        let Vy0 = this.Vy0
        let s = this.s
        let density = this.density

        // diffuse(1, Vx0, Vx, visc, dt, this.iter, N)
        // diffuse(2, Vy0, Vy, visc, dt, this.iter, N)

        Vx0 = diffuseCalc(1, Vx0, Vx, visc, dt, this.iter, N)
        Vy0 = diffuseCalc(2, Vy0, Vy, visc, dt, this.iter, N)

        // project(Vx0, Vy0, Vx, Vy, N, this.iter)

        const projected = projectCalc(Vx0, Vy0, Vx, Vy, N, this.iter)

        Vx0 = projected.velocX
        Vy0 = projected.velocY

        // advect(1, Vx, Vx0, Vx0, Vy0, dt, N)
        // advect(2, Vy, Vy0, Vx0, Vy0, dt, N)
        const advVx = advectCalc(1, Vx, Vx0, Vx0, Vy0, dt, N)
        const advVy = advectCalc(2, Vy, Vy0, Vx0, Vy0, dt, N)

        // project(Vx, Vy, Vx0, Vy0, N, this.iter)
        project(advVx, advVy, Vx0, Vy0, N, this.iter)
        diffuse(0, s, density, diff, dt, this.iter, N)
        advect(0, density, s, Vx, Vy, dt, N)
    }

    fadeDensity(
        fadeDelta: number = 0.02,
        lowBound: number = 0,
        highBound: number = 255
    ) {
        for (let i = 0; i < this.density.length; i++) {
            //let d = density[i];
            this.density[i] = Math.min(
                Math.max(this.density[i] - fadeDelta, lowBound),
                highBound
            )
        }
    }
}
