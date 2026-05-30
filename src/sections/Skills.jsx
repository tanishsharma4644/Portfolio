import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Matter from 'matter-js';
import { skills } from '../data/skills';

const allSkills = Object.values(skills).flat();

export const Skills = () => {
  const sceneRef = useRef(null);
  const engineRef = useRef(null);
  const [skillBodies, setSkillBodies] = useState([]);

  useEffect(() => {
    if (!sceneRef.current) return;

    const Engine = Matter.Engine,
          Runner = Matter.Runner,
          MouseConstraint = Matter.MouseConstraint,
          Mouse = Matter.Mouse,
          World = Matter.World,
          Bodies = Matter.Bodies;

    const engine = Engine.create();
    engineRef.current = engine;
    const world = engine.world;

    const width = sceneRef.current.clientWidth;
    const height = sceneRef.current.clientHeight;

    const ground = Bodies.rectangle(width / 2, height + 30, width, 60, { isStatic: true });
    const leftWall = Bodies.rectangle(-30, height / 2, 60, height, { isStatic: true });
    const rightWall = Bodies.rectangle(width + 30, height / 2, 60, height, { isStatic: true });
    const topWall = Bodies.rectangle(width / 2, -1000, width, 60, { isStatic: true });
    
    World.add(world, [ground, leftWall, rightWall, topWall]);

    const bodies = allSkills.map((skill) => {
      const bodyWidth = skill.name.length * 10 + 40; 
      const bodyHeight = 44; 
      
      const body = Bodies.rectangle(
        Math.random() * (width - 100) + 50, 
        -Math.random() * 1000 - 100, 
        bodyWidth, 
        bodyHeight, 
        { 
          chamfer: { radius: 10 },
          restitution: 0.6, 
          friction: 0.1,
          label: skill.name
        }
      );
      
      return { body, skill, width: bodyWidth, height: bodyHeight };
    });
    
    World.add(world, bodies.map(b => b.body));

    const mouse = Mouse.create(sceneRef.current);
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse: mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false }
      }
    });
    World.add(world, mouseConstraint);

    const runner = Runner.create();
    Runner.run(runner, engine);

    let animationFrame;
    const updateDOM = () => {
      setSkillBodies([...bodies]);
      animationFrame = requestAnimationFrame(updateDOM);
    };
    updateDOM();

    return () => {
      cancelAnimationFrame(animationFrame);
      Runner.stop(runner);
      World.clear(world);
      Engine.clear(engine);
    };
  }, []);

  return (
    <section id="skills" className="px-6 md:px-12 py-24 max-w-7xl mx-auto w-full relative z-10">
      <div className="flex flex-col mb-16 items-center text-center">
        <h2 className="font-display font-bold text-4xl md:text-5xl text-primary mb-4 tracking-tight">
          The <span className="text-gradient">Stack.</span>
        </h2>
        <div className="w-16 h-1 bg-accent rounded-full mb-8"></div>
      </div>

      {/* Static Categories */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-16"
      >
        {Object.entries(skills).map(([category, items], i) => (
          <div key={category} className="glass-panel p-6 rounded-2xl border border-white/5 shadow-card hover:bg-white/[0.03] transition-colors duration-300">
            <h3 className="font-body font-bold text-lg text-primary mb-6 capitalize flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent"></span>
              {category.toLowerCase()}
            </h3>
            
            <div className="flex flex-wrap gap-2">
              {items.map((skill) => (
                <div 
                  key={skill.name}
                  className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-accent/50 hover:bg-accent/10 transition-colors duration-200 cursor-default flex items-center gap-2"
                >
                  <span className="font-body text-sm font-medium text-secondary hover:text-primary transition-colors duration-200">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </motion.div>

      {/* Physics Playground */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="w-full"
      >
        <div 
          ref={sceneRef} 
          className="relative w-full h-[50vh] bg-white/5 rounded-3xl border border-white/10 overflow-hidden shadow-card cursor-grab active:cursor-grabbing"
        >
          {/* Background Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none opacity-20">
            <h3 className="font-display font-bold text-6xl text-white mb-2">Drag & Drop</h3>
            <p className="font-body text-xl text-white">Interactive Physics</p>
          </div>
          
          {/* Render HTML elements matching physics bodies */}
          {skillBodies.map(({ body, skill, width, height }) => (
            <div
              key={body.id}
              className="absolute flex items-center justify-center px-4 py-2 bg-[#18181B]/80 backdrop-blur-sm border border-accent/40 rounded-xl text-primary font-body text-sm select-none shadow-glow pointer-events-none hover:bg-accent/20 transition-colors"
              style={{
                width: width,
                height: height,
                top: 0,
                left: 0,
                transform: `translate(${body.position.x - width/2}px, ${body.position.y - height/2}px) rotate(${body.angle}rad)`
              }}
            >
              {skill.name}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
