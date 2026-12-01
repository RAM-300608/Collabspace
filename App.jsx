import React, { useEffect, useMemo, useRef, useState } from 'react';
import Editor from '@monaco-editor/react';
import { io } from 'socket.io-client';
import {
  ArrowRight, ArrowUpRight, Check, ChevronDown, Code2, Copy, Eraser, Github,
  Globe2, LayoutDashboard, MessageCircle, MousePointer2, Play, Plus, Radio,
  Send, Sparkles, Users, Wifi, WifiOff, Zap, PenLine, Terminal, Home, Menu
} from 'lucide-react';

const socket = io({ autoConnect: false });
const makeRoom = () => Math.random().toString(36).slice(2, 8).toUpperCase();
const getRoom = () => location.pathname.split('/').filter(Boolean).pop() || makeRoom();
const starter = {
  javascript: '// Welcome to CollabSpace\n// Write code together, in real time.\n\nfunction greet(name) {\n  return `Hello, ${name}!`;\n}\n\nconsole.log(greet("team"));',
  python: '# Welcome to CollabSpace\n# Write code together, in real time.\n\nname = "team"\nprint(f"Hello, {name}!")',
  c: '#include <stdio.h>\n\nint main(void) {\n    printf("Hello, CollabSpace!\\\\n");\n    return 0;\n}',
  cpp: '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello, CollabSpace!" << endl;\n    return 0;\n}'
};
const langs = [{ label: 'JavaScript', key: 'javascript', id: 63 }, { label: 'Python', key: 'python', id: 71 }, { label: 'C', key: 'c', id: 50 }, { label: 'C++', key: 'cpp', id: 54 }, { label: 'Java', key: 'java', id: 62 }];

