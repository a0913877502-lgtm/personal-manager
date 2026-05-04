import { useState, useRef, useEffect } from "react";

// ── 內嵌圖示 ─────────────────────────────────────────────
const ICON_PERSONAL = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIxLjgiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CiAgPHBhdGggZD0iTTIwLjg0IDQuNjFhNS41IDUuNSAwIDAgMC03Ljc4IDBMMTIgNS42N2wtMS4wNi0xLjA2YTUuNSA1LjUgMCAwIDAtNy43OCA3Ljc4bDEuMDYgMS4wNkwxMiAyMS4yM2w3Ljc4LTcuNzggMS4wNi0xLjA2YTUuNSA1LjUgMCAwIDAgMC03Ljc4eiIvPgo8L3N2Zz4=";
const ICON_WORK     = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIxLjgiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+CiAgPHJlY3QgeD0iMiIgeT0iNyIgd2lkdGg9IjIwIiBoZWlnaHQ9IjE0IiByeD0iMiIvPgogIDxwYXRoIGQ9Ik0xNiA3VjVhMiAyIDAgMCAwLTItMmgtNGEyIDIgMCAwIDAtMiAydjIiLz4KICA8bGluZSB4MT0iMTIiIHkxPSIxMiIgeDI9IjEyIiB5Mj0iMTIiLz4KICA8cGF0aCBkPSJNMiAxMmgyMCIvPgo8L3N2Zz4=";

// ── 色盤 ────────────────────────────────────────────────
const P = {
  blush:   "#F5CEC7",  // 粉膚
  rose:    "#E79796",  // 玫瑰粉
  peach:   "#FFC98B",  // 蜜桃橘
  apricot: "#FFB284",  // 杏橘
  sage:    "#C6C09C",  // 橄欖棕

  bg:      "#FDF8F5",  // 米白底
  card:    "#FFFFFF",  // 白卡片
  cardAlt: "#FEF3EE",  // 淡粉卡片
  border:  "#EDE0D8",  // 邊框
  text:    "#4A3728",  // 深棕文字
  textSub: "#A08878",  // 次要文字
  textMut: "#C4AFA6",  // 淡灰文字
  line:    "#F0E4DE",  // 分隔線
};

// 公事 → 杏橘；私事 → 玫瑰粉
const CFG = {
  work:     { label:"公事", emoji:"💼", accent: P.apricot, accentDark:"#E8935A", bg:"rgba(255,178,132,0.15)" },
  personal: { label:"私事", emoji:"🌱", accent: P.rose,    accentDark:"#C9605F", bg:"rgba(231,151,150,0.15)" },
};

// ── 初始資料 ────────────────────────────────────────────
const INIT = {
  work: {
    notes: [
      { id:"n1", text:"考慮重新設計官網首頁",    time:"09:30" },
      { id:"n2", text:"跟 Kevin 討論 Q3 預算", time:"11:15" },
    ],
    todos: [
      { id:"td1", text:"寄出合約給廠商",   done:false, doneDate:null, createdDate:"2026-04-20" },
      { id:"td2", text:"確認會議室預訂",   done:true,  doneDate:"2026-04-24", createdDate:"2026-04-22" },
    ],
    projects: [
      {
        id:"w1", name:"品牌重塑專案", type:"行銷", color:P.apricot,
        progress:65, dueDate:"2026-06-15", members:["Amy","Kevin"],
        tasks:[
          { id:"t1", text:"整理競品分析",   done:true,  date:"2026-04-20" },
          { id:"t2", text:"設計新視覺系統", done:false, date:"2026-05-10" },
          { id:"t3", text:"提案給客戶",     done:false, date:"2026-06-01" },
        ],
      },
      {
        id:"w2", name:"Q2 產品上線", type:"產品", color:P.peach,
        progress:30, dueDate:"2026-05-30", members:["Jason","Lily","Tom"],
        tasks:[
          { id:"t4", text:"完成功能規格書",     done:true,  date:"2026-04-15" },
          { id:"t5", text:"UI 設計稿 Review", done:false, date:"2026-05-01" },
        ],
      },
    ],
  },
  personal: {
    notes:[
      { id:"n3", text:"買新的跑鞋", time:"08:00" },
    ],
    todos:[
      { id:"td3", text:"預約牙醫",     done:false, doneDate:null, createdDate:"2026-04-21" },
      { id:"td4", text:"整理書桌抽屜", done:true,  doneDate:"2026-04-25", createdDate:"2026-04-23" },
    ],
    projects:[
      {
        id:"p1", name:"馬拉松訓練計畫", type:"健康", color:P.rose,
        progress:40, dueDate:"2026-09-01", members:["自己"],
        tasks:[
          { id:"t6", text:"每週跑步 3 次", done:true,  date:"2026-04-01" },
          { id:"t7", text:"報名半馬比賽", done:false, date:"2026-05-15" },
        ],
      },
      {
        id:"p2", name:"日語 N2 備考", type:"進修", color:P.sage,
        progress:55, dueDate:"2026-12-01", members:["自己"],
        tasks:[
          { id:"t8", text:"每天背 50 個單字", done:false, date:"2026-04-30" },
          { id:"t9", text:"完成文法練習冊",   done:false, date:"2026-07-01" },
        ],
      },
    ],
  },
};

const PERSONAL_TYPES = ["健康","興趣","朋友","伴侶","進修","其他"];
const WORK_TYPES     = ["行銷","產品","設計","開發","營運","業務","其他"];
const COLORS         = [P.apricot, P.rose, P.peach, P.blush, P.sage, "#D4A5A5","#F2C4A0","#B8C4A0"];

// ════════════════════════════════════════════════════════
// localStorage 持久化工具
const LS_KEY = "myapp_data_v1";
const loadData = () => {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) return JSON.parse(raw);
  } catch(e) {}
  return INIT;
};
const saveData = (d) => {
  try { localStorage.setItem(LS_KEY, JSON.stringify(d)); } catch(e) {}
};

