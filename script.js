const machine = document.getElementById("machine");

const current = [];

for(let i=0;i<6;i++){

    current[i] = 0;

    const wrapper = document.createElement("div");

    const slot = document.createElement("div");
    slot.className = "slot";

    const reel = document.createElement("div");
    reel.className = "reel";

    for(let r=0;r<12;r++){
        for(let n=0;n<10;n++){
            const d = document.createElement("div");
            d.className = "num";
            d.textContent = n;
            reel.appendChild(d);
        }
    }

    slot.appendChild(reel);

    const box = document.createElement("div");
    box.className = "lever-box";

    const lever = document.createElement("div");
    lever.className = "lever";

    const knob = document.createElement("div");
    knob.className = "knob";

    lever.appendChild(knob);

    let startY = 0;
    let dragging = false;
    let pullAmount = 0;

    function setLever(y){
        lever.style.transform = `translateY(${y}px)`;
    }

    function spin(){
        const digit = Math.floor(Math.random()*10);
        current[i] = digit;

        const target = (40 + digit) * 100;

        reel.style.transform = `translateY(-${target}px)`;
    }

    lever.addEventListener("mousedown", e=>{
        dragging = true;
        startY = e.clientY;
        pullAmount = 0;
        lever.style.transition = "none";
    });

    document.addEventListener("mousemove", e=>{
        if(!dragging) return;

        pullAmount = e.clientY - startY;

        if(pullAmount < 0) pullAmount = 0;
        if(pullAmount > 80) pullAmount = 80;

        setLever(pullAmount);
    });

    document.addEventListener("mouseup", ()=>{
        if(!dragging) return;

        dragging = false;

        lever.style.transition = "transform .4s cubic-bezier(.2,1.4,.3,1)";
        setLever(0);

        spin();
    });

    // touch support
    lever.addEventListener("touchstart", e=>{
        dragging = true;
        startY = e.touches[0].clientY;
        pullAmount = 0;
        lever.style.transition = "none";
    });

    document.addEventListener("touchmove", e=>{
        if(!dragging) return;

        pullAmount = e.touches[0].clientY - startY;

        if(pullAmount < 0) pullAmount = 0;
        if(pullAmount > 80) pullAmount = 80;

        setLever(pullAmount);
    });

    document.addEventListener("touchend", ()=>{
        if(!dragging) return;

        dragging = false;

        lever.style.transition = "transform .4s cubic-bezier(.2,1.4,.3,1)";
        setLever(0);

        spin();
    });

    box.appendChild(lever);

    wrapper.appendChild(slot);
    wrapper.appendChild(box);

    machine.appendChild(wrapper);
}

function verify(){
    const code = current.join("");

    if(code === "483921"){
        result.textContent = "🎉 VERIFIED";
    }else{
        result.textContent = "❌ WRONG (" + code + ")";
    }
}