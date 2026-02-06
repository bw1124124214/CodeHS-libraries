const CONFETTI_CONFIG = {
    "velocityMax": 10,
    "randomVelocity": true,
    "minY": -200,
    "maxY": 20,
    "maxSizeX": 30,
    "minSizeX": 10,
    "maxSizeY": 15,
    "minSizeY": 5
}
var particles = [];

function ChooseRandomColor() {
    return Randomizer.nextColor();
}

function CreateParticle(sizex, sizey, color) {
    var p = new Rectangle(sizex, sizey);
    p.setColor(color);
    p.setPosition(Randomizer.nextInt(0, getWidth()),Randomizer.nextInt(CONFETTI_CONFIG.minY, CONFETTI_CONFIG.maxY));
    add(p);
    return p;
}

function MoveParticle(p) {
    var r = Randomizer.nextInt(-2,2);
    var v = CONFETTI_CONFIG.velocityMax;
    if(CONFETTI_CONFIG.randomVelocity) {
        v = Randomizer.nextInt(1,CONFETTI_CONFIG.velocityMax);
    }
    p.move(r, v);
    if(Randomizer.nextInt(0,3) == 1) {
        p.rotate(Randomizer.nextInt(-45,45));
    }
    if(p.y > getHeight()) { 
        //RemoveParticleById(p.particleId);

        remove(p);
    }
}

function SpawnParticle(id) {
    var p = CreateParticle(Randomizer.nextInt(CONFETTI_CONFIG.minSizeX, CONFETTI_CONFIG.maxSizeX),Randomizer.nextInt(CONFETTI_CONFIG.minSizeY, CONFETTI_CONFIG.maxSizeY),ChooseRandomColor());
    p.particleId = id;
    var fn = `move${id}`;
    var pd = {
        "id": id,
        "particleObject": p,
        fn: function() {
            MoveParticle(p);
        }
    }; 
    particles.push(pd);
    setTimer(pd.fn,16);
}

function RemoveParticleById(id) {
    for(var i = 0; i < particles.length; i++) {
        if(particles[i].id == id) {
            stopTimer(particles[i].fn);
            remove(particles[i].particleObject);
            println("Cleared particle with id: " + id);   
        }
    }
}

function Confetti(count) {
    for(var i = 0; i < count; i++) {
        SpawnParticle(i);
    }
}

export default Confetti;
