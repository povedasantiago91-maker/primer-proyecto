const app = document.getElementById(`typewriter`);

const typewriter = new Typewriter(app, {
loop: true,
delay: 75
});

typewriter
.TypeString(`centro de tecnologia agropecuaria`)
.pauseFor(200)
.start();