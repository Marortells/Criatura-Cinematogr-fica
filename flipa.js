// ------------------------------
// VARIABLES
// ------------------------------
let x, y;
let vx, vy;
let mida = 1;

// Paleta
let paleta;
let colorCos;

// Criatura dimensions
let criaturaW = 60;
let criaturaH = 90;

// Planetes
let planetes = [];
let nPlanetes = 5;

// Estrelles de fons
let estrelles = [];
let nEstrelles = 200;

// ------------------------------
// SETUP
// ------------------------------
function setup() {
  createCanvas(windowWidth, windowHeight);
  frameRate(60);

  // Posició inicial astronauta
  x = width / 2;
  y = height / 2;
  vx = 3;
  vy = 2;

  // Paleta de colors
  paleta = [
    color(220, 240, 255),
    color(120, 180, 255),
    color(255, 150, 200),
    color(180, 90, 255)
  ];
  colorCos = paleta[0];

  // Crear planetes inicials
  for (let i = 0; i < nPlanetes; i++) {
    planetes.push(crearPlaneta());
  }

  // Crear estrelles de fons
  for (let i = 0; i < nEstrelles; i++) {
    estrelles.push({
      x: random(width),
      y: random(height),
      r: random(1, 3),
      speed: random(0.2, 1)
    });
  }
}

// ------------------------------
// DRAW
// ------------------------------
function draw() {
  background(0, 20); // fons negre amb traça

  // ------------------------------
  // TÍTOL
  // ------------------------------
  fill(255);
  textSize(24);
  textAlign(CENTER, TOP);
  text("FES CLICK PER MOURE ELS PLANETES", width/2, 10);

  // ------------------------------
  // ESTRELLES
  // ------------------------------
  fill(255);
  noStroke();
  for (let s of estrelles) {
    ellipse(s.x, s.y, s.r);
    s.y += s.speed;
    if (s.y > height) s.y = 0;
  }

  // ------------------------------
  // MOVIMENT ASTRONAUTA
  // ------------------------------
  x += vx;
  y += vy;

  // ------------------------------
  // COL·LISIÓ AMB BORDES
  // ------------------------------
  if (x < criaturaW/2 || x > width - criaturaW/2) {
    vx *= -1;
    mutar();
  }
  if (y < criaturaH/2 || y > height - criaturaH/2) {
    vy *= -1;
    mutar();
  }

  // ------------------------------
  // DIBUIXAR PLANETES
  // ------------------------------
  noStroke();
  for (let p of planetes) {
    fill(p.color);
    ellipse(p.x, p.y, p.r * 2);
  }

  // ------------------------------
  // COL·LISIÓ AMB PLANETES
  // ------------------------------
  for (let p of planetes) {
    let d = dist(x, y, p.x, p.y);
    if (d < p.r + criaturaW*0.3) {
      vx *= -1;
      vy *= -1;
      mutar();
    }
  }

  // ------------------------------
  // DIBUIXAR L’ASTRONAUTA
  // ------------------------------
  push();
  translate(x, y);
  scale(mida);

  // Cos
  fill(colorCos);
  rectMode(CENTER);
  rect(0, 20, 35, 55, 10);

  // Jetpacks
  fill(paleta[1]);
  rect(-18, 22, 12, 35, 5);
  rect(18, 22, 12, 35, 5);

  // Casc
  fill(paleta[0]);
  ellipse(0, -20, 55, 55);

  // Visera
  fill(0, 0, 40, 180);
  ellipse(0, -20, 30, 25);

  // Detall del casc
  fill(paleta[2]);
  rect(0, 5, 10, 8, 3);

  pop();
}

// ------------------------------
// FUNCIÓ MUTAR
// ------------------------------
function mutar() {
  colorCos = random(paleta);
  mida = random(0.8, 1.4);
}

// ------------------------------
// CLIC DEL RATOLÍ: canvia planetes
// ------------------------------
function mousePressed() {
  for (let i = 0; i < planetes.length; i++) {
    planetes[i] = crearPlaneta();
  }
}

// ------------------------------
// CREAR PLANETA ALEATORI
// ------------------------------
function crearPlaneta() {
  return {
    x: random(criaturaW, width - criaturaW),
    y: random(criaturaH, height - criaturaH),
    r: random(40, 80),
    color: color(random(50, 255), random(50, 255), random(50, 255))
  };
}

// ------------------------------
// AJUSTAR CANVAS A LA FINESTRA
// ------------------------------
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

