class Confetti {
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
    
    static ChooseRandomColor() {
        return Randomizer.nextColor();
    }
    
    static CreateParticle(sizex, sizey, color) {
        var p = new Rectangle(sizex, sizey);
        p.setColor(color);
        p.setPosition(Randomizer.nextInt(0, getWidth()),Randomizer.nextInt(CONFETTI_CONFIG.minY, CONFETTI_CONFIG.maxY));
        add(p);
        return p;
    }
    
    static MoveParticle(p) {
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
    
    static SpawnParticle(id) {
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
    
    static RemoveParticleById(id) {
        for(var i = 0; i < particles.length; i++) {
            if(particles[i].id == id) {
                stopTimer(particles[i].fn);
                remove(particles[i].particleObject);
                println("Cleared particle with id: " + id);   
            }
        }
    }
    
    static Confetti(count) {
        for(var i = 0; i < count; i++) {
            SpawnParticle(i);
        }
    }
}
export default Confetti;
