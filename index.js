

const FPS = 60
const BACKGROUND = "#101010"
const FOREGROUND = "green"
let dz = 1
let angle =0
const dt = 1/FPS



const ORIGIN = {x: 0, y: 0}
console.log(game)
game.width = 800
game.height = 800
const ctx = game.getContext("2d")
console.log(ctx)

function clear(){
    ctx.fillStyle = BACKGROUND
    ctx.fillRect(0, 0, game.width, game.height)
    

}
function point(p){
    ctx.fillStyle = FOREGROUND
    const s = 20
    ctx.fillRect(p.x-s/2, p.y-s/2, s, s)
}

function screen(p){
    return{
        x: (p.x+1)/2*game.width,
        y: (1-(p.y+1)/2)*game.height
    }
}
function project({x, y, z}){
    return{
        x:x/z,
        y:y/z
    }
}
function translate({x, y, z}){
    return {
        x: x, 
        y:y, 
        z: z+dz
    }
}
function rotate({x, y, z}, angle){
    const c = Math.cos(angle)
    const s = Math.sin(angle)
    return{
        x: x*c+z*s,
        y: y,
        z: -x*s+z*c
    }
}


function line(p1, p2){
    ctx.lineWidth = 5
    ctx.strokeStyle = FOREGROUND
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
}
function frame(){
    // dz+=dt
    angle+=Math.PI*dt
    clear()
    // for (const v of vs){
    //     point(screen(project(translate(rotate(v, angle)))))
    // }
    for (const f of fs ){
        for (let i =0; i<f.length; ++i){
            const a = vs[f[i]];
            const b = vs[f[(i+1)%f.length]]
            line(
                screen(project(translate(rotate(a, angle)))),
                screen(project(translate(rotate(b, angle))))
            )
        }
    }
    setTimeout(frame, 1000/FPS)
}
setTimeout(frame, 1000/FPS);