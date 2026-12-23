import { useEffect, useRef } from "react";
import { resumeData } from "./data";

const { basics, skills, projects, education, certificates, achievements } = resumeData;
const ART = ["bot", "shop", "house"];
const RESUME = "/HarkitSinghResume.pdf";
const NAV = ["About", "Experience", "Projects", "Skills", "Certifications"];
const STATS = [["3", "Apps deployed"], ["150+", "DSA problems"], ["7.37", "MCA CGPA"]];

/* 3D models: each box is [x, y, z, width, depth, height, colour, label, floats] */
const C="#1d8fc4",V="#6c52d9",D="#1b2949",W="#d9e8ff",G="#2f9e6e",Y="#d9a81e",R="#d94f6a";
const base=[-85,-85,0,170,170,14,D];
const models={
bot:[base,[-32,-22,24,64,44,55,W,"",1],[-27,-20,83,54,40,40,W,"• •",1],[-4,-4,123,8,8,18,C,"",1],[-52,-10,35,16,20,38,C,"",1],[36,-10,35,16,20,38,C,"",1],[42,-70,90,40,12,28,V,"AI",1]],
shop:[base,[-55,-50,14,100,65,60,W],[-62,-55,74,114,80,14,V,"SHOP"],[-38,15,14,26,3,38,C],[10,35,14,28,28,28,R],[45,30,14,24,24,42,Y],[-70,40,14,30,24,20,C]],
house:[base,[-65,-60,14,90,70,42,W],[-55,-55,56,70,55,38,W],[-60,-60,94,82,66,7,C],[10,25,14,62,45,4,"#27bde0"],[-60,45,14,10,10,45,"#80552f"],[-70,35,59,30,30,12,G],[55,-40,80,22,22,28,R,"",1]],
hero:[[-120,-120,0,240,240,18,D],[-70,-70,18,140,140,14,"#263b6b"],[-35,-35,75,70,70,70,C,"&lt;/&gt;",1],[-105,40,18,48,48,22,V],[-105,40,46,48,48,22,V],[65,-105,75,40,40,40,G,"JS",1],[75,55,65,42,42,42,C,"⚛",1],[-95,-95,100,38,38,38,V,"DB",1]],
skills:[[-130,-130,0,260,260,16,D],[-100,30,16,62,62,62,Y,"JS",1],[-80,-80,45,62,62,62,C,"React",1],[0,-90,75,62,62,62,V,"Node",1],[10,-5,35,62,62,62,G,"Mongo",1],[40,60,16,62,62,45,C,"Docker",1],[-25,55,16,55,55,24,R,"Git",1]]};

function box([x,y,z,w,d,h,c,t="",f],n){
const face=(css,shade,txt="")=>`<i style="${css};background:linear-gradient(${shade},${shade}),${c}">${txt}</i>`;
return `<div class="box ${f?"float":""}" style="left:${x}px;top:${y}px;width:${w}px;height:${d}px;animation-delay:-${n*.6}s">`
+face(`width:${w}px;height:${d}px;transform:translateZ(${z+h}px);color:${c==W?D:"#fff"}`,"#ffffff18",t)
+face(`top:${d}px;width:${w}px;height:${h}px;transform-origin:0 0;transform:translateZ(${z+h}px) rotateX(-90deg)`,"#0000003a")
+face(`left:${w}px;width:${h}px;height:${d}px;transform-origin:0 0;transform:translateZ(${z+h}px) rotateY(90deg)`,"#00000070")+`</div>`}

function Model({ name, big }) {
  const ring = name === "hero"
    ? '<div class="disc" style="left:-95px;top:-95px;width:190px;height:190px;transform:translateZ(36px)"></div>'
    : "";
  return (
    <div className={big ? "stage big" : "stage"} aria-hidden="true">
      <div className="iso" dangerouslySetInnerHTML={{ __html: models[name].map(box).join("") + ring }} />
    </div>
  );
}

const tilt = (e) => {
  if (e.pointerType !== "mouse") return;
  const c = e.currentTarget, r = c.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
  c.style.transform = `perspective(900px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) translateY(-4px)`;
};

const Card = ({ children }) => (
  <article className="card" onPointerMove={tilt} onPointerLeave={(e) => (e.currentTarget.style.transform = "")}>
    {children}
  </article>
);