function Landing() {
  const [name, setName] = useState('');
  const [room, setRoom] = useState('');
  const [copied, setCopied] = useState(false);
  const create = () => { const id = makeRoom(); location.href = `/room/${id}?name=${encodeURIComponent(name || 'Guest')}`; };
  const join = () => { if (room.trim()) location.href = `/room/${room.trim().toUpperCase()}?name=${encodeURIComponent(name || 'Guest')}`; };
  const copyDemo = async () => { await navigator.clipboard?.writeText(`${location.origin}/room/DEMO42`); setCopied(true); setTimeout(() => setCopied(false), 1600); };
  return <div className="landing">
    <nav className="topnav wrap"><a className="brand" href="/"><span className="brand-mark"><Sparkles size={18}/></span>collab<span>space</span></a><div className="navlinks"><a href="#features">Features</a><a href="#workflow">How it works</a><a href="#workspace">Workspaces</a></div><a className="nav-cta" href="#start">Launch workspace <ArrowUpRight size={15}/></a></nav>
    <main>
      <section className="hero wrap">
        <div className="hero-copy"><div className="eyebrow"><span className="pulse"></span> YOUR TEAM'S CREATIVE HQ</div><h1>Good ideas get<br/><span>better together.</span></h1><p className="hero-lede">One shared space to sketch ideas, write code, and move projects forward — together, wherever your team is.</p><div className="hero-actions"><a href="#start" className="primary-btn">Start collaborating <ArrowRight size={17}/></a><a href="#features" className="quiet-link">Explore the space <ArrowUpRight size={15}/></a></div><div className="social-proof"><div className="avatar-stack"><i>R</i><i>A</i><i>K</i><i>+</i></div><span>Made for teams that think out loud.</span></div></div>
        <div className="hero-visual"><div className="visual-glow"></div><div className="window-card"><div className="window-top"><div className="window-dots"><i></i><i></i><i></i></div><span>collabspace / team-room</span><span className="live-tag"><b></b> LIVE</span></div><div className="mock-toolbar"><span className="tool-active"><PenLine size={14}/></span><span><MousePointer2 size={14}/></span><span><Eraser size={14}/></span><span className="tool-spacer"></span><span className="mock-avatars"><i>R</i><i>A</i><i>K</i></span></div><div className="mock-canvas"><div className="sticky sticky-yellow">Big idea ✦<small>Make it simple.<br/>Make it useful.</small></div><div className="sticky sticky-blue">Next steps<small>01 — Sketch<br/>02 — Build<br/>03 — Share</small></div><svg viewBox="0 0 460 220" className="scribble"><path d="M70 160 C125 40 185 35 220 112 S310 200 365 85" /><path d="M350 80 l17 2 -6 17" /></svg><div className="cursor-tag">Alex is sketching</div></div><div className="mock-bottom"><span><span className="green-dot"></span> 3 people in this room</span><span>Board synced <Check size={12}/></span></div></div><div className="float-code"><div><Code2 size={14}/> code-workspace.jsx</div><pre><span>const</span> ideas = <b>"shared"</b>;<br/><span>build</span>(ideas);</pre><div className="float-code-foot"><span className="green-dot"></span> synced in real time</div></div><div className="float-note"><Zap size={15}/> From brainstorm to build.</div></div>
      </section>
      <section className="metrics wrap"><div><strong>01</strong><span>Shared whiteboard</span></div><div><strong>02</strong><span>Collaborative code</span></div><div><strong>03</strong><span>Live room presence</span></div><div><strong>04</strong><span>One simple link</span></div></section>
      <section id="features" className="features-section wrap"><div className="section-heading"><div className="eyebrow">A BETTER WAY TO WORK</div><h2>Everything in sync.<br/><span>Nothing in the way.</span></h2><p>Keep the conversation, the canvas, and the code in one focused place.</p></div><div className="feature-grid"><article className="feature-card feature-board"><div className="feature-icon purple"><PenLine size={19}/></div><div className="feature-art board-art"><div className="art-note">Think it through <span>✦</span></div><div className="art-line"></div><div className="art-pill">Ideas → action</div></div><h3>A canvas for every thought.</h3><p>Map concepts, sketch flows, and bring the whole team into the same picture.</p></article><article className="feature-card feature-code" id="workspace"><div className="feature-icon blue"><Code2 size={19}/></div><div className="feature-art code-art"><div className="code-art-top">main.js <span>● ● ●</span></div><pre><em>function</em> buildTogether() {'{'}<br/>  <b>return</b> <i>"great things";</i><br/>{'}'}</pre><div className="code-art-cursor"></div></div><h3>A workspace made for builders.</h3><p>A dedicated coding space with a familiar editor, language modes, and a shared workflow.</p><a className="text-link" href="/code/START?name=Guest">Open code workspace <ArrowUpRight size={14}/></a></article><article className="feature-card feature-team"><div className="feature-icon green"><Users size={19}/></div><div className="feature-art team-art"><div className="team-bubble">Let's ship it 🚀</div><div className="team-avatars"><i>R</i><i>A</i><i>K</i><i>M</i></div><div className="team-status"><span className="green-dot"></span> Everyone's here</div></div><h3>Better when it's together.</h3><p>See who's around, exchange thoughts, and keep momentum without switching tabs.</p></article></div></section>
      <section id="workflow" className="workflow wrap"><div><div className="eyebrow">GET IN, GET CREATIVE</div><h2>Less setup.<br/><span>More momentum.</span></h2><p>Start a room, invite your people, and get straight to the good part.</p></div><div className="steps"><div><b>01</b><section><h3>Create a room</h3><p>Give your session a name and get a shareable room link.</p></section></div><div><b>02</b><section><h3>Bring your team in</h3><p>Share the link so everyone can join the same live space.</p></section></div><div><b>03</b><section><h3>Make something happen</h3><p>Sketch on the board or jump into the code workspace.</p></section></div></div></section>
      <section id="start" className="start-section wrap"><div className="start-panel"><div className="start-copy"><div className="eyebrow">YOUR NEXT SESSION STARTS HERE</div><h2>Make room for<br/><span>great work.</span></h2><p>Create a fresh room or jump into one your team has already started.</p><div className="start-trust"><Wifi size={15}/> Live collaboration <span>·</span> No complicated setup</div></div><div className="start-form"><label>Your display name</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Ram" maxLength={24}/><button className="primary-btn full" onClick={create}>Create a new room <Plus size={17}/></button><div className="or-line"><span></span> OR JOIN AN EXISTING ROOM <span></span></div><div className="join-row"><input value={room} onChange={e=>setRoom(e.target.value)} placeholder="Enter room code" maxLength={12}/><button onClick={join} disabled={!room.trim()} aria-label="Join room"><ArrowRight size={18}/></button></div><button className="demo-link" onClick={copyDemo}>{copied ? <Check size={13}/> : <Copy size={13}/>} {copied ? 'Demo link copied' : 'Copy a sample room link'}</button></div></div></section>
    </main><footer className="footer wrap"><a className="brand" href="/"><span className="brand-mark"><Sparkles size={16}/></span>collab<span>space</span></a><span>Think together. Build together.</span><span>© 2026 CollabSpace</span></footer>
  </div>;
}