// ════════════════════════════════════════════════════════
export default function App() {
  const [screen, setScreen]               = useState("home");
  const [data,   setData]                 = useState(loadData);
  const [quickInput, setQuickInput]       = useState("");
  const [quickCat,   setQuickCat]         = useState("work");
  const [flash,      setFlash]            = useState(null);
  const [activeProject, setActiveProject] = useState(null);
  const [convertNote,   setConvertNote]   = useState(null);
  const [showAddProject,setShowAddProject]= useState(false);
  const [showAddTask,   setShowAddTask]   = useState(false);
  const [showAddTodo,   setShowAddTodo]   = useState(false);
  const [newProject, setNewProject] = useState({ name:"",type:"",color:COLORS[0],members:"",dueDate:"" });
  const [newTask,    setNewTask]    = useState({ text:"", startDate:"", date:"", members:"" });
  const [newTodo,    setNewTodo]    = useState({ text:"" });
  const [convForm,   setConvForm]   = useState({ name:"",type:"",color:COLORS[0],members:"",dueDate:"" });
  const inputRef = useRef(null);

  // 每次 data 變動就自動存入 localStorage
  useEffect(() => { saveData(data); }, [data]);

  // ── 快速記錄 ────────────────────────────────────────
  const handleQuickAdd = () => {
    const text = quickInput.trim();
    if (!text) return;
    const note = { id:`n${Date.now()}`, text, time: new Date().toLocaleTimeString("zh-TW",{hour:"2-digit",minute:"2-digit"}) };
    setData(prev=>({...prev,[quickCat]:{...prev[quickCat],notes:[note,...prev[quickCat].notes]}}));
    setFlash({ cat:quickCat, text });
    setTimeout(()=>setFlash(null),1800);
    setQuickInput("");
    inputRef.current?.focus();
  };

  const deleteNote = (cat,id) =>
    setData(prev=>({...prev,[cat]:{...prev[cat],notes:prev[cat].notes.filter(n=>n.id!==id)}}));

  const openConvert = (cat, note) => {
    setConvertNote({ noteId:note.id, cat, text:note.text });
    setConvForm({ name:note.text, type:"", color:COLORS[0], members:"", dueDate:"" });
  };

  const convertToTodo = () => {
    const { noteId, cat, text } = convertNote;
    const todo = { id:`td${Date.now()}`, text, done:false, doneDate:null, createdDate:today() };
    setData(prev=>({...prev,[cat]:{...prev[cat],
      notes:prev[cat].notes.filter(n=>n.id!==noteId),
      todos:[todo,...prev[cat].todos],
    }}));
    setConvertNote(null);
  };

  const convertToProject = () => {
    if (!convForm.name.trim()) return;
    const { noteId, cat } = convertNote;
    const proj = {
      id:`p${Date.now()}`, name:convForm.name, type:convForm.type||"其他", color:convForm.color,
      progress:0, dueDate:convForm.dueDate||"",
      members: convForm.members ? convForm.members.split(",").map(s=>s.trim()) : ["自己"],
      tasks:[],
    };
    setData(prev=>({...prev,[cat]:{...prev[cat],
      notes:prev[cat].notes.filter(n=>n.id!==noteId),
      projects:[...prev[cat].projects, proj],
    }}));
    setConvertNote(null);
  };

  const toggleTodo = (cat,id) => setData(prev=>({...prev,[cat]:{...prev[cat],
    todos:prev[cat].todos.map(t=>{
      if(t.id!==id) return t;
      const done=!t.done;
      return {...t,done,doneDate:done?today():null};
    }),
  }}));

  const deleteTodo = (cat,id) =>
    setData(prev=>({...prev,[cat]:{...prev[cat],todos:prev[cat].todos.filter(t=>t.id!==id)}}));

  const deleteProject = (cat,id) =>
    setData(prev=>({...prev,[cat]:{...prev[cat],projects:prev[cat].projects.filter(p=>p.id!==id)}}));

  // 專案成員操作
  const addProjectMember = (cat,projId,member) => {
    if (!member.trim()) return;
    setData(prev=>({...prev,[cat]:{...prev[cat],projects:prev[cat].projects.map(p=>
      p.id===projId ? {...p,members:[...p.members.filter(m=>m!==member),member]} : p
    )}}));
    if (activeProject?.id===projId) setActiveProject(prev=>({...prev,members:[...prev.members.filter(m=>m!==member),member]}));
  };
  const removeProjectMember = (cat,projId,member) => {
    setData(prev=>({...prev,[cat]:{...prev[cat],projects:prev[cat].projects.map(p=>
      p.id===projId ? {...p,members:p.members.filter(m=>m!==member)} : p
    )}}));
    if (activeProject?.id===projId) setActiveProject(prev=>({...prev,members:prev.members.filter(m=>m!==member)}));
  };

  const addTodo = (cat) => {
    if (!newTodo.text.trim()) return;
    const todo = { id:`td${Date.now()}`, text:newTodo.text, done:false, doneDate:null, createdDate:today() };
    setData(prev=>({...prev,[cat]:{...prev[cat],todos:[todo,...prev[cat].todos]}}));
    setNewTodo({ text:"" });
    setShowAddTodo(false);
  };

  const addProject = (cat) => {
    if (!newProject.name.trim()) return;
    const proj = {
      id:`p${Date.now()}`, name:newProject.name, type:newProject.type||"其他", color:newProject.color,
      progress:0, dueDate:newProject.dueDate||"",
      members: newProject.members ? newProject.members.split(",").map(s=>s.trim()) : ["自己"],
      tasks:[],
    };
    setData(prev=>({...prev,[cat]:{...prev[cat],projects:[...prev[cat].projects,proj]}}));
    setNewProject({ name:"",type:"",color:COLORS[0],members:"",dueDate:"" });
    setShowAddProject(false);
  };

  // 統一更新任務陣列 → 同步重算進度
  const syncTasks = (cat, projId, updater) => {
    const apply = (tasks) => {
      const next = updater(tasks);
      const progress = next.length ? Math.round(next.filter(t=>t.done).length/next.length*100) : 0;
      return { tasks:next, progress };
    };
    setData(prev=>({...prev,[cat]:{...prev[cat],projects:prev[cat].projects.map(p=>{
      if(p.id!==projId) return p;
      const {tasks,progress}=apply(p.tasks);
      return {...p,tasks,progress};
    })}}));
    setActiveProject(prev=>{
      const {tasks,progress}=apply(prev.tasks);
      return {...prev,tasks,progress};
    });
  };

  const addTask = () => {
    if (!newTask.text.trim() || !activeProject) return;
    const task = { id:`t${Date.now()}`, text:newTask.text, note:"", done:false, startDate:newTask.startDate||"", date:newTask.date, members:newTask.members?[newTask.members]:[] };
    const cat  = activeProject.category;
    syncTasks(cat, activeProject.id, tasks=>[...tasks, task]);
    setNewTask({ text:"", startDate:"", date:"" });
    setShowAddTask(false);
  };

  const toggleTask = (taskId) => {
    const cat = activeProject.category;
    syncTasks(cat, activeProject.id, tasks=>tasks.map(t=>t.id===taskId?{...t,done:!t.done}:t));
  };

  const saveTask = (taskId, patch) => {
    const cat = activeProject.category;
    syncTasks(cat, activeProject.id, tasks=>tasks.map(t=>t.id===taskId?{...t,...patch}:t));
  };
  const deleteTask = (taskId) => {
    const cat = activeProject.category;
    syncTasks(cat, activeProject.id, tasks=>tasks.filter(t=>t.id!==taskId));
  };

  // ════════════════════════════════════════════════════
  // 專案內頁
  // ════════════════════════════════════════════════════
  if (screen==="project" && activeProject) {
    const cat  = activeProject.category;
    const proj = data[cat].projects.find(p=>p.id===activeProject.id)||activeProject;
    const done = proj.tasks.filter(t=>t.done).length;
    const cfg  = CFG[cat];
    const autoProgress = proj.tasks.length
      ? Math.round(done/proj.tasks.length*100) : 0;

    return (
      <Wrap>
        <Page>
          <TopBar
            left={<BackBtn onClick={()=>setScreen(cat)} />}
            right={
              <div style={{display:"flex",gap:8,alignItems:"center"}}>
                <Tag color={cfg.accentDark} bg={cfg.bg}>{cfg.label} · {proj.type}</Tag>
                <button onClick={()=>{
                  if(window.confirm(`確定刪除「${proj.name}」？`)){
                    deleteProject(cat, proj.id);
                    setScreen(cat);
                  }
                }} style={{background:"rgba(200,60,60,.1)",border:"none",borderRadius:8,color:"#C0504D",fontSize:12,fontWeight:700,padding:"5px 10px",cursor:"pointer"}}>刪除</button>
              </div>
            }
          />
          <h1 style={s.projTitle}>{proj.name}</h1>

          {/* 截止 + 成員（可新增刪除）*/}
          <div style={s.metaRow}>
            <MetaCard label="截止日期" value={proj.dueDate||"未設定"} />
            <div style={{...s.metaCard,flex:2}}>
              <div style={s.metaLabel}>成員</div>
              <MemberEditor
                members={proj.members}
                onAdd={m=>addProjectMember(cat,proj.id,m)}
                onRemove={m=>removeProjectMember(cat,proj.id,m)}
              />
            </div>
          </div>

          {/* 進度 — 純顯示，依任務完成度自動計算 */}
          <div style={s.progressCard}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end"}}>
              <div>
                <span style={s.metaLabel}>專案進度</span>
                <div style={{fontSize:12,color:P.textMut,marginTop:3}}>
                  {done}/{proj.tasks.length} 項任務完成
                </div>
              </div>
              <span style={{color:proj.color,fontWeight:800,fontSize:28,lineHeight:1}}>{autoProgress}%</span>
            </div>
            <div style={{...s.bar,height:10,marginTop:8}}>
              <div style={{
                ...s.barFill, width:`${autoProgress}%`, background:proj.color,
                transition:"width .6s cubic-bezier(.4,0,.2,1)",
              }} />
            </div>
          </div>

          {/* 任務視圖區 */}
          <TaskViewer
            proj={proj}
            projColor={proj.color}
            onToggle={toggleTask}
            onSave={saveTask}
            onDelete={deleteTask}
            onAddClick={()=>setShowAddTask(true)}
          />
        </Page>

        {showAddTask&&(
          <Modal onClose={()=>{ setShowAddTask(false); setNewTask({text:"",startDate:"",date:"",members:""}); }}>
            <div style={s.modalTitle}>新增任務</div>
            <input style={s.inp} placeholder="任務名稱" value={newTask.text} autoFocus
              onChange={e=>setNewTask(p=>({...p,text:e.target.value}))}
              onKeyDown={e=>e.key==="Enter"&&addTask()} />
            <FL>開始日期</FL>
            <input style={s.inp} type="date" value={newTask.startDate||""}
              onChange={e=>setNewTask(p=>({...p,startDate:e.target.value}))} />
            <FL>截止日期</FL>
            <input style={s.inp} type="date" value={newTask.date}
              onChange={e=>setNewTask(p=>({...p,date:e.target.value}))} />
            <FL>負責成員</FL>
            <select style={s.inp} value={newTask.members||""}
              onChange={e=>setNewTask(p=>({...p,members:e.target.value}))}>
              <option value="">不指定</option>
              {proj.members.map(m=><option key={m} value={m}>{m}</option>)}
            </select>
            <MBtns onCancel={()=>setShowAddTask(false)} onOk={addTask} okColor={proj.color} okLabel="新增" />
          </Modal>
        )}
      </Wrap>
    );
  }

  // ════════════════════════════════════════════════════
  // 公事 / 私事 總覽
  // ════════════════════════════════════════════════════
  if (screen==="work"||screen==="personal") {
    const cat   = screen;
    const cfg   = CFG[cat];
    const types = cat==="work"?WORK_TYPES:PERSONAL_TYPES;
    const { notes, todos, projects } = data[cat];
    const pendingTodos = todos.filter(t=>!t.done);
    const doneTodos    = todos.filter(t=> t.done);
    return (
      <Wrap>
        <Page>
          <TopBar
            left={<BackBtn onClick={()=>setScreen("home")} />}
            right={
              <div style={{display:"flex",gap:8}}>
                <button onClick={()=>setShowAddTodo(true)}
                  style={{...s.outlineBtn,borderColor:P.border,color:P.textSub}}>＋ 待辦</button>
                <button onClick={()=>setShowAddProject(true)}
                  style={{...s.solidBtn,background:cfg.accent,color:P.text}}>＋ 專案</button>
              </div>
            }
          />

          <div style={{display:"flex",alignItems:"center",gap:14}}>
            <div style={{...s.bigIcon,background:cfg.accent}}>
              <img src={cat==="work"?ICON_WORK:ICON_PERSONAL} alt={cfg.label}
                style={{width:28,height:28,objectFit:"contain"}} />
            </div>
            <div>
              <div style={s.pageTitle}>{cfg.label}</div>
              <div style={s.pageSub}>{projects.length} 個專案 · {pendingTodos.length} 項待辦</div>
            </div>
          </div>

          {/* ── 行事曆（所有專案排程總覽）── */}
          <ProjectCalendar projects={projects} accentColor={cfg.accent}
            onProjectClick={proj=>{setActiveProject({...proj,category:cat});setScreen("project");}} />

          <Section label={`專案　${projects.length}`}
            action={
              <button onClick={()=>setShowAddProject(true)}
                style={{...s.outlineBtn,borderColor:cfg.accent,color:cfg.accentDark}}>＋ 新增</button>
            }>
            {projects.length===0&&<Empty>還沒有專案，點右上角建立吧！</Empty>}
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            {projects.map(proj=>{
              const td=proj.tasks.filter(t=>t.done).length;
              return (
                <div key={proj.id} style={{...s.projCard,gap:8}}
                  onClick={()=>{setActiveProject({...proj,category:cat});setScreen("project");}}>
                  <div style={{display:"flex",gap:8,alignItems:"flex-start"}}>
                    <div style={{width:3,borderRadius:4,minHeight:36,background:proj.color,flexShrink:0}} />
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{...s.cardType,fontSize:9}}>{proj.type}</div>
                      <div style={{...s.cardName,fontSize:14,lineHeight:1.3}}>{proj.name}</div>
                    </div>
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:6}}>
                    <div style={{...s.thinBar,flex:1}}>
                      <div style={{...s.thinFill,width:`${proj.progress}%`,background:proj.color}} />
                    </div>
                    <span style={{color:proj.color,fontWeight:800,fontSize:12,flexShrink:0}}>{proj.progress}%</span>
                  </div>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <div style={{display:"flex",gap:3}}>
                      {proj.members.slice(0,2).map((m,i)=>(
                        <div key={i} style={{...s.avatar,background:proj.color,color:P.text,width:20,height:20,fontSize:9}}>{m[0]}</div>
                      ))}
                      {proj.members.length>2&&<span style={{...s.more,fontSize:10}}>+{proj.members.length-2}</span>}
                    </div>
                    <span style={{...s.cardMeta,fontSize:10}}>✓ {td}/{proj.tasks.length}</span>
                  </div>
                </div>
              );
            })}
            </div>
          </Section>

          {/* ── 待分類 ── */}
          {notes.length>0&&(
            <Section label={`待分類　${notes.length}`}>
              {notes.map(note=>(
                <div key={note.id} style={s.noteCard}>
                  <div style={{flex:1}}>
                    <div style={s.noteText}>{note.text}</div>
                    <div style={s.noteTime}>{note.time}</div>
                  </div>
                  <div style={{display:"flex",gap:6,flexShrink:0}}>
                    <button onClick={()=>openConvert(cat,note)} style={{...s.convertBtn,background:cfg.bg,color:cfg.accentDark}}>歸類 →</button>
                    <button onClick={()=>deleteNote(cat,note.id)} style={s.delBtn}>✕</button>
                  </div>
                </div>
              ))}
            </Section>
          )}

          {/* ── 待辦清單 ── */}
          {todos.length>0&&(
            <Section label={`待辦　${pendingTodos.length} / ${todos.length}`}>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
              {pendingTodos.map(todo=>(
                <TodoRow key={todo.id} todo={todo}
                  onToggle={()=>toggleTodo(cat,todo.id)}
                  onDelete={()=>deleteTodo(cat,todo.id)}
                  accent={cfg.accent} accentDark={cfg.accentDark} />
              ))}
              </div>
              {doneTodos.length>0&&(
                <>
                  <div style={s.doneLabel}>已完成</div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                  {doneTodos.map(todo=>(
                    <TodoRow key={todo.id} todo={todo}
                      onToggle={()=>toggleTodo(cat,todo.id)}
                      onDelete={()=>deleteTodo(cat,todo.id)}
                      accent={cfg.accent} accentDark={cfg.accentDark} />
                  ))}
                  </div>
                </>
              )}
            </Section>
          )}
        </Page>

        {/* 歸類 Modal */}
        {convertNote&&(
          <Modal onClose={()=>setConvertNote(null)}>
            <div style={s.modalTitle}>「{convertNote.text}」</div>
            <div style={s.convertSub}>要歸類成哪一種？</div>
            <div style={{display:"flex",gap:12}}>
              <button onClick={convertToTodo} style={{...s.choiceBtn,borderColor:cfg.accent}}>
                <span style={{fontSize:26}}>✅</span>
                <div style={{...s.choiceLabel,color:cfg.accentDark}}>待辦清單</div>
                <div style={s.choiceDesc}>完成後打勾，記錄完成日期</div>
              </button>
              <button onClick={()=>setConvertNote({...convertNote,step:"project"})}
                style={{...s.choiceBtn,borderColor:cfg.accent}}>
                <span style={{fontSize:26}}>📋</span>
                <div style={{...s.choiceLabel,color:cfg.accentDark}}>專案進度</div>
                <div style={s.choiceDesc}>有任務、進度與成員管理</div>
              </button>
            </div>
            {convertNote.step==="project"&&(
              <div style={{display:"flex",flexDirection:"column",gap:12,marginTop:8,borderTop:`1px solid ${P.border}`,paddingTop:16}}>
                <input style={s.inp} placeholder="專案名稱" value={convForm.name} autoFocus
                  onChange={e=>setConvForm(p=>({...p,name:e.target.value}))} />
                <FL>類型</FL>
                <select style={s.inp} value={convForm.type}
                  onChange={e=>setConvForm(p=>({...p,type:e.target.value}))}>
                  <option value="">選擇類型</option>
                  {types.map(t=><option key={t} value={t}>{t}</option>)}
                </select>
                <FL>成員（逗號分隔）</FL>
                <input style={s.inp} placeholder="Amy, Kevin..." value={convForm.members}
                  onChange={e=>setConvForm(p=>({...p,members:e.target.value}))} />
                <FL>截止日期</FL>
                <input style={s.inp} type="date" value={convForm.dueDate}
                  onChange={e=>setConvForm(p=>({...p,dueDate:e.target.value}))} />
                <FL>專案顏色</FL>
                <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                  {COLORS.map(c=>(
                    <div key={c} onClick={()=>setConvForm(p=>({...p,color:c}))}
                      style={{width:26,height:26,borderRadius:"50%",background:c,cursor:"pointer",
                        outline:convForm.color===c?`3px solid ${c}`:"none",outlineOffset:3,
                        transform:convForm.color===c?"scale(1.2)":"scale(1)",transition:"transform .15s"}} />
                  ))}
                </div>
                <MBtns onCancel={()=>setConvertNote(null)} onOk={convertToProject}
                  okColor={cfg.accent} okLabel="建立專案" />
              </div>
            )}
            {!convertNote.step&&(
              <button onClick={()=>setConvertNote(null)} style={s.cancelBtn}>取消</button>
            )}
          </Modal>
        )}

        {showAddTodo&&(
          <Modal onClose={()=>setShowAddTodo(false)}>
            <div style={s.modalTitle}>新增待辦</div>
            <input style={s.inp} placeholder="待辦內容" value={newTodo.text} autoFocus
              onChange={e=>setNewTodo({text:e.target.value})}
              onKeyDown={e=>e.key==="Enter"&&addTodo(cat)} />
            <MBtns onCancel={()=>setShowAddTodo(false)} onOk={()=>addTodo(cat)}
              okColor={cfg.accent} okLabel="新增" />
          </Modal>
        )}

        {showAddProject&&(
          <Modal onClose={()=>setShowAddProject(false)}>
            <div style={s.modalTitle}>新建{cfg.label}專案</div>
            <input style={s.inp} placeholder="專案名稱" value={newProject.name} autoFocus
              onChange={e=>setNewProject(p=>({...p,name:e.target.value}))} />
            <FL>類型</FL>
            <select style={s.inp} value={newProject.type}
              onChange={e=>setNewProject(p=>({...p,type:e.target.value}))}>
              <option value="">選擇類型</option>
              {types.map(t=><option key={t} value={t}>{t}</option>)}
            </select>
            <FL>成員（逗號分隔）</FL>
            <input style={s.inp} placeholder="Amy, Kevin..." value={newProject.members}
              onChange={e=>setNewProject(p=>({...p,members:e.target.value}))} />
            <FL>截止日期</FL>
            <input style={s.inp} type="date" value={newProject.dueDate}
              onChange={e=>setNewProject(p=>({...p,dueDate:e.target.value}))} />
            <FL>專案顏色</FL>
            <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
              {COLORS.map(c=>(
                <div key={c} onClick={()=>setNewProject(p=>({...p,color:c}))}
                  style={{width:26,height:26,borderRadius:"50%",background:c,cursor:"pointer",
                    outline:newProject.color===c?`3px solid ${c}`:"none",outlineOffset:3,
                    transform:newProject.color===c?"scale(1.2)":"scale(1)",transition:"transform .15s"}} />
              ))}
            </div>
            <MBtns onCancel={()=>setShowAddProject(false)} onOk={()=>addProject(cat)}
              okColor={cfg.accent} okLabel="建立專案" />
          </Modal>
        )}
      </Wrap>
    );
  }

  // ════════════════════════════════════════════════════
  // 首頁
  // ════════════════════════════════════════════════════
  return (
    <Wrap>
      <Page>
        <div>
          <div style={s.greeting}>嗨，今天想到什麼？</div>
          <div style={s.dateStr}>
            {new Date().toLocaleDateString("zh-TW",{month:"long",day:"numeric",weekday:"long"})}
          </div>
        </div>

        <div style={s.inputRow}>
          <input ref={inputRef} style={s.mainInput}
            placeholder="隨手記下靈感或待辦…"
            value={quickInput}
            onChange={e=>setQuickInput(e.target.value)}
            onKeyDown={e=>e.key==="Enter"&&handleQuickAdd()}
            autoFocus />
          <div style={s.selectWrap}>
            <select style={{...s.catSelect,
              color: CFG[quickCat].accentDark,
              background: CFG[quickCat].bg,
            }} value={quickCat} onChange={e=>setQuickCat(e.target.value)}>
              <option value="work">公事</option>
              <option value="personal">私事</option>
            </select>
            <span style={{...s.selectArrow,color:CFG[quickCat].accentDark}}>▾</span>
          </div>
          <button onClick={handleQuickAdd} style={s.recordBtn}>記</button>
        </div>

        <div style={{...s.flashBox,opacity:flash?1:0,transform:flash?"translateY(0)":"translateY(6px)"}}>
          {flash&&<>
            <span style={{color:CFG[flash.cat].accentDark,fontWeight:700}}>
              已存入 {CFG[flash.cat].label}
            </span>
            <span style={{color:P.textMut,marginLeft:6,fontSize:13}}>「{flash.text}」</span>
          </>}
        </div>

        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          {["work","personal"].map(cat=>{
            const cfg    = CFG[cat];
            const notes  = data[cat].notes.length;
            const projs  = data[cat].projects.length;
            const ptodos = data[cat].todos.filter(t=>!t.done).length;
            return (
              <button key={cat} onClick={()=>setScreen(cat)} style={{...s.navCard,borderColor:cfg.accent}}>
                <div style={{...s.navIcon,background:cfg.accent}}>
                  <img src={cat==="work"?ICON_WORK:ICON_PERSONAL} alt={cfg.label} style={{width:24,height:24,objectFit:"contain"}} />
                </div>
                <div style={{flex:1,textAlign:"left"}}>
                  <div style={{color:cfg.accentDark,fontWeight:700,fontSize:16}}>{cfg.label}</div>
                  <div style={{color:P.textSub,fontSize:12,marginTop:3,display:"flex",gap:10}}>
                    <span>{projs} 個專案</span>
                    {ptodos>0&&<span>{ptodos} 項待辦</span>}
                    {notes>0&&<span style={{color:cfg.accentDark}}>· {notes} 待分類</span>}
                  </div>
                </div>
                <span style={{color:P.textMut,fontSize:16}}>→</span>
              </button>
            );
          })}
        </div>

        {/* 勵志語錄輪播 */}
        <QuoteCarousel />
      </Page>
    </Wrap>
  );
}