const Tags = ({ items }) => (
  <div className="tags">{items.map((t) => <span key={t}>{t}</span>)}</div>
);

const Ext = ({ href, className = "btn", children }) => (
  <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>
);

export default function App() {
  const canvas = useRef(null);

  useEffect(() => {
    const cv = canvas.current, g = cv.getContext("2d");
    const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const stars = Array.from({ length: 140 }, () => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random() }));
    let frame;
    const size = () => { cv.width = innerWidth; cv.height = innerHeight; };
    size();
    addEventListener("resize", size);
    const draw = () => {
      g.clearRect(0, 0, cv.width, cv.height);
      for (const s of stars) {
        if (!still && (s.z -= 0.0015) < 0.05) s.z = 1;
        const x = cv.width / 2 + ((s.x / s.z) * cv.width) / 3, y = cv.height / 2 + ((s.y / s.z) * cv.height) / 3;
        g.fillStyle = `rgba(120,210,255,${1 - s.z})`;
        g.fillRect(x, y, 2.5 - s.z * 1.5, 2.5 - s.z * 1.5);
      }
      if (!still) frame = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(frame); removeEventListener("resize", size); };
  }, []);

  return (
    <>
      <canvas ref={canvas} />
      <div className="wrap">
        <nav>
          <b><a href="#about">&lt;/&gt;</a> {basics.name}</b>
          {NAV.map((n) => <a key={n} href={`#${n.toLowerCase()}`}>{n}</a>)}
          <a href={RESUME} download>Resume</a>
        </nav>

        <section id="about" className="hero">
          <div>
            <h1>{basics.name}</h1>
            <div className="role">{basics.title}</div>
            <p>{basics.summary}</p>
            <a className="btn main" href="#projects">View my work</a>
            <a className="btn" href={RESUME} download>Download resume</a>
          </div>
          <Model name="hero" big />
        </section>

        <section id="experience" className="grid">
          <Card>
            <h3>Key achievements</h3>
            <div className="stats">
              {STATS.map(([n, label]) => (
                <div key={label}><div className="ring"><span>{n}</span></div><p>{label}</p></div>
              ))}
            </div>
          </Card>
          {achievements.map((a) => (
            <Card key={a.title}>
              <h3>{a.title}</h3>
              <p>{a.company}, {a.dates}</p>
              <ul>{a.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
            </Card>
          ))}
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <div className="grid">
            {projects.map((p, i) => (
              <Card key={p.title}>
                <Model name={ART[i % ART.length]} />
                <h3>{p.title}</h3>
                <p>{p.dates}</p>
                <Tags items={p.stack.split(" · ")} />
                <details>
                  <summary>How I built it</summary>
                  <ul>{p.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                </details>
                <Ext href={p.liveUrl} className="btn main">Live demo</Ext>
                <Ext href={p.githubUrl}>GitHub</Ext>
              </Card>
            ))}
          </div>
        </section>

        <section id="skills">
          <h2>Technical skills</h2>
          <Model name="skills" big />
          <div className="grid">
            {skills.map((s) => <Card key={s.category}><h3>{s.category}</h3><Tags items={s.items} /></Card>)}
          </div>
        </section>

        <section id="certifications">
          <h2>Certifications and education</h2>
          <div className="grid">
            {certificates.map((c) => (
              <Card key={c.name}>
                <h3>{c.name}</h3>
                <p>{c.issuer}, {c.dates}</p>
                <Ext href={c.url}>View certificate</Ext>
              </Card>
            ))}
            {education.map((e) => (
              <Card key={e.degree}>
                <h3>{e.degree}</h3>
                <p>{e.institution}<br />{e.dates}{e.metrics && `, ${e.metrics}`}</p>
              </Card>
            ))}
          </div>
        </section>

        <footer>
          <a className="btn" href={`mailto:${basics.email}`}>Email</a>
          <a className="btn" href={`tel:${basics.phone.replace(/-/g, "")}`}>{basics.phone}</a>
          {basics.links.filter((l) => l.name !== "Portfolio").map((l) => <Ext key={l.name} href={l.url}>{l.name}</Ext>)}
        </footer>
      </div>
    </>
  );
}