function Workspace({ mode }) {
  const roomId = getRoom();
  const params = new URLSearchParams(location.search);
  const [name] = useState(params.get('name') || 'Guest');
  const [connected, setConnected] = useState(false);
  const [users, setUsers] = useState([]);
  const [strokes, setStrokes] = useState([]);
  const [messages, setMessages] = useState([]);
  const [chatText, setChatText] = useState('');
  const [showChat, setShowChat] = useState(true);
  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState(starter.javascript);
  const [output, setOutput] = useState('Ready when you are. Run your code to see output here.');
  const [running, setRunning] = useState(false);
  const [stdin, setStdin] = useState('');
  const [tool, setTool] = useState('pen');
  const [color, setColor] = useState('#9d8cff');
  const canvasRef = useRef(null);
  const drawing = useRef(false);
  const current = useRef([]);
  const chatEnd = useRef(null);
  const isCode = mode === 'code';
  const activeLang = langs.find(l=>l.key===language) || langs[0];

  useEffect(() => {
    socket.connect();
    socket.emit('room:join', { roomId, name });
    socket.on('connect',()=>setConnected(true));
    socket.on('disconnect',()=>setConnected(false));
    socket.on('room:users',setUsers);
    socket.on('room:state',(state)=>{setStrokes(state.strokes||[]);setCode(state.code||starter.javascript);setLanguage(state.language||'javascript');setMessages(state.messages||[]);});
    socket.on('board:stroke',(s)=>setStrokes(prev=>[...prev,s]));
    socket.on('board:clear',()=>setStrokes([]));
    socket.on('code:update',({code:c,language:l})=>{setCode(c);setLanguage(l);});
    socket.on('chat:message',(m)=>setMessages(prev=>[...prev,m]));
    socket.on('chat:system',(m)=>setMessages(prev=>[...prev,{...m,system:true}]));
    return ()=>{socket.off();socket.disconnect();};
  }, [roomId, name]);
  useEffect(()=>{if(isCode)return;const canvas=canvasRef.current;if(!canvas)return;const ctx=canvas.getContext('2d');const dpr=window.devicePixelRatio||1;const rect=canvas.getBoundingClientRect();canvas.width=rect.width*dpr;canvas.height=rect.height*dpr;ctx.scale(dpr,dpr);ctx.lineCap='round';ctx.lineJoin='round';strokes.forEach(s=>{if(!s.points?.length)return;ctx.beginPath();ctx.strokeStyle=s.color;ctx.lineWidth=s.width;ctx.moveTo(s.points[0].x*rect.width,s.points[0].y*rect.height);s.points.slice(1).forEach(p=>ctx.lineTo(p.x*rect.width,p.y*rect.height));ctx.stroke();});},[strokes,isCode]);
  useEffect(()=>{chatEnd.current?.scrollIntoView({behavior:'smooth'});},[messages]);
  const share = async()=>{const url=`${location.origin}/${isCode?'code':'room'}/${roomId}`;await navigator.clipboard?.writeText(url);setOutput(isCode?'Workspace link copied.':'Room link copied.');};
  const sendMessage=()=>{if(chatText.trim()){socket.emit('chat:message',chatText);setChatText('');}};
  const updateCode=(value)=>{setCode(value||'');socket.emit('code:update',{code:value||'',language});};
  const changeLanguage=(key)=>{setLanguage(key);const next=code===starter[language]?starter[key]||`// ${key} workspace\n`:code;setCode(next);socket.emit('code:update',{code:next,language:key});};
  const runCode=async()=>{setRunning(true);setOutput('Submitting to your configured Judge0 service…');try{const response=await fetch('/api/execute',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({source_code:code,language_id:activeLang.id,stdin})});const data=await response.json();if(!response.ok)throw new Error(data.error||'Execution request failed');setOutput([data.stdout,data.stderr,data.compile_output,data.message].filter(Boolean).join('\\n')||data.status?.description||'Execution finished with no output.');}catch(e){setOutput(`${e.message}\\n\\nTo enable execution, start your private Judge0 service and set JUDGE0_URL in the server .env file.`);}finally{setRunning(false);}};
  const point=(e)=>{const r=canvasRef.current.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height};};
  const down=(e)=>{if(tool!=='pen')return;drawing.current=true;current.current=[point(e)];canvasRef.current.setPointerCapture(e.pointerId);};
  const move=(e)=>{if(!drawing.current)return;current.current.push(point(e));const ctx=canvasRef.current.getContext('2d');const r=canvasRef.current.getBoundingClientRect();const pts=current.current;ctx.strokeStyle=color;ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(pts[pts.length-2].x*r.width,pts[pts.length-2].y*r.height);ctx.lineTo(pts[pts.length-1].x*r.width,pts[pts.length-1].y*r.height);ctx.stroke();};
  const up=()=>{if(!drawing.current)return;drawing.current=false;const stroke={points:current.current,color,width:3};setStrokes(prev=>[...prev,stroke]);socket.emit('board:stroke',stroke);};
  return <div className="app-shell"><header className="app-topbar"><a href="/" className="brand"><span className="brand-mark"><Sparkles size={16}/></span>collab<span>space</span></a><div className="crumb"><span>/</span> {roomId} <span className="room-badge">ROOM</span></div><div className="topbar-right"><span className={`connection ${connected?'online':''}`}>{connected?<><span className="green-dot"/> Connected</>:<><WifiOff size={13}/> Reconnecting</>}</span><div className="people-stack">{users.slice(0,4).map((u,i)=><i key={u.id} title={u.name}>{(u.name||'?')[0].toUpperCase()}</i>)}</div><span className="people-count"><Users size={14}/> {users.length}</span><button className="share-btn" onClick={share}><Copy size={14}/> Share room</button></div></header>
    <div className="workspace-layout"><aside className="side-rail"><a href="/" title="Home"><Home size={18}/></a><a className={!isCode?'rail-active':''} href={`/room/${roomId}?name=${encodeURIComponent(name)}`} title="Whiteboard"><LayoutDashboard size={18}/></a><a className={isCode?'rail-active':''} href={`/code/${roomId}?name=${encodeURIComponent(name)}`} title="Code workspace"><Code2 size={18}/></a><button className={showChat?'rail-active':''} onClick={()=>setShowChat(!showChat)} title="Toggle chat"><MessageCircle size={18}/></button><div className="rail-bottom"><Radio size={17}/></div></aside>
    <main className="workspace-main"><div className="workspace-heading"><div><div className="eyebrow">COLLABORATIVE SESSION</div><h1>{isCode?'Code workspace':'Team whiteboard'}</h1><p>{isCode?'A shared editor for ideas that are ready to become real.':'A shared canvas for mapping ideas and thinking out loud.'}</p></div><div className="workspace-switch"><a className={!isCode?'selected':''} href={`/room/${roomId}?name=${encodeURIComponent(name)}`}><PenLine size={14}/> Whiteboard</a><a className={isCode?'selected':''} href={`/code/${roomId}?name=${encodeURIComponent(name)}`}><Code2 size={14}/> Code workspace</a></div></div>
      <div className={`work-area ${isCode?'code-work-area':''}`}><section className="main-panel">{isCode?<><div className="editor-toolbar"><div className="editor-file"><span className="file-dot"></span> main.{language==='javascript'?'js':language==='python'?'py':language==='cpp'?'cpp':language}</div><div className="editor-actions"><select value={language} onChange={e=>changeLanguage(e.target.value)}>{langs.map(l=><option key={l.key} value={l.key}>{l.label}</option>)}</select><button className="run-btn" onClick={runCode} disabled={running}><Play size={14} fill="currentColor"/>{running?'Running…':'Run code'}</button></div></div><div className="editor-wrap"><Editor height="100%" language={language} theme="vs-dark" value={code} onChange={updateCode} options={{fontSize:14,minimap:{enabled:false},padding:{top:18},automaticLayout:true,scrollBeyondLastLine:false,wordWrap:'on',fontFamily:'JetBrains Mono, Consolas, monospace'}}/></div><div className="terminal-panel"><div className="terminal-head"><span><Terminal size={14}/> OUTPUT</span><button onClick={()=>setOutput('Output cleared.')}>Clear</button></div><div className="stdin-row"><label>STDIN</label><input value={stdin} onChange={e=>setStdin(e.target.value)} placeholder="Optional program input…"/></div><pre className="terminal-output">{output}</pre></div></>:<><div className="board-toolbar"><div className="toolset"><button className={tool==='pen'?'active':''} onClick={()=>setTool('pen')} title="Pen"><PenLine size={16}/></button><button className={tool==='select'?'active':''} onClick={()=>setTool('select')} title="Select"><MousePointer2 size={16}/></button><button onClick={()=>{setStrokes([]);socket.emit('board:clear')}} title="Clear board"><Eraser size={16}/></button></div><div className="color-set">{['#9d8cff','#f5b95f','#66c9a6','#f27d92','#e8edf8'].map(c=><button key={c} className={color===c?'chosen':''} style={{'--swatch':c}} onClick={()=>setColor(c)} aria-label={`Choose ${c}`}/>)}</div><span className="board-hint">Draw something together</span></div><div className="canvas-wrap"><canvas ref={canvasRef} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} /></div></>}</section>
      {showChat&&<aside className="chat-panel"><div className="chat-head"><div><h3>Room chat</h3><p><span className="green-dot"/> {users.length} here now</p></div><button onClick={()=>setShowChat(false)}>×</button></div><div className="chat-messages">{messages.map(m=><div className={`chat-message ${m.system?'system':''}`} key={m.id}>{m.system?<p>{m.text}</p>:<><div className="message-meta"><b>{m.name}</b><time>{new Date(m.time).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}</time></div><p>{m.text}</p></>}</div>)}<div ref={chatEnd}/></div><form className="chat-compose" onSubmit={e=>{e.preventDefault();sendMessage()}}><input value={chatText} onChange={e=>setChatText(e.target.value)} placeholder="Message the room…"/><button disabled={!chatText.trim()}><Send size={15}/></button></form></aside>}</div>
      <div className="workspace-foot"><span><span className="green-dot"/> Changes sync live with everyone in this room</span><span>CollabSpace · Private room link</span></div></main></div></div>;
}

export default function App() {
  const path = location.pathname;
  if (path.startsWith('/room/')) return <Workspace mode="board"/>;
  if (path.startsWith('/code/')) return <Workspace mode="code"/>;
  return <Landing/>;
}