// ── 行事曆：跨專案排程總覽 ───────────────────────────────
function ProjectCalendar({ projects, accentColor, onProjectClick }) {
  const [calYear,  setCalYear]  = useState(new Date().getFullYear());
  const [calMonth, setCalMonth] = useState(new Date().getMonth());

  const firstDay    = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth+1, 0).getDate();

  // 建立 dateStr → [{proj, task}] map（用截止日 & 開始日）
  const dayMap = {};
  projects.forEach(proj => {
    // 專案本身截止日
    if (proj.dueDate) {
      const k = proj.dueDate.slice(0,10);
      dayMap[k] = [...(dayMap[k]||[]), { proj, label: proj.name, type:"proj", progress: proj.progress }];
    }
    // 各任務截止日
    proj.tasks.forEach(t => {
      if (t.date) {
        const k = t.date.slice(0,10);
        dayMap[k] = [...(dayMap[k]||[]), { proj, label: t.text, type:"task" }];
      }
    });
  });

  const prevM = () => calMonth===0 ? (setCalMonth(11), setCalYear(y=>y-1)) : setCalMonth(m=>m-1);
  const nextM = () => calMonth===11? (setCalMonth(0),  setCalYear(y=>y+1)) : setCalMonth(m=>m+1);

  const monthNames = ["一月","二月","三月","四月","五月","六月","七月","八月","九月","十月","十一月","十二月"];
  const todayStr   = new Date().toISOString().slice(0,10);
  const cells      = [...Array(firstDay).fill(null), ...Array.from({length:daysInMonth},(_,i)=>i+1)];

  return (
    <div style={{background:P.card,borderRadius:16,border:`1px solid ${P.border}`,overflow:"hidden",boxShadow:`0 2px 10px rgba(200,140,110,.08)`}}>
      {/* 標頭 */}
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 16px",background:P.cardAlt,borderBottom:`1px solid ${P.border}`}}>
        <button onClick={prevM} style={{background:"transparent",border:"none",fontSize:18,color:P.textSub,cursor:"pointer",padding:"0 4px",lineHeight:1}}>‹</button>
        <div>
          <span style={{fontWeight:700,color:P.text,fontSize:14}}>{calYear} 年 {monthNames[calMonth]}</span>
          <span style={{fontSize:11,color:P.textMut,marginLeft:8}}>專案行事曆</span>
        </div>
        <button onClick={nextM} style={{background:"transparent",border:"none",fontSize:18,color:P.textSub,cursor:"pointer",padding:"0 4px",lineHeight:1}}>›</button>
      </div>
      {/* 星期標頭 */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",borderBottom:`1px solid ${P.border}`,background:P.cardAlt}}>
        {["日","一","二","三","四","五","六"].map(d=>(
          <div key={d} style={{textAlign:"center",padding:"5px 0",fontSize:10,color:P.textMut,fontWeight:600}}>{d}</div>
        ))}
      </div>
      {/* 日期格 */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)"}}>
        {cells.map((day,i)=>{
          if (!day) return <div key={`e${i}`} style={{minHeight:52,borderRight:`1px solid ${P.line}`,borderBottom:`1px solid ${P.line}`,background:P.bg}} />;
          const dateStr = `${calYear}-${String(calMonth+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
          const items   = dayMap[dateStr]||[];
          const isToday = dateStr===todayStr;
          return (
            <div key={dateStr} style={{minHeight:52,padding:"3px 2px",borderRight:`1px solid ${P.line}`,borderBottom:`1px solid ${P.line}`,background:isToday?`${accentColor}10`:"transparent"}}>
              <div style={{width:20,height:20,borderRadius:"50%",margin:"0 auto 2px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:isToday?800:400,color:isToday?"#fff":P.text,background:isToday?accentColor:"transparent"}}>{day}</div>
              {items.slice(0,2).map((item,idx)=>(
                <div key={idx} onClick={()=>item.type==="proj"&&onProjectClick(item.proj)}
                  title={item.label}
                  style={{
                    fontSize:8,lineHeight:1.3,marginBottom:1,padding:"1px 3px",
                    borderRadius:3,
                    background: item.type==="proj" ? item.proj.color : `${item.proj.color}55`,
                    color: P.text,
                    fontWeight: item.type==="proj" ? 700 : 500,
                    overflow:"hidden",whiteSpace:"nowrap",textOverflow:"ellipsis",
                    cursor: item.type==="proj" ? "pointer" : "default",
                    borderLeft: item.type==="proj" ? `2px solid ${item.proj.color}` : "none",
                  }}>
                  {item.label.slice(0,6)}{item.label.length>6?"…":""}
                </div>
              ))}
              {items.length>2&&<div style={{fontSize:8,color:P.textMut,paddingLeft:3}}>+{items.length-2}</div>}
            </div>
          );
        })}
      </div>
      {/* 圖例 */}
      {projects.length>0&&(
        <div style={{display:"flex",gap:10,flexWrap:"wrap",padding:"8px 14px",borderTop:`1px solid ${P.border}`,background:P.cardAlt}}>
          {projects.map(proj=>(
            <div key={proj.id} style={{display:"flex",alignItems:"center",gap:4,cursor:"pointer"}} onClick={()=>onProjectClick(proj)}>
              <div style={{width:8,height:8,borderRadius:"50%",background:proj.color,flexShrink:0}}/>
              <span style={{fontSize:10,color:P.textSub}}>{proj.name}</span>
              <span style={{fontSize:10,color:proj.color,fontWeight:700}}>{proj.progress}%</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── TaskViewer：甘特圖 ＋ 日曆 切換 ──────────────────────
function TaskViewer({ proj, projColor, onToggle, onSave, onDelete, onAddClick }) {
  const [view,     setView]     = useState("gantt");
  const [editTask, setEditTask] = useState(null);
  const tasks = proj.tasks;
  const done  = tasks.filter(t=>t.done).length;

  // 計算任務日期範圍（甘特 & 日曆共用）
  const dated = tasks.filter(t=>t.date);
  const allDates = dated.flatMap(t=>[t.startDate,t.date].filter(Boolean)).map(d=>new Date(d));
  const rangeMin  = allDates.length ? new Date(Math.min(...allDates)) : new Date();
  const rangeMax  = allDates.length ? new Date(Math.max(...allDates)) : new Date();
  // 日曆預設顯示最早任務所在月份
  const initYear  = rangeMin.getFullYear();
  const initMonth = rangeMin.getMonth();

  const saveEdit = () => {
    if (!editTask.text.trim()) return;
    onSave(editTask.id, {
      text:      editTask.text,
      note:      editTask.note||"",
      startDate: editTask.startDate||"",
      date:      editTask.date||"",
      members:   editTask.members||[],
    });
    setEditTask(null);
  };

  // ── 甘特圖 ────────────────────────────────────────────
  const GanttView = () => {
    if (dated.length===0) return (
      <div style={{textAlign:"center",color:P.textMut,padding:"32px 0",fontSize:14}}>
        新增任務時設定日期，就能看到甘特圖 📅
      </div>
    );
    const spanDays = Math.max(14, Math.ceil((rangeMax-rangeMin)/(1000*60*60*24))+3);
    const dayW     = Math.max(24, Math.floor(340/spanDays));
    const headerDates = Array.from({length:spanDays},(_,i)=>{ const d=new Date(rangeMin); d.setDate(d.getDate()+i); return d; });
    const daysBetween = (a,b)=>Math.round((new Date(b)-new Date(a))/(1000*60*60*24));
    const todayOff    = daysBetween(rangeMin, new Date());

    return (
      <div style={{overflowX:"auto",borderRadius:14,border:`1px solid ${P.border}`,background:P.card}}>
        <div style={{minWidth:dayW*spanDays+140,paddingBottom:4}}>
          {/* 日期標頭 */}
          <div style={{display:"flex",paddingLeft:140,borderBottom:`1px solid ${P.border}`,background:P.cardAlt}}>
            {headerDates.map((d,i)=>{
              const isMon=d.getDay()===1, isToday=d.toDateString()===new Date().toDateString();
              return (
                <div key={i} style={{width:dayW,flexShrink:0,textAlign:"center",fontSize:9,padding:"5px 0 4px",
                  color:isToday?projColor:P.textMut, fontWeight:isToday?800:isMon?600:400,
                  borderLeft:isMon?`1px solid ${P.border}`:"none",
                  background:isToday?`${projColor}15`:"transparent"}}>
                  {isMon||i===0?`${d.getMonth()+1}/${d.getDate()}`:isToday?"●":d.getDate()}
                </div>
              );
            })}
          </div>
          <div style={{position:"relative"}}>
            {todayOff>=0&&todayOff<spanDays&&(
              <div style={{position:"absolute",left:140+todayOff*dayW+dayW/2,top:0,bottom:0,width:2,background:`${projColor}45`,zIndex:1,pointerEvents:"none",borderRadius:2}}/>
            )}
            {tasks.map((task,i)=>{
              const end   = task.date      ? new Date(task.date)      : null;
              const start = task.startDate ? new Date(task.startDate) : end;
              const left  = start ? Math.max(0,daysBetween(rangeMin,start)) : null;
              const width = (start&&end) ? Math.max(1,daysBetween(start,end)+1) : 1;
              const rowH  = task.note ? 58 : 44;
              return (
                <div key={task.id} style={{display:"flex",alignItems:"stretch",background:i%2===0?P.bg:P.card,borderBottom:`1px solid ${P.line}`,minHeight:rowH}}>
                  {/* 名稱欄 */}
                  <div style={{width:140,flexShrink:0,padding:"8px 10px",display:"flex",gap:8,borderRight:`1px solid ${P.border}`,alignItems:"flex-start"}}>
                    <div onClick={()=>onToggle(task.id)}
                      style={{...gS.circle,borderColor:projColor,background:task.done?projColor:"transparent",cursor:"pointer",flexShrink:0,marginTop:1}}>
                      {task.done&&<span style={{color:"#fff",fontSize:9,fontWeight:800}}>✓</span>}
                    </div>
                    <div style={{flex:1,minWidth:0,cursor:"pointer"}} onClick={()=>setEditTask({...task})}>
                      <div style={{fontSize:11,color:task.done?P.textMut:P.text,textDecoration:task.done?"line-through":"none",lineHeight:1.4,fontWeight:600}}>{task.text}</div>
                      {task.note&&(
                        <div style={{fontSize:10,color:P.textSub,marginTop:2,lineHeight:1.4,wordBreak:"break-all"}}>{task.note}</div>
                      )}
                      {task.members&&task.members.length>0&&(
                        <div style={{display:"flex",gap:3,marginTop:3,flexWrap:"wrap"}}>
                          {task.members.slice(0,3).map((m,mi)=>(
                            <span key={mi} style={{fontSize:9,background:P.blush,color:P.text,borderRadius:4,padding:"1px 5px",fontWeight:600}}>{m}</span>
                          ))}
                          {task.members.length>3&&<span style={{fontSize:9,color:P.textMut}}>+{task.members.length-3}</span>}
                        </div>
                      )}
                      <div style={{fontSize:9,color:P.textMut,marginTop:2}}>點擊編輯</div>
                    </div>
                  </div>
                  {/* 甘特條 */}
                  <div style={{flex:1,position:"relative",minHeight:rowH}}>
                    {left!==null&&(
                      <div style={{
                        position:"absolute",left:left*dayW,top:"50%",transform:"translateY(-50%)",
                        width:width*dayW,height:20,borderRadius:6,
                        background:task.done?`${projColor}44`:`linear-gradient(90deg,${projColor}EE,${projColor}88)`,
                        border:`1.5px solid ${projColor}`,cursor:"pointer",
                        display:"flex",alignItems:"center",justifyContent:"center",
                        fontSize:9,color:task.done?P.textSub:P.text,fontWeight:600,
                        boxShadow:task.done?"none":`0 2px 5px ${projColor}30`,
                        whiteSpace:"nowrap",overflow:"hidden",paddingInline:4,
                      }} onClick={()=>onToggle(task.id)}>
                        {width*dayW>38?task.text.slice(0,6)+(task.text.length>6?"…":""):""}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  // ── 日曆視圖（與甘特連動，預設顯示最早任務月份）────────
  const CalendarView = () => {
    const [calYear,  setCalYear]  = useState(initYear);
    const [calMonth, setCalMonth] = useState(initMonth);

    const firstDay    = new Date(calYear,calMonth,1).getDay();
    const daysInMonth = new Date(calYear,calMonth+1,0).getDate();

    // 建立 date → tasks map，包含跨日任務（start~end 區間都標示）
    const taskMap = {};
    const addToMap = (dateStr, t) => { taskMap[dateStr]=[...(taskMap[dateStr]||[]),t]; };
    tasks.forEach(t=>{
      if (!t.date) return;
      const end   = new Date(t.date);
      const start = t.startDate ? new Date(t.startDate) : end;
      let cur = new Date(start);
      while (cur <= end) {
        const k=cur.toISOString().slice(0,10);
        addToMap(k,t);
        cur.setDate(cur.getDate()+1);
      }
    });

    // 當月是否有任務
    const monthStr = `${calYear}-${String(calMonth+1).padStart(2,"0")}`;
    const hasPrev  = Object.keys(taskMap).some(k=>k<monthStr);
    const hasNext  = Object.keys(taskMap).some(k=>k>monthStr+"-31");

    const prevMonth=()=>{ calMonth===0?(setCalMonth(11),setCalYear(y=>y-1)):setCalMonth(m=>m-1); };
    const nextMonth=()=>{ calMonth===11?(setCalMonth(0),setCalYear(y=>y+1)):setCalMonth(m=>m+1); };

    const monthNames=["一月","二月","三月","四月","五月","六月","七月","八月","九月","十月","十一月","十二月"];
    const todayStr=new Date().toISOString().slice(0,10);
    const cells=[...Array(firstDay).fill(null),...Array.from({length:daysInMonth},(_,i)=>i+1)];

    return (
      <div style={{background:P.card,borderRadius:14,border:`1px solid ${P.border}`,overflow:"hidden"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"10px 14px",borderBottom:`1px solid ${P.border}`,background:P.cardAlt}}>
          <button onClick={prevMonth} style={gS.navBtn}>‹</button>
          <span style={{fontWeight:700,color:P.text,fontSize:14}}>{calYear} 年 {monthNames[calMonth]}</span>
          <button onClick={nextMonth} style={gS.navBtn}>›</button>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",borderBottom:`1px solid ${P.border}`}}>
          {["日","一","二","三","四","五","六"].map(d=>(
            <div key={d} style={{textAlign:"center",padding:"5px 0",fontSize:10,color:P.textMut,fontWeight:600}}>{d}</div>
          ))}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)"}}>
          {cells.map((day,i)=>{
            if(!day) return <div key={`e${i}`}/>;
            const dateStr=`${calYear}-${String(calMonth+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
            const dayTasks=[...new Map((taskMap[dateStr]||[]).map(t=>[t.id,t])).values()]; // dedupe
            const isToday=dateStr===todayStr;
            const isStart=t=>t.startDate?t.startDate.slice(0,10)===dateStr:t.date?.slice(0,10)===dateStr;
            const isEnd  =t=>t.date?.slice(0,10)===dateStr;

            return (
              <div key={dateStr} style={{minHeight:60,padding:"3px 2px",borderRight:`1px solid ${P.line}`,borderBottom:`1px solid ${P.line}`,background:isToday?`${projColor}0D`:"transparent"}}>
                <div style={{width:20,height:20,borderRadius:"50%",margin:"0 auto 2px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:isToday?800:400,color:isToday?"#fff":P.text,background:isToday?projColor:"transparent"}}>{day}</div>
                {dayTasks.map(t=>{
                  const startDay=isStart(t), endDay=isEnd(t);
                  return (
                    <div key={t.id} onClick={()=>onToggle(t.id)} style={{
                      fontSize:9,lineHeight:1.3,marginBottom:2,padding:"2px 4px",cursor:"pointer",fontWeight:600,
                      background:t.done?`${projColor}30`:projColor,
                      color:t.done?P.textSub:P.text,
                      textDecoration:t.done?"line-through":"none",
                      borderRadius: startDay&&endDay?"4px": startDay?"4px 0 0 4px": endDay?"0 4px 4px 0":"0",
                      overflow:"hidden",whiteSpace:"nowrap",textOverflow:"ellipsis",
                    }}>
                      {startDay ? t.text : ""}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
        <div style={s.secLabel}>任務 <span style={{color:P.textMut,fontWeight:400}}>{done}/{tasks.length}</span></div>
        <div style={{display:"flex",gap:6,alignItems:"center"}}>
          <div style={gS.viewToggle}>
            {[["gantt","甘特圖"],["calendar","日曆"]].map(([v,label])=>(
              <button key={v} onClick={()=>setView(v)}
                style={{...gS.viewBtn,background:view===v?projColor:"transparent",color:view===v?P.text:P.textSub,border:"none"}}>
                {label}
              </button>
            ))}
          </div>
          <button onClick={onAddClick} style={{...s.outlineBtn,borderColor:projColor,color:projColor}}>＋</button>
        </div>
      </div>

      {tasks.length===0
        ? <Empty>還沒有任務，點右上角新增吧！</Empty>
        : view==="gantt" ? <GanttView/> : <CalendarView/>
      }

      {/* 編輯任務 Modal */}
      {editTask&&(
        <div style={s.overlay} onClick={()=>setEditTask(null)}>
          <div style={s.modal} onClick={e=>e.stopPropagation()}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div style={s.modalTitle}>編輯任務</div>
              <button onClick={()=>{onDelete(editTask.id);setEditTask(null);}}
                style={{background:"rgba(220,50,50,.1)",border:"none",borderRadius:8,color:"#C0504D",fontSize:12,fontWeight:700,padding:"6px 12px",cursor:"pointer"}}>
                刪除任務
              </button>
            </div>
            <input style={s.inp} placeholder="任務名稱" value={editTask.text}
              onChange={e=>setEditTask(p=>({...p,text:e.target.value}))} autoFocus />
            <div style={{fontSize:11,color:P.textMut,letterSpacing:"1px",textTransform:"uppercase",marginBottom:-6}}>備注</div>
            <textarea style={{...s.inp,minHeight:80,resize:"vertical",lineHeight:1.6}} placeholder="任務備注、說明、注意事項…"
              value={editTask.note||""}
              onChange={e=>setEditTask(p=>({...p,note:e.target.value}))} />
            <div style={{display:"flex",gap:10}}>
              <div style={{flex:1}}>
                <div style={{fontSize:11,color:P.textMut,letterSpacing:"1px",textTransform:"uppercase",marginBottom:6}}>開始日期</div>
                <input style={s.inp} type="date" value={editTask.startDate||""}
                  onChange={e=>setEditTask(p=>({...p,startDate:e.target.value}))} />
              </div>
              <div style={{flex:1}}>
                <div style={{fontSize:11,color:P.textMut,letterSpacing:"1px",textTransform:"uppercase",marginBottom:6}}>截止日期</div>
                <input style={s.inp} type="date" value={editTask.date||""}
                  onChange={e=>setEditTask(p=>({...p,date:e.target.value}))} />
              </div>
            </div>
            <div style={{fontSize:11,color:P.textMut,letterSpacing:"1px",textTransform:"uppercase",marginBottom:6}}>負責成員</div>
            <select style={s.inp}
              value={Array.isArray(editTask.members)&&editTask.members.length>0?editTask.members[0]:""}
              onChange={e=>setEditTask(p=>({...p,members:e.target.value?[e.target.value]:[]}))}>
              <option value="">不指定</option>
              {proj.members.map(m=><option key={m} value={m}>{m}</option>)}
            </select>
            <div style={{display:"flex",gap:10,marginTop:4}}>
              <button onClick={()=>setEditTask(null)} style={s.cancelBtn}>取消</button>
              <button onClick={saveEdit} style={{...s.okBtn,background:projColor}}>儲存</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const gS = {
  circle:     { width:16,height:16,borderRadius:"50%",border:"2px solid",display:"flex",alignItems:"center",justifyContent:"center",transition:"background .2s" },
  viewToggle: { display:"flex",background:P.cardAlt,borderRadius:10,padding:3,border:`1px solid ${P.border}` },
  viewBtn:    { borderRadius:7,padding:"5px 10px",fontSize:12,fontWeight:600,cursor:"pointer",transition:"all .15s",whiteSpace:"nowrap" },
  navBtn:     { background:"transparent",border:"none",fontSize:20,color:P.textSub,cursor:"pointer",padding:"0 4px",lineHeight:1 },
};

// ── 成員編輯器 ───────────────────────────────────────────
function MemberEditor({ members, onAdd, onRemove }) {
  const [input, setInput] = useState("");
  const add = () => {
    const v = input.trim();
    if (!v) return;
    onAdd(v);
    setInput("");
  };
  return (
    <div style={{marginTop:4}}>
      <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:8}}>
        {members.map((m,i)=>(
          <div key={i} style={{display:"flex",alignItems:"center",gap:4,background:P.blush,borderRadius:8,padding:"3px 8px 3px 10px"}}>
            <span style={{fontSize:13,color:P.text}}>{m}</span>
            <button onClick={()=>onRemove(m)} style={{background:"transparent",border:"none",color:P.textSub,cursor:"pointer",fontSize:14,lineHeight:1,padding:0}}>×</button>
          </div>
        ))}
        {members.length===0&&<span style={{fontSize:12,color:P.textMut}}>尚無成員</span>}
      </div>
      <div style={{display:"flex",gap:6}}>
        <input style={{...s.inp,padding:"7px 10px",fontSize:13,flex:1}} placeholder="新增成員…"
          value={input} onChange={e=>setInput(e.target.value)}
          onKeyDown={e=>e.key==="Enter"&&add()} />
        <button onClick={add} style={{background:P.apricot,border:"none",borderRadius:10,color:P.text,fontWeight:700,fontSize:13,padding:"7px 14px",cursor:"pointer"}}>＋</button>
      </div>
    </div>
  );
}

// ── 勵志語錄輪播 ─────────────────────────────────────────
const DEFAULT_QUOTES = [
  { id:"q1", text:"每一個今天的努力，都是明天的底氣。", color:P.apricot },
  { id:"q2", text:"不是因為有希望才堅持，是因為堅持才看見希望。", color:P.rose },
  { id:"q3", text:"慢慢來，比較快。", color:P.sage },
];

const LS_QUOTES = "myapp_quotes_v1";
const loadQuotes = () => {
  try { const r=localStorage.getItem(LS_QUOTES); if(r) return JSON.parse(r); } catch(e){}
  return DEFAULT_QUOTES;
};

function QuoteCarousel() {
  const [quotes,   setQuotes]   = useState(loadQuotes);
  const [index,    setIndex]    = useState(0);
  const [editing,  setEditing]  = useState(false);
  const [editText, setEditText] = useState("");
  const [addMode,  setAddMode]  = useState(false);
  const [newText,  setNewText]  = useState("");

  useEffect(()=>{ try{localStorage.setItem(LS_QUOTES,JSON.stringify(quotes));}catch(e){} },[quotes]);

  const q = quotes[index] || quotes[0];
  if (!q) return null;

  const prev = () => setIndex(i=>(i-1+quotes.length)%quotes.length);
  const next = () => setIndex(i=>(i+1)%quotes.length);

  const saveEdit = () => {
    if (!editText.trim()) return;
    setQuotes(qs=>qs.map((x,i)=>i===index?{...x,text:editText.trim()}:x));
    setEditing(false);
  };
  const deleteQ = () => {
    if (quotes.length===1) return;
    setQuotes(qs=>qs.filter((_,i)=>i!==index));
    setIndex(i=>Math.max(0,i-1));
    setEditing(false);
  };
  const addQuote = () => {
    if (!newText.trim()) return;
    const QCOLORS = [P.apricot,P.rose,P.peach,P.sage,P.blush];
    const newQ = { id:`q${Date.now()}`, text:newText.trim(), color:QCOLORS[quotes.length%QCOLORS.length] };
    setQuotes(qs=>[...qs,newQ]);
    setIndex(quotes.length);
    setNewText("");
    setAddMode(false);
  };

  return (
    <div style={{borderRadius:18,background:q.color,padding:"20px 20px 14px",position:"relative",overflow:"hidden"}}>
      {/* 裝飾圓 */}
      <div style={{position:"absolute",right:-20,top:-20,width:80,height:80,borderRadius:"50%",background:"rgba(255,255,255,0.18)"}}/>
      <div style={{position:"absolute",right:20,bottom:-30,width:60,height:60,borderRadius:"50%",background:"rgba(255,255,255,0.12)"}}/>

      {editing ? (
        <div style={{position:"relative",zIndex:1}}>
          <textarea style={{...s.inp,minHeight:64,resize:"none",fontSize:14,lineHeight:1.6,marginBottom:8}}
            value={editText} autoFocus onChange={e=>setEditText(e.target.value)} />
          <div style={{display:"flex",gap:8}}>
            <button onClick={deleteQ} style={{flex:1,padding:"8px",borderRadius:10,background:"rgba(200,60,60,.15)",border:"none",color:"#C0504D",fontWeight:700,fontSize:12,cursor:"pointer"}}>刪除</button>
            <button onClick={()=>setEditing(false)} style={{flex:1,padding:"8px",borderRadius:10,background:"rgba(255,255,255,.4)",border:"none",color:P.text,fontWeight:700,fontSize:12,cursor:"pointer"}}>取消</button>
            <button onClick={saveEdit} style={{flex:2,padding:"8px",borderRadius:10,background:"rgba(255,255,255,.7)",border:"none",color:P.text,fontWeight:700,fontSize:13,cursor:"pointer"}}>儲存</button>
          </div>
        </div>
      ) : addMode ? (
        <div style={{position:"relative",zIndex:1}}>
          <textarea style={{...s.inp,minHeight:64,resize:"none",fontSize:14,lineHeight:1.6,marginBottom:8}}
            placeholder="輸入新語錄…" value={newText} autoFocus onChange={e=>setNewText(e.target.value)} />
          <div style={{display:"flex",gap:8}}>
            <button onClick={()=>setAddMode(false)} style={{flex:1,padding:"8px",borderRadius:10,background:"rgba(255,255,255,.4)",border:"none",color:P.text,fontWeight:700,fontSize:12,cursor:"pointer"}}>取消</button>
            <button onClick={addQuote} style={{flex:2,padding:"8px",borderRadius:10,background:"rgba(255,255,255,.7)",border:"none",color:P.text,fontWeight:700,fontSize:13,cursor:"pointer"}}>新增</button>
          </div>
        </div>
      ) : (
        <>
          <div style={{fontSize:15,fontWeight:600,color:P.text,lineHeight:1.7,minHeight:52,position:"relative",zIndex:1}}>
            「{q.text}」
          </div>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginTop:12,position:"relative",zIndex:1}}>
            {/* 點點指示器 */}
            <div style={{display:"flex",gap:5}}>
              {quotes.map((_,i)=>(
                <div key={i} onClick={()=>setIndex(i)} style={{width:i===index?16:6,height:6,borderRadius:3,background:i===index?"rgba(255,255,255,.9)":"rgba(255,255,255,.4)",cursor:"pointer",transition:"width .2s"}}/>
              ))}
            </div>
            <div style={{display:"flex",gap:6}}>
              <button onClick={prev} style={qS.ctrlBtn}>‹</button>
              <button onClick={next} style={qS.ctrlBtn}>›</button>
              <button onClick={()=>{setEditText(q.text);setEditing(true);}} style={qS.ctrlBtn}>編輯</button>
              <button onClick={()=>setAddMode(true)} style={qS.ctrlBtn}>＋</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

const qS = {
  ctrlBtn: { background:"rgba(255,255,255,.35)", border:"none", borderRadius:8, color:P.text, fontWeight:600, fontSize:12, padding:"4px 10px", cursor:"pointer" },
};

// ── 待辦列 ──────────────────────────────────────────────
function TodoRow({ todo, onToggle, onDelete, accent, accentDark }) {
  return (
    <div style={{...s.todoRow,opacity:todo.done?.55:1,flexDirection:"column",gap:6,padding:"10px 12px"}}>
      <div style={{display:"flex",alignItems:"flex-start",gap:8}}>
        <div onClick={onToggle}
          style={{...s.circle,borderColor:accent,background:todo.done?accent:"transparent",cursor:"pointer",flexShrink:0,marginTop:2}}>
          {todo.done&&<span style={{color:"#fff",fontSize:9,fontWeight:800}}>✓</span>}
        </div>
        <div style={{flex:1,minWidth:0}} onClick={onToggle}>
          <div style={{...s.taskText,fontSize:13,textDecoration:todo.done?"line-through":"none",cursor:"pointer",lineHeight:1.4}}>{todo.text}</div>
        </div>
        <button onClick={onDelete} style={{...s.delBtn,marginTop:0,flexShrink:0}}>✕</button>
      </div>
      {todo.done&&todo.doneDate&&(
        <div style={{...s.taskDate,color:"#8BAF6A",fontSize:10,paddingLeft:24}}>完成於 {todo.doneDate}</div>
      )}
    </div>
  );
}

// ── 小元件 ──────────────────────────────────────────────
const Wrap     = ({children}) => <div style={s.root}>{children}<style>{css}</style></div>;
const Page     = ({children}) => <div style={s.page}>{children}</div>;
const TopBar   = ({left,right}) => <div style={s.topBar}>{left}{right}</div>;
const BackBtn  = ({onClick}) => <button onClick={onClick} style={s.backBtn}>← 返回</button>;
const Tag      = ({color,bg,children}) => <span style={{color,background:bg,fontSize:12,borderRadius:8,padding:"3px 10px",fontWeight:600}}>{children}</span>;
const MetaCard = ({label,value}) => <div style={s.metaCard}><div style={s.metaLabel}>{label}</div><div style={s.metaVal}>{value}</div></div>;
const Empty    = ({children}) => <div style={s.empty}>{children}</div>;
const FL       = ({children}) => <div style={{fontSize:11,color:P.textMut,letterSpacing:"1px",textTransform:"uppercase",marginBottom:-6}}>{children}</div>;
const SecLabel = ({children}) => <div style={s.secLabel}>{children}</div>;
const Circle   = ({checked,color}) => (
  <div style={{...s.circle,borderColor:color,background:checked?color:"transparent"}}>
    {checked&&<span style={{color:"#fff",fontSize:10,fontWeight:800}}>✓</span>}
  </div>
);
function Section({label,action,children}) {
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
        <div style={s.secLabel}>{label}</div>{action}
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:8}}>{children}</div>
    </div>
  );
}
function Modal({children,onClose}) {
  return (
    <div style={s.overlay} onClick={onClose}>
      <div style={s.modal} onClick={e=>e.stopPropagation()}>{children}</div>
    </div>
  );
}
function MBtns({onCancel,onOk,okColor,okLabel}) {
  return (
    <div style={{display:"flex",gap:10,marginTop:4}}>
      <button onClick={onCancel} style={s.cancelBtn}>取消</button>
      <button onClick={onOk} style={{...s.okBtn,background:okColor}}>{okLabel}</button>
    </div>
  );
}
const today = () => new Date().toLocaleDateString("zh-TW",{year:"numeric",month:"2-digit",day:"2-digit"}).replace(/\//g,"-");

// ── CSS ─────────────────────────────────────────────────
const css = `
  * { box-sizing:border-box; }
  input::placeholder { color:${P.textMut}; }
  select option { background:${P.card}; color:${P.text}; }
  input[type=range] { -webkit-appearance:none; height:5px; border-radius:99px; background:${P.border}; }
  input[type=range]::-webkit-slider-thumb {
    -webkit-appearance:none; width:18px; height:18px;
    border-radius:50%; background:currentColor; cursor:pointer;
    box-shadow:0 1px 4px rgba(0,0,0,.15);
  }
  button:active { opacity:.85; transform:scale(.98); }
`;

// ── 樣式（淺色暖調） ────────────────────────────────────
const s = {
  root: { fontFamily:"'Noto Sans TC','PingFang TC','Microsoft JhengHei',sans-serif", background:P.bg, minHeight:"100vh", display:"flex", justifyContent:"center" },
  page: { width:"100%", maxWidth:480, padding:"52px 20px 40px", display:"flex", flexDirection:"column", gap:22 },

  topBar:     { display:"flex", alignItems:"center", justifyContent:"space-between" },
  backBtn:    { background:"transparent", border:"none", color:P.textSub, fontSize:14, cursor:"pointer", padding:"6px 0" },
  solidBtn:   { border:"none", borderRadius:10, fontWeight:700, fontSize:13, padding:"8px 14px", cursor:"pointer" },
  outlineBtn: { background:"transparent", borderRadius:8, border:"1px solid", fontSize:12, fontWeight:700, padding:"5px 12px", cursor:"pointer" },

  greeting: { fontSize:30, fontWeight:800, color:P.text, letterSpacing:"-0.5px" },
  dateStr:  { fontSize:13, color:P.textSub, marginTop:4 },

  inputRow:    { display:"flex", gap:8, alignItems:"center", background:P.card, borderRadius:18, padding:"5px 5px 5px 18px", boxShadow:`0 2px 12px rgba(200,140,110,.12), 0 0 0 1px ${P.border}` },
  mainInput:   { flex:1, background:"transparent", border:"none", outline:"none", color:P.text, fontSize:16, padding:"10px 0", minWidth:0 },
  selectWrap:  { position:"relative", display:"flex", alignItems:"center", flexShrink:0 },
  catSelect:   { appearance:"none", WebkitAppearance:"none", border:"none", borderRadius:10, fontSize:13, fontWeight:700, padding:"8px 28px 8px 12px", cursor:"pointer", outline:"none", fontFamily:"inherit", transition:"background .2s,color .2s" },
  selectArrow: { position:"absolute", right:10, pointerEvents:"none", fontSize:11 },
  recordBtn:   { background:P.apricot, border:"none", borderRadius:12, color:P.text, fontWeight:800, fontSize:15, padding:"10px 20px", cursor:"pointer", flexShrink:0, boxShadow:`0 2px 8px rgba(255,178,132,.4)` },
  flashBox:    { height:26, display:"flex", alignItems:"center", fontSize:13, fontWeight:600, transition:"opacity .3s,transform .3s", marginTop:-10 },

  navCard: { display:"flex", alignItems:"center", gap:14, background:P.card, border:"1.5px solid", borderRadius:18, padding:"16px 18px", cursor:"pointer", width:"100%", boxShadow:`0 2px 10px rgba(200,140,110,.08)` },
  navIcon: { width:48, height:48, borderRadius:14, display:"flex", alignItems:"center", justifyContent:"center" },

  bigIcon:   { width:52, height:52, borderRadius:16, display:"flex", alignItems:"center", justifyContent:"center" },
  pageTitle: { fontSize:24, fontWeight:800, color:P.text },
  pageSub:   { fontSize:13, color:P.textSub, marginTop:2 },
  secLabel:  { fontSize:11, color:P.textSub, fontWeight:700, letterSpacing:"1.5px", textTransform:"uppercase" },
  doneLabel: { fontSize:11, color:P.textMut, letterSpacing:"1px", textTransform:"uppercase", margin:"8px 0 4px", paddingLeft:2 },

  noteCard:   { display:"flex", alignItems:"flex-start", gap:10, background:P.card, borderRadius:14, padding:"14px 16px", boxShadow:`0 1px 6px rgba(200,140,110,.08), 0 0 0 1px ${P.border}` },
  noteText:   { color:P.text, fontSize:15, lineHeight:1.4 },
  noteTime:   { color:P.textMut, fontSize:12, marginTop:3 },
  convertBtn: { border:"none", borderRadius:8, fontSize:12, fontWeight:600, padding:"6px 10px", cursor:"pointer", whiteSpace:"nowrap" },
  delBtn:     { background:"transparent", border:"none", color:P.textMut, fontSize:13, cursor:"pointer", padding:"4px 6px", flexShrink:0 },

  todoRow:  { display:"flex", alignItems:"flex-start", gap:12, background:P.card, borderRadius:14, padding:"13px 15px", boxShadow:`0 1px 6px rgba(200,140,110,.08), 0 0 0 1px ${P.border}` },
  circle:   { width:20, height:20, borderRadius:"50%", border:"2px solid", flexShrink:0, marginTop:2, display:"flex", alignItems:"center", justifyContent:"center", transition:"background .2s" },
  taskText: { fontSize:15, color:P.text, lineHeight:1.4 },
  taskDate: { fontSize:12, color:P.textMut, marginTop:3 },

  projCard: { background:P.card, borderRadius:18, padding:"18px", cursor:"pointer", boxShadow:`0 2px 10px rgba(200,140,110,.1), 0 0 0 1px ${P.border}`, display:"flex", flexDirection:"column", gap:12 },
  cardType: { fontSize:11, color:P.textMut, letterSpacing:"1.2px", textTransform:"uppercase", marginBottom:2 },
  cardName: { fontSize:18, fontWeight:700, color:P.text, lineHeight:1.25 },
  thinBar:  { height:5, background:P.blush, borderRadius:99, overflow:"hidden" },
  thinFill: { height:"100%", borderRadius:99, transition:"width .5s" },
  avatar:   { width:26, height:26, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700 },
  more:     { fontSize:12, color:P.textMut },
  cardMeta: { fontSize:12, color:P.textSub },

  projTitle:    { fontSize:28, fontWeight:800, color:P.text, margin:0, lineHeight:1.2 },
  metaRow:      { display:"flex", gap:10 },
  metaCard:     { flex:1, background:P.cardAlt, borderRadius:14, padding:"14px 16px", display:"flex", flexDirection:"column", gap:6, boxShadow:`0 0 0 1px ${P.border}` },
  metaLabel:    { fontSize:11, color:P.textMut, letterSpacing:"1.2px", textTransform:"uppercase" },
  metaVal:      { fontSize:15, color:P.textSub },
  chip:         { background:P.blush, borderRadius:8, padding:"3px 10px", fontSize:13, color:P.text },
  progressCard: { background:P.cardAlt, borderRadius:16, padding:"18px", display:"flex", flexDirection:"column", gap:10, boxShadow:`0 0 0 1px ${P.border}` },
  bar:          { height:6, background:P.blush, borderRadius:99, overflow:"hidden" },
  barFill:      { height:"100%", borderRadius:99, transition:"width .3s" },
  hint:         { fontSize:11, color:P.textMut, textAlign:"center" },
  taskRow:      { display:"flex", alignItems:"flex-start", gap:14, padding:"13px 0", borderBottom:`1px solid ${P.line}`, cursor:"pointer" },
  empty:        { fontSize:14, color:P.textMut, textAlign:"center", padding:"28px 0" },

  overlay:    { position:"fixed", inset:0, background:"rgba(80,40,30,.35)", backdropFilter:"blur(8px)", display:"flex", alignItems:"flex-end", justifyContent:"center", zIndex:200 },
  modal:      { background:P.card, borderRadius:"24px 24px 0 0", padding:"28px 22px 44px", width:"100%", maxWidth:480, display:"flex", flexDirection:"column", gap:14, boxShadow:"0 -4px 32px rgba(180,100,80,.15)", maxHeight:"90vh", overflowY:"auto" },
  modalTitle: { fontSize:17, fontWeight:800, color:P.text },
  convertSub: { fontSize:14, color:P.textSub, marginTop:-6 },
  choiceBtn:  { flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:8, background:P.cardAlt, border:"1.5px solid", borderRadius:18, padding:"18px 12px", cursor:"pointer" },
  choiceLabel:{ fontSize:14, fontWeight:700 },
  choiceDesc: { fontSize:12, color:P.textSub, textAlign:"center", lineHeight:1.4 },
  inp:        { background:P.cardAlt, border:`1px solid ${P.border}`, borderRadius:12, padding:"13px 15px", color:P.text, fontSize:15, outline:"none", width:"100%", fontFamily:"inherit" },
  cancelBtn:  { flex:1, padding:"14px", borderRadius:12, background:P.cardAlt, border:`1px solid ${P.border}`, color:P.textSub, fontSize:15, cursor:"pointer", fontFamily:"inherit" },
  okBtn:      { flex:2, padding:"14px", borderRadius:12, border:"none", color:P.text, fontWeight:800, fontSize:15, cursor:"pointer", fontFamily:"inherit" },
};
