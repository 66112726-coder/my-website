import { Link, Routes, Route, useLocation } from "react-router-dom";
import React, { useState, useEffect } from "react";

// --- 1. หน้า Tasks (รายการงาน) ---
function Home() {
  const [todos, setTodos] = useState(() => JSON.parse(localStorage.getItem("todos")) || []);
  const [input, setInput] = useState("");
  const [priority, setPriority] = useState("bg-gradient-to-r from-emerald-400 to-teal-500");

  useEffect(() => localStorage.setItem("todos", JSON.stringify(todos)), [todos]);

  const addTask = () => {
    if (input.trim()) {
      setTodos([...todos, { text: input, color: priority, done: false }]);
      setInput("");
    }
  };

  return (
    <div className="max-w-md mx-auto animate-in fade-in zoom-in duration-500">
      <div className="bg-white/80 backdrop-blur-lg p-8 rounded-[2.5rem] shadow-2xl border border-white/50">
        <h2 className="text-3xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">📝 รายการของฉัน</h2>
        <div className="space-y-4 mb-6">
          <input 
            value={input} onChange={(e) => setInput(e.target.value)}
            placeholder="วันนี้ทำอะไรดี..." 
            className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-4 focus:ring-indigo-100 transition-all text-lg"
          />
          <div className="flex gap-4 items-center bg-gray-50 p-3 rounded-2xl">
            <span className="text-sm font-bold text-gray-500 ml-2">ระดับความสำคัญ:</span>
            <button onClick={() => setPriority("bg-gradient-to-r from-rose-400 to-red-500")} className={`w-8 h-8 rounded-full bg-red-500 transition-transform ${priority.includes("rose") ? 'scale-125 ring-4 ring-red-100' : 'opacity-50'}`}></button>
            <button onClick={() => setPriority("bg-gradient-to-r from-emerald-400 to-teal-500")} className={`w-8 h-8 rounded-full bg-emerald-500 transition-transform ${priority.includes("emerald") ? 'scale-125 ring-4 ring-emerald-100' : 'opacity-50'}`}></button>
          </div>
          <button onClick={addTask} className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-2xl font-black text-lg shadow-lg shadow-indigo-200 hover:scale-[1.02] active:scale-95 transition-all">เพิ่มรายการใหม่</button>
        </div>
        <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
          {todos.map((t, i) => (
            <div key={i} className={`group flex justify-between items-center p-4 rounded-2xl text-white ${t.color} shadow-lg animate-in slide-in-from-right-4 duration-300`}>
              <span className={`font-bold ${t.done ? "line-through opacity-60" : ""}`}>{t.text}</span>
              <div className="flex gap-2">
                <button onClick={() => {
                  const newTodos = [...todos];
                  newTodos[i].done = !newTodos[i].done;
                  setTodos(newTodos);
                }} className="bg-white/20 p-2 rounded-xl hover:bg-white/40">✔️</button>
                <button onClick={() => setTodos(todos.filter((_, idx) => idx !== i))} className="bg-white/20 p-2 rounded-xl hover:bg-white/40">✕</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// --- 2. หน้า Wallet (สมุดบัญชี) ---
function Features() {
  const [items, setItems] = useState(() => JSON.parse(localStorage.getItem("expenses")) || []);
  const [desc, setDesc] = useState("");
  const [amt, setAmt] = useState("");

  useEffect(() => localStorage.setItem("expenses", JSON.stringify(items)), [items]);
  const total = items.reduce((sum, item) => sum + Number(item.amt), 0);

  return (
    <div className="max-w-md mx-auto animate-in fade-in zoom-in duration-500">
      <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl border border-gray-50">
        <div className="text-center mb-8 bg-gradient-to-br from-gray-900 to-black text-white p-8 rounded-[2rem] shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
          <p className="text-xs uppercase tracking-[0.2em] opacity-60 mb-2">ยอดใช้จ่ายรวมทั้งหมด</p>
          <h2 className="text-5xl font-black tabular-nums">{total.toLocaleString()}<span className="text-xl ml-2 text-emerald-400">฿</span></h2>
        </div>
        <div className="space-y-4 mb-6">
          <input placeholder="จ่ายค่าอะไร..." value={desc} onChange={(e) => setDesc(e.target.value)} className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-4 focus:ring-emerald-100 transition-all" />
          <input type="number" placeholder="จำนวนเงิน..." value={amt} onChange={(e) => setAmt(e.target.value)} className="w-full p-4 rounded-2xl bg-gray-50 border-none focus:ring-4 focus:ring-emerald-100 transition-all" />
          <button onClick={() => { if(amt) { setItems([{desc, amt, date: new Date().toLocaleDateString()}, ...items]); setAmt(""); setDesc(""); } }} className="w-full bg-emerald-500 text-white py-4 rounded-2xl font-black text-lg shadow-lg shadow-emerald-100 hover:bg-emerald-600 transition-all">บันทึกรายจ่าย</button>
        </div>
        <div className="space-y-3 max-h-52 overflow-y-auto">
          {items.map((item, i) => (
            <div key={i} className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl border-l-8 border-emerald-500 group hover:bg-white hover:shadow-md transition-all">
              <div><p className="font-bold text-gray-800">{item.desc}</p><p className="text-[10px] text-gray-400">{item.date}</p></div>
              <span className="font-black text-red-500">-{Number(item.amt).toLocaleString()} ฿</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// --- 3. หน้า Focus (สมาธิ & จับเวลาอเนกประสงค์ พร้อมเสียงเตือน) ---
function Focus() {
  const [seconds, setSeconds] = useState(1500);
  const [isActive, setIsActive] = useState(false);
  const [modeName, setModeName] = useState("ช่วงเวลาโฟกัส");

  const presets = [
    { label: "โฟกัสงาน", time: 1500, icon: "⏳", color: "from-indigo-500 to-purple-700" },
    { label: "พักสายตา", time: 300, icon: "☕", color: "from-emerald-400 to-teal-600" },
    { label: "ต้มไข่ยางมะตูม", time: 420, icon: "🥚", color: "from-yellow-400 to-orange-500" },
    { label: "ต้มมาม่า", time: 180, icon: "🍜", color: "from-red-500 to-orange-600" },
    { label: "งีบกลางวัน", time: 1200, icon: "💤", color: "from-blue-400 to-indigo-600" },
    { label: "ออกกำลังกาย", time: 2400, icon: "🏃", color: "from-rose-500 to-pink-600" },
    { label: "อ่านหนังสือ", time: 3000, icon: "📖", color: "from-amber-600 to-orange-700" },
    { label: "มาส์กหน้า", time: 900, icon: "🎭", color: "from-pink-300 to-rose-400" },
    { label: "ลวกเส้นพาสต้า", time: 480, icon: "🍝", color: "from-orange-400 to-yellow-600" },
    { label: "นั่งสมาธิ", time: 600, icon: "🧘", color: "from-teal-300 to-blue-400" },
  ];

  // ฟังก์ชันสร้างเสียงเตือน (Beep)
  const playAlarmSound = () => {
    const context = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = context.createOscillator();
    const gainNode = context.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(context.destination);

    oscillator.type = "sine"; 
    oscillator.frequency.setValueAtTime(880, context.currentTime); // ความถี่เสียง (Hz)
    
    gainNode.gain.setValueAtTime(0, context.currentTime);
    gainNode.gain.linearRampToValueAtTime(1, context.currentTime + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 1);

    oscillator.start(context.currentTime);
    oscillator.stop(context.currentTime + 1);

    // เพิ่มเสียงพูดแจ้งเตือน (Text-to-Speech)
    const msg = new SpeechSynthesisUtterance();
    msg.text = `ครบเวลาสำหรับ ${modeName} แล้วค่ะ`;
    msg.lang = 'th-TH';
    window.speechSynthesis.speak(msg);
  };

  useEffect(() => {
    let interval = null;
    if (isActive && seconds > 0) {
      interval = setInterval(() => setSeconds(s => s - 1), 1000);
    } else if (seconds === 0) {
      clearInterval(interval);
      playAlarmSound(); // เรียกใช้เสียงเมื่อหมดเวลา
      alert(`🔔 หมดเวลา: ${modeName}!`);
      setIsActive(false);
    }
    return () => clearInterval(interval);
  }, [isActive, seconds, modeName]);

  const formatTime = (s) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  const selectMode = (p) => {
    setIsActive(false);
    setSeconds(p.time);
    setModeName(p.label);
  };

  const currentBg = presets.find(p => p.label === modeName)?.color || "from-indigo-500 to-purple-700";

  return (
    <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-8 items-center justify-center animate-in fade-in zoom-in duration-500">
      
      {/* ฝั่งซ้าย: เมนูเลือกโหมด */}
      <div className="grid grid-cols-2 gap-3 w-full md:w-80">
        {presets.map((p, i) => (
          <button
            key={i}
            onClick={() => selectMode(p)}
            className={`p-3 rounded-2xl border transition-all text-sm font-bold flex flex-col items-center gap-1 ${modeName === p.label ? 'bg-white shadow-lg border-indigo-200 text-indigo-600 scale-105' : 'bg-white/50 border-transparent text-gray-500 hover:bg-white'}`}
          >
            <span className="text-xl">{p.icon}</span>
            {p.label}
          </button>
        ))}
      </div>

      {/* ฝั่งขวา: ตัวจับเวลา */}
      <div className="text-center">
        <div className={`p-12 rounded-[3.5rem] shadow-2xl transition-all duration-1000 w-80 md:w-96 bg-gradient-to-br ${currentBg} ${isActive ? 'scale-105 shadow-2xl' : ''}`}>
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
            {presets.find(p => p.label === modeName)?.icon}
          </div>
          <h2 className="text-white text-sm font-black tracking-[0.3em] uppercase mb-4 opacity-80">{modeName}</h2>
          <div className="text-8xl font-black text-white font-mono mb-10 drop-shadow-2xl">{formatTime(seconds)}</div>
          <div className="flex justify-center gap-4">
            <button onClick={() => setIsActive(!isActive)} className="bg-white text-gray-900 px-10 py-4 rounded-2xl font-black shadow-xl hover:scale-105 active:scale-95 transition-all">
              {isActive ? "หยุดชั่วคราว" : "เริ่มงาน"}
            </button>
            <button onClick={() => {setIsActive(false); setSeconds(presets.find(p => p.label === modeName).time);}} className="bg-white/20 text-white px-6 py-4 rounded-2xl font-bold hover:bg-white/30 transition-all">รีเซ็ต</button>
          </div>
        </div>
        <p className="mt-8 text-gray-400 font-medium italic">"มีเสียงเตือนเมื่อหมดเวลา พร้อมแจ้งเตือนผ่านเสียงพูด"</p>
      </div>
    </div>
  );
}

// --- 4. หน้า Inspire (แรงบันดาลใจ) ---
function About() {
  const quotes = [
"ความพยายามอยู่ที่ไหน ความสำเร็จอยู่ที่นั่น",
    "อย่าเพิ่งยอมแพ้ จุดเริ่มต้นมักจะยากที่สุดเสมอ",
    "ทุกความสำเร็จ เริ่มต้นด้วยการตัดสินใจที่จะลอง",
    "อุปสรรคมีไว้ให้ข้าม ไม่ได้มีไว้ให้ท้อ",
    "เหนื่อยก็แค่พัก แต่อย่าหยุดเดิน",
    "จงเป็นตัวเองในเวอร์ชันที่ดีที่สุด",
    "ความล้มเหลวที่น่ากลัวที่สุด คือการกลัวที่จะเริ่มต้น",
    "ก้าวเล็กๆ ในวันนี้ นำไปสู่ก้าวที่ยิ่งใหญ่ในวันหน้า",
    "ความสุขไม่ได้ขึ้นอยู่กับว่าเรามีอะไร แต่อยู่ที่เรารู้สึกอย่างไร",
    "วันนี้คือโอกาสดีที่จะเริ่มต้นใหม่",
    "ไม่มีอะไรเป็นไปไม่ได้ ถ้าเราไม่หยุดพยายาม",
    "ความพยายามอาจไม่นำมาซึ่งความสำเร็จเสมอไป แต่ทุกความสำเร็จล้วนเกิดจากความพยายาม",
    "จงเชื่อมั่นในตัวเอง เพราะนั่นคือจุดเริ่มต้นของทุกอย่าง",
    "ความสำเร็จไม่ได้มาจากการนั่งรอ แต่มาจากการลงมือทำ",
    "อย่าให้คำพูดของคนอื่น มาทำลายความฝันของเรา",
    "โลกใบนี้ไม่มีคำว่าสายเกินไป สำหรับการเริ่มต้นใหม่",
    "ชีวิตเราเราเลือกเองได้ อย่าให้ใครมาเป็นคนกำหนด",
    "ความผิดพลาดคือครูที่ดีที่สุด",
    "มองไปข้างหน้าด้วยความหวัง มองไปข้างหลังด้วยบทเรียน",
    "ความสุขสร้างได้ง่ายๆ เริ่มต้นที่ใจเราเอง",
    "ไม่มีใครเก่งมาตั้งแต่เกิด ทุกอย่างอยู่ที่การฝึกฝน",
    "จงภูมิใจในตัวเอง แม้ในวันที่ดูเหมือนไม่มีใครข้างๆ",
    "ความฝันจะเป็นจริงได้ ถ้าเรากล้าที่จะลงมือทำ",
    "อย่ากลัวการเปลี่ยนแปลง เพราะมันคือโอกาสในการเติบโต",
    "ความอดทนคือขุมทรัพย์ของความสำเร็จ",
    "ทำวันนี้ให้ดีที่สุด แล้วพรุ่งนี้จะขอบคุณตัวเอง",
    "ชีวิตคือการเรียนรู้ที่ไม่สิ้นสุด",
    "กำลังใจที่ดีที่สุด คือกำลังใจจากตัวเราเอง",
    "ความพยายามคือสะพานเชื่อมระหว่างความฝันและความเป็นจริง",
    "จงมีชีวิตอยู่เพื่อวันนี้ และเรียนรู้จากวันวาน"
  ];
  const colors = ["from-blue-600 to-indigo-700", "from-purple-600 to-pink-600", "from-rose-500 to-orange-500", "from-emerald-500 to-teal-700"];
  const [quote, setQuote] = useState(quotes[0]);
  const [bg, setBg] = useState(colors[0]);

  const shuffle = () => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
    setBg(colors[Math.floor(Math.random() * colors.length)]);
  };

  return (
    <div className="max-w-md mx-auto text-center animate-in fade-in zoom-in duration-500">
      <div className={`bg-gradient-to-br ${bg} p-12 rounded-[3rem] text-white shadow-2xl mb-10 transition-all duration-700 min-h-[350px] flex items-center justify-center`}>
        <h2 className="text-3xl font-black leading-relaxed drop-shadow-lg italic">"{quote}"</h2>
      </div>
      <button onClick={shuffle} className="bg-white text-gray-900 px-12 py-5 rounded-2xl font-black shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all active:scale-95 border border-gray-100">
        รับพลังบวกใหม่ ✨
      </button>
    </div>
  );
}

export default function App() {
  const location = useLocation();
  const navItems = [
    { path: "/", label: "รายการงาน", icon: "📋" },
    { path: "/wallet", label: "กระเป๋าตัง", icon: "💰" },
    { path: "/focus", label: "ฝึกสมาธิ", icon: "⏳" },
    { path: "/inspire", label: "พลังใจ", icon: "✨" }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] font-sans text-slate-900">
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-6 py-5 flex justify-between items-center">
          <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 italic">66112726</h1>
          <nav className="flex bg-slate-100 p-1.5 rounded-2xl">
            {navItems.map((item) => (
              <Link 
                key={item.path}
                to={item.path} 
                className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${location.pathname === item.path ? 'bg-white shadow-sm text-indigo-600 scale-105' : 'text-slate-400 hover:text-slate-600'}`}
              >
                <span className="mr-1 hidden sm:inline">{item.icon}</span> {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center p-6 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:20px_20px]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/wallet" element={<Features />} />
          <Route path="/focus" element={<Focus />} />
          <Route path="/inspire" element={<About />} />
        </Routes>
      </main>

      <footer className="py-8 text-center">
        <div className="inline-block px-4 py-1.5 bg-slate-200/50 rounded-full text-[10px] font-bold text-slate-400 tracking-[0.3em] uppercase">
          แอปช่วยจัดการชีวิตประจำวัน
        </div>
      </footer>
    </div>
  );
}