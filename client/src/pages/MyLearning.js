// import { jwtDecode } from 'jwt-decode';
// import React from 'react';
// import { Navigate } from 'react-router-dom';
// import NavBar from '../components/navBar';
// import SideBar from '../components/sideBar';
// import {
//   LayoutDashboard,
//   Notebook,
//   BookOpen,
//   Dumbbell,
//   Eye,
//   ClipboardCheck,
//   CheckCircle2,
//   Lock,
//   ChevronRight,
//   ChevronDown,
//   Play,
//   FileText,
//   Brain,
//   Pencil,
//   Ruler,
//   Search,
// } from 'lucide-react';

// // ─── STATIC DATA ─────────────────────────────────────────────────────────────

// const CERTS = [
//   { id: 'btc', label: 'BTC' },
//   { id: 'ufc', label: 'UFC' },
// ];

// const MODULES = {
//   btc: [
//     { id: 'bpd_hc', label: 'BPD & HC',                         done: 2, total: 30 },
//     { id: 'ac',     label: 'AC',                                done: 0, total: 30 },
//     { id: 'fl',     label: 'FL',                                done: 0, total: 30 },
//     { id: 'step6',  label: 'Presentation, Fetus, Cardiac',      done: 0, total: 0,  locked: true },
//   ],
//   ufc: [
//     { id: 'usp',    label: 'Principles of Ultrasound',          done: 0, total: 2 },
//     { id: 'probe',  label: 'Probe Movements',                   done: 0, total: 0,  locked: true },
//   ],
// };

// const TYPE_FILTERS = [
//   { id: 'all',        label: 'All' },
//   { id: 'resource',   label: 'Learning Resource' },
//   { id: 'practice',   label: 'Practice' },
//   { id: 'interpret',  label: 'Image Interpretation' },
//   { id: 'test',       label: 'Test' },
// ];

// const RESOURCES = {
//   bpd_hc: [
//     // Learning Resources
//     { id: 'r1',  name: 'Transthalamic Plane',                    type: 'resource',  topic: 'Fetal Head',          done: false },
//     { id: 'r2',  name: 'Bi-Parietal Diameter',                   type: 'resource',  topic: 'Fetal Head',          done: false },
//     { id: 'r3',  name: 'Head Circumference',                     type: 'resource',  topic: 'Fetal Head',          done: false },
//     { id: 'r4',  name: 'Significance',                           type: 'resource',  topic: 'Fetal Head',          done: false },
//     { id: 'r5',  name: 'Anatomical Landmarks and Significance',  type: 'resource',  topic: 'Anatomical Landmarks',done: true  },
//     { id: 'r6',  name: 'Mind Sparks - Anatomical Landmarks',     type: 'resource',  topic: 'Anatomical Landmarks',done: false },
//     { id: 'r7',  name: 'How To Image The Plane',                 type: 'resource',  topic: 'Imaging the Plane',   done: true  },
//     { id: 'r9',  name: 'How To Acquire The Transthalamic Plane', type: 'resource',  topic: 'Imaging the Plane',   done: false },
//     { id: 'r10', name: 'Mind Sparks - Picture Pick',             type: 'resource',  topic: 'Imaging the Plane',   done: false },
//     { id: 'r11', name: 'How To Measure BPD',                     type: 'resource',  topic: 'Measurements',        done: false },
//     { id: 'r12', name: 'How To Measure HC',                      type: 'resource',  topic: 'Measurements',        done: false },
//     { id: 'r13', name: 'Image Diagnosis',                        type: 'resource',  topic: 'Image Diagnosis',     done: false },
//     { id: 'r14', name: 'Percentile Chart & Significance',        type: 'resource',  topic: 'Image Diagnosis',     done: false },
//     { id: 'r15', name: 'BPD Chart',                              type: 'resource',  topic: 'Image Diagnosis',     done: false },
//     { id: 'r16', name: 'HC Chart',                               type: 'resource',  topic: 'Image Diagnosis',     done: false },
//     { id: 'r17', name: 'Mind Sparks - Chart Interpretation',     type: 'resource',  topic: 'Image Diagnosis',     done: false },
//     { id: 'r18', name: 'Picture Pick',                           type: 'resource',  topic: 'OB Boosters',         done: false },
//     { id: 'r19', name: 'True / False',                           type: 'resource',  topic: 'OB Boosters',         done: false },
//     { id: 'r20', name: 'Wordsearch',                             type: 'resource',  topic: 'OB Boosters',         done: false },
//     // Practice
//     { id: 'p1',  name: 'Practice 1',                             type: 'practice',  topic: '',                    done: false },
//     { id: 'p2',  name: 'Practice 2',                             type: 'practice',  topic: '',                    done: false },
//     { id: 'p3',  name: 'Practice 3',                             type: 'practice',  topic: '',                    done: false },
//     { id: 'p4',  name: 'Practice 4',                             type: 'practice',  topic: '',                    done: false },
//     // Image Interpretation
//     { id: 'i1',  name: 'Find the Image',                         type: 'interpret', topic: '',                    done: false },
//     { id: 'i2',  name: 'Annotation 1',                           type: 'interpret', topic: '',                    done: false },
//     { id: 'i3',  name: 'Annotation 2',                           type: 'interpret', topic: '',                    done: false },
//     { id: 'i4',  name: 'Measurement',                            type: 'interpret', topic: '',                    done: false },
//     // Test
//     { id: 't1',  name: 'Test 1',                                 type: 'test',      topic: '',                    done: false },
//     { id: 't2',  name: 'Test 2',                                 type: 'test',      topic: '',                    done: false },
//   ],
//   ac: [
//     { id: 'ac_r1',  name: 'Transabdominal plane',                              type: 'resource',  topic: 'Fetal abdomen',       done: false },
//     { id: 'ac_r2',  name: 'Abdominal circumference',                           type: 'resource',  topic: 'Fetal abdomen',       done: false },
//     { id: 'ac_r3',  name: 'Significance',                                      type: 'resource',  topic: 'Fetal abdomen',       done: false },
//     { id: 'ac_r4',  name: 'Anatomical landmarks of the transabdominal plane',  type: 'resource',  topic: 'Anatomical landmarks',done: false },
//     { id: 'ac_r5',  name: 'Geometric shapes of key landmarks',                 type: 'resource',  topic: 'Anatomical landmarks',done: false },
//     { id: 'ac_r6',  name: 'Mind Sparks - Anatomical Landmarks',                type: 'resource',  topic: 'Anatomical landmarks',done: false },
//     { id: 'ac_r7',  name: 'How to acquire the transabdominal plane',           type: 'resource',  topic: 'Imaging the plane',   done: false },
//     { id: 'ac_r9',  name: 'Mind Sparks - Picture pick',                        type: 'resource',  topic: 'Imaging the plane',   done: false },
//     { id: 'ac_r10', name: 'How to measure AC',                                 type: 'resource',  topic: 'Measurement',         done: false },
//     { id: 'ac_r11', name: 'Mind Sparks - Picture Pick',                        type: 'resource',  topic: 'Measurement',         done: false },
//     { id: 'ac_r12', name: 'Image Diagnosis',                                   type: 'resource',  topic: 'Image Diagnosis',     done: false },
//     { id: 'ac_r13', name: 'Percentile Charts & Significance',                  type: 'resource',  topic: 'Image Diagnosis',     done: false },
//     { id: 'ac_r14', name: 'AC chart',                                          type: 'resource',  topic: 'Image Diagnosis',     done: false },
//     { id: 'ac_r15', name: 'Mind Sparks - Chart Interpretation',               type: 'resource',  topic: 'Image Diagnosis',     done: false },
//     { id: 'ac_r16', name: 'Crossword puzzle',                                  type: 'resource',  topic: 'OB Boosters',         done: false },
//     { id: 'ac_r17', name: 'True/False',                                        type: 'resource',  topic: 'OB Boosters',         done: false },
//     { id: 'ac_r18', name: 'Picture Pick',                                      type: 'resource',  topic: 'OB Boosters',         done: false },
//     { id: 'ac_r19', name: 'Plane Acquisition Challenges',                      type: 'resource',  topic: 'Plane Acquisition',   done: false },
//     { id: 'ac_r20', name: 'Common Measurement Errors',                         type: 'resource',  topic: 'Plane Acquisition',   done: false },
//     { id: 'ac_p1',  name: 'Practice 1',  type: 'practice',  topic: '', done: false },
//     { id: 'ac_p2',  name: 'Practice 2',  type: 'practice',  topic: '', done: false },
//     { id: 'ac_p3',  name: 'Practice 3',  type: 'practice',  topic: '', done: false },
//     { id: 'ac_p4',  name: 'Practice 4',  type: 'practice',  topic: '', done: false },
//     { id: 'ac_i1',  name: 'Find the Image',  type: 'interpret', topic: '', done: false },
//     { id: 'ac_i2',  name: 'Annotation 1',    type: 'interpret', topic: '', done: false },
//     { id: 'ac_i3',  name: 'Annotation 2',    type: 'interpret', topic: '', done: false },
//     { id: 'ac_i4',  name: 'Measurement',     type: 'interpret', topic: '', done: false },
//     { id: 'ac_t1',  name: 'Test 1', type: 'test', topic: '', done: false },
//     { id: 'ac_t2',  name: 'Test 2', type: 'test', topic: '', done: false },
//   ],
//   fl: [
//     { id: 'fl_r1',  name: 'Femur',                                               type: 'resource',  topic: 'Fetal Femur',         done: false },
//     { id: 'fl_r2',  name: 'Femur diaphysis',                                     type: 'resource',  topic: 'Fetal Femur',         done: false },
//     { id: 'fl_r3',  name: 'Significance',                                        type: 'resource',  topic: 'Fetal Femur',         done: false },
//     { id: 'fl_r4',  name: 'Anatomical landmarks of the femur diaphysis plane',   type: 'resource',  topic: 'Anatomical landmarks',done: false },
//     { id: 'fl_r5',  name: 'Geometric shapes of key landmarks',                   type: 'resource',  topic: 'Anatomical landmarks',done: false },
//     { id: 'fl_r6',  name: 'Mind Sparks - Anatomical Landmarks',                  type: 'resource',  topic: 'Anatomical landmarks',done: false },
//     { id: 'fl_r7',  name: 'How to acquire the femur diaphysis plane',            type: 'resource',  topic: 'Imaging the plane',   done: false },
//     { id: 'fl_r9',  name: 'Mind Sparks - Picture pick',                          type: 'resource',  topic: 'Imaging the plane',   done: false },
//     { id: 'fl_r10', name: 'How to measure FL',                                   type: 'resource',  topic: 'Measurement',         done: false },
//     { id: 'fl_r11', name: 'MindSparks - Picture Pick',                           type: 'resource',  topic: 'Measurement',         done: false },
//     { id: 'fl_r12', name: 'Plane Acquisition Challenges',                        type: 'resource',  topic: 'Plane Acquisition',   done: false },
//     { id: 'fl_r13', name: 'Common Measurement Errors',                           type: 'resource',  topic: 'Plane Acquisition',   done: false },
//     { id: 'fl_r14', name: 'Image Diagnosis',                                     type: 'resource',  topic: 'Image Diagnosis',     done: false },
//     { id: 'fl_r15', name: 'Percentile Charts & Significance',                    type: 'resource',  topic: 'Image Diagnosis',     done: false },
//     { id: 'fl_r16', name: 'AC chart',                                            type: 'resource',  topic: 'Image Diagnosis',     done: false },
//     { id: 'fl_r17', name: 'Mind Sparks - Chart Interpretation',                 type: 'resource',  topic: 'Image Diagnosis',     done: false },
//     { id: 'fl_r18', name: 'Crossword puzzle', type: 'resource', topic: 'OB Boosters', done: false },
//     { id: 'fl_r19', name: 'True/False',        type: 'resource', topic: 'OB Boosters', done: false },
//     { id: 'fl_r20', name: 'Picture Pick',      type: 'resource', topic: 'OB Boosters', done: false },
//     { id: 'fl_p1',  name: 'Practice 1',  type: 'practice',  topic: '', done: false },
//     { id: 'fl_p2',  name: 'Practice 2',  type: 'practice',  topic: '', done: false },
//     { id: 'fl_p3',  name: 'Practice 3',  type: 'practice',  topic: '', done: false },
//     { id: 'fl_p4',  name: 'Practice 4',  type: 'practice',  topic: '', done: false },
//     { id: 'fl_i1',  name: 'Find the Image',  type: 'interpret', topic: '', done: false },
//     { id: 'fl_i2',  name: 'Annotation 1',    type: 'interpret', topic: '', done: false },
//     { id: 'fl_i3',  name: 'Annotation 2',    type: 'interpret', topic: '', done: false },
//     { id: 'fl_i4',  name: 'Measurement',     type: 'interpret', topic: '', done: false },
//     { id: 'fl_t1',  name: 'Test 1', type: 'test', topic: '', done: false },
//     { id: 'fl_t2',  name: 'Test 2', type: 'test', topic: '', done: false },
//   ],
//   usp: [
//     { id: 'usp_r1', name: 'Ultrasound Wave Physics', type: 'resource', topic: '', done: false },
//     { id: 'usp_t1', name: 'Test 1',                  type: 'test',     topic: '', done: false },
//   ],
// };

// // ─── HELPERS ─────────────────────────────────────────────────────────────────

// const TYPE_META = {
//   resource:  { label: 'Learning Resource',     icon: BookOpen,       color: 'text-blue-500',   bg: 'bg-blue-50',   border: 'border-blue-200'   },
//   practice:  { label: 'Practice',              icon: Dumbbell,       color: 'text-green-600',  bg: 'bg-green-50',  border: 'border-green-200'  },
//   interpret: { label: 'Image Interpretation',  icon: Eye,            color: 'text-purple-500', bg: 'bg-purple-50', border: 'border-purple-200' },
//   test:      { label: 'Test',                  icon: ClipboardCheck, color: 'text-orange-500', bg: 'bg-orange-50', border: 'border-orange-200' },
// };

// const TOPIC_ICONS = {
//   'Fetal Head':          Brain,
//   'Anatomical Landmarks': Search,
//   'Anatomical landmarks': Search,
//   'Imaging the Plane':   Eye,
//   'Imaging the plane':   Eye,
//   'Measurements':        Ruler,
//   'Measurement':         Ruler,
//   'Image Diagnosis':     FileText,
//   'OB Boosters':         Play,
//   'Fetal abdomen':       Brain,
//   'Plane Acquisition':   FileText,
//   'Fetal Femur':         Brain,
// };

// function ResourceIcon({ type }) {
//   const meta = TYPE_META[type];
//   const Icon = meta.icon;
//   return (
//     <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${meta.bg} ${meta.border} border`}>
//       <Icon size={16} className={meta.color} />
//     </div>
//   );
// }

// function ResourceTypeBadge({ type }) {
//   const meta = TYPE_META[type];
//   return (
//     <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${meta.bg} ${meta.color} border ${meta.border}`}>
//       {meta.label}
//     </span>
//   );
// }

// // ─── MAIN COMPONENT ──────────────────────────────────────────────────────────

// function ResourceRow({ r }) {
//   return (
//     <div
//       className={`flex items-center gap-3 p-3 rounded-xl border bg-white cursor-pointer
//         transition-all hover:shadow-sm group
//         ${r.done ? 'border-[#8DC63F]/40 bg-[#8DC63F]/[0.02]' : 'border-gray-200 hover:border-[#8DC63F]/50'}`}
//     >
//       <ResourceIcon type={r.type} />

//       <div className="flex-1 min-w-0">
//         <p className={`text-sm font-medium truncate
//           ${r.done ? 'line-through text-gray-400' : 'text-gray-700 group-hover:text-[#8DC63F]'}`}>
//           {r.name}
//         </p>
//       </div>

//       <ResourceTypeBadge type={r.type} />

//       {r.done ? (
//         <div className="flex items-center gap-1 text-[#8DC63F] flex-shrink-0">
//           <CheckCircle2 size={16} className="fill-[#8DC63F] text-white" />
//           <span className="text-[11px] font-semibold">Done</span>
//         </div>
//       ) : (
//         <ChevronRight size={16} className="text-gray-300 group-hover:text-[#8DC63F] transition-colors flex-shrink-0" />
//       )}
//     </div>
//   );
// }

// function MyLearning() {
//   const [buttonOpen, setButtonOpen] = React.useState(true);
//   const handleButtonOpen = () => setButtonOpen(!buttonOpen);

//   const [activeCert,   setActiveCert]   = React.useState('btc');
//   const [activeModule, setActiveModule] = React.useState('bpd_hc');
//   const [activeFilter, setActiveFilter] = React.useState('all');
//   const [search,       setSearch]       = React.useState('');
//   const [openTopics,   setOpenTopics]   = React.useState({});

//   const toggleTopic = (key) =>
//     setOpenTopics(prev => ({ ...prev, [key]: !prev[key] }));

//   let token = localStorage.getItem("user_token");
//   const decoded = jwtDecode(token);
//   if (!decoded.role) return <Navigate to="/" replace />;

//   const modules   = MODULES[activeCert] || [];
//   const allRes    = RESOURCES[activeModule] || [];

//   const filtered = allRes.filter(r => {
//     const matchType   = activeFilter === 'all' || r.type === activeFilter;
//     const matchSearch = r.name.toLowerCase().includes(search.toLowerCase());
//     return matchType && matchSearch;
//   });

//   const activeModMeta = modules.find(m => m.id === activeModule);
//   const doneCount     = allRes.filter(r => r.done).length;
//   const totalCount    = allRes.length;
//   const pct           = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;

//   // Group: LR items → keyed by topic; Practice/Interpret/Test → keyed by their type string
//   const grouped = filtered.reduce((acc, r) => {
//     const key = r.type === 'resource'
//       ? (r.topic || 'Learning Resource')   // LR always bucketed by topic
//       : r.type;                             // others bucketed by type
//     if (!acc[key]) acc[key] = [];
//     acc[key].push(r);
//     return acc;
//   }, {});

//   const handleCertChange = (certId) => {
//     setActiveCert(certId);
//     const firstUnlocked = (MODULES[certId] || []).find(m => !m.locked);
//     setActiveModule(firstUnlocked?.id || MODULES[certId]?.[0]?.id || '');
//     setActiveFilter('all');
//     setSearch('');
//     setOpenTopics({});
//   };

//   const handleModuleChange = (mod) => {
//     if (mod.locked) return;
//     setActiveModule(mod.id);
//     setActiveFilter('all');
//     setSearch('');
//     setOpenTopics({});
//   };

//   return (
//     <div className="flex flex-col min-h-screen bg-gray-50">

//       {/* ── Navbar ── */}
//       <div className="fixed top-0 left-0 w-full z-10 h-12 shadow bg-white">
//         <NavBar />
//       </div>

//       <div className="flex flex-grow pt-12">

//         {/* ── Sidebar ── */}
//         <div>
//           <SideBar handleButtonOpen={handleButtonOpen} buttonOpen={buttonOpen} />
//         </div>

//         {/* ── Main content ── */}
//         <div className={`${buttonOpen ? 'ms-[221px]' : 'ms-[55.5px]'} flex-grow`}>

//           {/* Breadcrumb */}
//           <div className="text-gray-500 bg-white px-3 py-2 flex items-center gap-2 border-b text-sm">
//             <LayoutDashboard size={15} />
//             Dashboard /
//             <Notebook size={15} />
//             <span className="text-gray-500 font-medium">My Learning</span>
//           </div>

//           <div className="p-5">

//             {/* ── Cert tabs ── */}
//             <div className="flex items-center gap-3 mb-5">
//               {CERTS.map(cert => (
//                 <button
//                   key={cert.id}
//                   onClick={() => handleCertChange(cert.id)}
//                   className={`px-5 py-1.5 rounded-2xl border text-sm font-medium cursor-pointer transition-colors
//                     ${activeCert === cert.id
//                       ? 'bg-[#8DC63F] text-white border-[#8DC63F]'
//                       : 'border-[#8DC63F] text-[#8DC63F] hover:bg-[#8DC63F] hover:text-white'
//                     }`}
//                 >
//                   {cert.label}
//                 </button>
//               ))}
//             </div>

//             {/* ── 3-col grid ── */}
//             <div className="grid grid-cols-3 gap-5">

//               {/* ── Col 1 · Module list ── */}
//               <div className="col-span-1 border rounded-xl bg-white p-4">
//                 <p className="text-sm font-semibold text-gray-700 mb-3">Modules</p>

//                 <div className="flex flex-col gap-2">
//                   {modules.map(mod => {
//                     const isActive = activeModule === mod.id;
//                     const modPct   = mod.total ? Math.round((mod.done / mod.total) * 100) : 0;

//                     return (
//                       <button
//                         key={mod.id}
//                         onClick={() => handleModuleChange(mod)}
//                         disabled={mod.locked}
//                         className={`w-full text-left p-3 rounded-lg border transition-all
//                           ${mod.locked
//                             ? 'opacity-40 cursor-not-allowed bg-gray-50 border-gray-200'
//                             : isActive
//                               ? 'border-[#8DC63F] bg-[#8DC63F]/5 cursor-pointer'
//                               : 'border-gray-200 hover:border-[#8DC63F] hover:bg-[#8DC63F]/5 cursor-pointer'
//                           }`}
//                       >
//                         <div className="flex justify-between items-center mb-1.5">
//                           <span className={`text-sm font-medium ${isActive ? 'text-[#8DC63F]' : 'text-gray-700'}`}>
//                             {mod.label}
//                           </span>
//                           {mod.locked
//                             ? <Lock size={13} className="text-gray-400" />
//                             : <span className={`text-xs ${isActive ? 'text-[#8DC63F] font-semibold' : 'text-gray-400'}`}>
//                                 {mod.done}/{mod.total}
//                               </span>
//                           }
//                         </div>

//                         {/* Progress bar */}
//                         {!mod.locked && (
//                           <div className="w-full bg-gray-100 rounded-full h-1.5">
//                             <div
//                               className="h-1.5 rounded-full bg-[#8DC63F] transition-all duration-500"
//                               style={{ width: `${modPct}%` }}
//                             />
//                           </div>
//                         )}
//                         {mod.locked && (
//                           <p className="text-[10px] text-gray-400 mt-0.5">Coming soon</p>
//                         )}
//                       </button>
//                     );
//                   })}
//                 </div>

//                 {/* Module progress summary */}
//                 {activeModMeta && !activeModMeta.locked && (
//                   <div className="mt-4 pt-4 border-t">
//                     <div className="flex justify-between items-center mb-1.5">
//                       <span className="text-xs text-gray-500">{activeModMeta.label}</span>
//                       <span className="text-xs font-semibold text-[#8DC63F]">{pct}%</span>
//                     </div>
//                     <div className="w-full bg-gray-100 rounded-full h-2">
//                       <div
//                         className="h-2 rounded-full bg-[#8DC63F] transition-all duration-500"
//                         style={{ width: `${pct}%` }}
//                       />
//                     </div>
//                     <p className="text-[11px] text-gray-400 mt-1.5">{doneCount} of {totalCount} resources completed</p>
//                   </div>
//                 )}
//               </div>

//               {/* ── Col 2-3 · Resource list ── */}
//               <div className="col-span-2">

//                 {/* Filter row + search */}
//                 <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
//                   <div className="flex items-center gap-2 flex-wrap">
//                     {TYPE_FILTERS.map(f => (
//                       <button
//                         key={f.id}
//                         onClick={() => setActiveFilter(f.id)}
//                         className={`px-3 py-1.5 rounded-2xl border text-xs font-medium cursor-pointer transition-colors
//                           ${activeFilter === f.id
//                             ? 'bg-[#8DC63F] text-white border-[#8DC63F]'
//                             : 'border-[#8DC63F] text-[#8DC63F] hover:bg-[#8DC63F] hover:text-white'
//                           }`}
//                       >
//                         {f.label}
//                       </button>
//                     ))}
//                   </div>

//                   {/* Search */}
//                   <div className="relative">
//                     <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
//                     <input
//                       type="text"
//                       placeholder="Search resources..."
//                       value={search}
//                       onChange={e => setSearch(e.target.value)}
//                       className="pl-8 pr-3 py-1.5 text-xs border border-gray-200 rounded-lg outline-none focus:border-[#8DC63F] w-48 transition-colors"
//                     />
//                   </div>
//                 </div>

//                 {/* Empty state */}
//                 {filtered.length === 0 && (
//                   <div className="flex flex-col items-center justify-center py-16 text-gray-400 border rounded-xl bg-white">
//                     <BookOpen size={36} className="mb-3 text-gray-300" />
//                     <p className="text-sm font-medium">No resources found</p>
//                     <p className="text-xs mt-1">Try adjusting your filter or search</p>
//                   </div>
//                 )}

//                 {/* ── Grouped resource cards (accordion for LR topics) ── */}
//                 {Object.entries(grouped).map(([topic, items]) => {

//                   // Practice / Image Interpretation / Test → render flat with a type header
//                   const isTypeBucket = items[0]?.type !== 'resource';
//                   if (isTypeBucket) {
//                     const meta = TYPE_META[items[0].type];
//                     const Icon = meta.icon;
//                     return (
//                       <div key={topic} className="mb-5">
//                         <div className="flex items-center gap-2 mb-2">
//                           <Icon size={13} className={meta.color} />
//                           <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
//                             {meta.label}
//                           </span>
//                           <div className="flex-1 h-px bg-gray-100" />
//                           <span className="text-[10px] text-gray-400">{items.length}</span>
//                         </div>
//                         <div className="flex flex-col gap-2">
//                           {items.map(r => <ResourceRow key={r.id} r={r} />)}
//                         </div>
//                       </div>
//                     );
//                   }

//                   // Learning Resources with a topic → accordion
//                   const TopicIcon = TOPIC_ICONS[topic] || BookOpen;
//                   const isOpen    = !!openTopics[topic];
//                   const topicDone = items.filter(r => r.done).length;

//                   return (
//                     <div key={topic} className="mb-3">
//                       {/* Accordion header */}
//                       <button
//                         onClick={() => toggleTopic(topic)}
//                         className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border transition-all cursor-pointer
//                           ${isOpen
//                             ? 'border-[#8DC63F] bg-[#8DC63F]/5'
//                             : 'border-gray-200 bg-white hover:border-[#8DC63F]/50 hover:bg-[#8DC63F]/[0.02]'
//                           }`}
//                       >
//                         {/* Topic icon */}
//                         <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors
//                           ${isOpen ? 'bg-[#8DC63F] text-white' : 'bg-gray-100 text-gray-400'}`}>
//                           <TopicIcon size={15} />
//                         </div>

//                         {/* Label */}
//                         <div className="flex-1 text-left">
//                           <p className={`text-sm font-semibold transition-colors
//                             ${isOpen ? 'text-[#8DC63F]' : 'text-gray-700'}`}>
//                             {topic}
//                           </p>
//                           <p className="text-[11px] text-gray-400 mt-0.5">
//                             {topicDone}/{items.length} completed
//                           </p>
//                         </div>

//                         {/* Mini progress bar */}
//                         <div className="w-20 bg-gray-100 rounded-full h-1.5 flex-shrink-0">
//                           <div
//                             className="h-1.5 rounded-full bg-[#8DC63F] transition-all duration-500"
//                             style={{ width: `${items.length ? Math.round((topicDone / items.length) * 100) : 0}%` }}
//                           />
//                         </div>

//                         {/* Chevron */}
//                         {isOpen
//                           ? <ChevronDown size={16} className="text-[#8DC63F] flex-shrink-0 transition-transform" />
//                           : <ChevronRight size={16} className="text-gray-300 flex-shrink-0 transition-transform" />
//                         }
//                       </button>

//                       {/* Expanded resources */}
//                       {isOpen && (
//                         <div className="mt-2 flex flex-col gap-2 pl-4 border-l-2 border-[#8DC63F]/20 ml-4">
//                           {items.map(r => <ResourceRow key={r.id} r={r} />)}
//                         </div>
//                       )}
//                     </div>
//                   );
//                 })}

//               </div>
//               {/* end col 2-3 */}

//             </div>
//             {/* end grid */}

//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default MyLearning;


// import { jwtDecode } from 'jwt-decode';
// import React from 'react';
// import { Navigate } from 'react-router-dom';
// import NavBar from '../components/navBar';
// import SideBar from '../components/sideBar';
// import {
//   LayoutDashboard,
//   Notebook,
//   BookOpen,
//   Dumbbell,
//   Eye,
//   ClipboardCheck,
//   CheckCircle2,
//   Lock,
//   ChevronRight,
//   ChevronDown,
//   Play,
//   FileText,
//   Brain,
//   Ruler,
//   Search,
//   Zap,
//   Puzzle,
// } from 'lucide-react';
// const CERTS = [
//   { id: 'btc', label: 'BTC' },
//   { id: 'ufc', label: 'UFC' },
// ];
// const MODULES = {
//   btc: [
//     { id: 'bpd_hc', label: 'BPD & HC',                    done: 2, total: 30 },
//     { id: 'ac',     label: 'AC',                           done: 0, total: 30 },
//     { id: 'fl',     label: 'FL',                           done: 0, total: 30 },
//     { id: 'step6',  label: 'Presentation, Fetus, Cardiac', done: 0, total: 0, locked: true },
//   ],
//   ufc: [
//     { id: 'usp',   label: 'Principles of Ultrasound', done: 0, total: 2 },
//     { id: 'probe', label: 'Probe Movements',          done: 0, total: 0, locked: true },
//   ],
// };
// const TYPE_FILTERS = [
//   { id: 'all',        label: 'All' },
//   { id: 'resource',   label: 'Learning Resource' },
//   { id: 'practice',   label: 'Practice' },
//   { id: 'interpret',  label: 'Image Interpretation' },
//   { id: 'test',       label: 'Test' },
// ];
// const RESOURCES = {
//   bpd_hc: [
//     // ── Regular Learning Resources → progress_data ──
//     { id: 'r1',  name: 'Transthalamic Plane',                    type: 'resource', topic: 'Fetal Head',          completionSource: 'progress', done: false },
//     { id: 'r2',  name: 'Bi-Parietal Diameter',                   type: 'resource', topic: 'Fetal Head',          completionSource: 'progress', done: false },
//     { id: 'r3',  name: 'Head Circumference',                     type: 'resource', topic: 'Fetal Head',          completionSource: 'progress', done: false },
//     { id: 'r4',  name: 'Significance',                           type: 'resource', topic: 'Fetal Head',          completionSource: 'progress', done: false },
//     { id: 'r5',  name: 'Anatomical Landmarks and Significance',  type: 'resource', topic: 'Anatomical Landmarks', completionSource: 'progress', done: true  },
//     { id: 'r7',  name: 'How To Image The Plane',                 type: 'resource', topic: 'Imaging the Plane',   completionSource: 'progress', done: true  },
//     { id: 'r9',  name: 'How To Acquire The Transthalamic Plane', type: 'resource', topic: 'Imaging the Plane',   completionSource: 'progress', done: false },
//     { id: 'r11', name: 'How To Measure BPD',                     type: 'resource', topic: 'Measurements',        completionSource: 'progress', done: false },
//     { id: 'r12', name: 'How To Measure HC',                      type: 'resource', topic: 'Measurements',        completionSource: 'progress', done: false },
//     { id: 'r13', name: 'Image Diagnosis',                        type: 'resource', topic: 'Image Diagnosis',     completionSource: 'progress', done: false },
//     { id: 'r14', name: 'Percentile Chart & Significance',        type: 'resource', topic: 'Image Diagnosis',     completionSource: 'progress', done: false },
//     { id: 'r15', name: 'BPD Chart',                              type: 'resource', topic: 'Image Diagnosis',     completionSource: 'progress', done: false },
//     { id: 'r16', name: 'HC Chart',                               type: 'resource', topic: 'Image Diagnosis',     completionSource: 'progress', done: false },
//     // ── Mind Sparks → activity_submissions ──
//     { id: 'r6',  name: 'Mind Sparks - Anatomical Landmarks',     type: 'resource', topic: 'Anatomical Landmarks', completionSource: 'activity', done: false, activityData: { attempts: 0, correct: 0, total: 1 } },
//     { id: 'r10', name: 'Mind Sparks - Picture Pick',             type: 'resource', topic: 'Imaging the Plane',   completionSource: 'activity', done: false, activityData: { attempts: 0, correct: 0, total: 1 } },
//     { id: 'r17', name: 'Mind Sparks - Chart Interpretation',     type: 'resource', topic: 'Image Diagnosis',     completionSource: 'activity', done: false, activityData: { attempts: 0, correct: 0, total: 1 } },
//     // ── OB Boosters → activity_submissions ──
//     { id: 'r18', name: 'Picture Pick',  type: 'resource', topic: 'OB Boosters', completionSource: 'activity', done: false, activityData: { attempts: 0, correct: 0, total: 5 } },
//     { id: 'r19', name: 'True / False',  type: 'resource', topic: 'OB Boosters', completionSource: 'activity', done: false, activityData: { attempts: 0, correct: 0, total: 5 } },
//     { id: 'r20', name: 'Wordsearch',    type: 'resource', topic: 'OB Boosters', completionSource: 'activity', done: false, activityData: { attempts: 0, correct: 0, total: 1 } },
//     // ── Practice ──
//     { id: 'p1', name: 'Practice 1', type: 'practice',  topic: '', completionSource: null, done: false },
//     { id: 'p2', name: 'Practice 2', type: 'practice',  topic: '', completionSource: null, done: false },
//     { id: 'p3', name: 'Practice 3', type: 'practice',  topic: '', completionSource: null, done: false },
//     { id: 'p4', name: 'Practice 4', type: 'practice',  topic: '', completionSource: null, done: false },
//     // ── Image Interpretation ──
//     { id: 'i1', name: 'Find the Image', type: 'interpret', topic: '', completionSource: null, done: false },
//     { id: 'i2', name: 'Annotation 1',   type: 'interpret', topic: '', completionSource: null, done: false },
//     { id: 'i3', name: 'Annotation 2',   type: 'interpret', topic: '', completionSource: null, done: false },
//     { id: 'i4', name: 'Measurement',    type: 'interpret', topic: '', completionSource: null, done: false },
//     // ── Test ──
//     { id: 't1', name: 'Test 1', type: 'test', topic: '', completionSource: null, done: false },
//     { id: 't2', name: 'Test 2', type: 'test', topic: '', completionSource: null, done: false },
//   ],
//   ac: [
//     { id: 'ac_r1',  name: 'Transabdominal plane',                             type: 'resource', topic: 'Fetal abdomen',        completionSource: 'progress', done: false },
//     { id: 'ac_r2',  name: 'Abdominal circumference',                          type: 'resource', topic: 'Fetal abdomen',        completionSource: 'progress', done: false },
//     { id: 'ac_r3',  name: 'Significance',                                     type: 'resource', topic: 'Fetal abdomen',        completionSource: 'progress', done: false },
//     { id: 'ac_r4',  name: 'Anatomical landmarks of the transabdominal plane', type: 'resource', topic: 'Anatomical landmarks', completionSource: 'progress', done: false },
//     { id: 'ac_r5',  name: 'Geometric shapes of key landmarks',                type: 'resource', topic: 'Anatomical landmarks', completionSource: 'progress', done: false },
//     { id: 'ac_r7',  name: 'How to acquire the transabdominal plane',          type: 'resource', topic: 'Imaging the plane',    completionSource: 'progress', done: false },
//     { id: 'ac_r10', name: 'How to measure AC',                                type: 'resource', topic: 'Measurement',          completionSource: 'progress', done: false },
//     { id: 'ac_r12', name: 'Image Diagnosis',                                  type: 'resource', topic: 'Image Diagnosis',      completionSource: 'progress', done: false },
//     { id: 'ac_r13', name: 'Percentile Charts & Significance',                 type: 'resource', topic: 'Image Diagnosis',      completionSource: 'progress', done: false },
//     { id: 'ac_r14', name: 'AC chart',                                         type: 'resource', topic: 'Image Diagnosis',      completionSource: 'progress', done: false },
//     // Mind Sparks
//     { id: 'ac_r6',  name: 'Mind Sparks - Anatomical Landmarks',               type: 'resource', topic: 'Anatomical landmarks', completionSource: 'activity', done: false, activityData: { attempts: 0, correct: 0, total: 1 } },
//     { id: 'ac_r9',  name: 'Mind Sparks - Picture pick',                       type: 'resource', topic: 'Imaging the plane',    completionSource: 'activity', done: false, activityData: { attempts: 0, correct: 0, total: 1 } },
//     { id: 'ac_r11', name: 'Mind Sparks - Picture Pick',                       type: 'resource', topic: 'Measurement',          completionSource: 'activity', done: false, activityData: { attempts: 0, correct: 0, total: 1 } },
//     { id: 'ac_r15', name: 'Mind Sparks - Chart Interpretation',               type: 'resource', topic: 'Image Diagnosis',      completionSource: 'activity', done: false, activityData: { attempts: 0, correct: 0, total: 1 } },
//     // OB Boosters
//     { id: 'ac_r16', name: 'Crossword puzzle',             type: 'resource', topic: 'OB Boosters',       completionSource: 'activity', done: false, activityData: { attempts: 0, correct: 0, total: 1 } },
//     { id: 'ac_r17', name: 'True/False',                   type: 'resource', topic: 'OB Boosters',       completionSource: 'activity', done: false, activityData: { attempts: 0, correct: 0, total: 5 } },
//     { id: 'ac_r18', name: 'Picture Pick',                 type: 'resource', topic: 'OB Boosters',       completionSource: 'activity', done: false, activityData: { attempts: 0, correct: 0, total: 5 } },
//     { id: 'ac_r19', name: 'Plane Acquisition Challenges', type: 'resource', topic: 'Plane Acquisition', completionSource: 'progress', done: false },
//     { id: 'ac_r20', name: 'Common Measurement Errors',    type: 'resource', topic: 'Plane Acquisition', completionSource: 'progress', done: false },
//     { id: 'ac_p1',  name: 'Practice 1', type: 'practice',  topic: '', completionSource: null, done: false },
//     { id: 'ac_p2',  name: 'Practice 2', type: 'practice',  topic: '', completionSource: null, done: false },
//     { id: 'ac_p3',  name: 'Practice 3', type: 'practice',  topic: '', completionSource: null, done: false },
//     { id: 'ac_p4',  name: 'Practice 4', type: 'practice',  topic: '', completionSource: null, done: false },
//     { id: 'ac_i1',  name: 'Find the Image', type: 'interpret', topic: '', completionSource: null, done: false },
//     { id: 'ac_i2',  name: 'Annotation 1',   type: 'interpret', topic: '', completionSource: null, done: false },
//     { id: 'ac_i3',  name: 'Annotation 2',   type: 'interpret', topic: '', completionSource: null, done: false },
//     { id: 'ac_i4',  name: 'Measurement',    type: 'interpret', topic: '', completionSource: null, done: false },
//     { id: 'ac_t1',  name: 'Test 1', type: 'test', topic: '', completionSource: null, done: false },
//     { id: 'ac_t2',  name: 'Test 2', type: 'test', topic: '', completionSource: null, done: false },
//   ],
//   fl: [
//     { id: 'fl_r1',  name: 'Femur',                                             type: 'resource', topic: 'Fetal Femur',          completionSource: 'progress', done: false },
//     { id: 'fl_r2',  name: 'Femur diaphysis',                                   type: 'resource', topic: 'Fetal Femur',          completionSource: 'progress', done: false },
//     { id: 'fl_r3',  name: 'Significance',                                      type: 'resource', topic: 'Fetal Femur',          completionSource: 'progress', done: false },
//     { id: 'fl_r4',  name: 'Anatomical landmarks of the femur diaphysis plane', type: 'resource', topic: 'Anatomical landmarks', completionSource: 'progress', done: false },
//     { id: 'fl_r5',  name: 'Geometric shapes of key landmarks',                 type: 'resource', topic: 'Anatomical landmarks', completionSource: 'progress', done: false },
//     { id: 'fl_r7',  name: 'How to acquire the femur diaphysis plane',          type: 'resource', topic: 'Imaging the plane',    completionSource: 'progress', done: false },
//     { id: 'fl_r10', name: 'How to measure FL',                                 type: 'resource', topic: 'Measurement',          completionSource: 'progress', done: false },
//     { id: 'fl_r12', name: 'Plane Acquisition Challenges',                      type: 'resource', topic: 'Plane Acquisition',    completionSource: 'progress', done: false },
//     { id: 'fl_r13', name: 'Common Measurement Errors',                         type: 'resource', topic: 'Plane Acquisition',    completionSource: 'progress', done: false },
//     { id: 'fl_r14', name: 'Image Diagnosis',                                   type: 'resource', topic: 'Image Diagnosis',      completionSource: 'progress', done: false },
//     { id: 'fl_r15', name: 'Percentile Charts & Significance',                  type: 'resource', topic: 'Image Diagnosis',      completionSource: 'progress', done: false },
//     { id: 'fl_r16', name: 'AC chart',                                          type: 'resource', topic: 'Image Diagnosis',      completionSource: 'progress', done: false },
//     // Mind Sparks
//     { id: 'fl_r6',  name: 'Mind Sparks - Anatomical Landmarks',  type: 'resource', topic: 'Anatomical landmarks', completionSource: 'activity', done: false, activityData: { attempts: 0, correct: 0, total: 1 } },
//     { id: 'fl_r9',  name: 'Mind Sparks - Picture pick',          type: 'resource', topic: 'Imaging the plane',    completionSource: 'activity', done: false, activityData: { attempts: 0, correct: 0, total: 1 } },
//     { id: 'fl_r11', name: 'MindSparks - Picture Pick',           type: 'resource', topic: 'Measurement',          completionSource: 'activity', done: false, activityData: { attempts: 0, correct: 0, total: 1 } },
//     { id: 'fl_r17', name: 'Mind Sparks - Chart Interpretation',  type: 'resource', topic: 'Image Diagnosis',      completionSource: 'activity', done: false, activityData: { attempts: 0, correct: 0, total: 1 } },
//     // OB Boosters
//     { id: 'fl_r18', name: 'Crossword puzzle', type: 'resource', topic: 'OB Boosters', completionSource: 'activity', done: false, activityData: { attempts: 0, correct: 0, total: 1 } },
//     { id: 'fl_r19', name: 'True/False',        type: 'resource', topic: 'OB Boosters', completionSource: 'activity', done: false, activityData: { attempts: 0, correct: 0, total: 5 } },
//     { id: 'fl_r20', name: 'Picture Pick',      type: 'resource', topic: 'OB Boosters', completionSource: 'activity', done: false, activityData: { attempts: 0, correct: 0, total: 5 } },
//     { id: 'fl_p1',  name: 'Practice 1', type: 'practice',  topic: '', completionSource: null, done: false },
//     { id: 'fl_p2',  name: 'Practice 2', type: 'practice',  topic: '', completionSource: null, done: false },
//     { id: 'fl_p3',  name: 'Practice 3', type: 'practice',  topic: '', completionSource: null, done: false },
//     { id: 'fl_p4',  name: 'Practice 4', type: 'practice',  topic: '', completionSource: null, done: false },
//     { id: 'fl_i1',  name: 'Find the Image', type: 'interpret', topic: '', completionSource: null, done: false },
//     { id: 'fl_i2',  name: 'Annotation 1',   type: 'interpret', topic: '', completionSource: null, done: false },
//     { id: 'fl_i3',  name: 'Annotation 2',   type: 'interpret', topic: '', completionSource: null, done: false },
//     { id: 'fl_i4',  name: 'Measurement',    type: 'interpret', topic: '', completionSource: null, done: false },
//     { id: 'fl_t1',  name: 'Test 1', type: 'test', topic: '', completionSource: null, done: false },
//     { id: 'fl_t2',  name: 'Test 2', type: 'test', topic: '', completionSource: null, done: false },
//   ],
//   usp: [
//     { id: 'usp_r1', name: 'Ultrasound Wave Physics', type: 'resource', topic: '', completionSource: 'progress', done: false },
//     { id: 'usp_t1', name: 'Test 1',                  type: 'test',     topic: '', completionSource: null,       done: false },
//   ],
// };
// const TYPE_META = {
//   resource:  { label: 'Learning Resource',    icon: BookOpen,       color: 'text-blue-500',   bg: 'bg-blue-50',   border: 'border-blue-200'   },
//   practice:  { label: 'Practice',             icon: Dumbbell,       color: 'text-green-600',  bg: 'bg-green-50',  border: 'border-green-200'  },
//   interpret: { label: 'Image Interpretation', icon: Eye,            color: 'text-purple-500', bg: 'bg-purple-50', border: 'border-purple-200' },
//   test:      { label: 'Test',                 icon: ClipboardCheck, color: 'text-orange-500', bg: 'bg-orange-50', border: 'border-orange-200' },
// };
// const TOPIC_ICONS = {
//   'Fetal Head':           Brain,
//   'Anatomical Landmarks': Search,
//   'Anatomical landmarks': Search,
//   'Imaging the Plane':    Eye,
//   'Imaging the plane':    Eye,
//   'Measurements':         Ruler,
//   'Measurement':          Ruler,
//   'Image Diagnosis':      FileText,
//   'OB Boosters':          Puzzle,
//   'Fetal abdomen':        Brain,
//   'Plane Acquisition':    FileText,
//   'Fetal Femur':          Brain,
// };
// function CompletionStatus({ r }) {
//   // ── progress_data source ──────────────────────────────────────────────────
//   if (r.completionSource === 'progress') {
//     return r.done ? (
//       <div className="flex items-center gap-1 text-[#8DC63F] flex-shrink-0">
//         <CheckCircle2 size={15} className="fill-[#8DC63F] text-white" />
//         <span className="text-[11px] font-semibold">Completed</span>
//       </div>
//     ) : (
//       <span className="text-[10px] text-gray-400 border border-gray-200 rounded-full px-2 py-0.5 flex-shrink-0">
//         Not started
//       </span>
//     );
//   }

//   if (r.completionSource === 'activity') {
//     const { attempts, correct, total } = r.activityData || { attempts: 0, correct: 0, total: 1 };
//     const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
//     const isMindSpark = r.name.toLowerCase().includes('mind spark') || r.name.toLowerCase().includes('mindspark');

//     if (attempts === 0) {
//       return (
//         <div className="flex items-center gap-1.5 flex-shrink-0">
//           {isMindSpark
//             ? <Zap size={13} className="text-yellow-400" />
//             : <Puzzle size={13} className="text-pink-400" />
//           }
//           <span className="text-[10px] text-gray-400 border border-gray-200 rounded-full px-2 py-0.5">
//             Not attempted
//           </span>
//         </div>
//       );
//     }

//     return (
//       <div className="flex items-center gap-2 flex-shrink-0">
//         {/* Score fraction */}
//         <div className="text-right">
//           <p className={`text-[11px] font-semibold leading-none ${pct === 100 ? 'text-[#8DC63F]' : 'text-yellow-500'}`}>
//             {correct}/{total}
//           </p>
//           <p className="text-[9px] text-gray-400 mt-0.5">{attempts} attempt{attempts !== 1 ? 's' : ''}</p>
//         </div>
//         {/* Mini bar */}
//         <div className="w-12 bg-gray-100 rounded-full h-1.5">
//           <div
//             className={`h-1.5 rounded-full transition-all duration-500 ${pct === 100 ? 'bg-[#8DC63F]' : 'bg-yellow-400'}`}
//             style={{ width: `${pct}%` }}
//           />
//         </div>
//         {pct === 100 && <CheckCircle2 size={14} className="fill-[#8DC63F] text-white flex-shrink-0" />}
//       </div>
//     );
//   }

//   // ── null source (Practice / Interpret / Test) ─────────────────────────────
//   return (
//     <ChevronRight size={16} className="text-gray-300 group-hover:text-[#8DC63F] transition-colors flex-shrink-0" />
//   );
// }

// // ─── RESOURCE ICON ────────────────────────────────────────────────────────────

// function ResourceIcon({ r }) {
//   const meta = TYPE_META[r.type];
//   const isMindSpark = r.name.toLowerCase().includes('mind spark') || r.name.toLowerCase().includes('mindspark');
//   const isOBBooster = r.topic === 'OB Boosters';

//   if (isMindSpark) {
//     return (
//       <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 bg-yellow-50 border border-yellow-200">
//         <Zap size={16} className="text-yellow-500" />
//       </div>
//     );
//   }
//   if (isOBBooster) {
//     return (
//       <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 bg-pink-50 border border-pink-200">
//         <Puzzle size={16} className="text-pink-500" />
//       </div>
//     );
//   }

//   const Icon = meta.icon;
//   return (
//     <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${meta.bg} ${meta.border} border`}>
//       <Icon size={16} className={meta.color} />
//     </div>
//   );
// }

// // ─── TYPE BADGE ───────────────────────────────────────────────────────────────

// function ResourceTypeBadge({ r }) {
//   const isMindSpark = r.name.toLowerCase().includes('mind spark') || r.name.toLowerCase().includes('mindspark');
//   const isOBBooster = r.topic === 'OB Boosters';

//   if (isMindSpark) {
//     return (
//       <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 bg-yellow-50 text-yellow-600 border border-yellow-200">
//         Mind Sparks
//       </span>
//     );
//   }
//   if (isOBBooster) {
//     return (
//       <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 bg-pink-50 text-pink-500 border border-pink-200">
//         OB Booster
//       </span>
//     );
//   }

//   const meta = TYPE_META[r.type];
//   return (
//     <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${meta.bg} ${meta.color} border ${meta.border}`}>
//       {meta.label}
//     </span>
//   );
// }

// // ─── RESOURCE ROW ─────────────────────────────────────────────────────────────

// function ResourceRow({ r }) {
//   const isActivityDone = r.completionSource === 'activity' && r.activityData?.attempts > 0;
//   const isProgressDone = r.completionSource === 'progress' && r.done;
//   const isDone = isActivityDone || isProgressDone;

//   return (
//     <div className={`flex items-center gap-3 p-3 rounded-xl border bg-white cursor-pointer
//       transition-all hover:shadow-sm group
//       ${isDone ? 'border-[#8DC63F]/40 bg-[#8DC63F]/[0.02]' : 'border-gray-200 hover:border-[#8DC63F]/50'}`}>

//       <ResourceIcon r={r} />

//       <div className="flex-1 min-w-0">
//         <p className={`text-sm font-medium truncate
//           ${isProgressDone ? 'line-through text-gray-400' : 'text-gray-700 group-hover:text-[#8DC63F]'}`}>
//           {r.name}
//         </p>
//       </div>

//       <ResourceTypeBadge r={r} />

//       <CompletionStatus r={r} />
//     </div>
//   );
// }

// // ─── MAIN COMPONENT ──────────────────────────────────────────────────────────

// function MyLearning() {
//   const [buttonOpen, setButtonOpen] = React.useState(true);
//   const handleButtonOpen = () => setButtonOpen(!buttonOpen);

//   const [activeCert,   setActiveCert]   = React.useState('btc');
//   const [activeModule, setActiveModule] = React.useState('bpd_hc');
//   const [activeFilter, setActiveFilter] = React.useState('all');
//   const [search,       setSearch]       = React.useState('');
//   const [openTopics,   setOpenTopics]   = React.useState({});

//   const toggleTopic = (key) =>
//     setOpenTopics(prev => ({ ...prev, [key]: !prev[key] }));

//   let token = localStorage.getItem("user_token");
//   const decoded = jwtDecode(token);
//   if (!decoded.role) return <Navigate to="/" replace />;

//   const modules = MODULES[activeCert] || [];
//   const allRes  = RESOURCES[activeModule] || [];

//   const filtered = allRes.filter(r => {
//     const matchType   = activeFilter === 'all' || r.type === activeFilter;
//     const matchSearch = r.name.toLowerCase().includes(search.toLowerCase());
//     return matchType && matchSearch;
//   });

//   const activeModMeta = modules.find(m => m.id === activeModule);
//   const doneCount     = allRes.filter(r => r.done || (r.activityData?.attempts > 0)).length;
//   const totalCount    = allRes.length;
//   const pct           = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;

//   // Group: LR by topic, others by type key
//   const grouped = filtered.reduce((acc, r) => {
//     const key = r.type === 'resource'
//       ? (r.topic || 'Learning Resource')
//       : r.type;
//     if (!acc[key]) acc[key] = [];
//     acc[key].push(r);
//     return acc;
//   }, {});

//   const handleCertChange = (certId) => {
//     setActiveCert(certId);
//     const firstUnlocked = (MODULES[certId] || []).find(m => !m.locked);
//     setActiveModule(firstUnlocked?.id || MODULES[certId]?.[0]?.id || '');
//     setActiveFilter('all');
//     setSearch('');
//     setOpenTopics({});
//   };

//   const handleModuleChange = (mod) => {
//     if (mod.locked) return;
//     setActiveModule(mod.id);
//     setActiveFilter('all');
//     setSearch('');
//     setOpenTopics({});
//   };

//   return (
//     <div className="flex flex-col min-h-screen bg-gray-50">

//       <div className="fixed top-0 left-0 w-full z-10 h-12 shadow bg-white">
//         <NavBar />
//       </div>

//       <div className="flex flex-grow pt-12">
//         <div>
//           <SideBar handleButtonOpen={handleButtonOpen} buttonOpen={buttonOpen} />
//         </div>

//         <div className={`${buttonOpen ? 'ms-[221px]' : 'ms-[55.5px]'} flex-grow`}>

//           {/* Breadcrumb */}
//           <div className="text-gray-500 bg-white px-3 py-2 flex items-center gap-2 border-b text-sm">
//             <LayoutDashboard size={15} />
//             Dashboard /
//             <Notebook size={15} />
//             <span className="text-gray-500 font-medium">My Learning</span>
//           </div>

//           <div className="p-5">

//             {/* Cert tabs */}
//             <div className="flex items-center gap-3 mb-5">
//               {CERTS.map(cert => (
//                 <button
//                   key={cert.id}
//                   onClick={() => handleCertChange(cert.id)}
//                   className={`px-5 py-1.5 rounded-2xl border text-sm font-medium cursor-pointer transition-colors
//                     ${activeCert === cert.id
//                       ? 'bg-[#8DC63F] text-white border-[#8DC63F]'
//                       : 'border-[#8DC63F] text-[#8DC63F] hover:bg-[#8DC63F] hover:text-white'
//                     }`}
//                 >
//                   {cert.label}
//                 </button>
//               ))}
//             </div>

//             {/* Legend */}
//             <div className="flex items-center gap-4 mb-4 flex-wrap">
//               <div className="flex items-center gap-1.5 text-xs text-gray-500">
//                 <BookOpen size={12} className="text-blue-500" />
//                 <span>Learning Resource — tracked via <span className="font-medium text-gray-600">progress_data</span></span>
//               </div>
//               <div className="flex items-center gap-1.5 text-xs text-gray-500">
//                 <Zap size={12} className="text-yellow-500" />
//                 <span>Mind Sparks — tracked via <span className="font-medium text-gray-600">activity_submissions</span></span>
//               </div>
//               <div className="flex items-center gap-1.5 text-xs text-gray-500">
//                 <Puzzle size={12} className="text-pink-500" />
//                 <span>OB Boosters — tracked via <span className="font-medium text-gray-600">activity_submissions</span></span>
//               </div>
//             </div>

//             {/* 3-col grid */}
//             <div className="grid grid-cols-3 gap-5">

//               {/* Col 1 · Module list */}
//               <div className="col-span-1 border rounded-xl bg-white p-4">
//                 <p className="text-sm font-semibold text-gray-700 mb-3">Modules</p>

//                 <div className="flex flex-col gap-2">
//                   {modules.map(mod => {
//                     const isActive = activeModule === mod.id;
//                     const modPct   = mod.total ? Math.round((mod.done / mod.total) * 100) : 0;
//                     return (
//                       <button
//                         key={mod.id}
//                         onClick={() => handleModuleChange(mod)}
//                         disabled={mod.locked}
//                         className={`w-full text-left p-3 rounded-lg border transition-all
//                           ${mod.locked
//                             ? 'opacity-40 cursor-not-allowed bg-gray-50 border-gray-200'
//                             : isActive
//                               ? 'border-[#8DC63F] bg-[#8DC63F]/5 cursor-pointer'
//                               : 'border-gray-200 hover:border-[#8DC63F] hover:bg-[#8DC63F]/5 cursor-pointer'
//                           }`}
//                       >
//                         <div className="flex justify-between items-center mb-1.5">
//                           <span className={`text-sm font-medium ${isActive ? 'text-[#8DC63F]' : 'text-gray-700'}`}>
//                             {mod.label}
//                           </span>
//                           {mod.locked
//                             ? <Lock size={13} className="text-gray-400" />
//                             : <span className={`text-xs ${isActive ? 'text-[#8DC63F] font-semibold' : 'text-gray-400'}`}>
//                                 {mod.done}/{mod.total}
//                               </span>
//                           }
//                         </div>
//                         {!mod.locked && (
//                           <div className="w-full bg-gray-100 rounded-full h-1.5">
//                             <div
//                               className="h-1.5 rounded-full bg-[#8DC63F] transition-all duration-500"
//                               style={{ width: `${modPct}%` }}
//                             />
//                           </div>
//                         )}
//                         {mod.locked && (
//                           <p className="text-[10px] text-gray-400 mt-0.5">Coming soon</p>
//                         )}
//                       </button>
//                     );
//                   })}
//                 </div>

//                 {/* Module summary */}
//                 {activeModMeta && !activeModMeta.locked && (
//                   <div className="mt-4 pt-4 border-t">
//                     <div className="flex justify-between items-center mb-1.5">
//                       <span className="text-xs text-gray-500">{activeModMeta.label}</span>
//                       <span className="text-xs font-semibold text-[#8DC63F]">{pct}%</span>
//                     </div>
//                     <div className="w-full bg-gray-100 rounded-full h-2">
//                       <div
//                         className="h-2 rounded-full bg-[#8DC63F] transition-all duration-500"
//                         style={{ width: `${pct}%` }}
//                       />
//                     </div>
//                     <p className="text-[11px] text-gray-400 mt-1.5">{doneCount} of {totalCount} resources completed</p>
//                   </div>
//                 )}
//               </div>

//               {/* Col 2-3 · Resource list */}
//               <div className="col-span-2">

//                 {/* Filter + search */}
//                 <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
//                   <div className="flex items-center gap-2 flex-wrap">
//                     {TYPE_FILTERS.map(f => (
//                       <button
//                         key={f.id}
//                         onClick={() => setActiveFilter(f.id)}
//                         className={`px-3 py-1.5 rounded-2xl border text-xs font-medium cursor-pointer transition-colors
//                           ${activeFilter === f.id
//                             ? 'bg-[#8DC63F] text-white border-[#8DC63F]'
//                             : 'border-[#8DC63F] text-[#8DC63F] hover:bg-[#8DC63F] hover:text-white'
//                           }`}
//                       >
//                         {f.label}
//                       </button>
//                     ))}
//                   </div>
//                   <div className="relative">
//                     <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
//                     <input
//                       type="text"
//                       placeholder="Search resources..."
//                       value={search}
//                       onChange={e => setSearch(e.target.value)}
//                       className="pl-8 pr-3 py-1.5 text-xs border border-gray-200 rounded-lg outline-none focus:border-[#8DC63F] w-48 transition-colors"
//                     />
//                   </div>
//                 </div>

//                 {/* Empty state */}
//                 {filtered.length === 0 && (
//                   <div className="flex flex-col items-center justify-center py-16 text-gray-400 border rounded-xl bg-white">
//                     <BookOpen size={36} className="mb-3 text-gray-300" />
//                     <p className="text-sm font-medium">No resources found</p>
//                     <p className="text-xs mt-1">Try adjusting your filter or search</p>
//                   </div>
//                 )}

//                 {/* Grouped accordion */}
//                 {Object.entries(grouped).map(([topic, items]) => {

//                   // Practice / Interpret / Test → flat
//                   const isTypeBucket = items[0]?.type !== 'resource';
//                   if (isTypeBucket) {
//                     const meta = TYPE_META[items[0].type];
//                     const Icon = meta.icon;
//                     return (
//                       <div key={topic} className="mb-5">
//                         <div className="flex items-center gap-2 mb-2">
//                           <Icon size={13} className={meta.color} />
//                           <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
//                             {meta.label}
//                           </span>
//                           <div className="flex-1 h-px bg-gray-100" />
//                           <span className="text-[10px] text-gray-400">{items.length}</span>
//                         </div>
//                         <div className="flex flex-col gap-2">
//                           {items.map(r => <ResourceRow key={r.id} r={r} />)}
//                         </div>
//                       </div>
//                     );
//                   }

//                   // Learning Resources → accordion by topic
//                   const TopicIcon = TOPIC_ICONS[topic] || BookOpen;
//                   const isOpen    = !!openTopics[topic];
//                   const topicDone = items.filter(r =>
//                     (r.completionSource === 'progress' && r.done) ||
//                     (r.completionSource === 'activity' && r.activityData?.attempts > 0)
//                   ).length;

//                   return (
//                     <div key={topic} className="mb-3">
//                       <button
//                         onClick={() => toggleTopic(topic)}
//                         className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border transition-all cursor-pointer
//                           ${isOpen
//                             ? 'border-[#8DC63F] bg-[#8DC63F]/5'
//                             : 'border-gray-200 bg-white hover:border-[#8DC63F]/50 hover:bg-[#8DC63F]/[0.02]'
//                           }`}
//                       >
//                         <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors
//                           ${isOpen ? 'bg-[#8DC63F] text-white' : 'bg-gray-100 text-gray-400'}`}>
//                           <TopicIcon size={15} />
//                         </div>

//                         <div className="flex-1 text-left">
//                           <p className={`text-sm font-semibold transition-colors
//                             ${isOpen ? 'text-[#8DC63F]' : 'text-gray-700'}`}>
//                             {topic}
//                           </p>
//                           <p className="text-[11px] text-gray-400 mt-0.5">
//                             {topicDone}/{items.length} completed
//                           </p>
//                         </div>

//                         <div className="w-20 bg-gray-100 rounded-full h-1.5 flex-shrink-0">
//                           <div
//                             className="h-1.5 rounded-full bg-[#8DC63F] transition-all duration-500"
//                             style={{ width: `${items.length ? Math.round((topicDone / items.length) * 100) : 0}%` }}
//                           />
//                         </div>

//                         {isOpen
//                           ? <ChevronDown  size={16} className="text-[#8DC63F] flex-shrink-0" />
//                           : <ChevronRight size={16} className="text-gray-300 flex-shrink-0" />
//                         }
//                       </button>

//                       {isOpen && (
//                         <div className="mt-2 flex flex-col gap-2 pl-4 border-l-2 border-[#8DC63F]/20 ml-4">
//                           {items.map(r => <ResourceRow key={r.id} r={r} />)}
//                         </div>
//                       )}
//                     </div>
//                   );
//                 })}

//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default MyLearning;

//above code is workng fine

// import { jwtDecode } from 'jwt-decode';
// import React from 'react';
// import { Navigate } from 'react-router-dom';
// import NavBar from '../components/navBar';
// import SideBar from '../components/sideBar';
// import {
//   LayoutDashboard,
//   Notebook,
//   BookOpen,
//   Dumbbell,
//   Eye,
//   ClipboardCheck,
//   CheckCircle2,
//   Lock,
//   ChevronRight,
//   ChevronDown,
//   FileText,
//   Brain,
//   Ruler,
//   Search,
//   Zap,
//   Puzzle,
//   Loader2,
// } from 'lucide-react';

// // ─── CONSTANTS ────────────────────────────────────────────────────────────────

// const BASE_URL = "http://localhost:4004" || '';

// // certificate_id → cert tab id
// // These are discovered dynamically from the API, but we keep a fallback label map
// const CERT_LABEL_MAP = {
//   '8264bc83-1d80-47ac-aa6b-ca021ffb4ace': 'BTC',
//   '24d9e2c4-42b0-4133-b801-d8cace4600f5': 'UFC',
// };

// const TYPE_FILTERS = [
//   { id: 'all',       label: 'All' },
//   { id: 'resource',  label: 'Learning Resource' },
//   { id: 'practice',  label: 'Practice' },
//   { id: 'interpret', label: 'Image Interpretation' },
//   { id: 'test',      label: 'Test' },
// ];

// // resource_type string from API → internal type key
// const RESOURCE_TYPE_MAP = {
//   'Learning Resource':    'resource',
//   'Practice':             'practice',
//   'Image Interpretation': 'interpret',
//   'Test':                 'test',
// };

// const TYPE_META = {
//   resource:  { label: 'Learning Resource',    icon: BookOpen,       color: 'text-blue-500',   bg: 'bg-blue-50',   border: 'border-blue-200'   },
//   practice:  { label: 'Practice',             icon: Dumbbell,       color: 'text-green-600',  bg: 'bg-green-50',  border: 'border-green-200'  },
//   interpret: { label: 'Image Interpretation', icon: Eye,            color: 'text-purple-500', bg: 'bg-purple-50', border: 'border-purple-200' },
//   test:      { label: 'Test',                 icon: ClipboardCheck, color: 'text-orange-500', bg: 'bg-orange-50', border: 'border-orange-200' },
// };

// const TOPIC_ICONS = {
//   'Fetal Head':                                              Brain,
//   'Anatomical Landmarks':                                    Search,
//   'Anatomical landmarks':                                    Search,
//   'Imaging the Plane':                                       Eye,
//   'Imaging the plane':                                       Eye,
//   'Imaging the transabdominal plane':                        Eye,
//   'Imaging the transfemoral plane':                          Eye,
//   'Measurements':                                            Ruler,
//   'Measurement':                                             Ruler,
//   'Image Diagnosis':                                         FileText,
//   'OB Boosters':                                             Puzzle,
//   'Fetal abdomen':                                           Brain,
//   'Plane Acquisition':                                       FileText,
//   'Plane Acquisition Challenges and Common Measurement Errors': FileText,
//   'Fetal Femur':                                             Brain,
// };

// // ─── API DATA TRANSFORMER ─────────────────────────────────────────────────────
// //
// // Transforms raw API response into the shape the component needs:
// //   certs       → [{ id, label }]
// //   modules     → { certId: [{ id, label, done, total, locked, learning_module_id }] }
// //   resources   → { learning_module_id: [resource] }

// function isMindSpark(name = '') {
//   return name.toLowerCase().includes('mind spark') || name.toLowerCase().includes('mindspark');
// }

// function isOBBooster(topic = '') {
//   return topic === 'OB Boosters';
// }

// function deriveCompletionSource(name, topic) {
//   if (isMindSpark(name) || isOBBooster(topic)) return 'activity';
//   return 'progress';
// }

// function transformApiData(apiResponse) {
//   const { data = [], moduleCompletion = [] } = apiResponse;

//   // ── 1. Build a quick lookup: resource_id → is_completed ──────────────────
//   const completionMap = {};
//   data.forEach(item => {
//     if (item.resource_id) {
//       completionMap[item.resource_id] = item.is_completed === true;
//     }
//   });

//   // ── 2. Build moduleCompletion lookup: learning_module_id → { done, total } ─
//   const moduleCompletionMap = {};
//   moduleCompletion.forEach(mc => {
//     moduleCompletionMap[mc.learning_module_id] = {
//       done:  parseInt(mc.completed_learning_resources, 10) || 0,
//       total: parseInt(mc.total_learning_resources, 10)     || 0,
//     };
//   });

//   // ── 3. Collect unique certificates (preserve insertion order) ────────────
//   const certOrder  = [];
//   const certSeen   = new Set();
//   data.forEach(item => {
//     if (!certSeen.has(item.certificate_id)) {
//       certSeen.add(item.certificate_id);
//       certOrder.push({
//         id:    item.certificate_id,
//         label: CERT_LABEL_MAP[item.certificate_id] || item.course_name || item.certificate_id,
//       });
//     }
//   });

//   // ── 4. Collect unique learning modules per cert ──────────────────────────
//   //   A module is "locked" when all its data rows have resource_id = null
//   const modulesByCert  = {}; // certId → Map<learning_module_id, module meta>
//   const resourcesByLMID = {}; // learning_module_id → resource[]

//   data.forEach(item => {
//     const { certificate_id, learning_module_id, unit_name, course_name } = item;

//     if (!modulesByCert[certificate_id]) modulesByCert[certificate_id] = new Map();
//     const certModules = modulesByCert[certificate_id];

//     if (!certModules.has(learning_module_id)) {
//       const comp = moduleCompletionMap[learning_module_id] || { done: 0, total: 0 };
//       certModules.set(learning_module_id, {
//         id:                 learning_module_id,
//         learning_module_id: learning_module_id,
//         // label: prefer unit_name, fall back to course_name
//         label:   unit_name || course_name || learning_module_id,
//         done:    comp.done,
//         total:   comp.total,
//         locked:  false, // determined below
//         hasAnyResource: false,
//       });
//     }

//     // If this row has a real resource, the module is NOT locked
//     if (item.resource_id) {
//       certModules.get(learning_module_id).hasAnyResource = true;
//     }

//     // ── Build resource list per module ──────────────────────────────────────
//     if (!item.resource_id) return; // skip placeholder rows

//     if (!resourcesByLMID[learning_module_id]) resourcesByLMID[learning_module_id] = [];

//     // Avoid duplicates (API can return the same resource twice)
//     const alreadyAdded = resourcesByLMID[learning_module_id].some(r => r.id === item.resource_id);
//     if (alreadyAdded) return;

//     const typeKey          = RESOURCE_TYPE_MAP[item.resource_type] || 'resource';
//     const completionSource = typeKey === 'resource'
//       ? deriveCompletionSource(item.resource_name, item.resource_topic)
//       : null;

//     const isDone = completionMap[item.resource_id] === true;

//     resourcesByLMID[learning_module_id].push({
//       id:               item.resource_id,
//       name:             (item.resource_name || '').trim(),
//       type:             typeKey,
//       topic:            item.resource_topic || '',
//       completionSource: completionSource,
//       done:             isDone,
//       // activityData defaults (no real activity_submissions data in this endpoint)
//       activityData:     completionSource === 'activity'
//         ? { attempts: isDone ? 1 : 0, correct: isDone ? 1 : 0, total: 1 }
//         : undefined,
//     });
//   });

//   // ── 5. Finalise modules per cert (set locked flag, convert Map → array) ──
//   const modulesByCertFinal = {};
//   certOrder.forEach(cert => {
//     const modMap = modulesByCert[cert.id];
//     if (!modMap) {
//       modulesByCertFinal[cert.id] = [];
//       return;
//     }
//     modulesByCertFinal[cert.id] = Array.from(modMap.values()).map(mod => ({
//       ...mod,
//       locked: !mod.hasAnyResource,
//     }));
//   });

//   return { certs: certOrder, modules: modulesByCertFinal, resources: resourcesByLMID };
// }

// // ─── COMPLETION STATUS BADGE ──────────────────────────────────────────────────

// function CompletionStatus({ r }) {
//   if (r.completionSource === 'progress') {
//     return r.done ? (
//       <div className="flex items-center gap-1 text-[#8DC63F] flex-shrink-0">
//         <CheckCircle2 size={15} className="fill-[#8DC63F] text-white" />
//         <span className="text-[11px] font-semibold">Completed</span>
//       </div>
//     ) : (
//       <span className="text-[10px] text-gray-400 border border-gray-200 rounded-full px-2 py-0.5 flex-shrink-0">
//         Not started
//       </span>
//     );
//   }

//   if (r.completionSource === 'activity') {
//     const { attempts = 0, correct = 0, total = 1 } = r.activityData || {};
//     const pct         = total > 0 ? Math.round((correct / total) * 100) : 0;
//     const _isMindSpark = isMindSpark(r.name);

//     if (attempts === 0) {
//       return (
//         <div className="flex items-center gap-1.5 flex-shrink-0">
//           {_isMindSpark
//             ? <Zap    size={13} className="text-yellow-400" />
//             : <Puzzle size={13} className="text-pink-400"   />
//           }
//           <span className="text-[10px] text-gray-400 border border-gray-200 rounded-full px-2 py-0.5">
//             Not attempted
//           </span>
//         </div>
//       );
//     }

//     return (
//       <div className="flex items-center gap-2 flex-shrink-0">
//         <div className="text-right">
//           <p className={`text-[11px] font-semibold leading-none ${pct === 100 ? 'text-[#8DC63F]' : 'text-yellow-500'}`}>
//             {correct}/{total}
//           </p>
//           <p className="text-[9px] text-gray-400 mt-0.5">{attempts} attempt{attempts !== 1 ? 's' : ''}</p>
//         </div>
//         <div className="w-12 bg-gray-100 rounded-full h-1.5">
//           <div
//             className={`h-1.5 rounded-full transition-all duration-500 ${pct === 100 ? 'bg-[#8DC63F]' : 'bg-yellow-400'}`}
//             style={{ width: `${pct}%` }}
//           />
//         </div>
//         {pct === 100 && <CheckCircle2 size={14} className="fill-[#8DC63F] text-white flex-shrink-0" />}
//       </div>
//     );
//   }

//   return (
//     <ChevronRight size={16} className="text-gray-300 group-hover:text-[#8DC63F] transition-colors flex-shrink-0" />
//   );
// }

// // ─── RESOURCE ICON ────────────────────────────────────────────────────────────

// function ResourceIcon({ r }) {
//   const meta         = TYPE_META[r.type] || TYPE_META.resource;
//   const _isMindSpark = isMindSpark(r.name);
//   const _isOBBooster = isOBBooster(r.topic);

//   if (_isMindSpark) {
//     return (
//       <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 bg-yellow-50 border border-yellow-200">
//         <Zap size={16} className="text-yellow-500" />
//       </div>
//     );
//   }
//   if (_isOBBooster) {
//     return (
//       <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 bg-pink-50 border border-pink-200">
//         <Puzzle size={16} className="text-pink-500" />
//       </div>
//     );
//   }

//   const Icon = meta.icon;
//   return (
//     <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${meta.bg} ${meta.border} border`}>
//       <Icon size={16} className={meta.color} />
//     </div>
//   );
// }

// // ─── TYPE BADGE ───────────────────────────────────────────────────────────────

// function ResourceTypeBadge({ r }) {
//   const _isMindSpark = isMindSpark(r.name);
//   const _isOBBooster = isOBBooster(r.topic);

//   if (_isMindSpark) {
//     return (
//       <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 bg-yellow-50 text-yellow-600 border border-yellow-200">
//         Mind Sparks
//       </span>
//     );
//   }
//   if (_isOBBooster) {
//     return (
//       <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 bg-pink-50 text-pink-500 border border-pink-200">
//         OB Booster
//       </span>
//     );
//   }

//   const meta = TYPE_META[r.type] || TYPE_META.resource;
//   return (
//     <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${meta.bg} ${meta.color} border ${meta.border}`}>
//       {meta.label}
//     </span>
//   );
// }

// // ─── RESOURCE ROW ─────────────────────────────────────────────────────────────

// function ResourceRow({ r }) {
//   const isActivityDone = r.completionSource === 'activity' && r.activityData?.attempts > 0;
//   const isProgressDone = r.completionSource === 'progress' && r.done;
//   const isDone         = isActivityDone || isProgressDone;

//   return (
//     <div className={`flex items-center gap-3 p-3 rounded-xl border bg-white cursor-pointer
//       transition-all hover:shadow-sm group
//       ${isDone ? 'border-[#8DC63F]/40 bg-[#8DC63F]/[0.02]' : 'border-gray-200 hover:border-[#8DC63F]/50'}`}>

//       <ResourceIcon r={r} />

//       <div className="flex-1 min-w-0">
//         <p className={`text-sm font-medium truncate
//           ${isProgressDone ? 'line-through text-gray-400' : 'text-gray-700 group-hover:text-[#8DC63F]'}`}>
//           {r.name}
//         </p>
//       </div>

//       <ResourceTypeBadge r={r} />
//       <CompletionStatus  r={r} />
//     </div>
//   );
// }

// // ─── MAIN COMPONENT ───────────────────────────────────────────────────────────

// function MyLearning() {
//   // ── JWT / auth — must be derived BEFORE any hook calls ────────────────────
//   const token   = localStorage.getItem('user_token');
//   let   decoded = null;
//   try { decoded = token ? jwtDecode(token) : null; } catch (_) {}
//   const traineeId  = decoded?.id || decoded?.sub || decoded?.people_id || localStorage.getItem('people_id');
//   const hasRole    = Boolean(decoded?.role);

//   // ── All hooks unconditionally up front ────────────────────────────────────
//   const [buttonOpen,   setButtonOpen]   = React.useState(true);
//   const [loading,      setLoading]      = React.useState(true);
//   const [error,        setError]        = React.useState(null);

//   // Transformed data
//   const [certs,     setCerts]     = React.useState([]);
//   const [modules,   setModules]   = React.useState({});
//   const [resources, setResources] = React.useState({});

//   // UI state
//   const [activeCert,   setActiveCert]   = React.useState('');
//   const [activeModule, setActiveModule] = React.useState('');
//   const [activeFilter, setActiveFilter] = React.useState('all');
//   const [search,       setSearch]       = React.useState('');
//   const [openTopics,   setOpenTopics]   = React.useState({});

//   // ── Fetch ──────────────────────────────────────────────────────────────────
//   React.useEffect(() => {
//     if (!traineeId || !token) return;

//     setLoading(true);
//     setError(null);

//     fetch(`${BASE_URL}/api/v1/trainee/${traineeId}?isVr=false`, {
//       headers: { Authorization: `Bearer ${token}` },
//     })
//       .then(res => {
//         if (!res.ok) throw new Error(`HTTP ${res.status}`);
//         return res.json();
//       })
//       .then(json => {
//         const transformed = transformApiData(json);
//         setCerts(transformed.certs);
//         setModules(transformed.modules);
//         setResources(transformed.resources);

//         // Default selections
//         const firstCert = transformed.certs[0];
//         if (firstCert) {
//           setActiveCert(firstCert.id);
//           const firstMods     = transformed.modules[firstCert.id] || [];
//           const firstUnlocked = firstMods.find(m => !m.locked);
//           setActiveModule(firstUnlocked?.id || firstMods[0]?.id || '');
//         }
//       })
//       .catch(err => setError(err.message))
//       .finally(() => setLoading(false));
//   }, [traineeId, token]); // ← token added to satisfy exhaustive-deps

//   // ── Guard — after all hooks ────────────────────────────────────────────────
//   if (!hasRole) return <Navigate to="/" replace />;

//   // ── Helpers ────────────────────────────────────────────────────────────────
//   const toggleTopic = key =>
//     setOpenTopics(prev => ({ ...prev, [key]: !prev[key] }));

//   const handleCertChange = certId => {
//     setActiveCert(certId);
//     const mods         = modules[certId] || [];
//     const firstUnlocked = mods.find(m => !m.locked);
//     setActiveModule(firstUnlocked?.id || mods[0]?.id || '');
//     setActiveFilter('all');
//     setSearch('');
//     setOpenTopics({});
//   };

//   const handleModuleChange = mod => {
//     if (mod.locked) return;
//     setActiveModule(mod.id);
//     setActiveFilter('all');
//     setSearch('');
//     setOpenTopics({});
//   };

//   // ── Derived data ───────────────────────────────────────────────────────────
//   const currentModules   = modules[activeCert]    || [];
//   const allRes           = resources[activeModule] || [];
//   const activeModMeta    = currentModules.find(m => m.id === activeModule);

//   const filtered = allRes.filter(r => {
//     const matchType   = activeFilter === 'all' || r.type === activeFilter;
//     const matchSearch = r.name.toLowerCase().includes(search.toLowerCase());
//     return matchType && matchSearch;
//   });

//   const doneCount  = allRes.filter(r =>
//     r.done || (r.activityData?.attempts > 0)
//   ).length;
//   const totalCount = allRes.length;
//   const pct        = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;

//   // Group: LR by topic; others by type key
//   const grouped = filtered.reduce((acc, r) => {
//     const key = r.type === 'resource'
//       ? (r.topic || 'Learning Resource')
//       : r.type;
//     if (!acc[key]) acc[key] = [];
//     acc[key].push(r);
//     return acc;
//   }, {});

//   // ── Render ─────────────────────────────────────────────────────────────────
//   return (
//     <div className="flex flex-col min-h-screen bg-gray-50">

//       <div className="fixed top-0 left-0 w-full z-10 h-12 shadow bg-white">
//         <NavBar />
//       </div>

//       <div className="flex flex-grow pt-12">
//         <div>
//           <SideBar handleButtonOpen={() => setButtonOpen(p => !p)} buttonOpen={buttonOpen} />
//         </div>

//         <div className={`${buttonOpen ? 'ms-[221px]' : 'ms-[55.5px]'} flex-grow`}>

//           {/* Breadcrumb */}
//           <div className="text-gray-500 bg-white px-3 py-2 flex items-center gap-2 border-b text-sm">
//             <LayoutDashboard size={15} />
//             Dashboard /
//             <Notebook size={15} />
//             <span className="text-gray-500 font-medium">My Learning</span>
//           </div>

//           <div className="p-5">

//             {/* ── Loading ── */}
//             {loading && (
//               <div className="flex items-center justify-center py-24 text-gray-400">
//                 <Loader2 size={32} className="animate-spin mr-3" />
//                 <span className="text-sm">Loading your learning data…</span>
//               </div>
//             )}

//             {/* ── Error ── */}
//             {error && !loading && (
//               <div className="flex flex-col items-center justify-center py-24 text-red-400">
//                 <p className="text-sm font-medium">Failed to load data</p>
//                 <p className="text-xs mt-1 text-gray-400">{error}</p>
//               </div>
//             )}

//             {/* ── Content ── */}
//             {!loading && !error && (

//               <>
//                 {/* Cert tabs */}
//                 <div className="flex items-center gap-3 mb-5">
//                   {certs.map(cert => (
//                     <button
//                       key={cert.id}
//                       onClick={() => handleCertChange(cert.id)}
//                       className={`px-5 py-1.5 rounded-2xl border text-sm font-medium cursor-pointer transition-colors
//                         ${activeCert === cert.id
//                           ? 'bg-[#8DC63F] text-white border-[#8DC63F]'
//                           : 'border-[#8DC63F] text-[#8DC63F] hover:bg-[#8DC63F] hover:text-white'
//                         }`}
//                     >
//                       {cert.label}
//                     </button>
//                   ))}
//                 </div>

//                 {/* Legend */}
//                 <div className="flex items-center gap-4 mb-4 flex-wrap">
//                   <div className="flex items-center gap-1.5 text-xs text-gray-500">
//                     <BookOpen size={12} className="text-blue-500" />
//                     <span>Learning Resource — tracked via <span className="font-medium text-gray-600">progress_data</span></span>
//                   </div>
//                   <div className="flex items-center gap-1.5 text-xs text-gray-500">
//                     <Zap size={12} className="text-yellow-500" />
//                     <span>Mind Sparks — tracked via <span className="font-medium text-gray-600">activity_submissions</span></span>
//                   </div>
//                   <div className="flex items-center gap-1.5 text-xs text-gray-500">
//                     <Puzzle size={12} className="text-pink-500" />
//                     <span>OB Boosters — tracked via <span className="font-medium text-gray-600">activity_submissions</span></span>
//                   </div>
//                 </div>

//                 {/* 3-col grid */}
//                 <div className="grid grid-cols-3 gap-5">

//                   {/* Col 1 · Module list */}
//                   <div className="col-span-1 border rounded-xl bg-white p-4">
//                     <p className="text-sm font-semibold text-gray-700 mb-3">Modules</p>

//                     <div className="flex flex-col gap-2">
//                       {currentModules.map(mod => {
//                         const isActive = activeModule === mod.id;
//                         const modPct   = mod.total ? Math.round((mod.done / mod.total) * 100) : 0;
//                         return (
//                           <button
//                             key={mod.id}
//                             onClick={() => handleModuleChange(mod)}
//                             disabled={mod.locked}
//                             className={`w-full text-left p-3 rounded-lg border transition-all
//                               ${mod.locked
//                                 ? 'opacity-40 cursor-not-allowed bg-gray-50 border-gray-200'
//                                 : isActive
//                                   ? 'border-[#8DC63F] bg-[#8DC63F]/5 cursor-pointer'
//                                   : 'border-gray-200 hover:border-[#8DC63F] hover:bg-[#8DC63F]/5 cursor-pointer'
//                               }`}
//                           >
//                             <div className="flex justify-between items-center mb-1.5">
//                               <span className={`text-sm font-medium ${isActive ? 'text-[#8DC63F]' : 'text-gray-700'}`}>
//                                 {mod.label}
//                               </span>
//                               {mod.locked
//                                 ? <Lock size={13} className="text-gray-400" />
//                                 : <span className={`text-xs ${isActive ? 'text-[#8DC63F] font-semibold' : 'text-gray-400'}`}>
//                                     {mod.done}/{mod.total}
//                                   </span>
//                               }
//                             </div>
//                             {!mod.locked && (
//                               <div className="w-full bg-gray-100 rounded-full h-1.5">
//                                 <div
//                                   className="h-1.5 rounded-full bg-[#8DC63F] transition-all duration-500"
//                                   style={{ width: `${modPct}%` }}
//                                 />
//                               </div>
//                             )}
//                             {mod.locked && (
//                               <p className="text-[10px] text-gray-400 mt-0.5">Coming soon</p>
//                             )}
//                           </button>
//                         );
//                       })}
//                     </div>

//                     {/* Module summary */}
//                     {activeModMeta && !activeModMeta.locked && (
//                       <div className="mt-4 pt-4 border-t">
//                         <div className="flex justify-between items-center mb-1.5">
//                           <span className="text-xs text-gray-500">{activeModMeta.label}</span>
//                           <span className="text-xs font-semibold text-[#8DC63F]">{pct}%</span>
//                         </div>
//                         <div className="w-full bg-gray-100 rounded-full h-2">
//                           <div
//                             className="h-2 rounded-full bg-[#8DC63F] transition-all duration-500"
//                             style={{ width: `${pct}%` }}
//                           />
//                         </div>
//                         <p className="text-[11px] text-gray-400 mt-1.5">{doneCount} of {totalCount} resources completed</p>
//                       </div>
//                     )}
//                   </div>

//                   {/* Col 2-3 · Resource list */}
//                   <div className="col-span-2">

//                     {/* Filter + search */}
//                     <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
//                       <div className="flex items-center gap-2 flex-wrap">
//                         {TYPE_FILTERS.map(f => (
//                           <button
//                             key={f.id}
//                             onClick={() => setActiveFilter(f.id)}
//                             className={`px-3 py-1.5 rounded-2xl border text-xs font-medium cursor-pointer transition-colors
//                               ${activeFilter === f.id
//                                 ? 'bg-[#8DC63F] text-white border-[#8DC63F]'
//                                 : 'border-[#8DC63F] text-[#8DC63F] hover:bg-[#8DC63F] hover:text-white'
//                               }`}
//                           >
//                             {f.label}
//                           </button>
//                         ))}
//                       </div>
//                       <div className="relative">
//                         <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
//                         <input
//                           type="text"
//                           placeholder="Search resources…"
//                           value={search}
//                           onChange={e => setSearch(e.target.value)}
//                           className="pl-8 pr-3 py-1.5 text-xs border border-gray-200 rounded-lg outline-none focus:border-[#8DC63F] w-48 transition-colors"
//                         />
//                       </div>
//                     </div>

//                     {/* Empty state */}
//                     {filtered.length === 0 && (
//                       <div className="flex flex-col items-center justify-center py-16 text-gray-400 border rounded-xl bg-white">
//                         <BookOpen size={36} className="mb-3 text-gray-300" />
//                         <p className="text-sm font-medium">No resources found</p>
//                         <p className="text-xs mt-1">Try adjusting your filter or search</p>
//                       </div>
//                     )}

//                     {/* Grouped accordion */}
//                     {Object.entries(grouped).map(([topic, items]) => {

//                       // Practice / Interpret / Test → flat list
//                       const isTypeBucket = items[0]?.type !== 'resource';
//                       if (isTypeBucket) {
//                         const meta = TYPE_META[items[0].type] || TYPE_META.resource;
//                         const Icon = meta.icon;
//                         return (
//                           <div key={topic} className="mb-5">
//                             <div className="flex items-center gap-2 mb-2">
//                               <Icon size={13} className={meta.color} />
//                               <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
//                                 {meta.label}
//                               </span>
//                               <div className="flex-1 h-px bg-gray-100" />
//                               <span className="text-[10px] text-gray-400">{items.length}</span>
//                             </div>
//                             <div className="flex flex-col gap-2">
//                               {items.map(r => <ResourceRow key={r.id} r={r} />)}
//                             </div>
//                           </div>
//                         );
//                       }

//                       // Learning Resources → accordion by topic
//                       const TopicIcon = TOPIC_ICONS[topic] || BookOpen;
//                       const isOpen    = !!openTopics[topic];
//                       const topicDone = items.filter(r =>
//                         (r.completionSource === 'progress' && r.done) ||
//                         (r.completionSource === 'activity' && r.activityData?.attempts > 0)
//                       ).length;

//                       return (
//                         <div key={topic} className="mb-3">
//                           <button
//                             onClick={() => toggleTopic(topic)}
//                             className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border transition-all cursor-pointer
//                               ${isOpen
//                                 ? 'border-[#8DC63F] bg-[#8DC63F]/5'
//                                 : 'border-gray-200 bg-white hover:border-[#8DC63F]/50 hover:bg-[#8DC63F]/[0.02]'
//                               }`}
//                           >
//                             <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors
//                               ${isOpen ? 'bg-[#8DC63F] text-white' : 'bg-gray-100 text-gray-400'}`}>
//                               <TopicIcon size={15} />
//                             </div>

//                             <div className="flex-1 text-left">
//                               <p className={`text-sm font-semibold transition-colors
//                                 ${isOpen ? 'text-[#8DC63F]' : 'text-gray-700'}`}>
//                                 {topic}
//                               </p>
//                               <p className="text-[11px] text-gray-400 mt-0.5">
//                                 {topicDone}/{items.length} completed
//                               </p>
//                             </div>

//                             <div className="w-20 bg-gray-100 rounded-full h-1.5 flex-shrink-0">
//                               <div
//                                 className="h-1.5 rounded-full bg-[#8DC63F] transition-all duration-500"
//                                 style={{ width: `${items.length ? Math.round((topicDone / items.length) * 100) : 0}%` }}
//                               />
//                             </div>

//                             {isOpen
//                               ? <ChevronDown  size={16} className="text-[#8DC63F] flex-shrink-0" />
//                               : <ChevronRight size={16} className="text-gray-300 flex-shrink-0"  />
//                             }
//                           </button>

//                           {isOpen && (
//                             <div className="mt-2 flex flex-col gap-2 pl-4 border-l-2 border-[#8DC63F]/20 ml-4">
//                               {items.map(r => <ResourceRow key={r.id} r={r} />)}
//                             </div>
//                           )}
//                         </div>
//                       );
//                     })}

//                   </div>
//                 </div>
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default MyLearning;

//above code is working
// import { jwtDecode } from 'jwt-decode';
// import React from 'react';
// import { Navigate } from 'react-router-dom';
// import NavBar from '../components/navBar';
// import SideBar from '../components/sideBar';
// import {
//   LayoutDashboard,
//   Notebook,
//   BookOpen,
//   Dumbbell,
//   Eye,
//   ClipboardCheck,
//   CheckCircle2,
//   Lock,
//   ChevronRight,
//   ChevronDown,
//   FileText,
//   Brain,
//   Ruler,
//   Search,
//   Zap,
//   Puzzle,
//   Loader2,
// } from 'lucide-react';

// // ─── CONSTANTS ────────────────────────────────────────────────────────────────

// const BASE_URL = 'http://localhost:4004' || '';

// const CERT_LABEL_MAP = {
//   '8264bc83-1d80-47ac-aa6b-ca021ffb4ace': 'BTC',
//   '24d9e2c4-42b0-4133-b801-d8cace4600f5': 'UFC',
// };

// // ─── RESOURCE ORDER ───────────────────────────────────────────────────────────

// const RESOURCE_ORDER = {
//   'BPD & HC::Transthalamic Plane': 1,
//   'BPD & HC::Bi-Parietal Diameter': 2,
//   'BPD & HC::Head Circumference': 3,
//   'BPD & HC::Significance': 4,
//   'BPD & HC::Anatomical Landmarks and Significance': 1,
//   'BPD & HC::Anatomical Landmarks of the Transthalamic Plane': 1,
//   'BPD & HC::Geometric shapes of key landmarks and their significance': 2,
//   'BPD & HC::Mind Sparks - Anatomical Landmarks': 3,
//   'BPD & HC:: How To Image The Plane': 1,
//   'BPD & HC::How To Acquire The Transthalamic Plane': 3,
//   'BPD & HC::Mind Sparks - Picture Pick': 4,
//   'BPD & HC::Finding the fetal presentation': 1,
//   'BPD & HC::How to acquire the transthalamic plane': 3,
//   'BPD & HC::How To Measure BPD': 1,
//   'BPD & HC::How To Measure HC': 2,
//   'BPD & HC::How to measure BPD': 1,
//   'BPD & HC::How to measure HC': 2,
//   'BPD & HC::Image Diagnosis': 1,
//   'BPD & HC::Percentile Chart & Significance': 2,
//   'BPD & HC::Percentile Charts  & Significance': 2,
//   'BPD & HC::BPD Chart': 3,
//   'BPD & HC::HC Chart': 4,
//   'BPD & HC::Mind Sparks - Chart Interpretation': 5,
//   'BPD & HC::Picture Pick': 1,
//   'BPD & HC::True / False': 2,
//   'BPD & HC::True/False': 2,
//   'BPD & HC::Wordsearch': 3,
//   'BPD & HC::Word Search': 3,
//   'BPD & HC::Plane Acquisition Challenges': 1,
//   'BPD & HC::Common Measurement Errors': 2,
//   'AC::Transabdominal plane': 1,
//   'AC::Abdominal circumference': 2,
//   'AC::Significance': 3,
//   'AC::Anatomical landmarks of the transabdominal plane': 1,
//   'AC::Geometric shapes of key landmarks and their significance': 2,
//   'AC::Mind Sparks - Anatomical Landmarks': 3,
//   'AC::How to acquire the transabdominal plane': 1,
//   'AC::Mind Sparks - Picture pick': 3,
//   'AC::How to measure AC': 1,
//   'AC::Mind Sparks - Picture Pick': 2,
//   'AC::Image Diagnosis': 1,
//   'AC::Percentile Charts  & Significance': 2,
//   'AC::AC chart': 3,
//   'AC::Mind Sparks - Chart Interpretation': 4,
//   'AC::Crossword puzzle': 1,
//   'AC::True/False': 2,
//   'AC::Picture Pick': 3,
//   'AC::Plane Acquisition Challenges': 1,
//   'AC::Common Measurement Errors': 2,
//   'FL::Femur': 1,
//   'FL::Femur diaphysis': 2,
//   'FL::Significance': 3,
//   'FL::Anatomical landmarks of the femur diaphysis plane': 1,
//   'FL::Geometric shapes of key landmarks and their significance': 2,
//   'FL::Mind Sparks - Anatomical Landmarks': 3,
//   'FL::How to acquire the femur diaphysis plane': 1,
//   'FL::Mind Sparks - Picture pick': 3,
//   'FL::How to measure FL': 1,
//   'FL::MindSparks - Picture Pick': 2,
//   'FL::Image Diagnosis': 1,
//   'FL::Image diagnosis': 1,
//   'FL::Percentile Charts  & Significance': 2,
//   'FL::Percentile charts & significance': 2,
//   'FL::AC chart': 3,
//   'FL::FL chart': 3,
//   'FL::Mind Sparks - Chart Interpretation': 4,
//   'FL::Crossword puzzle': 1,
//   'FL::Picture Pick': 2,
//   'FL::True/False': 3,
//   'FL::Plane Acquisition Challenges': 1,
//   'FL::Common Measurement Errors': 2,
// };

// const TYPE_FILTERS = [
//   { id: 'all', label: 'All' },
//   { id: 'resource', label: 'Learning Resource' },
//   { id: 'practice', label: 'Practice' },
//   { id: 'interpret', label: 'Image Interpretation' },
//   { id: 'test', label: 'Test' },
// ];

// const RESOURCE_TYPE_MAP = {
//   'Learning Resource': 'resource',
//   'Practice': 'practice',
//   'Image Interpretation': 'interpret',
//   'Test': 'test',
// };

// const TYPE_META = {
//   resource: { label: 'Learning Resource', icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-50', border: 'border-blue-200' },
//   practice: { label: 'Practice', icon: Dumbbell, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200' },
//   interpret: { label: 'Image Interpretation', icon: Eye, color: 'text-purple-500', bg: 'bg-purple-50', border: 'border-purple-200' },
//   test: { label: 'Test', icon: ClipboardCheck, color: 'text-orange-500', bg: 'bg-orange-50', border: 'border-orange-200' },
// };

// // ─── TOPIC / MODULE ORDER ─────────────────────────────────────────────────────

// const TOPIC_ORDER = [
//   'Fetal Head',
//   'Fetal abdomen',
//   'Fetal Femur',
//   'Anatomical Landmarks',
//   'Anatomical landmarks',
//   'Imaging the Plane',
//   'Imaging the Transthalamic Plane',
//   'Imaging the transabdominal plane',
//   'Imaging the transfemoral plane',
//   'Measurement',
//   'Measurements',
//   'Plane Acquisition Challenges and Common Measurement Errors',
//   'Pitfalls in Plane Acquisition and Measurement',
//   'Image Diagnosis',
//   'Image diagnosis',
//   'OB Boosters',
// ];

// const MODULE_ORDER = ['BPD & HC', 'AC', 'FL'];

// const TOPIC_ICONS = {
//   'Fetal Head': Brain,
//   'Fetal abdomen': Brain,
//   'Fetal Femur': Brain,
//   'Anatomical Landmarks': Search,
//   'Anatomical landmarks': Search,
//   'Imaging the Plane': Eye,
//   'Imaging the plane': Eye,
//   'Imaging the Transthalamic Plane': Eye,
//   'Imaging the transabdominal plane': Eye,
//   'Imaging the transfemoral plane': Eye,
//   'Measurements': Ruler,
//   'Measurement': Ruler,
//   'Image Diagnosis': FileText,
//   'Image diagnosis': FileText,
//   'OB Boosters': Puzzle,
//   'Plane Acquisition': FileText,
//   'Plane Acquisition Challenges and Common Measurement Errors': FileText,
//   'Pitfalls in Plane Acquisition and Measurement': FileText,
// };

// // ─── HELPERS ──────────────────────────────────────────────────────────────────

// function isMindSpark(name = '') {
//   const lower = name.toLowerCase();
//   return lower.includes('mind spark') || lower.includes('mindspark');
// }

// function isOBBooster(topic = '') {
//   return topic === 'OB Boosters';
// }

// function deriveCompletionSource(name, topic) {
//   if (isMindSpark(name) || isOBBooster(topic)) return 'activity';
//   return 'progress';
// }

// function isResourceDone(r) {
//   if (r.completionSource === 'activity') return (r.activityData?.attempts ?? 0) > 0;
//   return r.done === true;
// }

// // ─── BUILD TOPIC GROUPS ───────────────────────────────────────────────────────
// // Returns { accordions, directRows }
// // - accordions: items WITH a topic  → rendered as collapsible accordions
// // - directRows: items with NO topic → rendered directly, no wrapper

// function buildTopicGroups(items) {
//   const topicMap = {};
//   const directRows = [];

//   items.forEach(r => {
//     if (!r.topic) {
//       directRows.push(r);
//     } else {
//       if (!topicMap[r.topic]) topicMap[r.topic] = [];
//       topicMap[r.topic].push(r);
//     }
//   });

//   const accordions = Object.entries(topicMap)
//     .map(([topic, topicItems]) => ({ topic, items: topicItems }))
//     .sort((a, b) => {
//       const ai = TOPIC_ORDER.indexOf(a.topic);
//       const bi = TOPIC_ORDER.indexOf(b.topic);
//       return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
//     });

//   return { accordions, directRows };
// }

// // ─── API DATA TRANSFORMER ─────────────────────────────────────────────────────

// function transformApiData(apiResponse) {
//   const { data = [] } = apiResponse;

//   const completionMap = {};
//   data.forEach(item => {
//     if (item.resource_id) {
//       completionMap[item.resource_id] = item.is_completed === true;
//     }
//   });

//   const certOrder = [];
//   const certSeen = new Set();
//   data.forEach(item => {
//     if (!certSeen.has(item.certificate_id)) {
//       certSeen.add(item.certificate_id);
//       certOrder.push({
//         id: item.certificate_id,
//         label: CERT_LABEL_MAP[item.certificate_id] || item.course_name || item.certificate_id,
//       });
//     }
//   });

//   const modulesByCert = {};
//   const resourcesByLMID = {};

//   data.forEach(item => {
//     const { certificate_id, learning_module_id, unit_name, course_name } = item;

//     if (!modulesByCert[certificate_id]) modulesByCert[certificate_id] = new Map();
//     const certModules = modulesByCert[certificate_id];

//     if (!certModules.has(learning_module_id)) {
//       certModules.set(learning_module_id, {
//         id: learning_module_id,
//         learning_module_id: learning_module_id,
//         label: unit_name || course_name || learning_module_id,
//         locked: false,
//         hasAnyResource: false,
//         done: 0,
//         total: 0,
//       });
//     }

//     if (item.resource_id) certModules.get(learning_module_id).hasAnyResource = true;
//     if (!item.resource_id) return;

//     if (!resourcesByLMID[learning_module_id]) resourcesByLMID[learning_module_id] = [];
//     if (resourcesByLMID[learning_module_id].some(r => r.id === item.resource_id)) return;

//     const typeKey = RESOURCE_TYPE_MAP[item.resource_type] || 'resource';
//     const completionSource = typeKey === 'resource'
//       ? deriveCompletionSource(item.resource_name, item.resource_topic)
//       : null;
//     const isDone = completionMap[item.resource_id] === true;

//     resourcesByLMID[learning_module_id].push({
//       id: item.resource_id,
//       name: (item.resource_name || '').trim(),
//       type: typeKey,
//       topic: item.resource_topic || '',
//       completionSource,
//       done: isDone,
//       activityData: completionSource === 'activity'
//         ? { attempts: isDone ? 1 : 0, correct: isDone ? 1 : 0, total: 1 }
//         : undefined,
//     });
//   });

//   const modulesByCertFinal = {};
//   certOrder.forEach(cert => {
//     const modMap = modulesByCert[cert.id];
//     if (!modMap) { modulesByCertFinal[cert.id] = []; return; }
//     modulesByCertFinal[cert.id] = Array.from(modMap.values())
//       .map(mod => ({ ...mod, locked: !mod.hasAnyResource }))
//       .sort((a, b) => {
//         const ai = MODULE_ORDER.indexOf(a.label);
//         const bi = MODULE_ORDER.indexOf(b.label);
//         return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
//       });
//   });

//   const sortedResources = {};
//   Object.entries(resourcesByLMID).forEach(([lmid, items]) => {
//     let unitName = '';
//     Object.values(modulesByCertFinal).forEach(mods => {
//       mods.forEach(m => { if (m.id === lmid) unitName = m.label; });
//     });
//     sortedResources[lmid] = [...items].sort((a, b) => {
//       const posA = RESOURCE_ORDER[`${unitName}::${a.name}`] ?? 999;
//       const posB = RESOURCE_ORDER[`${unitName}::${b.name}`] ?? 999;
//       return posA - posB;
//     });
//   });

//   Object.values(modulesByCertFinal).forEach(mods => {
//     mods.forEach(mod => {
//       const res = sortedResources[mod.id] || [];
//       mod.total = res.length;
//       mod.done = res.filter(isResourceDone).length;
//     });
//   });

//   return { certs: certOrder, modules: modulesByCertFinal, resources: sortedResources };
// }

// // ─── COMPLETION STATUS ────────────────────────────────────────────────────────

// function CompletionStatus({ r }) {
//   if (r.completionSource === 'progress') {
//     return r.done ? (
//       <div className="flex items-center gap-1 text-[#8DC63F] flex-shrink-0">
//         <CheckCircle2 size={15} className="fill-[#8DC63F] text-white" />
//         <span className="text-[11px] font-semibold">Completed</span>
//       </div>
//     ) : (
//       <span className="text-[10px] text-gray-400 border border-gray-200 rounded-full px-2 py-0.5 flex-shrink-0">
//         Not started
//       </span>
//     );
//   }

//   if (r.completionSource === 'activity') {
//     const { attempts = 0, correct = 0, total = 1 } = r.activityData || {};
//     const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

//     if (attempts === 0) {
//       return (
//         <div className="flex items-center gap-1.5 flex-shrink-0">
//           {isMindSpark(r.name)
//             ? <Zap size={13} className="text-yellow-400" />
//             : <Puzzle size={13} className="text-pink-400" />
//           }
//           <span className="text-[10px] text-gray-400 border border-gray-200 rounded-full px-2 py-0.5">
//             Not attempted
//           </span>
//         </div>
//       );
//     }

//     return (
//       <div className="flex items-center gap-2 flex-shrink-0">
//         <div className="text-right">
//           <p className={`text-[11px] font-semibold leading-none ${pct === 100 ? 'text-[#8DC63F]' : 'text-yellow-500'}`}>
//             {correct}/{total}
//           </p>
//           <p className="text-[9px] text-gray-400 mt-0.5">{attempts} attempt{attempts !== 1 ? 's' : ''}</p>
//         </div>
//         <div className="w-12 bg-gray-100 rounded-full h-1.5">
//           <div
//             className={`h-1.5 rounded-full transition-all duration-500 ${pct === 100 ? 'bg-[#8DC63F]' : 'bg-yellow-400'}`}
//             style={{ width: `${pct}%` }}
//           />
//         </div>
//         {pct === 100 && <CheckCircle2 size={14} className="fill-[#8DC63F] text-white flex-shrink-0" />}
//       </div>
//     );
//   }

//   // practice / interpret / test — no completionSource
//   return r.done ? (
//     <div className="flex items-center gap-1 text-[#8DC63F] flex-shrink-0">
//       <CheckCircle2 size={15} className="fill-[#8DC63F] text-white" />
//       <span className="text-[11px] font-semibold">Completed</span>
//     </div>
//   ) : (
//     <ChevronRight size={16} className="text-gray-300 group-hover:text-[#8DC63F] transition-colors flex-shrink-0" />
//   );
// }

// // ─── RESOURCE ICON ────────────────────────────────────────────────────────────

// function ResourceIcon({ r }) {
//   const meta = TYPE_META[r.type] || TYPE_META.resource;

//   if (isMindSpark(r.name)) {
//     return (
//       <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 bg-yellow-50 border border-yellow-200">
//         <Zap size={16} className="text-yellow-500" />
//       </div>
//     );
//   }
//   if (isOBBooster(r.topic)) {
//     return (
//       <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 bg-pink-50 border border-pink-200">
//         <Puzzle size={16} className="text-pink-500" />
//       </div>
//     );
//   }

//   const Icon = meta.icon;
//   return (
//     <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${meta.bg} ${meta.border} border`}>
//       <Icon size={16} className={meta.color} />
//     </div>
//   );
// }

// // ─── TYPE BADGE ───────────────────────────────────────────────────────────────

// function ResourceTypeBadge({ r }) {
//   if (isMindSpark(r.name)) {
//     return (
//       <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 bg-yellow-50 text-yellow-600 border border-yellow-200">
//         Mind Sparks
//       </span>
//     );
//   }
//   if (isOBBooster(r.topic)) {
//     return (
//       <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 bg-pink-50 text-pink-500 border border-pink-200">
//         OB Booster
//       </span>
//     );
//   }

//   const meta = TYPE_META[r.type] || TYPE_META.resource;
//   return (
//     <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${meta.bg} ${meta.color} border ${meta.border}`}>
//       {meta.label}
//     </span>
//   );
// }

// // ─── RESOURCE ROW ─────────────────────────────────────────────────────────────

// function ResourceRow({ r }) {
//   const done = isResourceDone(r);
//   return (
//     <div className={`flex items-center gap-3 p-3 rounded-xl border bg-white cursor-pointer
//       transition-all hover:shadow-sm group
//       ${done
//         ? 'border-[#8DC63F]/40 bg-[#8DC63F]/[0.02]'
//         : 'border-gray-200 hover:border-[#8DC63F]/50'
//       }`}
//     >
//       <ResourceIcon r={r} />
//       <div className="flex-1 min-w-0">
//         <p className={`text-sm font-medium truncate
//           ${done && r.completionSource === 'progress'
//             ? 'text-gray-400'
//             : 'text-gray-700 group-hover:text-[#8DC63F]'
//           }`}
//         >
//           {r.name}
//         </p>
//       </div>
//       <ResourceTypeBadge r={r} />
//       <CompletionStatus r={r} />
//     </div>
//   );
// }

// // ─── TOPIC ACCORDION ─────────────────────────────────────────────────────────

// function TopicAccordion({ topic, items, isOpen, onToggle }) {
//   const TopicIcon = TOPIC_ICONS[topic] || BookOpen;
//   const topicDone = items.filter(isResourceDone).length;
//   const pct = items.length ? Math.round((topicDone / items.length) * 100) : 0;

//   return (
//     <div className="mb-3">
//       <button
//         onClick={onToggle}
//         className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border transition-all cursor-pointer
//           ${isOpen
//             ? 'border-[#8DC63F] bg-[#8DC63F]/5'
//             : 'border-gray-200 bg-white hover:border-[#8DC63F]/50 hover:bg-[#8DC63F]/[0.02]'
//           }`}
//       >
//         <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors
//           ${isOpen ? 'bg-[#8DC63F] text-white' : 'bg-gray-100 text-gray-400'}`}>
//           <TopicIcon size={15} />
//         </div>
//         <div className="flex-1 text-left">
//           <p className={`text-sm font-semibold transition-colors ${isOpen ? 'text-[#8DC63F]' : 'text-gray-700'}`}>
//             {topic}
//           </p>
//           <p className="text-[11px] text-gray-400 mt-0.5">{topicDone}/{items.length} completed</p>
//         </div>
//         <div className="w-20 bg-gray-100 rounded-full h-1.5 flex-shrink-0">
//           <div
//             className="h-1.5 rounded-full bg-[#8DC63F] transition-all duration-500"
//             style={{ width: `${pct}%` }}
//           />
//         </div>
//         {isOpen
//           ? <ChevronDown size={16} className="text-[#8DC63F] flex-shrink-0" />
//           : <ChevronRight size={16} className="text-gray-300 flex-shrink-0" />
//         }
//       </button>

//       {isOpen && (
//         <div className="mt-2 flex flex-col gap-2 pl-4 border-l-2 border-[#8DC63F]/20 ml-4">
//           {items.map(r => <ResourceRow key={r.id} r={r} />)}
//         </div>
//       )}
//     </div>
//   );
// }

// // ─── TYPE SECTION ─────────────────────────────────────────────────────────────

// function TypeSection({ typeKey, accordions, directRows, flatList, openTopics, onToggleTopic }) {
//   const meta = TYPE_META[typeKey] || TYPE_META.resource;
//   const Icon = meta.icon;
//   const total = accordions.reduce((s, g) => s + g.items.length, 0) + directRows.length;

//   return (
//     <div className="mb-6">
//       {/* Section header */}
//       <div className="flex items-center gap-2 mb-3">
//         <Icon size={13} className={meta.color} />
//         <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
//           {meta.label}
//         </span>
//         <div className="flex-1 h-px bg-gray-100" />
//         <span className="text-[10px] text-gray-400">{total}</span>
//       </div>

//       {flatList ? (
//         // interpret + test → always flat, no accordions
//         <div className="flex flex-col gap-2">
//           {directRows.map(r => <ResourceRow key={r.id} r={r} />)}
//         </div>
//       ) : (
//         <>
//           {/* Topic accordions — items that have a topic */}
//           {accordions.map(({ topic, items }) => (
//             <TopicAccordion
//               key={topic}
//               topic={topic}
//               items={items}
//               isOpen={!!openTopics[`${typeKey}::${topic}`]}
//               onToggle={() => onToggleTopic(`${typeKey}::${topic}`)}
//             />
//           ))}

//           {/* Direct rows — items with NO topic, rendered straight, no wrapper */}
//           {directRows.length > 0 && (
//             <div className="flex flex-col gap-2 mt-1">
//               {directRows.map(r => <ResourceRow key={r.id} r={r} />)}
//             </div>
//           )}
//         </>
//       )}
//     </div>
//   );
// }

// // ─── MAIN COMPONENT ───────────────────────────────────────────────────────────

// function MyLearning() {
//   const [buttonOpen, setButtonOpen] = React.useState(true);
//   const [loading, setLoading] = React.useState(true);
//   const [error, setError] = React.useState(null);

//   const [certs, setCerts] = React.useState([]);
//   const [modules, setModules] = React.useState({});
//   const [resources, setResources] = React.useState({});

//   const [activeCert, setActiveCert] = React.useState('');
//   const [activeModule, setActiveModule] = React.useState('');
//   const [activeFilter, setActiveFilter] = React.useState('all');
//   const [search, setSearch] = React.useState('');
//   const [openTopics, setOpenTopics] = React.useState({});

//   // ── Auth ───────────────────────────────────────────────────────────────────
//   const token = localStorage.getItem('user_token');
//   let decoded = null;
//   try { decoded = token ? jwtDecode(token) : null; } catch (_) { }
//   const traineeId = decoded?.id || decoded?.sub || decoded?.userId || localStorage.getItem('people_id');

//   // ── Fetch ──────────────────────────────────────────────────────────────────
//   React.useEffect(() => {
//     if (!traineeId || !token) return;
//     setLoading(true);
//     setError(null);

//     fetch(`${BASE_URL}/api/v1/trainee/${traineeId}?isVr=false`, {
//       headers: { Authorization: `Bearer ${token}` },
//     })
//       .then(res => {
//         if (!res.ok) throw new Error(`HTTP ${res.status}`);
//         return res.json();
//       })
//       .then(json => {
//         const transformed = transformApiData(json);
//         setCerts(transformed.certs);
//         setModules(transformed.modules);
//         setResources(transformed.resources);

//         const firstCert = transformed.certs[0];
//         if (firstCert) {
//           setActiveCert(firstCert.id);
//           const firstMods = transformed.modules[firstCert.id] || [];
//           const firstUnlocked = firstMods.find(m => !m.locked);
//           setActiveModule(firstUnlocked?.id || firstMods[0]?.id || '');
//         }
//       })
//       .catch(err => setError(err.message))
//       .finally(() => setLoading(false));
//   }, [traineeId, token]);

//   if (!decoded?.role) return <Navigate to="/" replace />;

//   // ── Handlers ───────────────────────────────────────────────────────────────
//   const toggleTopic = key =>
//     setOpenTopics(prev => ({ ...prev, [key]: !prev[key] }));

//   const handleCertChange = certId => {
//     setActiveCert(certId);
//     const mods = modules[certId] || [];
//     const firstUnlocked = mods.find(m => !m.locked);
//     setActiveModule(firstUnlocked?.id || mods[0]?.id || '');
//     setActiveFilter('all');
//     setSearch('');
//     setOpenTopics({});
//   };

//   const handleModuleChange = mod => {
//     if (mod.locked) return;
//     setActiveModule(mod.id);
//     setActiveFilter('all');
//     setSearch('');
//     setOpenTopics({});
//   };

//   // ── Derived ────────────────────────────────────────────────────────────────
//   const currentModules = modules[activeCert] || [];
//   const allRes = resources[activeModule] || [];
//   const activeModMeta = currentModules.find(m => m.id === activeModule);

//   const doneCount = activeModMeta?.done ?? 0;
//   const totalCount = activeModMeta?.total ?? 0;
//   const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;

//   // Filter + search
//   const filtered = allRes.filter(r => {
//     const matchType = activeFilter === 'all' || r.type === activeFilter;
//     const matchSearch = r.name.toLowerCase().includes(search.toLowerCase());
//     return matchType && matchSearch;
//   });

//   // ── Build sections ─────────────────────────────────────────────────────────
//   const SECTION_ORDER = ['resource', 'practice', 'interpret', 'test'];

//   const byType = filtered.reduce((acc, r) => {
//     if (!acc[r.type]) acc[r.type] = [];
//     acc[r.type].push(r);
//     return acc;
//   }, {});

//   const sections = SECTION_ORDER
//     .filter(typeKey => byType[typeKey]?.length > 0)
//     .map(typeKey => {
//       const isFlat = typeKey === 'interpret' || typeKey === 'test';
//       if (isFlat) {
//         return { typeKey, flatList: true, accordions: [], directRows: byType[typeKey] };
//       }
//       const { accordions, directRows } = buildTopicGroups(byType[typeKey]);
//       return { typeKey, flatList: false, accordions, directRows };
//     });

//   // ── Render ─────────────────────────────────────────────────────────────────
//   return (
//     <div className="flex flex-col min-h-screen bg-gray-50">

//       <div className="fixed top-0 left-0 w-full z-10 h-12 shadow bg-white">
//         <NavBar />
//       </div>

//       <div className="flex flex-grow pt-12">
//         <div>
//           <SideBar handleButtonOpen={() => setButtonOpen(p => !p)} buttonOpen={buttonOpen} />
//         </div>

//         <div className={`${buttonOpen ? 'ms-[221px]' : 'ms-[55.5px]'} flex-grow`}>

//           {/* Breadcrumb */}
//           <div className="text-gray-500 bg-white px-3 py-2 flex items-center gap-2 border-b text-sm">
//             <LayoutDashboard size={15} />
//             Dashboard /
//             <Notebook size={15} />
//             <span className="text-gray-500 font-medium">My Learning</span>
//           </div>

//           <div className="p-5">

//             {loading && (
//               <div className="flex items-center justify-center py-24 text-gray-400">
//                 <Loader2 size={32} className="animate-spin mr-3" />
//                 <span className="text-sm">Loading your learning data…</span>
//               </div>
//             )}

//             {error && !loading && (
//               <div className="flex flex-col items-center justify-center py-24 text-red-400">
//                 <p className="text-sm font-medium">Failed to load data</p>
//                 <p className="text-xs mt-1 text-gray-400">{error}</p>
//               </div>
//             )}

//             {!loading && !error && (
//               <>
//                 {/* Cert tabs */}
//                 <div className="flex items-center gap-3 mb-5">
//                   {certs.map(cert => (
//                     <button
//                       key={cert.id}
//                       onClick={() => handleCertChange(cert.id)}
//                       className={`px-5 py-1.5 rounded-2xl border text-sm font-medium cursor-pointer transition-colors
//                         ${activeCert === cert.id
//                           ? 'bg-[#8DC63F] text-white border-[#8DC63F]'
//                           : 'border-[#8DC63F] text-[#8DC63F] hover:bg-[#8DC63F] hover:text-white'
//                         }`}
//                     >
//                       {cert.label}
//                     </button>
//                   ))}
//                 </div>

//                 <div className="grid grid-cols-3 gap-5">

//                   {/* Col 1 — Module list */}
//                   <div className="col-span-1 border rounded-xl bg-white p-4">
//                     <p className="text-sm font-semibold text-gray-700 mb-3">Modules</p>

//                     <div className="flex flex-col gap-2">
//                       {currentModules.map(mod => {
//                         const isActive = activeModule === mod.id;
//                         const modPct = mod.total ? Math.round((mod.done / mod.total) * 100) : 0;
//                         return (
//                           <button
//                             key={mod.id}
//                             onClick={() => handleModuleChange(mod)}
//                             disabled={mod.locked}
//                             className={`w-full text-left p-3 rounded-lg border transition-all
//                               ${mod.locked
//                                 ? 'opacity-40 cursor-not-allowed bg-gray-50 border-gray-200'
//                                 : isActive
//                                   ? 'border-[#8DC63F] bg-[#8DC63F]/5 cursor-pointer'
//                                   : 'border-gray-200 hover:border-[#8DC63F] hover:bg-[#8DC63F]/5 cursor-pointer'
//                               }`}
//                           >
//                             <div className="flex justify-between items-center mb-1.5">
//                               <span className={`text-sm font-medium ${isActive ? 'text-[#8DC63F]' : 'text-gray-700'}`}>
//                                 {mod.label}
//                               </span>
//                               {mod.locked
//                                 ? <Lock size={13} className="text-gray-400" />
//                                 : (
//                                   <span className={`text-xs ${isActive ? 'text-[#8DC63F] font-semibold' : 'text-gray-400'}`}>
//                                     {mod.done}/{mod.total}
//                                   </span>
//                                 )
//                               }
//                             </div>
//                             {!mod.locked && (
//                               <div className="w-full bg-gray-100 rounded-full h-1.5">
//                                 <div
//                                   className="h-1.5 rounded-full bg-[#8DC63F] transition-all duration-500"
//                                   style={{ width: `${modPct}%` }}
//                                 />
//                               </div>
//                             )}
//                             {mod.locked && (
//                               <p className="text-[10px] text-gray-400 mt-0.5">Coming soon</p>
//                             )}
//                           </button>
//                         );
//                       })}
//                     </div>

//                     {activeModMeta && !activeModMeta.locked && (
//                       <div className="mt-4 pt-4 border-t">
//                         <div className="flex justify-between items-center mb-1.5">
//                           <span className="text-xs text-gray-500">{activeModMeta.label}</span>
//                           <span className="text-xs font-semibold text-[#8DC63F]">{pct}%</span>
//                         </div>
//                         <div className="w-full bg-gray-100 rounded-full h-2">
//                           <div
//                             className="h-2 rounded-full bg-[#8DC63F] transition-all duration-500"
//                             style={{ width: `${pct}%` }}
//                           />
//                         </div>
//                         <p className="text-[11px] text-gray-400 mt-1.5">
//                           {doneCount} of {totalCount} resources completed
//                         </p>
//                       </div>
//                     )}
//                   </div>

//                   {/* Col 2-3 — Resource list */}
//                   <div className="col-span-2">

//                     {/* Filter + search */}
//                     <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
//                       <div className="flex items-center gap-2 flex-wrap">
//                         {TYPE_FILTERS.map(f => (
//                           <button
//                             key={f.id}
//                             onClick={() => setActiveFilter(f.id)}
//                             className={`px-3 py-1.5 rounded-2xl border text-xs font-medium cursor-pointer transition-colors
//                               ${activeFilter === f.id
//                                 ? 'bg-[#8DC63F] text-white border-[#8DC63F]'
//                                 : 'border-[#8DC63F] text-[#8DC63F] hover:bg-[#8DC63F] hover:text-white'
//                               }`}
//                           >
//                             {f.label}
//                           </button>
//                         ))}
//                       </div>
//                       <div className="relative">
//                         <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
//                         <input
//                           type="text"
//                           placeholder="Search resources…"
//                           value={search}
//                           onChange={e => setSearch(e.target.value)}
//                           className="pl-8 pr-3 py-1.5 text-xs border border-gray-200 rounded-lg outline-none focus:border-[#8DC63F] w-48 transition-colors"
//                         />
//                       </div>
//                     </div>

//                     {/* Empty state */}
//                     {filtered.length === 0 && (
//                       <div className="flex flex-col items-center justify-center py-16 text-gray-400 border rounded-xl bg-white">
//                         <BookOpen size={36} className="mb-3 text-gray-300" />
//                         <p className="text-sm font-medium">No resources found</p>
//                         <p className="text-xs mt-1">Try adjusting your filter or search</p>
//                       </div>
//                     )}

//                     {/* Sections */}
//                     {sections.map(({ typeKey, flatList, accordions, directRows }) => (
//                       <TypeSection
//                         key={typeKey}
//                         typeKey={typeKey}
//                         flatList={flatList}
//                         accordions={accordions}
//                         directRows={directRows}
//                         openTopics={openTopics}
//                         onToggleTopic={toggleTopic}
//                       />
//                     ))}

//                   </div>
//                 </div>
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

//export default MyLearning;

// import { jwtDecode } from 'jwt-decode';
// import React from 'react';
// import { Navigate } from 'react-router-dom';
// import NavBar from '../components/navBar';
// import SideBar from '../components/sideBar';
// import {
//   LayoutDashboard,
//   Notebook,
//   BookOpen,
//   Dumbbell,
//   Eye,
//   ClipboardCheck,
//   CheckCircle2,
//   Lock,
//   ChevronRight,
//   ChevronDown,
//   FileText,
//   Brain,
//   Ruler,
//   Search,
//   Zap,
//   Puzzle,
//   Loader2,
//   History,
//   MessageSquare,
//   TrendingUp,
//   Calendar,
//   Target,
//   AlertCircle,
//   CheckCheck,
//   X,
//   RotateCcw,
//   StickyNote,
// } from 'lucide-react';

// // ─── CONSTANTS ────────────────────────────────────────────────────────────────

// const BASE_URL = 'http://localhost:4004' || '';

// const CERT_LABEL_MAP = {
//   '8264bc83-1d80-47ac-aa6b-ca021ffb4ace': 'BTC',
//   '24d9e2c4-42b0-4133-b801-d8cace4600f5': 'UFC',
// };

// // ─── RESOURCE ORDER ───────────────────────────────────────────────────────────

// const RESOURCE_ORDER = {
//   'BPD & HC::Transthalamic Plane': 1,
//   'BPD & HC::Bi-Parietal Diameter': 2,
//   'BPD & HC::Head Circumference': 3,
//   'BPD & HC::Significance': 4,
//   'BPD & HC::Anatomical Landmarks and Significance': 1,
//   'BPD & HC::Anatomical Landmarks of the Transthalamic Plane': 1,
//   'BPD & HC::Geometric shapes of key landmarks and their significance': 2,
//   'BPD & HC::Mind Sparks - Anatomical Landmarks': 3,
//   'BPD & HC:: How To Image The Plane': 1,
//   'BPD & HC::How To Acquire The Transthalamic Plane': 3,
//   'BPD & HC::Mind Sparks - Picture Pick': 4,
//   'BPD & HC::Finding the fetal presentation': 1,
//   'BPD & HC::How to acquire the transthalamic plane': 3,
//   'BPD & HC::How To Measure BPD': 1,
//   'BPD & HC::How To Measure HC': 2,
//   'BPD & HC::How to measure BPD': 1,
//   'BPD & HC::How to measure HC': 2,
//   'BPD & HC::Image Diagnosis': 1,
//   'BPD & HC::Percentile Chart & Significance': 2,
//   'BPD & HC::Percentile Charts  & Significance': 2,
//   'BPD & HC::BPD Chart': 3,
//   'BPD & HC::HC Chart': 4,
//   'BPD & HC::Mind Sparks - Chart Interpretation': 5,
//   'BPD & HC::Picture Pick': 1,
//   'BPD & HC::True / False': 2,
//   'BPD & HC::True/False': 2,
//   'BPD & HC::Wordsearch': 3,
//   'BPD & HC::Word Search': 3,
//   'BPD & HC::Plane Acquisition Challenges': 1,
//   'BPD & HC::Common Measurement Errors': 2,
//   'AC::Transabdominal plane': 1,
//   'AC::Abdominal circumference': 2,
//   'AC::Significance': 3,
//   'AC::Anatomical landmarks of the transabdominal plane': 1,
//   'AC::Geometric shapes of key landmarks and their significance': 2,
//   'AC::Mind Sparks - Anatomical Landmarks': 3,
//   'AC::How to acquire the transabdominal plane': 1,
//   'AC::Mind Sparks - Picture pick': 3,
//   'AC::How to measure AC': 1,
//   'AC::Mind Sparks - Picture Pick': 2,
//   'AC::Image Diagnosis': 1,
//   'AC::Percentile Charts  & Significance': 2,
//   'AC::AC chart': 3,
//   'AC::Mind Sparks - Chart Interpretation': 4,
//   'AC::Crossword puzzle': 1,
//   'AC::True/False': 2,
//   'AC::Picture Pick': 3,
//   'AC::Plane Acquisition Challenges': 1,
//   'AC::Common Measurement Errors': 2,
//   'FL::Femur': 1,
//   'FL::Femur diaphysis': 2,
//   'FL::Significance': 3,
//   'FL::Anatomical landmarks of the femur diaphysis plane': 1,
//   'FL::Geometric shapes of key landmarks and their significance': 2,
//   'FL::Mind Sparks - Anatomical Landmarks': 3,
//   'FL::How to acquire the femur diaphysis plane': 1,
//   'FL::Mind Sparks - Picture pick': 3,
//   'FL::How to measure FL': 1,
//   'FL::MindSparks - Picture Pick': 2,
//   'FL::Image Diagnosis': 1,
//   'FL::Image diagnosis': 1,
//   'FL::Percentile Charts  & Significance': 2,
//   'FL::Percentile charts & significance': 2,
//   'FL::AC chart': 3,
//   'FL::FL chart': 3,
//   'FL::Mind Sparks - Chart Interpretation': 4,
//   'FL::Crossword puzzle': 1,
//   'FL::Picture Pick': 2,
//   'FL::True/False': 3,
//   'FL::Plane Acquisition Challenges': 1,
//   'FL::Common Measurement Errors': 2,
// };

// const TYPE_FILTERS = [
//   { id: 'all', label: 'All' },
//   { id: 'resource', label: 'Learning Resource' },
//   { id: 'practice', label: 'Practice' },
//   { id: 'interpret', label: 'Image Interpretation' },
//   { id: 'test', label: 'Test' },
// ];

// const RESOURCE_TYPE_MAP = {
//   'Learning Resource': 'resource',
//   'Practice': 'practice',
//   'Image Interpretation': 'interpret',
//   'Test': 'test',
// };

// const TYPE_META = {
//   resource: { label: 'Learning Resource', icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-50', border: 'border-blue-200' },
//   practice: { label: 'Practice', icon: Dumbbell, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200' },
//   interpret: { label: 'Image Interpretation', icon: Eye, color: 'text-purple-500', bg: 'bg-purple-50', border: 'border-purple-200' },
//   test: { label: 'Test', icon: ClipboardCheck, color: 'text-orange-500', bg: 'bg-orange-50', border: 'border-orange-200' },
// };

// // ─── TOPIC / MODULE ORDER ─────────────────────────────────────────────────────

// const TOPIC_ORDER = [
//   'Fetal Head',
//   'Fetal abdomen',
//   'Fetal Femur',
//   'Anatomical Landmarks',
//   'Anatomical landmarks',
//   'Imaging the Plane',
//   'Imaging the Transthalamic Plane',
//   'Imaging the transabdominal plane',
//   'Imaging the transfemoral plane',
//   'Measurement',
//   'Measurements',
//   'Plane Acquisition Challenges and Common Measurement Errors',
//   'Pitfalls in Plane Acquisition and Measurement',
//   'Image Diagnosis',
//   'Image diagnosis',
//   'OB Boosters',
// ];

// const MODULE_ORDER = ['BPD & HC', 'AC', 'FL'];

// const TOPIC_ICONS = {
//   'Fetal Head': Brain,
//   'Fetal abdomen': Brain,
//   'Fetal Femur': Brain,
//   'Anatomical Landmarks': Search,
//   'Anatomical landmarks': Search,
//   'Imaging the Plane': Eye,
//   'Imaging the plane': Eye,
//   'Imaging the Transthalamic Plane': Eye,
//   'Imaging the transabdominal plane': Eye,
//   'Imaging the transfemoral plane': Eye,
//   'Measurements': Ruler,
//   'Measurement': Ruler,
//   'Image Diagnosis': FileText,
//   'Image diagnosis': FileText,
//   'OB Boosters': Puzzle,
//   'Plane Acquisition': FileText,
//   'Plane Acquisition Challenges and Common Measurement Errors': FileText,
//   'Pitfalls in Plane Acquisition and Measurement': FileText,
// };

// // ─── HELPERS ──────────────────────────────────────────────────────────────────

// function isMindSpark(name = '') {
//   const lower = name.toLowerCase();
//   return lower.includes('mind spark') || lower.includes('mindspark');
// }

// function isOBBooster(topic = '') {
//   return topic === 'OB Boosters';
// }

// function deriveCompletionSource(name, topic) {
//   if (isMindSpark(name) || isOBBooster(topic)) return 'activity';
//   return 'progress';
// }

// function isResourceDone(r) {
//   if (r.completionSource === 'activity') return (r.activityData?.attempts ?? 0) > 0;
//   return r.done === true;
// }

// // ─── STATIC IMAGE INTERPRETATION SCORES (replace with API data later) ────────

// const STATIC_INTERPRET_SCORES = {
//   'Find the Image': { score: 8, total: 10, results: [true, true, true, false, true, true, false, true, true, true] },
//   'Annotation 1': { score: 8, total: 10, results: [true, true, false, true, true, true, true, false, true, true] },
//   'Annotation 2': { score: 4, total: 10, results: [true, false, false, true, false, true, false, false, true, false] },
//   'Measurement': { score: 6, total: 10, results: [true, true, false, true, true, false, true, false, false, true] },
// };

// // ─── PRACTICE NUMBER HELPER ───────────────────────────────────────────────────
// // Returns 1-based practice number from name like "Practice 1", "Practice 2", etc.
// function getPracticeNumber(name = '') {
//   const match = name.match(/practice\s+(\d+)/i);
//   return match ? parseInt(match[1], 10) : null;
// }

// // P1 & P2 → show reattempt logs only
// // P3 & P4 → show reattempt logs + feedback
// function practiceShowsLog(name) {
//   const n = getPracticeNumber(name);
//   return n !== null && n >= 1 && n <= 4;
// }

// function practiceShowsFeedback(name) {
//   const n = getPracticeNumber(name);
//   return n !== null && n >= 3 && n <= 4;
// }

// // ─── BUILD TOPIC GROUPS ───────────────────────────────────────────────────────

// function buildTopicGroups(items) {
//   const topicMap = {};
//   const directRows = [];

//   items.forEach(r => {
//     if (!r.topic) {
//       directRows.push(r);
//     } else {
//       if (!topicMap[r.topic]) topicMap[r.topic] = [];
//       topicMap[r.topic].push(r);
//     }
//   });

//   const accordions = Object.entries(topicMap)
//     .map(([topic, topicItems]) => ({ topic, items: topicItems }))
//     .sort((a, b) => {
//       const ai = TOPIC_ORDER.indexOf(a.topic);
//       const bi = TOPIC_ORDER.indexOf(b.topic);
//       return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
//     });

//   return { accordions, directRows };
// }

// // ─── API DATA TRANSFORMER ─────────────────────────────────────────────────────

// function transformApiData(apiResponse) {
//   const { data = [], reAttempts = [] } = apiResponse;

//   // Build reattempt map keyed by resource_id
//   const reAttemptMap = {};
//   reAttempts.forEach(ra => {
//     if (!ra.resource_id) return;
//     if (!reAttemptMap[ra.resource_id]) reAttemptMap[ra.resource_id] = [];
//     reAttemptMap[ra.resource_id].push(ra);
//   });

//   const completionMap = {};
//   data.forEach(item => {
//     if (item.resource_id) {
//       completionMap[item.resource_id] = item.is_completed === true;
//     }
//   });

//   const certOrder = [];
//   const certSeen = new Set();
//   data.forEach(item => {
//     if (!certSeen.has(item.certificate_id)) {
//       certSeen.add(item.certificate_id);
//       certOrder.push({
//         id: item.certificate_id,
//         label: CERT_LABEL_MAP[item.certificate_id] || item.course_name || item.certificate_id,
//       });
//     }
//   });

//   const modulesByCert = {};
//   const resourcesByLMID = {};

//   data.forEach(item => {
//     const { certificate_id, learning_module_id, unit_name, course_name } = item;

//     if (!modulesByCert[certificate_id]) modulesByCert[certificate_id] = new Map();
//     const certModules = modulesByCert[certificate_id];

//     if (!certModules.has(learning_module_id)) {
//       certModules.set(learning_module_id, {
//         id: learning_module_id,
//         learning_module_id: learning_module_id,
//         label: unit_name || course_name || learning_module_id,
//         locked: false,
//         hasAnyResource: false,
//         done: 0,
//         total: 0,
//       });
//     }

//     if (item.resource_id) certModules.get(learning_module_id).hasAnyResource = true;
//     if (!item.resource_id) return;

//     if (!resourcesByLMID[learning_module_id]) resourcesByLMID[learning_module_id] = [];
//     if (resourcesByLMID[learning_module_id].some(r => r.id === item.resource_id)) return;

//     const typeKey = RESOURCE_TYPE_MAP[item.resource_type] || 'resource';
//     const completionSource = typeKey === 'resource'
//       ? deriveCompletionSource(item.resource_name, item.resource_topic)
//       : null;
//     const isDone = completionMap[item.resource_id] === true;

//     resourcesByLMID[learning_module_id].push({
//       id: item.resource_id,
//       name: (item.resource_name || '').trim(),
//       type: typeKey,
//       topic: item.resource_topic || '',
//       completionSource,
//       done: isDone,
//       updatedAt: item.updated_at || null,
//       reAttempts: reAttemptMap[item.resource_id] || [],
//       activityData: completionSource === 'activity'
//         ? { attempts: isDone ? 1 : 0, correct: isDone ? 1 : 0, total: 1 }
//         : undefined,
//     });
//   });

//   const modulesByCertFinal = {};
//   certOrder.forEach(cert => {
//     const modMap = modulesByCert[cert.id];
//     if (!modMap) { modulesByCertFinal[cert.id] = []; return; }
//     modulesByCertFinal[cert.id] = Array.from(modMap.values())
//       .map(mod => ({ ...mod, locked: !mod.hasAnyResource }))
//       .sort((a, b) => {
//         const ai = MODULE_ORDER.indexOf(a.label);
//         const bi = MODULE_ORDER.indexOf(b.label);
//         return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
//       });
//   });

//   const sortedResources = {};
//   Object.entries(resourcesByLMID).forEach(([lmid, items]) => {
//     let unitName = '';
//     Object.values(modulesByCertFinal).forEach(mods => {
//       mods.forEach(m => { if (m.id === lmid) unitName = m.label; });
//     });
//     sortedResources[lmid] = [...items].sort((a, b) => {
//       const posA = RESOURCE_ORDER[`${unitName}::${a.name}`] ?? 999;
//       const posB = RESOURCE_ORDER[`${unitName}::${b.name}`] ?? 999;
//       return posA - posB;
//     });
//   });

//   Object.values(modulesByCertFinal).forEach(mods => {
//     mods.forEach(mod => {
//       const res = sortedResources[mod.id] || [];
//       mod.total = res.length;
//       mod.done = res.filter(isResourceDone).length;
//     });
//   });

//   return { certs: certOrder, modules: modulesByCertFinal, resources: sortedResources };
// }

// // ─── FORMAT DATE ─────────────────────────────────────────────────────────────

// function formatDate(dateStr) {
//   if (!dateStr) return '—';
//   try {
//     const d = new Date(dateStr);
//     return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
//   } catch {
//     return dateStr;
//   }
// }

// function formatDateTime(dateStr) {
//   if (!dateStr) return '—';
//   try {
//     const d = new Date(dateStr);
//     return d.toLocaleString('en-IN', {
//       day: '2-digit', month: 'short', year: 'numeric',
//       hour: '2-digit', minute: '2-digit',
//     });
//   } catch {
//     return dateStr;
//   }
// }

// // ─── REATTEMPT LOG PANEL ──────────────────────────────────────────────────────

// function ReattemptLog({ reAttempts, updatedAt }) {
//   // Build attempt list: if reAttempts array is populated use it,
//   // otherwise synthesise a single entry from updatedAt
//   const attempts = reAttempts.length > 0
//     ? reAttempts
//     : (updatedAt ? [{ attempted_at: updatedAt, score: null, is_completed: true, attempt_number: 1 }] : []);

//   if (attempts.length === 0) {
//     return (
//       <div className="flex items-center gap-2 text-gray-400 py-2 px-3">
//         <History size={13} />
//         <span className="text-xs">No attempt history yet</span>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-1.5">
//       {attempts.map((attempt, idx) => {
//         const attemptNo = attempt.attempt_number ?? (attempts.length - idx);
//         const isReattempt = attemptNo > 1;
//         const score = attempt.score ?? attempt.percentage ?? null;
//         const passed = attempt.is_completed === true || attempt.passed === true;

//         return (
//           <div
//             key={idx}
//             className={`flex items-center gap-3 px-3 py-2 rounded-lg border text-xs
//               ${isReattempt
//                 ? 'border-amber-200 bg-amber-50/60'
//                 : 'border-gray-100 bg-gray-50'
//               }`}
//           >
//             <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-[10px]
//               ${passed ? 'bg-[#8DC63F] text-white' : 'bg-red-100 text-red-500'}`}>
//               {attemptNo}
//             </div>
//             <div className="flex-1 min-w-0">
//               <span className={`font-medium ${isReattempt ? 'text-amber-700' : 'text-gray-600'}`}>
//                 {isReattempt ? `Re-attempt ${attemptNo - 1}` : 'First attempt'}
//               </span>
//               {attempt.attempted_at && (
//                 <span className="ml-2 text-gray-400">{formatDateTime(attempt.attempted_at)}</span>
//               )}
//             </div>
//             {score !== null && (
//               <span className={`font-semibold flex-shrink-0
//                 ${score >= 80 ? 'text-[#8DC63F]' : score >= 50 ? 'text-amber-500' : 'text-red-500'}`}>
//                 {score}%
//               </span>
//             )}
//             <div className={`flex items-center gap-1 flex-shrink-0
//               ${passed ? 'text-[#8DC63F]' : 'text-red-400'}`}>
//               {passed
//                 ? <><CheckCheck size={12} /><span className="text-[10px] font-medium">Pass</span></>
//                 : <><X size={12} /><span className="text-[10px] font-medium">Fail</span></>
//               }
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// }

// // ─── FEEDBACK PANEL ──────────────────────────────────────────────────────────

// function FeedbackPanel({ reAttempts, resourceName }) {
//   // Collect all feedback entries from all attempts
//   const feedbackEntries = reAttempts.flatMap((ra, idx) => {
//     const feedbacks = [];

//     // instructor / expert feedback text
//     if (ra.feedback || ra.instructor_feedback || ra.expert_feedback) {
//       feedbacks.push({
//         attemptNo: ra.attempt_number ?? (idx + 1),
//         type: 'text',
//         text: ra.feedback || ra.instructor_feedback || ra.expert_feedback,
//         by: ra.feedback_by || ra.instructor_name || 'Instructor',
//         date: ra.feedback_at || ra.attempted_at,
//       });
//     }

//     // measurement comparison
//     if (ra.user_measurement !== undefined || ra.expert_measurement !== undefined) {
//       feedbacks.push({
//         attemptNo: ra.attempt_number ?? (idx + 1),
//         type: 'measurement',
//         userValue: ra.user_measurement,
//         expertValue: ra.expert_measurement,
//         offset: ra.offset,
//         unit: ra.unit || 'mm',
//         date: ra.attempted_at,
//       });
//     }

//     // structured guidance notes
//     if (ra.guidance_notes) {
//       feedbacks.push({
//         attemptNo: ra.attempt_number ?? (idx + 1),
//         type: 'guidance',
//         notes: Array.isArray(ra.guidance_notes) ? ra.guidance_notes : [ra.guidance_notes],
//         date: ra.feedback_at || ra.attempted_at,
//       });
//     }

//     return feedbacks;
//   });

//   if (feedbackEntries.length === 0) {
//     return (
//       <div className="flex items-center gap-2 text-gray-400 py-2 px-3">
//         <MessageSquare size={13} />
//         <span className="text-xs">No feedback available yet</span>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-2">
//       {feedbackEntries.map((entry, idx) => {
//         if (entry.type === 'measurement') {
//           const offsetNum = parseFloat(entry.offset);
//           const offsetOk = !isNaN(offsetNum) && Math.abs(offsetNum) <= 2;
//           return (
//             <div key={idx} className="border border-purple-100 bg-purple-50/40 rounded-lg p-3">
//               <div className="flex items-center gap-1.5 mb-2">
//                 <Ruler size={12} className="text-purple-500" />
//                 <span className="text-[11px] font-semibold text-purple-700">Measurement Comparison</span>
//                 <span className="ml-auto text-[10px] text-gray-400">{formatDate(entry.date)}</span>
//               </div>
//               <div className="grid grid-cols-3 gap-2 text-center">
//                 <div className="bg-white rounded-lg px-2 py-1.5 border border-gray-100">
//                   <p className="text-[9px] text-gray-400 mb-0.5">Your Measure</p>
//                   <p className="text-sm font-bold text-gray-700">
//                     {entry.userValue ?? '—'}<span className="text-[10px] font-normal text-gray-400 ml-0.5">{entry.unit}</span>
//                   </p>
//                 </div>
//                 <div className="bg-white rounded-lg px-2 py-1.5 border border-gray-100">
//                   <p className="text-[9px] text-gray-400 mb-0.5">Expert Measure</p>
//                   <p className="text-sm font-bold text-[#8DC63F]">
//                     {entry.expertValue ?? '—'}<span className="text-[10px] font-normal text-gray-400 ml-0.5">{entry.unit}</span>
//                   </p>
//                 </div>
//                 <div className={`rounded-lg px-2 py-1.5 border
//                   ${offsetOk ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'}`}>
//                   <p className="text-[9px] text-gray-400 mb-0.5">Offset</p>
//                   <p className={`text-sm font-bold ${offsetOk ? 'text-[#8DC63F]' : 'text-red-500'}`}>
//                     {entry.offset !== undefined ? `${entry.offset}${entry.unit}` : '—'}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           );
//         }

//         if (entry.type === 'text') {
//           return (
//             <div key={idx} className="border border-blue-100 bg-blue-50/40 rounded-lg p-3">
//               <div className="flex items-center gap-1.5 mb-1.5">
//                 <MessageSquare size={12} className="text-blue-500" />
//                 <span className="text-[11px] font-semibold text-blue-700">{entry.by}</span>
//                 <span className="ml-auto text-[10px] text-gray-400">{formatDate(entry.date)}</span>
//               </div>
//               <p className="text-xs text-gray-600 leading-relaxed">{entry.text}</p>
//             </div>
//           );
//         }

//         if (entry.type === 'guidance') {
//           return (
//             <div key={idx} className="border border-amber-100 bg-amber-50/40 rounded-lg p-3">
//               <div className="flex items-center gap-1.5 mb-2">
//                 <StickyNote size={12} className="text-amber-500" />
//                 <span className="text-[11px] font-semibold text-amber-700">Guidance Notes</span>
//                 <span className="ml-auto text-[10px] text-gray-400">{formatDate(entry.date)}</span>
//               </div>
//               <ul className="space-y-1">
//                 {entry.notes.map((note, ni) => (
//                   <li key={ni} className="flex items-start gap-1.5 text-xs text-gray-600">
//                     <span className="mt-0.5 w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0" />
//                     {note}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           );
//         }

//         return null;
//       })}
//     </div>
//   );
// }

// // ─── PRACTICE EXPANDABLE PANEL ────────────────────────────────────────────────

// function PracticeExpandedPanel({ r, showFeedback }) {
//   const [activeTab, setActiveTab] = React.useState('log');
//   const tabs = [
//     { id: 'log', label: 'Attempt Log', icon: History },
//     ...(showFeedback ? [{ id: 'feedback', label: 'Feedback', icon: MessageSquare }] : []),
//   ];

//   const totalAttempts = r.reAttempts.length || (r.done ? 1 : 0);
//   const reattemptCount = Math.max(0, totalAttempts - 1);

//   return (
//     <div className="mt-2 border border-gray-100 rounded-xl bg-gray-50/60 overflow-hidden">
//       {/* Stats strip */}
//       <div className="flex items-center gap-4 px-4 py-2.5 bg-white border-b border-gray-100 text-xs text-gray-500">
//         <div className="flex items-center gap-1.5">
//           <Target size={12} className="text-[#8DC63F]" />
//           <span><span className="font-semibold text-gray-700">{totalAttempts}</span> total attempt{totalAttempts !== 1 ? 's' : ''}</span>
//         </div>
//         {reattemptCount > 0 && (
//           <div className="flex items-center gap-1.5">
//             <RotateCcw size={12} className="text-amber-500" />
//             <span><span className="font-semibold text-amber-600">{reattemptCount}</span> re-attempt{reattemptCount !== 1 ? 's' : ''}</span>
//           </div>
//         )}
//         {r.updatedAt && (
//           <div className="flex items-center gap-1.5 ml-auto">
//             <Calendar size={11} className="text-gray-400" />
//             <span>Last: {formatDate(r.updatedAt)}</span>
//           </div>
//         )}
//       </div>

//       {/* Tabs — only show tabs if feedback tab exists */}
//       {tabs.length > 1 && (
//         <div className="flex border-b border-gray-100 bg-white">
//           {tabs.map(tab => {
//             const Icon = tab.icon;
//             return (
//               <button
//                 key={tab.id}
//                 onClick={() => setActiveTab(tab.id)}
//                 className={`flex items-center gap-1.5 px-4 py-2 text-xs font-medium transition-colors border-b-2
//                   ${activeTab === tab.id
//                     ? 'border-[#8DC63F] text-[#8DC63F] bg-[#8DC63F]/5'
//                     : 'border-transparent text-gray-400 hover:text-gray-600'
//                   }`}
//               >
//                 <Icon size={12} />
//                 {tab.label}
//               </button>
//             );
//           })}
//         </div>
//       )}

//       {/* Content */}
//       <div className="p-3">
//         {activeTab === 'log' && (
//           <ReattemptLog reAttempts={r.reAttempts} updatedAt={r.updatedAt} />
//         )}
//         {activeTab === 'feedback' && showFeedback && (
//           <FeedbackPanel reAttempts={r.reAttempts} resourceName={r.name} />
//         )}
//       </div>
//     </div>
//   );
// }

// // ─── IMAGE INTERPRETATION EXPANDED PANEL ─────────────────────────────────────

// function ImageInterpretExpandedPanel({ r }) {
//   const scoreData = STATIC_INTERPRET_SCORES[r.name];

//   if (!scoreData) {
//     return (
//       <div className="flex items-center gap-2 text-gray-400 py-2 px-3">
//         <Eye size={13} />
//         <span className="text-xs">No score data available yet</span>
//       </div>
//     );
//   }

//   const { score, total, results } = scoreData;
//   const pct = Math.round((score / total) * 100);
//   const color = pct >= 80 ? '#8DC63F' : pct >= 50 ? '#F59E0B' : '#EF4444';
//   const colorClass = pct >= 80 ? 'text-[#8DC63F]' : pct >= 50 ? 'text-amber-500' : 'text-red-500';
//   const bgClass = pct >= 80 ? 'bg-[#8DC63F]/10 border-[#8DC63F]/30' : pct >= 50 ? 'bg-amber-50 border-amber-200' : 'bg-red-50 border-red-200';

//   return (
//     <div className="mt-2 border border-gray-100 rounded-xl bg-gray-50/60 overflow-hidden">
//       {/* Score summary strip */}
//       <div className={`flex items-center gap-4 px-4 py-3 border-b border-gray-100 ${bgClass} border`}>
//         {/* Big score */}
//         <div className="text-center">
//           <p className={`text-2xl font-bold leading-none ${colorClass}`}>{score}<span className="text-sm font-normal text-gray-400">/{total}</span></p>
//           <p className="text-[10px] text-gray-400 mt-0.5">Score</p>
//         </div>

//         {/* Progress bar */}
//         <div className="flex-1">
//           <div className="flex justify-between items-center mb-1">
//             <span className="text-[11px] text-gray-500 font-medium">Accuracy</span>
//             <span className={`text-[11px] font-bold ${colorClass}`}>{pct}%</span>
//           </div>
//           <div className="w-full bg-white rounded-full h-2 border border-gray-100">
//             <div
//               className="h-2 rounded-full transition-all duration-700"
//               style={{ width: `${pct}%`, backgroundColor: color }}
//             />
//           </div>
//         </div>

//         {/* Pass/fail pill */}
//         <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full flex-shrink-0 text-xs font-semibold
//           ${pct >= 60 ? 'bg-[#8DC63F]/20 text-[#8DC63F]' : 'bg-red-100 text-red-500'}`}>
//           {pct >= 60
//             ? <><CheckCheck size={12} /> Pass</>
//             : <><X size={12} /> Needs Work</>
//           }
//         </div>
//       </div>

//       {/* Question grid */}
//       <div className="p-3">
//         <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-2">Question Results</p>
//         <div className="grid grid-cols-5 gap-1.5">
//           {results.map((correct, idx) => (
//             <div
//               key={idx}
//               className={`flex flex-col items-center justify-center rounded-lg py-2 border text-xs font-semibold
//                 ${correct
//                   ? 'bg-[#8DC63F]/10 border-[#8DC63F]/30 text-[#8DC63F]'
//                   : 'bg-red-50 border-red-100 text-red-400'
//                 }`}
//             >
//               <span className="text-[10px] text-gray-400 font-normal mb-0.5">Q{idx + 1}</span>
//               {correct
//                 ? <CheckCheck size={13} className="text-[#8DC63F]" />
//                 : <X size={13} className="text-red-400" />
//               }
//             </div>
//           ))}
//         </div>

//         {/* Summary counts */}
//         <div className="flex items-center gap-3 mt-2.5">
//           <div className="flex items-center gap-1 text-[11px]">
//             <CheckCheck size={11} className="text-[#8DC63F]" />
//             <span className="text-gray-500"><span className="font-semibold text-[#8DC63F]">{results.filter(Boolean).length}</span> correct</span>
//           </div>
//           <div className="flex items-center gap-1 text-[11px]">
//             <X size={11} className="text-red-400" />
//             <span className="text-gray-500"><span className="font-semibold text-red-400">{results.filter(r => !r).length}</span> incorrect</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── COMPLETION STATUS ────────────────────────────────────────────────────────

// function CompletionStatus({ r }) {
//   if (r.completionSource === 'progress') {
//     return r.done ? (
//       <div className="flex items-center gap-1 text-[#8DC63F] flex-shrink-0">
//         <CheckCircle2 size={15} className="fill-[#8DC63F] text-white" />
//         <span className="text-[11px] font-semibold">Completed</span>
//       </div>
//     ) : (
//       <span className="text-[10px] text-gray-400 border border-gray-200 rounded-full px-2 py-0.5 flex-shrink-0">
//         Not started
//       </span>
//     );
//   }

//   if (r.completionSource === 'activity') {
//     const { attempts = 0, correct = 0, total = 1 } = r.activityData || {};
//     const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

//     if (attempts === 0) {
//       return (
//         <div className="flex items-center gap-1.5 flex-shrink-0">
//           {isMindSpark(r.name)
//             ? <Zap size={13} className="text-yellow-400" />
//             : <Puzzle size={13} className="text-pink-400" />
//           }
//           <span className="text-[10px] text-gray-400 border border-gray-200 rounded-full px-2 py-0.5">
//             Not attempted
//           </span>
//         </div>
//       );
//     }

//     return (
//       <div className="flex items-center gap-2 flex-shrink-0">
//         <div className="text-right">
//           <p className={`text-[11px] font-semibold leading-none ${pct === 100 ? 'text-[#8DC63F]' : 'text-yellow-500'}`}>
//             {correct}/{total}
//           </p>
//           <p className="text-[9px] text-gray-400 mt-0.5">{attempts} attempt{attempts !== 1 ? 's' : ''}</p>
//         </div>
//         <div className="w-12 bg-gray-100 rounded-full h-1.5">
//           <div
//             className={`h-1.5 rounded-full transition-all duration-500 ${pct === 100 ? 'bg-[#8DC63F]' : 'bg-yellow-400'}`}
//             style={{ width: `${pct}%` }}
//           />
//         </div>
//         {pct === 100 && <CheckCircle2 size={14} className="fill-[#8DC63F] text-white flex-shrink-0" />}
//       </div>
//     );
//   }

//   // practice / interpret / test — no completionSource
//   return r.done ? (
//     <div className="flex items-center gap-1 text-[#8DC63F] flex-shrink-0">
//       <CheckCircle2 size={15} className="fill-[#8DC63F] text-white" />
//       <span className="text-[11px] font-semibold">Completed</span>
//     </div>
//   ) : (
//     <ChevronRight size={16} className="text-gray-300 group-hover:text-[#8DC63F] transition-colors flex-shrink-0" />
//   );
// }

// // ─── RESOURCE ICON ────────────────────────────────────────────────────────────

// function ResourceIcon({ r }) {
//   const meta = TYPE_META[r.type] || TYPE_META.resource;

//   if (isMindSpark(r.name)) {
//     return (
//       <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 bg-yellow-50 border border-yellow-200">
//         <Zap size={16} className="text-yellow-500" />
//       </div>
//     );
//   }
//   if (isOBBooster(r.topic)) {
//     return (
//       <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 bg-pink-50 border border-pink-200">
//         <Puzzle size={16} className="text-pink-500" />
//       </div>
//     );
//   }

//   const Icon = meta.icon;
//   return (
//     <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${meta.bg} ${meta.border} border`}>
//       <Icon size={16} className={meta.color} />
//     </div>
//   );
// }

// // ─── TYPE BADGE ───────────────────────────────────────────────────────────────

// function ResourceTypeBadge({ r }) {
//   if (isMindSpark(r.name)) {
//     return (
//       <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 bg-yellow-50 text-yellow-600 border border-yellow-200">
//         Mind Sparks
//       </span>
//     );
//   }
//   if (isOBBooster(r.topic)) {
//     return (
//       <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 bg-pink-50 text-pink-500 border border-pink-200">
//         OB Booster
//       </span>
//     );
//   }

//   const meta = TYPE_META[r.type] || TYPE_META.resource;
//   return (
//     <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${meta.bg} ${meta.color} border ${meta.border}`}>
//       {meta.label}
//     </span>
//   );
// }

// // ─── RESOURCE ROW ─────────────────────────────────────────────────────────────

// function ResourceRow({ r }) {
//   const done = isResourceDone(r);
//   const isPractice = r.type === 'practice';
//   const isInterpret = r.type === 'interpret';
//   const showLog = isPractice && practiceShowsLog(r.name);
//   const showFeedback = isPractice && practiceShowsFeedback(r.name);
//   const hasInterpretScore = isInterpret && !!STATIC_INTERPRET_SCORES[r.name];
//   const isExpandable = showLog || hasInterpretScore;

//   const [expanded, setExpanded] = React.useState(false);

//   const reattemptCount = r.reAttempts?.length > 1 ? r.reAttempts.length - 1 : 0;

//   // Inline score pill for interpret rows
//   const interpretScore = isInterpret ? STATIC_INTERPRET_SCORES[r.name] : null;

//   return (
//     <div className={`rounded-xl border bg-white transition-all
//       ${done
//         ? 'border-[#8DC63F]/40 bg-[#8DC63F]/[0.02]'
//         : 'border-gray-200'
//       }
//       ${isExpandable ? 'hover:shadow-sm' : ''}
//     `}>
//       {/* Main row */}
//       <div
//         onClick={() => isExpandable && setExpanded(p => !p)}
//         className={`flex items-center gap-3 p-3 group
//           ${isExpandable ? 'cursor-pointer' : 'cursor-default'}
//         `}
//       >
//         <ResourceIcon r={r} />
//         <div className="flex-1 min-w-0">
//           <p className={`text-sm font-medium truncate
//             ${done && r.completionSource === 'progress'
//               ? 'text-gray-400'
//               : 'text-gray-700 group-hover:text-[#8DC63F]'
//             }`}
//           >
//             {r.name}
//           </p>
//           {/* Reattempt badge for P1–P4 */}
//           {showLog && reattemptCount > 0 && (
//             <div className="flex items-center gap-1 mt-0.5">
//               <RotateCcw size={10} className="text-amber-500" />
//               <span className="text-[10px] text-amber-600 font-medium">{reattemptCount} re-attempt{reattemptCount !== 1 ? 's' : ''}</span>
//             </div>
//           )}
//         </div>
//         <ResourceTypeBadge r={r} />

//         {/* Inline score pill for interpret rows */}
//         {interpretScore && (
//           <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border flex-shrink-0
//             ${interpretScore.score / interpretScore.total >= 0.8
//               ? 'bg-[#8DC63F]/10 border-[#8DC63F]/30'
//               : interpretScore.score / interpretScore.total >= 0.5
//                 ? 'bg-amber-50 border-amber-200'
//                 : 'bg-red-50 border-red-200'
//             }`}>
//             <span className={`text-xs font-bold
//               ${interpretScore.score / interpretScore.total >= 0.8
//                 ? 'text-[#8DC63F]'
//                 : interpretScore.score / interpretScore.total >= 0.5
//                   ? 'text-amber-500'
//                   : 'text-red-500'
//               }`}>
//               {interpretScore.score}/{interpretScore.total}
//             </span>
//           </div>
//         )}

//         {/* Feedback indicator badge for P3/P4 */}
//         {showFeedback && (
//           <span className="flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-500 border border-blue-200 flex-shrink-0">
//             <MessageSquare size={9} />
//             Feedback
//           </span>
//         )}

//         <CompletionStatus r={r} />

//         {/* Expand chevron */}
//         {isExpandable && (
//           <div className={`flex-shrink-0 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}>
//             <ChevronDown size={15} className={expanded ? 'text-[#8DC63F]' : 'text-gray-300'} />
//           </div>
//         )}
//       </div>

//       {/* Expanded panel */}
//       {isExpandable && expanded && (
//         <div className="px-3 pb-3">
//           {isInterpret
//             ? <ImageInterpretExpandedPanel r={r} />
//             : <PracticeExpandedPanel r={r} showFeedback={showFeedback} />
//           }
//         </div>
//       )}
//     </div>
//   );
// }

// // ─── TOPIC ACCORDION ─────────────────────────────────────────────────────────

// function TopicAccordion({ topic, items, isOpen, onToggle }) {
//   const TopicIcon = TOPIC_ICONS[topic] || BookOpen;
//   const topicDone = items.filter(isResourceDone).length;
//   const pct = items.length ? Math.round((topicDone / items.length) * 100) : 0;

//   return (
//     <div className="mb-3">
//       <button
//         onClick={onToggle}
//         className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border transition-all cursor-pointer
//           ${isOpen
//             ? 'border-[#8DC63F] bg-[#8DC63F]/5'
//             : 'border-gray-200 bg-white hover:border-[#8DC63F]/50 hover:bg-[#8DC63F]/[0.02]'
//           }`}
//       >
//         <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors
//           ${isOpen ? 'bg-[#8DC63F] text-white' : 'bg-gray-100 text-gray-400'}`}>
//           <TopicIcon size={15} />
//         </div>
//         <div className="flex-1 text-left">
//           <p className={`text-sm font-semibold transition-colors ${isOpen ? 'text-[#8DC63F]' : 'text-gray-700'}`}>
//             {topic}
//           </p>
//           <p className="text-[11px] text-gray-400 mt-0.5">{topicDone}/{items.length} completed</p>
//         </div>
//         <div className="w-20 bg-gray-100 rounded-full h-1.5 flex-shrink-0">
//           <div
//             className="h-1.5 rounded-full bg-[#8DC63F] transition-all duration-500"
//             style={{ width: `${pct}%` }}
//           />
//         </div>
//         {isOpen
//           ? <ChevronDown size={16} className="text-[#8DC63F] flex-shrink-0" />
//           : <ChevronRight size={16} className="text-gray-300 flex-shrink-0" />
//         }
//       </button>

//       {isOpen && (
//         <div className="mt-2 flex flex-col gap-2 pl-4 border-l-2 border-[#8DC63F]/20 ml-4">
//           {items.map(r => <ResourceRow key={r.id} r={r} />)}
//         </div>
//       )}
//     </div>
//   );
// }

// // ─── TYPE SECTION ─────────────────────────────────────────────────────────────

// function TypeSection({ typeKey, accordions, directRows, flatList, openTopics, onToggleTopic }) {
//   const meta = TYPE_META[typeKey] || TYPE_META.resource;
//   const Icon = meta.icon;
//   const total = accordions.reduce((s, g) => s + g.items.length, 0) + directRows.length;

//   return (
//     <div className="mb-6">
//       {/* Section header */}
//       <div className="flex items-center gap-2 mb-3">
//         <Icon size={13} className={meta.color} />
//         <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
//           {meta.label}
//         </span>
//         <div className="flex-1 h-px bg-gray-100" />
//         <span className="text-[10px] text-gray-400">{total}</span>
//       </div>

//       {flatList ? (
//         <div className="flex flex-col gap-2">
//           {directRows.map(r => <ResourceRow key={r.id} r={r} />)}
//         </div>
//       ) : (
//         <>
//           {accordions.map(({ topic, items }) => (
//             <TopicAccordion
//               key={topic}
//               topic={topic}
//               items={items}
//               isOpen={!!openTopics[`${typeKey}::${topic}`]}
//               onToggle={() => onToggleTopic(`${typeKey}::${topic}`)}
//             />
//           ))}
//           {directRows.length > 0 && (
//             <div className="flex flex-col gap-2 mt-1">
//               {directRows.map(r => <ResourceRow key={r.id} r={r} />)}
//             </div>
//           )}
//         </>
//       )}
//     </div>
//   );
// }

// // ─── MAIN COMPONENT ───────────────────────────────────────────────────────────

// function MyLearning() {
//   const [buttonOpen, setButtonOpen] = React.useState(true);
//   const [loading, setLoading] = React.useState(true);
//   const [error, setError] = React.useState(null);

//   const [certs, setCerts] = React.useState([]);
//   const [modules, setModules] = React.useState({});
//   const [resources, setResources] = React.useState({});

//   const [activeCert, setActiveCert] = React.useState('');
//   const [activeModule, setActiveModule] = React.useState('');
//   const [activeFilter, setActiveFilter] = React.useState('all');
//   const [search, setSearch] = React.useState('');
//   const [openTopics, setOpenTopics] = React.useState({});

//   // ── Auth ───────────────────────────────────────────────────────────────────
//   const token = localStorage.getItem('user_token');
//   let decoded = null;
//   try { decoded = token ? jwtDecode(token) : null; } catch (_) { }
//   const traineeId = decoded?.id || decoded?.sub || decoded?.userId || localStorage.getItem('people_id');

//   // ── Fetch ──────────────────────────────────────────────────────────────────
//   React.useEffect(() => {
//     if (!traineeId || !token) return;
//     setLoading(true);
//     setError(null);

//     fetch(`${BASE_URL}/api/v1/trainee/${traineeId}?isVr=false`, {
//       headers: { Authorization: `Bearer ${token}` },
//     })
//       .then(res => {
//         if (!res.ok) throw new Error(`HTTP ${res.status}`);
//         return res.json();
//       })
//       .then(json => {
//         const transformed = transformApiData(json);
//         setCerts(transformed.certs);
//         setModules(transformed.modules);
//         setResources(transformed.resources);

//         const firstCert = transformed.certs[0];
//         if (firstCert) {
//           setActiveCert(firstCert.id);
//           const firstMods = transformed.modules[firstCert.id] || [];
//           const firstUnlocked = firstMods.find(m => !m.locked);
//           setActiveModule(firstUnlocked?.id || firstMods[0]?.id || '');
//         }
//       })
//       .catch(err => setError(err.message))
//       .finally(() => setLoading(false));
//   }, [traineeId, token]);

//   if (!decoded?.role) return <Navigate to="/" replace />;

//   // ── Handlers ───────────────────────────────────────────────────────────────
//   const toggleTopic = key =>
//     setOpenTopics(prev => ({ ...prev, [key]: !prev[key] }));

//   const handleCertChange = certId => {
//     setActiveCert(certId);
//     const mods = modules[certId] || [];
//     const firstUnlocked = mods.find(m => !m.locked);
//     setActiveModule(firstUnlocked?.id || mods[0]?.id || '');
//     setActiveFilter('all');
//     setSearch('');
//     setOpenTopics({});
//   };

//   const handleModuleChange = mod => {
//     if (mod.locked) return;
//     setActiveModule(mod.id);
//     setActiveFilter('all');
//     setSearch('');
//     setOpenTopics({});
//   };

//   // ── Derived ────────────────────────────────────────────────────────────────
//   const currentModules = modules[activeCert] || [];
//   const allRes = resources[activeModule] || [];
//   const activeModMeta = currentModules.find(m => m.id === activeModule);

//   const doneCount = activeModMeta?.done ?? 0;
//   const totalCount = activeModMeta?.total ?? 0;
//   const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;

//   const filtered = allRes.filter(r => {
//     const matchType = activeFilter === 'all' || r.type === activeFilter;
//     const matchSearch = r.name.toLowerCase().includes(search.toLowerCase());
//     return matchType && matchSearch;
//   });

//   // ── Build sections ─────────────────────────────────────────────────────────
//   const SECTION_ORDER = ['resource', 'practice', 'interpret', 'test'];

//   const byType = filtered.reduce((acc, r) => {
//     if (!acc[r.type]) acc[r.type] = [];
//     acc[r.type].push(r);
//     return acc;
//   }, {});

//   const sections = SECTION_ORDER
//     .filter(typeKey => byType[typeKey]?.length > 0)
//     .map(typeKey => {
//       const isFlat = typeKey === 'interpret' || typeKey === 'test';
//       if (isFlat) {
//         return { typeKey, flatList: true, accordions: [], directRows: byType[typeKey] };
//       }
//       const { accordions, directRows } = buildTopicGroups(byType[typeKey]);
//       return { typeKey, flatList: false, accordions, directRows };
//     });

//   // ── Render ─────────────────────────────────────────────────────────────────
//   return (
//     <div className="flex flex-col min-h-screen bg-gray-50">

//       <div className="fixed top-0 left-0 w-full z-10 h-12 shadow bg-white">
//         <NavBar />
//       </div>

//       <div className="flex flex-grow pt-12">
//         <div>
//           <SideBar handleButtonOpen={() => setButtonOpen(p => !p)} buttonOpen={buttonOpen} />
//         </div>

//         <div className={`${buttonOpen ? 'ms-[221px]' : 'ms-[55.5px]'} flex-grow`}>

//           {/* Breadcrumb */}
//           <div className="text-gray-500 bg-white px-3 py-2 flex items-center gap-2 border-b text-sm">
//             <LayoutDashboard size={15} />
//             Dashboard /
//             <Notebook size={15} />
//             <span className="text-gray-500 font-medium">My Learning</span>
//           </div>

//           <div className="p-5">

//             {loading && (
//               <div className="flex items-center justify-center py-24 text-gray-400">
//                 <Loader2 size={32} className="animate-spin mr-3" />
//                 <span className="text-sm">Loading your learning data…</span>
//               </div>
//             )}

//             {error && !loading && (
//               <div className="flex flex-col items-center justify-center py-24 text-red-400">
//                 <p className="text-sm font-medium">Failed to load data</p>
//                 <p className="text-xs mt-1 text-gray-400">{error}</p>
//               </div>
//             )}

//             {!loading && !error && (
//               <>
//                 {/* Cert tabs */}
//                 <div className="flex items-center gap-3 mb-5">
//                   {certs.map(cert => (
//                     <button
//                       key={cert.id}
//                       onClick={() => handleCertChange(cert.id)}
//                       className={`px-5 py-1.5 rounded-2xl border text-sm font-medium cursor-pointer transition-colors
//                         ${activeCert === cert.id
//                           ? 'bg-[#8DC63F] text-white border-[#8DC63F]'
//                           : 'border-[#8DC63F] text-[#8DC63F] hover:bg-[#8DC63F] hover:text-white'
//                         }`}
//                     >
//                       {cert.label}
//                     </button>
//                   ))}
//                 </div>

//                 <div className="grid grid-cols-3 gap-5">

//                   {/* Col 1 — Module list */}
//                   <div className="col-span-1 border rounded-xl bg-white p-4">
//                     <p className="text-sm font-semibold text-gray-700 mb-3">Modules</p>

//                     <div className="flex flex-col gap-2">
//                       {currentModules.map(mod => {
//                         const isActive = activeModule === mod.id;
//                         const modPct = mod.total ? Math.round((mod.done / mod.total) * 100) : 0;
//                         return (
//                           <button
//                             key={mod.id}
//                             onClick={() => handleModuleChange(mod)}
//                             disabled={mod.locked}
//                             className={`w-full text-left p-3 rounded-lg border transition-all
//                               ${mod.locked
//                                 ? 'opacity-40 cursor-not-allowed bg-gray-50 border-gray-200'
//                                 : isActive
//                                   ? 'border-[#8DC63F] bg-[#8DC63F]/5 cursor-pointer'
//                                   : 'border-gray-200 hover:border-[#8DC63F] hover:bg-[#8DC63F]/5 cursor-pointer'
//                               }`}
//                           >
//                             <div className="flex justify-between items-center mb-1.5">
//                               <span className={`text-sm font-medium ${isActive ? 'text-[#8DC63F]' : 'text-gray-700'}`}>
//                                 {mod.label}
//                               </span>
//                               {mod.locked
//                                 ? <Lock size={13} className="text-gray-400" />
//                                 : (
//                                   <span className={`text-xs ${isActive ? 'text-[#8DC63F] font-semibold' : 'text-gray-400'}`}>
//                                     {mod.done}/{mod.total}
//                                   </span>
//                                 )
//                               }
//                             </div>
//                             {!mod.locked && (
//                               <div className="w-full bg-gray-100 rounded-full h-1.5">
//                                 <div
//                                   className="h-1.5 rounded-full bg-[#8DC63F] transition-all duration-500"
//                                   style={{ width: `${modPct}%` }}
//                                 />
//                               </div>
//                             )}
//                             {mod.locked && (
//                               <p className="text-[10px] text-gray-400 mt-0.5">Coming soon</p>
//                             )}
//                           </button>
//                         );
//                       })}
//                     </div>

//                     {activeModMeta && !activeModMeta.locked && (
//                       <div className="mt-4 pt-4 border-t">
//                         <div className="flex justify-between items-center mb-1.5">
//                           <span className="text-xs text-gray-500">{activeModMeta.label}</span>
//                           <span className="text-xs font-semibold text-[#8DC63F]">{pct}%</span>
//                         </div>
//                         <div className="w-full bg-gray-100 rounded-full h-2">
//                           <div
//                             className="h-2 rounded-full bg-[#8DC63F] transition-all duration-500"
//                             style={{ width: `${pct}%` }}
//                           />
//                         </div>
//                         <p className="text-[11px] text-gray-400 mt-1.5">
//                           {doneCount} of {totalCount} resources completed
//                         </p>
//                       </div>
//                     )}
//                   </div>

//                   {/* Col 2-3 — Resource list */}
//                   <div className="col-span-2">

//                     {/* Filter + search */}
//                     <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
//                       <div className="flex items-center gap-2 flex-wrap">
//                         {TYPE_FILTERS.map(f => (
//                           <button
//                             key={f.id}
//                             onClick={() => setActiveFilter(f.id)}
//                             className={`px-3 py-1.5 rounded-2xl border text-xs font-medium cursor-pointer transition-colors
//                               ${activeFilter === f.id
//                                 ? 'bg-[#8DC63F] text-white border-[#8DC63F]'
//                                 : 'border-[#8DC63F] text-[#8DC63F] hover:bg-[#8DC63F] hover:text-white'
//                               }`}
//                           >
//                             {f.label}
//                           </button>
//                         ))}
//                       </div>
//                       <div className="relative">
//                         <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
//                         <input
//                           type="text"
//                           placeholder="Search resources…"
//                           value={search}
//                           onChange={e => setSearch(e.target.value)}
//                           className="pl-8 pr-3 py-1.5 text-xs border border-gray-200 rounded-lg outline-none focus:border-[#8DC63F] w-48 transition-colors"
//                         />
//                       </div>
//                     </div>

//                     {/* Empty state */}
//                     {filtered.length === 0 && (
//                       <div className="flex flex-col items-center justify-center py-16 text-gray-400 border rounded-xl bg-white">
//                         <BookOpen size={36} className="mb-3 text-gray-300" />
//                         <p className="text-sm font-medium">No resources found</p>
//                         <p className="text-xs mt-1">Try adjusting your filter or search</p>
//                       </div>
//                     )}

//                     {/* Sections */}
//                     {sections.map(({ typeKey, flatList, accordions, directRows }) => (
//                       <TypeSection
//                         key={typeKey}
//                         typeKey={typeKey}
//                         flatList={flatList}
//                         accordions={accordions}
//                         directRows={directRows}
//                         openTopics={openTopics}
//                         onToggleTopic={toggleTopic}
//                       />
//                     ))}

//                   </div>
//                 </div>
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default MyLearning;


//the above code is working good
import { jwtDecode } from 'jwt-decode';
import React from 'react';
import { Navigate } from 'react-router-dom';
import NavBar from '../components/navBar';
import SideBar from '../components/sideBar';
import {
  LayoutDashboard, Notebook, BookOpen, Dumbbell, Eye, ClipboardCheck,
  CheckCircle2, Lock, ChevronRight, ChevronDown, FileText, Brain,
  Ruler, Search, Zap, Puzzle, Loader2, History, MessageSquare,
  Calendar, Target, CheckCheck, X, RotateCcw, StickyNote, Trophy,
} from 'lucide-react';
import APP_URL from '../API/config';

// ─── CONSTANTS ────────────────────────────────────────────────────────────────

const BASE_URL = APP_URL || '';
const BATCH_API_BASE = `${BASE_URL}/api/v1/batch-individual`;
const CERT_LABEL_MAP = {
  '8264bc83-1d80-47ac-aa6b-ca021ffb4ace': 'BTC',
  '24d9e2c4-42b0-4133-b801-d8cace4600f5': 'UFC',
};

const stripLearningResourceSuffix = (value = '') =>
  String(value)
    .replace(/\s*-\s*LR\s*\(LMS Animation\)\s*$/i, '')
    .replace(/\s*-\s*LR\s*$/i, '')
    .trim();

const normalizeSortKey = (value = '') =>
  stripLearningResourceSuffix(value)
    .toLowerCase()
    .replace(/\s*\/\s*/g, '/')
    .replace(/\s+/g, ' ')
    .trim();

const normalizeModuleSortLabel = (value = '') => {
  const normalized = normalizeSortKey(value);
  if (!normalized) return '';

  if (/\b(bpd|hc)\b/.test(normalized) || /fetal head/.test(normalized)) {
    return 'BPD & HC';
  }
  if (/^ac\b/.test(normalized) || /abdominal circumference/.test(normalized) || /fetal abdomen/.test(normalized)) {
    return 'AC';
  }
  if (/^fl\b/.test(normalized) || /femur/.test(normalized)) {
    return 'FL';
  }
  if (/principles? of ultrasound/.test(normalized)) {
    return 'Principles of ultrasound';
  }
  if (/probe movements?/.test(normalized)) {
    return 'Probe Movements';
  }
  if (/knobology/.test(normalized)) {
    return 'Knobology';
  }
  if (/morphology/.test(normalized)) {
    return 'Morphology';
  }

  return String(value).trim();
};

const RESOURCE_ORDER = Object.fromEntries(
  Object.entries({
    'BPD & HC::Transthalamic Plane': 1,
    'BPD & HC::Bi-Parietal Diameter': 2,
    'BPD & HC::Head Circumference': 3,
    'BPD & HC::Significance': 4,

    'BPD & HC::Anatomical Landmarks and Significance': 1,
    'BPD & HC::Anatomical Landmarks of the Transthalamic Plane': 1,
    'BPD & HC::Geometric Shapes, Key Landmarks & Significance': 2,
    'BPD & HC::Geometric shapes of key landmarks and their significance': 2,
    'BPD & HC::Mind Sparks - Anatomical Landmarks': 3,
    'BPD & HC::MindSparks - Anatomical Landmarks': 3,
    'BPD & HC::MindSparks - Quiz': 3,

    'BPD & HC::Imaging the plane': 1,
    'BPD & HC::Imaging the Plane': 1,
    'BPD & HC::Finding the Fetal Presentation': 1,
    'BPD & HC::Finding the fetal presentation': 1,
    'BPD & HC::How to acquire the transthalamic plane': 2,
    'BPD & HC::How To Acquire The Transthalamic Plane': 2,
    'BPD & HC::Interaction - Fetal Head Scanning Activity': 2,
    'BPD & HC::Mind Sparks - Picture Pick': 4,
    'BPD & HC:: How To Image The Plane': 4,

    'BPD & HC::How to Measure BPD': 1,
    'BPD & HC::How To Measure BPD': 1,
    'BPD & HC::How to Measure HC': 2,
    'BPD & HC::How To Measure HC': 2,

    'BPD & HC::Plane Acquisition Challenges & Common Errors': 1,
    'BPD & HC::Plane Acquisition Challenges and Common Errors': 1,
    'BPD & HC::Plane Acquisition Challenges and Common Measurement Errors': 1,
    'BPD & HC::Plane Acquisition Challenges': 1,
    'BPD & HC::Artifacts': 2,
    'BPD & HC::Common Measurement Errors': 3,
    'BPD & HC::MindSparks - Picture Pick': 2,

    'BPD & HC::Image Diagnosis': 1,
    'BPD & HC::Percentile Chart & Significance': 2,
    'BPD & HC::Percentile Charts & Significance': 2,
    'BPD & HC::Percentile Charts  & Significance': 2,
    'BPD & HC::BPD Chart': 3,
    'BPD & HC::HC Chart': 4,
    'BPD & HC::Mind Sparks - Chart Interpretation': 5,
    'BPD & HC::MindSparks - Yes/No': 5,

    'BPD & HC::Image Selection': 1,
    'BPD & HC::Picture Pick': 2,
    'BPD & HC::Visual Recognition': 3,
    'BPD & HC::True / False': 4,
    'BPD & HC::True/False': 4,
    'BPD & HC::Wordsearch': 5,
    'BPD & HC::Word Search': 5,

    'AC::AC Introduction': 1,
    'AC::Transabdominal plane': 2,
    'AC::Abdominal circumference': 2,
    'AC::Transabdominal plane & Abdominal circumference': 2,
    'AC::Significance': 3,

    'AC::Anatomical landmarks': 1,
    'AC::Anatomical landmarks of the transabdominal plane': 1,
    'AC::Anatomical Landmarks of the Transabdominal Plane': 1,
    'AC::Mind Sparks - Geometric landmarks': 1,
    'AC::Geometric shapes of key landmarks and their significance': 1,
    'AC::Mind Sparks - Anatomical Landmarks': 2,
    'AC::MindSparks - Quiz': 2,
    'AC::Mind Sparks - Quiz': 2,

    'AC::Imaging the plane': 1,
    'AC::Imaging the Plane': 1,
    'AC::Cephalic Presentation': 1,
    'AC::Breech Presentation': 2,
    'AC::Mind Sparks - Probe movements': 2,
    'AC::Mind Sparks - Probe Movements': 2,

    'AC::Measurement': 1,
    'AC::Measurements': 1,
    'AC::How to measure AC': 1,
    'AC::Ellipse method': 1,
    'AC::Two-diameter method': 1,
    'AC::Interaction - Landmark placement and measurement': 2,
    'AC::Interaction - Plane orientation and measurement': 2,
    'AC::Mind Sparks - Picture Pick': 3,

    'AC::Pitfalls': 1,
    'AC::Pit Falls': 1,
    'AC::Plane Acquisition Challenges': 1,
    'AC::Plane Acquisition Challenges and Common Errors': 1,
    'AC::Plane Acquisition Challenges and Common Measurement Errors': 1,
    'AC::Common Measurement Errors': 1,
    'AC::Artifacts': 3,

    'AC::Image Diagnosis': 1,
    'AC::AC chart': 1,
    'AC::AC Chart': 1,
    'AC::Mind Sparks - Chart Interpretation': 2,
    'AC::MindSparks - True/False': 2,
    'AC::Mind Sparks - True/False': 2,

    'AC::ALM - Crossword': 1,
    'AC::Crossword puzzle': 1,
    'AC::True/False': 2,
    'AC::Picture Pick': 3,

    'FL::FL Summary': 1,
    'FL::Introduction': 1,
    'FL::Fetal femur': 1,
    'FL::Femur': 1,
    'FL::Femur diaphysis': 2,
    'FL::Significance': 3,

    'FL::Anatomical landmarks': 1,
    'FL::Anatomical landmarks of the femur diaphysis plane': 1,
    'FL::Anatomical Landmarks of the femur diaphysis Plane': 1,
    'FL::Mind sparks - Geometric Landmarks': 1,
    'FL::Geometric shapes of key landmarks and their significance': 1,
    'FL::Anatomical landmarks End card': 2,
    'FL::Interaction - Femur Bone': 2,
    'FL::Mind Sparks - Anatomical Landmarks': 3,
    'FL::MindSparks - Quiz': 3,

    'FL::Imaging the plane': 1,
    'FL::How to acquire the femur diaphysis plane': 1,
    'FL::Breech Presentation': 1,
    'FL::Cephalic Presentation': 2,
    'FL::MindSparks - Probe movements': 2,
    'FL::Mind Sparks - Probe Movements': 2,

    'FL::Measurements': 1,
    'FL::Measurement': 1,
    'FL::How to measure FL': 1,
    'FL::Measurement of  FL': 1,
    'FL::Mind Sparks - Measurements': 2,
    'FL::MindSparks - Picture Pick': 2,

    'FL::Pitfalls in plane acquisition and measurement': 1,
    'FL::Pit Falls': 1,
    'FL::Plane Acquisition Challenges': 1,
    'FL::Plane Acquisition Challenges and Common Errors': 1,
    'FL::Plane acquisition errors': 1,
    'FL::Artifacts': 1,
    'FL::Common Measurement Errors': 1,
    'FL::Common measurement errors': 1,
    'FL::Mind Sparks - Errors - Picture pick': 2,

    'FL::Diagnosis': 1,
    'FL::Image Diagnosis': 1,
    'FL::Image diagnosis': 1,
    'FL::FL chart': 1,
    'FL::Mind Sparks - Chart Interpretation': 2,
    'FL::MindSparks - True/False': 2,

    'FL::Image Diagnosis - Picture Pick': 1,
    'FL::Picture Pick': 1,
    'FL::Imaging the plane - True/False': 2,
    'FL::True/False': 2,
    'FL::Crossword puzzle': 3,

    'Principles of ultrasound::Ultrasound wave physics': 1,
    'Principles of ultrasound::Generation of ultrasound waves': 2,
    'Principles of ultrasound::Ultrasound wave properties': 3,
    'Principles of ultrasound::Image Formation': 4,
    'Principles of ultrasound::Imaging modes': 5,
    'Principles of ultrasound::Interaction of ultrasound waves': 6,
    'Principles of ultrasound::Interaction': 7,
    'Principles of ultrasound::Interaction - ultrasound waves': 6,
    'Principles of ultrasound::7. iNTERACTION Activity': 8,
    'Principles of ultrasound::Echogenicity': 9,
    'Principles of ultrasound::Image Optimization': 10,
    'Principles of ultrasound::Artifacts': 12,

    'Probe Movements::Anatomy planes': 1,
    'Probe Movements::Anatomy Plane': 1,
    'Probe Movements::Mindsparks - Anatomical Plane - Quiz': 2,
    'Probe Movements::Mind Sparks - Anatomical Plane - Quiz': 2,
    'Probe Movements::Mindsparks - Drag & Drop': 2,
    'Probe Movements::Types of probe': 3,
    'Probe Movements::Types of Probe': 3,
    'Probe Movements::Interaction - Probe Selection': 4,
    'Probe Movements::Mind Sparks - Quiz': 5,
    'Probe Movements::Mindsparks - Quiz': 5,
    'Probe Movements::Probe Orientation': 6,
    'Probe Movements::Probe orientation': 6,
    'Probe Movements::Mind Sparks - Picture Pick': 7,
    'Probe Movements::Mindsparks - Picture Pick': 7,
    'Probe Movements::Probe Movements': 8,
    'Probe Movements::Mindsparks - Probe Movements': 9,
    'Probe Movements::Mindsparks - probe movements': 9,
    'Probe Movements::Mindsparks - Probe movements': 9,
    'Probe Movements::Mind Sparks - Probe Movements': 9,
    'Probe Movements::Drag & drop': 10,
    'Probe Movements::Drag & Drop': 10,
    'Probe Movements::Drag & Drop - Directional terms': 10,
    'Probe Movements::True/False': 11,
    'Probe Movements::True or False - Probe Orientation': 11,
    'Probe Movements::Probe movements - Real-time': 12,

    'Knobology::Ultrasound machine': 1,
    'Knobology::Overview of Ultrasound Machine': 1,
    'Knobology::Functions of Knobs': 1,
    'Knobology::Interaction - Ultrasound Machine Interaction': 2,
    'Knobology::Mind Sparks - Quiz': 4,
    'Knobology::Function of knobs': 1,
    'Knobology::Interaction - Knobology Interaction Activity': 3,
    'Knobology::Interaction - Knobology Optimization Activity': 3,
    'Knobology::Imaging modes': 1,
    'Knobology::Imaging Modes': 1,
    'Knobology::MindSparks - Imaging Modes - True / False': 2,
    'Knobology::MindSparks - True / False': 2,
    'Knobology::Knobs - Match': 1,
    'Knobology::Match': 1,
    'Knobology::Knobs & Machine - Crossword Puzzle': 2,
    'Knobology::Crossword': 2,

    'Morphology::Image Formation & Sector Orientation': 1,
    'Morphology::Image Formation and Sector Orientation': 1,
    'Morphology::Mind Sparks - MCQs': 2,
    'Morphology::3D to 2D Imaging': 1,
    'Morphology::Mind Sparks - Scanning': 2,
    'Morphology::2D to 3D Imaging': 1,
    'Morphology::Interaction - Spin Wheel': 2,
    'Morphology::Mind Sparks - Picture Pick': 3,
    'Morphology::Chatbot': 1,
    'Morphology::3D to 2D Prediction': 2,
  }).map(([key, value]) => [normalizeSortKey(key), value])
);

const isPrinciplesOfUltrasoundScope = (value = '') => normalizeModuleSortLabel(value) === 'Principles of ultrasound';
const isProbeMovementsScope = (value = '') => normalizeModuleSortLabel(value) === 'Probe Movements';
const isMorphologyScope = (value = '') => normalizeModuleSortLabel(value) === 'Morphology';
// BPD & HC is intentionally database-driven so one display_order change is
// reflected consistently by My Learning and the API.
const isMappedOrderScope = (value = '') => ['AC', 'Probe Movements', 'Knobology', 'Morphology'].includes(normalizeModuleSortLabel(value));

const getAcResourceSortIndex = (topic, resourceName) => {
  const normalizedTopic = normalizeSortKey(topic);
  const normalizedName = normalizeSortKey(resourceName);

  if (['fetal abdomen', 'ac - fetal abdomen', 'fetal abdomen'].includes(normalizedTopic)) {
    if (normalizedName === normalizeSortKey('AC Introduction')) return 1;
    if (
      normalizedName === normalizeSortKey('Transabdominal plane') ||
      normalizedName === normalizeSortKey('Abdominal circumference') ||
      normalizedName === normalizeSortKey('Transabdominal plane & Abdominal circumference')
    ) return 2;
    if (normalizedName === normalizeSortKey('Significance')) return 3;
  }

  if (normalizedTopic === normalizeSortKey('Anatomical Landmarks') || normalizedTopic === normalizeSortKey('Anatomical landmarks')) {
    if (
      normalizedName === normalizeSortKey('Geometric shapes of key landmarks and their significance') ||
      normalizedName === normalizeSortKey('Mind Sparks - Geometric landmarks') ||
      normalizedName === normalizeSortKey('Anatomical landmarks') ||
      normalizedName === normalizeSortKey('Anatomical landmarks of the transabdominal plane') ||
      normalizedName === normalizeSortKey('Anatomical Landmarks of the Transabdominal Plane')
    ) return 1;
    if (
      normalizedName === normalizeSortKey('MindSparks - Quiz') ||
      normalizedName === normalizeSortKey('Mind Sparks - Quiz') ||
      normalizedName === normalizeSortKey('Mind Sparks - Anatomical Landmarks')
    ) return 2;
  }

  if (normalizedTopic === normalizeSortKey('Imaging the Plane') || normalizedTopic === normalizeSortKey('Imaging the plane') || normalizedTopic === normalizeSortKey('Imaging the transabdominal plane')) {
    if (
      normalizedName === normalizeSortKey('Imaging the plane') ||
      normalizedName === normalizeSortKey('Imaging the Plane') ||
      normalizedName === normalizeSortKey('How to acquire the transabdominal plane')
    ) return 1;
    if (
      normalizedName === normalizeSortKey('Mind Sparks - Probe movements') ||
      normalizedName === normalizeSortKey('Mind Sparks - Probe Movements') ||
      normalizedName === normalizeSortKey('MindSparks - Probe movements')
    ) return 2;
  }

  if (normalizedTopic === normalizeSortKey('Measurement') || normalizedTopic === normalizeSortKey('Measurements')) {
    if (
      normalizedName === normalizeSortKey('Measurement') ||
      normalizedName === normalizeSortKey('Measurements') ||
      normalizedName === normalizeSortKey('How to measure AC') ||
      normalizedName === normalizeSortKey('Ellipse method') ||
      normalizedName === normalizeSortKey('Two-diameter method')
    ) return 1;
    if (
      normalizedName === normalizeSortKey('Interaction - Plane orientation and measurement') ||
      normalizedName === normalizeSortKey('Interaction - Landmark placement and measurement')
    ) return 2;
    if (
      normalizedName === normalizeSortKey('MindSparks - Picture Pick') ||
      normalizedName === normalizeSortKey('Mind Sparks - Picture Pick')
    ) return 3;
  }

  if (
    normalizedTopic === normalizeSortKey('Pitfalls in Plane Acquisition and Measurement') ||
    normalizedTopic === normalizeSortKey('Plane Acquisition Challenges and Common Errors') ||
    normalizedTopic === normalizeSortKey('Plane Acquisition Challenges and Common Measurement Errors') ||
    normalizedTopic === normalizeSortKey('Pitfalls') ||
    normalizedTopic === normalizeSortKey('Pit Falls')
  ) {
    if (
      normalizedName === normalizeSortKey('Plane Acquisition Challenges and Common Errors') ||
      normalizedName === normalizeSortKey('Plane Acquisition Challenges and Common Measurement Errors') ||
      normalizedName === normalizeSortKey('Plane Acquisition Challenges') ||
      normalizedName === normalizeSortKey('Common Measurement Errors')
    ) return 1;
    if (
      normalizedName === normalizeSortKey('MindSparks - Picture Pick') ||
      normalizedName === normalizeSortKey('Mind Sparks - Picture Pick')
    ) return 2;
  }

  if (normalizedTopic === normalizeSortKey('Image Diagnosis') || normalizedTopic === normalizeSortKey('Image diagnosis')) {
    if (
      normalizedName === normalizeSortKey('AC chart') ||
      normalizedName === normalizeSortKey('AC Chart') ||
      normalizedName === normalizeSortKey('Image Diagnosis')
    ) return 1;
    if (
      normalizedName === normalizeSortKey('MindSparks - True/False') ||
      normalizedName === normalizeSortKey('Mind Sparks - True/False') ||
      normalizedName === normalizeSortKey('Mind Sparks - Chart Interpretation')
    ) return 2;
  }

  if (normalizedTopic === normalizeSortKey('OB Boosters')) {
    if (normalizedName === normalizeSortKey('Crossword puzzle') || normalizedName === normalizeSortKey('ALM - Crossword')) return 1;
    if (normalizedName === normalizeSortKey('True/False')) return 2;
    if (normalizedName === normalizeSortKey('Picture Pick')) return 3;
  }

  return undefined;
};

const getResourceSortIndex = (moduleLabel, resourceName, displayOrder, topic = '') => {
  if (normalizeModuleSortLabel(moduleLabel) === 'AC') {
    const acOrder = getAcResourceSortIndex(topic, resourceName);
    if (acOrder !== undefined) {
      return acOrder;
    }
  }

  if (
    isProbeMovementsScope(moduleLabel) &&
    normalizeSortKey(topic) === normalizeSortKey('Echo Dose') &&
    normalizeSortKey(resourceName) === normalizeSortKey('Probe movements')
  ) {
    return 12;
  }

  const mappedOrder = RESOURCE_ORDER[normalizeSortKey(`${moduleLabel}::${resourceName}`)];
  const probeMovementsMappedOrder = isProbeMovementsResourceAlias(resourceName)
    ? RESOURCE_ORDER[normalizeSortKey(`Probe Movements::${resourceName}`)]
    : undefined;

  if (isMappedOrderScope(moduleLabel) && mappedOrder !== undefined) {
    return mappedOrder;
  }

  return Number.isFinite(Number(displayOrder))
    ? Number(displayOrder)
    : (mappedOrder ?? probeMovementsMappedOrder ?? 999);
};

const getTopicSortIndex = (moduleLabel, topic) => {
  const scopedTopicOrder = TOPIC_ORDER_BY_MODULE[normalizeSortKey(moduleLabel)] || TOPIC_ORDER_INDEX;
  const topicIndex = scopedTopicOrder[normalizeSortKey(topic)] ?? 999;
  return topicIndex === -1 ? 999 : topicIndex;
};

const NON_RESOURCE_ORDER = {
  interpret: Object.fromEntries(
    Object.entries({
      'Find the Image': 1,
      'Annotation: Drag and Drop': 2,
      'Annotation 1': 2,
      'Annotation: Label and Name': 3,
      'Annotation 2': 3,
      'Measurement': 4,
    }).map(([key, value]) => [normalizeSortKey(key), value])
  ),
  practice: Object.fromEntries(
    Object.entries({
      'Practice 1': 1,
      'Practice 2': 2,
      'Practice 3': 3,
      'Practice 4': 4,
    }).map(([key, value]) => [normalizeSortKey(key), value])
  ),
  test: Object.fromEntries(
    Object.entries({
      'Test 1': 1,
      'Test 2': 2,
    }).map(([key, value]) => [normalizeSortKey(key), value])
  ),
  challenge: Object.fromEntries(
    Object.entries({
      'Probe Selection and Orientations': 1,
      'Probe Movements': 2,
      'Find the Optimal Image': 1,
      'Image Optimization': 2,
      'Sector Orientation and Directional Terms': 1,
      'Ultrasound Spatial Visualization': 2,
    }).map(([key, value]) => [normalizeSortKey(key), value])
  ),
};

const TYPE_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'resource', label: 'Learning Resource' },
  { id: 'practice', label: 'Practice' },
  { id: 'interpret', label: 'Image Interpretation' },
  { id: 'test', label: 'Test' },
];

const UFC_TYPE_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'resource', label: 'Learning Resource' },
  { id: 'challenge', label: 'Challenges' },
];
const UFC_CERTIFICATION_TEST_ID = '__ufc_certification_test__';
const UFC_CERTIFICATION_TEST_TOPICS = [
  {
    id: 'scanning-room-orientation',
    title: 'Scanning Room Orientation',
    kind: 'step',
    matchers: ['scanning room orientation'],
    maxMarks: null,
  },
  {
    id: 'challenge-1',
    title: 'Challenge 1 - Scan Setup Mission',
    shortTitle: 'Challenge 1 - Scan Setup Mission',
    kind: 'challenge',
    scoreField: 'challenge_1_score',
    matchers: ['scan setup mission', 'challenge 1 - scan setup'],
    maxMarks: 6,
  },
  {
    id: 'challenge-2',
    title: 'Challenge 2 - Probe Control Mission ',
    shortTitle: 'Challenge 2 - Probe Control Mission',
    kind: 'challenge',
    scoreField: 'challenge_2_score',
    matchers: ['probe control mission', 'challenge 2 - probe control'],
    maxMarks: 6,
  },
  {
    id: 'challenge-3',
    title: 'Challenge 3 - Image Optimization Mission ',
    shortTitle: 'Challenge 3 - Image Optimization Mission',
    kind: 'challenge',
    scoreField: 'challenge_3_score',
    matchers: ['image optimization mission', 'challenge 3 - image optimization'],
    maxMarks: 7,
  },
  {
    id: 'final-step',
    title: 'Final Step - Report Review and Patient Communication',
    kind: 'step',
    matchers: ['report review and patient communication', 'final step - report review'],
    maxMarks: null,
  },
  {
    id: 'summary',
    title: 'Certification Summary Dashboard',
    kind: 'summary',
    matchers: ['certification summary dashboard'],
    maxMarks: 19,
  },
];

const RESOURCE_TYPE_MAP = {
  'Learning Resource': 'resource',
  'Practice': 'practice',
  'Image Interpretation': 'interpret',
  'Test': 'test',
  'Challenge': 'challenge',
  'Challenges': 'challenge',
  'CHALLENGE': 'challenge',
};

const getResourceTypeKey = resourceType => {
  const rawType = String(resourceType || '').trim();
  if (RESOURCE_TYPE_MAP[rawType]) return RESOURCE_TYPE_MAP[rawType];
  if (rawType.toLowerCase() === 'learning resource') return 'resource';
  if (rawType.toLowerCase() === 'image interpretation') return 'interpret';
  if (rawType.toLowerCase() === 'practice') return 'practice';
  if (rawType.toLowerCase() === 'test') return 'test';
  if (rawType.toLowerCase() === 'challenge' || rawType.toLowerCase() === 'challenges') return 'challenge';
  return 'resource';
};

const TYPE_META = {
  resource: { label: 'Learning Resource', icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-50', border: 'border-blue-200' },
  practice: { label: 'Practice', icon: Dumbbell, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200' },
  interpret: { label: 'Image Interpretation', icon: Eye, color: 'text-purple-500', bg: 'bg-purple-50', border: 'border-purple-200' },
  test: { label: 'Test', icon: ClipboardCheck, color: 'text-orange-500', bg: 'bg-orange-50', border: 'border-orange-200' },
  challenge: { label: 'Challenges', icon: Trophy, color: 'text-rose-500', bg: 'bg-rose-50', border: 'border-rose-200' },
};

const TOPIC_ORDER = [
  'FL Summary',
  'Fetal Head',
  'AC Learning Resource',
  'AC- Learning Resource',
  'AC - Learning Resource',
  'AC ISUOG Learning Resource',
  'AC- ISUOG Learning Resource',
  'AC - ISUOG Learning Resource',
  'AC - Fetal Abdomen',
  'Fetal Abdomen',
  'Fetal abdomen',
  'Fetal Femur',
  'Fetal femur',
  'Anatomical Landmarks',
  'Anatomical landmarks',
  'Imaging the Plane',
  'Imaging the plane',
  'Imaging the Transthalamic Plane',
  'Imaging the transabdominal plane',
  'Imaging the transfemoral plane',
  'Measurement',
  'Measurements',
  'Pitfalls in Plane Acquisition and Measurement',
  'Pitfalls in plane acquisition and measurement',
  'Plane Acquisition Challenges and Common Errors',
  'Plane Acquisition Challenges and Common Measurement Errors',
  'Pitfalls',
  'Pit Falls',
  'Image Diagnosis',
  'Image diagnosis',
  'Percentile Charts  & Significance',
  'Percentile Charts & Significance',
  'Percentile Chart & Significance',
  'OB Boosters',
  'Ultrasound wave physics',
  'Generation of ultrasound waves',
  'Ultrasound wave properties',
  'Image formation',
  'Imaging modes',
  'Interaction of ultrasound waves',
  'Interaction Activity',
  'Echogenicity',
  'Image Optimization',
  'Image Otimization Activity',
  'Artifacts',
  'Anatomy planes',
  'Anatomy Plane',
  'Types of probe',
  'Types of Probe',
  'Probe orientation',
  'Probe movements',
  'Probe Movements',
  'Echo Dose',
  'Ultrasound machine',
  'Functions of knobs',
  'Image Formation & Sector Orientation',
  '3D to 2D Imaging',
  '2D to 3D Imaging',
];

const TOPIC_ORDER_INDEX = Object.fromEntries(
  TOPIC_ORDER.map((topic, index) => [normalizeSortKey(topic), index])
);

const TOPIC_ORDER_BY_MODULE = Object.fromEntries(
  Object.entries({
    'BPD & HC': [
      'Fetal Head',
      'Anatomical Landmarks',
      'Anatomical landmarks',
      'Imaging the Transthalamic Plane',
      'Imaging the Plane',
      'Measurement',
      'Measurements',
      'Pitfalls in Plane Acquisition and Measurement',
      'Plane Acquisition Challenges and Common Measurement Errors',
      'Image Diagnosis',
      'Image diagnosis',
      'OB Boosters',
    ],
    AC: [
      'AC - Fetal Abdomen',
      'Fetal Abdomen',
      'Fetal abdomen',
      'Anatomical Landmarks',
      'Anatomical landmarks',
      'Imaging the Plane',
      'Imaging the plane',
      'Imaging the transabdominal plane',
      'Measurement',
      'Measurements',
      'Pitfalls in Plane Acquisition and Measurement',
      'Plane Acquisition Challenges and Common Errors',
      'Plane Acquisition Challenges and Common Measurement Errors',
      'Pitfalls',
      'Pit Falls',
      'Image Diagnosis',
      'Image diagnosis',
      'OB Boosters',
    ],
    FL: [
      'Fetal Femur',
      'FL Summary',
      'Anatomical Landmarks',
      'Anatomical landmarks',
      'Imaging the Plane',
      'Imaging the plane',
      'Imaging the transfemoral plane',
      'Measurement',
      'Measurements',
      'Pitfalls in Plane Acquisition and Measurement',
      'Pitfalls in plane acquisition and measurement',
      'Pitfalls',
      'Pit Falls',
      'Image Diagnosis',
      'Image diagnosis',
      'Diagnosis',
      'OB Boosters',
    ],
    'Principles of ultrasound': [
      'Ultrasound wave physics',
      'Generation of ultrasound waves',
      'Ultrasound wave properties',
      'Image formation',
      'Imaging modes',
      'Interaction of ultrasound waves',
      'Interaction Activity',
      'Echogenicity',
      'Image Optimization',
      'Image Otimization Activity',
      'Artifacts',
    ],
    'Probe Movements': [
      'Anatomy planes',
      'Anatomy Plane',
      'Types of probe',
      'Types of Probe',
      'Probe orientation',
      'Probe movements',
      'Probe Movements',
      'Echo Dose',
    ],
    Knobology: [
      'Overview of ultrasound machine',
      'Function of the Knobs',
      'Imaging Modes',
      'Echo Dose',
    ],
    Morphology: [
      'Image Formation & Sector Orientation',
      '3D to 2D Imaging',
      '2D to 3D Imaging',
      'Echo Dose',
    ],
  }).map(([moduleName, topics]) => [
    normalizeSortKey(moduleName),
    Object.fromEntries(topics.map((topic, index) => [normalizeSortKey(topic), index])),
  ])
);

const AC_TOPIC_BY_RESOURCE = Object.fromEntries(
  Object.entries({
    'AC Introduction': 'Fetal Abdomen',
    'Transabdominal plane': 'Fetal Abdomen',
    'Abdominal circumference': 'Fetal Abdomen',
    'Transabdominal plane & Abdominal circumference': 'Fetal Abdomen',
    'Significance': 'Fetal Abdomen',

    'Anatomical landmarks': 'Anatomical Landmarks',
    'Anatomical landmarks of the transabdominal plane': 'Anatomical Landmarks',
    'Anatomical Landmarks of the Transabdominal Plane': 'Anatomical Landmarks',
    'Mind Sparks - Geometric landmarks': 'Anatomical Landmarks',
    'Geometric shapes of key landmarks and their significance': 'Anatomical Landmarks',
    'Mind Sparks - Anatomical Landmarks': 'Anatomical Landmarks',
    'MindSparks - Quiz': 'Anatomical Landmarks',
    'Mind Sparks - Quiz': 'Anatomical Landmarks',

    'Imaging the plane': 'Imaging the Plane',
    'Imaging the Plane': 'Imaging the Plane',
    'How to acquire the transabdominal plane': 'Imaging the Plane',
    'Cephalic Presentation': 'Imaging the Plane',
    'Breech Presentation': 'Imaging the Plane',
    'Mind Sparks - Probe movements': 'Imaging the Plane',
    'Mind Sparks - Probe Movements': 'Imaging the Plane',
    'MindSparks - Probe movements': 'Imaging the Plane',
    'Measurement': 'Measurement',
    'Measurements': 'Measurement',
    'How to measure AC': 'Measurement',
    'Ellipse method': 'Measurement',
    'Two-diameter method': 'Measurement',
    'Interaction - Landmark placement and measurement': 'Measurement',
    'Interaction - Plane orientation and measurement': 'Measurement',

    'Plane Acquisition Challenges and Common Errors': 'Pitfalls in Plane Acquisition and Measurement',
    'Plane Acquisition Challenges and Common Measurement Errors': 'Pitfalls in Plane Acquisition and Measurement',
    'Plane Acquisition Challenges': 'Pitfalls in Plane Acquisition and Measurement',
    'Common Measurement Errors': 'Pitfalls in Plane Acquisition and Measurement',

    'Image Diagnosis': 'Image Diagnosis',
    'AC chart': 'Image Diagnosis',
    'AC Chart': 'Image Diagnosis',
    'Mind Sparks - Chart Interpretation': 'Image Diagnosis',
    'MindSparks - True/False': 'Image Diagnosis',
    'Mind Sparks - True/False': 'Image Diagnosis',

    'ALM - Crossword': 'OB Boosters',
    'Crossword puzzle': 'OB Boosters',
    'True/False': 'OB Boosters',
    'Picture Pick': 'OB Boosters',
  }).map(([resourceName, topic]) => [normalizeSortKey(resourceName), topic])
);

const PRINCIPLES_OF_ULTRASOUND_TOPIC_BY_ALIAS = Object.fromEntries(
  Object.entries({
    'Interaction': 'Interaction of ultrasound waves',
    'Interaction - ultrasound waves': 'Interaction of ultrasound waves',
    'Image Optimization Activity': 'Image Otimization Activity',
    'Image Otimization Activity': 'Image Otimization Activity',
  }).map(([topic, canonicalTopic]) => [normalizeSortKey(topic), canonicalTopic])
);

const PRINCIPLES_OF_ULTRASOUND_RESOURCE_BY_ALIAS = Object.fromEntries(
  Object.entries({
    'Interaction': 'Interaction of ultrasound waves',
    'Interaction - ultrasound waves': 'Interaction of ultrasound waves',
  }).map(([resourceName, canonicalName]) => [normalizeSortKey(resourceName), canonicalName])
);

const PROBE_MOVEMENTS_TOPIC_BY_RESOURCE = Object.fromEntries(
  Object.entries({
    'Anatomy planes': 'Anatomy planes',
    'Anatomy Plane': 'Anatomy planes',
    'Mindsparks - Anatomical Plane - Quiz': 'Anatomy planes',
    'Mind Sparks - Anatomical Plane - Quiz': 'Anatomy planes',
    'Mindsparks - Drag & Drop': 'Anatomy planes',

    'Types of probe': 'Types of probe',
    'Types of Probe': 'Types of probe',
    'Interaction - Probe Selection': 'Types of probe',
    'Mind Sparks - Quiz': 'Types of probe',
    'Mindsparks - Quiz': 'Types of probe',

    'Probe Orientation': 'Probe orientation',
    'Probe orientation': 'Probe orientation',
    'Mind Sparks - Picture Pick': 'Probe orientation',
    'Mindsparks - Picture Pick': 'Probe orientation',

    'Probe Movements': 'Probe movements',
    'Probe movements': 'Probe movements',
    'Mindsparks - Probe Movements': 'Probe movements',
    'Mindsparks - probe movements': 'Probe movements',
    'Mindsparks - Probe movements': 'Probe movements',
    'Mind Sparks - Probe Movements': 'Probe movements',

    'Drag & drop': 'Echo Dose',
    'Drag & Drop': 'Echo Dose',
    'Drag & Drop - Directional terms': 'Echo Dose',
    'True/False': 'Echo Dose',
    'True or False - Probe Orientation': 'Echo Dose',
    'Probe movements - Real-time': 'Echo Dose',
  }).map(([resourceName, topic]) => [normalizeSortKey(resourceName), topic])
);

const PROBE_MOVEMENTS_RESOURCE_BY_ALIAS = Object.fromEntries(
  Object.entries({
    'Anatomy planes': 'Anatomy Plane',
    'Anatomy Plane': 'Anatomy Plane',
    'Mindsparks - Drag & Drop': 'Mind Sparks - Anatomical Plane - Quiz',
    'Mindsparks - Anatomical Plane - Quiz': 'Mind Sparks - Anatomical Plane - Quiz',
    'Mind Sparks - Anatomical Plane - Quiz': 'Mind Sparks - Anatomical Plane - Quiz',

    'Types of probe': 'Types of probe',
    'Types of Probe': 'Types of probe',
    'Interaction - Probe Selection': 'Interaction - Probe Selection',
    'Mindsparks - Quiz': 'Mind Sparks - Quiz',
    'Mind Sparks - Quiz': 'Mind Sparks - Quiz',

    'Probe Orientation': 'Probe Orientation',
    'Probe orientation': 'Probe Orientation',
    'Mindsparks - Picture Pick': 'Mind Sparks - Picture Pick',
    'Mind Sparks - Picture Pick': 'Mind Sparks - Picture Pick',

    'Mindsparks - Probe movements': 'Mindsparks - probe movements',
    'Mindsparks - Probe Movements': 'Mindsparks - probe movements',
    'Mindsparks - probe movements': 'Mindsparks - probe movements',
    'Mind Sparks - Probe Movements': 'Mindsparks - probe movements',

    'Drag & Drop - Directional terms': 'Drag & drop',
    'Drag & Drop': 'Drag & drop',
    'Drag & drop': 'Drag & drop',
    'True or False - Probe Orientation': 'True/False',
    'True / False': 'True/False',
    'True/False': 'True/False',
    'Probe movements - Real-time': 'Probe movements',
  }).map(([resourceName, canonicalName]) => [normalizeSortKey(resourceName), canonicalName])
);

const KNOBLOGY_TOPIC_BY_RESOURCE = Object.fromEntries(
  Object.entries({
    'Ultrasound machine': 'Overview of Ultrasound Machine',
    'Overview of Ultrasound Machine': 'Overview of Ultrasound Machine',
    'Interaction - Ultrasound Machine Interaction': 'Function of the Knobs',
    'Mindsparks - Quiz': 'Function of the Knobs',
    'Mind Sparks - US Machine - Quiz': 'Function of the Knobs',
    'Mind Sparks - Quiz': 'Function of the Knobs',
    'Functions of knobs': 'Function of the Knobs',
    'Function of knobs': 'Function of the Knobs',
    'Functions of Knobs': 'Function of the Knobs',
    'Mindsparks - Drag & Drop': 'Function of the Knobs',
    'Interaction - Knobology Interaction Activity': 'Function of the Knobs',
    'Interaction - Knobology Optimization Activity': 'Function of the Knobs',
    'Imaging Modes': 'Imaging Modes',
    'Imaging modes': 'Imaging Modes',
    'Mindsparks - True/False': 'Imaging Modes',
    'MindSparks - Imaging Modes - True / False': 'Imaging Modes',
    'MindSparks - True / False': 'Imaging Modes',
    'Echo Dose - Match': 'Echo Dose',
    'Knobs - Match': 'Echo Dose',
    'Match': 'Echo Dose',
    'Crossword': 'Echo Dose',
    'Echo Dose - Crossword': 'Echo Dose',
    'Knobs & Machine - Crossword Puzzle': 'Echo Dose',
  }).map(([resourceName, topic]) => [normalizeSortKey(resourceName), topic])
);

const BIOMETRY_RESOURCE_BY_ALIAS = Object.fromEntries(
  [
    'MindSparks - Probe movements',
    'MindSparks - Probe movement',
    'MindSparks - Probe Movements',
    'Mind Sparks - Probe movements',
    'Mind Sparks - Probe movement',
    'Mind Sparks - Probe Movements',
    'Min Sparks - Probe movement',
    'Min Sparks - Probe movements',
  ].map(resourceName => [normalizeSortKey(resourceName), 'Mind Sparks - Probe Movements'])
);

const KNOBLOGY_RESOURCE_BY_ALIAS = Object.fromEntries(
  Object.entries({
    'Ultrasound machine': 'Overview of Ultrasound Machine',
    'Overview of ultrasound machine': 'Overview of Ultrasound Machine',
    'Mindsparks - Quiz': 'Mind Sparks - Quiz',
    'Mind Sparks - US Machine - Quiz': 'Mind Sparks - Quiz',
    'Functions of knobs': 'Functions of Knobs',
    'Function of knobs': 'Functions of Knobs',
    'Mindsparks - Drag & Drop': 'Interaction - Knobology Optimization Activity',
    'Interaction - Knobology Interaction Activity': 'Interaction - Knobology Optimization Activity',
    'Imaging modes': 'Imaging Modes',
    'Mindsparks - True/False': 'MindSparks - True / False',
    'MindSparks - Imaging Modes - True / False': 'MindSparks - True / False',
    'Echo Dose - Match': 'Match',
    'Knobs - Match': 'Match',
    'Crossword': 'Crossword',
    'Echo Dose - Crossword': 'Crossword',
    'Knobs & Machine - Crossword Puzzle': 'Crossword',
  }).map(([resourceName, canonicalName]) => [normalizeSortKey(resourceName), canonicalName])
);

const MORPHOLOGY_TOPIC_BY_RESOURCE = Object.fromEntries(
  Object.entries({
    'Image Formation & Sector Orientation': 'Image Formation & Sector Orientation',
    'Image Formation and Sector Orientation': 'Image Formation & Sector Orientation',
    'Mind Sparks - MCQ': 'Image Formation & Sector Orientation',
    'Mind Sparks - MCQs': 'Image Formation & Sector Orientation',
    '3D to 2D Imaging': '3D to 2D Imaging',
    'Mind Sparks - Scanning': '3D to 2D Imaging',
    '2D to 3D Imaging': '2D to 3D Imaging',
    'Interaction - Spin Wheel': '2D to 3D Imaging',
    'Mind Sparks - Picture Pick': '2D to 3D Imaging',
    'Mind Sparks - ChatBot': 'Echo Dose',
    'Chatbot': 'Echo Dose',
    '3D to 2D Prediction': 'Echo Dose',
  }).map(([resourceName, topic]) => [normalizeSortKey(resourceName), topic])
);

const MORPHOLOGY_RESOURCE_BY_ALIAS = Object.fromEntries(
  Object.entries({
    'Image Formation and Sector Orientation': 'Image Formation & Sector Orientation',
    'Mind Sparks - MCQ': 'Mind Sparks - MCQs',
    'Mind Sparks - MCQs': 'Mind Sparks - MCQs',
    'Mind Sparks - ChatBot': 'Chatbot',
    'Chatbot': 'Chatbot',
  }).map(([resourceName, canonicalName]) => [normalizeSortKey(resourceName), canonicalName])
);

const isKnobologyScope = (value = '') => normalizeModuleSortLabel(value) === 'Knobology';

const isProbeMovementsResourceAlias = (resourceName = '') => {
  const normalizedResource = normalizeSortKey(resourceName);
  return (
    normalizedResource === normalizeSortKey('Probe Movements') ||
    PROBE_MOVEMENTS_RESOURCE_BY_ALIAS[normalizedResource] !== undefined ||
    PROBE_MOVEMENTS_TOPIC_BY_RESOURCE[normalizedResource] !== undefined
  );
};

const getDisplayResourceName = (moduleLabel, resourceName, topic = '') => {
  if (['AC', 'FL'].includes(normalizeModuleSortLabel(moduleLabel))) {
    return BIOMETRY_RESOURCE_BY_ALIAS[normalizeSortKey(resourceName)] || resourceName;
  }

  if (isPrinciplesOfUltrasoundScope(moduleLabel)) {
    if (
      [normalizeSortKey('Image Optimization Activity'), normalizeSortKey('Image Otimization Activity')].includes(normalizeSortKey(topic)) &&
      normalizeSortKey(resourceName) === normalizeSortKey('Interaction')
    ) {
      return 'Interaction';
    }
    return PRINCIPLES_OF_ULTRASOUND_RESOURCE_BY_ALIAS[normalizeSortKey(resourceName)] || resourceName;
  }

  if (isKnobologyScope(moduleLabel)) {
    return KNOBLOGY_RESOURCE_BY_ALIAS[normalizeSortKey(resourceName)] || resourceName;
  }

  if (isMorphologyScope(moduleLabel)) {
    return MORPHOLOGY_RESOURCE_BY_ALIAS[normalizeSortKey(resourceName)] || resourceName;
  }

  if (isProbeMovementsScope(moduleLabel)) {
    const normalizedResource = normalizeSortKey(resourceName);
    if (normalizedResource === normalizeSortKey('Probe Movements')) {
      return normalizeSortKey(topic) === normalizeSortKey('Echo Dose')
        ? 'Probe movements'
        : 'Probe Movements';
    }
    return PROBE_MOVEMENTS_RESOURCE_BY_ALIAS[normalizedResource] || resourceName;
  }

  return resourceName;
};

const getDisplayResourceTopic = (moduleLabel, topic, resourceName) => {
  const normalizedModule = normalizeModuleSortLabel(moduleLabel);
  const normalizedTopic = normalizeSortKey(topic);
  const normalizedResource = normalizeSortKey(resourceName);

  if (normalizedModule === 'Principles of ultrasound') {
    return (
      PRINCIPLES_OF_ULTRASOUND_TOPIC_BY_ALIAS[normalizedTopic] ||
      PRINCIPLES_OF_ULTRASOUND_TOPIC_BY_ALIAS[normalizedResource] ||
      topic
    );
  }

  if (normalizedModule === 'Knobology') {
    return KNOBLOGY_TOPIC_BY_RESOURCE[normalizedResource] || topic;
  }

  if (normalizedModule === 'Morphology') {
    return MORPHOLOGY_TOPIC_BY_RESOURCE[normalizedResource] || topic;
  }

  if (normalizedModule === 'Probe Movements') {
    if (
      normalizedResource === normalizeSortKey('Probe Movements') &&
      normalizedTopic === normalizeSortKey('Echo Dose')
    ) {
      return 'Echo Dose';
    }
    return PROBE_MOVEMENTS_TOPIC_BY_RESOURCE[normalizedResource] || topic;
  }

  if (normalizedModule === 'AC') {
    if (
      normalizedResource === normalizeSortKey('MindSparks - Picture Pick') ||
      normalizedResource === normalizeSortKey('Mind Sparks - Picture Pick')
    ) {
      return normalizedTopic.includes('pitfall') || normalizedTopic.includes('plane acquisition')
        ? 'Pitfalls in Plane Acquisition and Measurement'
        : 'Measurement';
    }

    return AC_TOPIC_BY_RESOURCE[normalizedResource] || topic;
  }

  // BPD & HC names, topics, visibility, and ordering are maintained in the
  // database. Do not remap them in the client.
  return topic;
};

const MODULE_ORDER = ['BPD & HC', 'AC', 'FL', 'Principles of ultrasound', 'Probe Movements', 'Knobology', 'Morphology'];

const TOPIC_ICONS = Object.fromEntries(
  Object.entries({
    'FL Summary': Brain,
    'Fetal Head': Brain,
    'AC Learning Resource': BookOpen,
    'AC- Learning Resource': BookOpen,
    'AC - Learning Resource': BookOpen,
    'AC ISUOG Learning Resource': BookOpen,
    'AC- ISUOG Learning Resource': BookOpen,
    'AC - ISUOG Learning Resource': BookOpen,
    'Fetal Abdomen': Brain,
    'Fetal abdomen': Brain,
    'Fetal Femur': Brain,
    'Fetal femur': Brain,
    'Anatomical Landmarks': Search,
    'Anatomical landmarks': Search,
    'Imaging the Plane': Eye,
    'Imaging the plane': Eye,
    'Imaging the Transthalamic Plane': Eye,
    'Imaging the transabdominal plane': Eye,
    'Imaging the transfemoral plane': Eye,
    'Measurements': Ruler,
    'Measurement': Ruler,
    'Image Diagnosis': FileText,
    'Image diagnosis': FileText,
    'OB Boosters': Puzzle,
    'Plane Acquisition Challenges and Common Errors': FileText,
    'Plane Acquisition Challenges and Common Measurement Errors': FileText,
    'Pitfalls in Plane Acquisition and Measurement': FileText,
    'Pitfalls in plane acquisition and measurement': FileText,
    'Pitfalls': FileText,
    'Pit Falls': FileText,
  }).map(([key, value]) => [normalizeSortKey(key), value])
);

const QUESTION_TYPE_META = {
  type1: { label: 'Find the Image', color: 'bg-blue-50 text-blue-600 border-blue-200' },
  type2: { label: 'Find the Image (Upload)', color: 'bg-indigo-50 text-indigo-600 border-indigo-200' },
  annotation1: { label: 'Annotation 1', color: 'bg-purple-50 text-purple-600 border-purple-200' },
  annotation2: { label: 'Annotation 2', color: 'bg-pink-50 text-pink-600 border-pink-200' },
  measurement: { label: 'Measurement', color: 'bg-amber-50 text-amber-600 border-amber-200' },
  freeze: { label: 'Freeze the Plane', color: 'bg-cyan-50 text-cyan-600 border-cyan-200' },
};

const SECTION_ORDER = ['resource', 'challenge', 'practice', 'interpret', 'test'];

// ─── HELPERS ──────────────────────────────────────────────────────────────────

const isMindSpark = (name = '') => {
  const l = name.toLowerCase();
  return l.includes('mind spark') || l.includes('mindspark');
};

const isOBBooster = (topic = '') => topic === 'OB Boosters';

const deriveCompletionSource = (name, topic) =>
  (isMindSpark(name) || isOBBooster(topic)) ? 'activity' : 'progress';

const isResourceDone = r =>
  r.completionSource === 'activity'
    ? (r.activityData?.attempts ?? 0) > 0
    : r.done === true;

const getPracticeNumber = (name = '') => {
  const m = name.match(/practice\s+(\d+)/i);
  return m ? parseInt(m[1], 10) : null;
};

const practiceShowsLog = name => { const n = getPracticeNumber(name); return n !== null && n >= 1 && n <= 4; };
const practiceShowsFeedback = name => { const n = getPracticeNumber(name); return n !== null && n >= 3 && n <= 4; };

const parseValidDate = value => {
  if (value === null || value === undefined) return null;

  const normalizedValue = typeof value === 'string' ? value.trim() : value;
  if (
    normalizedValue === '' ||
    (typeof normalizedValue === 'string' && ['n/a', 'null', 'undefined', 'invalid date'].includes(normalizedValue.toLowerCase()))
  ) {
    return null;
  }

  try {
    const date = normalizedValue instanceof Date ? normalizedValue : new Date(normalizedValue);
    return Number.isNaN(date.getTime()) ? null : date;
  } catch {
    return null;
  }
};

const formatDate = value => {
  const date = parseValidDate(value);
  return date
    ? date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
    : '—';
};

const formatDateTime = value => {
  const date = parseValidDate(value);
  return date
    ? date.toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
    : '—';
};

const scoreMeta = pct => {
  if (pct >= 80) return { hex: '#8DC63F', cls: 'text-[#8DC63F]' };
  if (pct >= 50) return { hex: '#F59E0B', cls: 'text-amber-500' };
  return { hex: '#EF4444', cls: 'text-red-500' };
};

const normalizeCertTabLabel = (label = '', certificateId = '') => {
  if (CERT_LABEL_MAP[certificateId]) return CERT_LABEL_MAP[certificateId];

  const normalizedLabel = String(label).trim();
  if (!normalizedLabel) return certificateId;

  if (/\bbtc\b/i.test(normalizedLabel) || /second trimester/i.test(normalizedLabel)) {
    return 'BTC';
  }

  if (
    /\bufc\b/i.test(normalizedLabel) ||
    /probe movements/i.test(normalizedLabel) ||
    /principles? of ultrasound/i.test(normalizedLabel)
  ) {
    return 'UFC';
  }

  return normalizedLabel;
};

// ─── API CALLS ────────────────────────────────────────────────────────────────

/**
 * Returns { certId, certName } for the batch's certificate, or null on failure.
 * This is the authoritative source — certId is used to filter trainee data.
 */
async function fetchBatchCert(batchId, token) {
  const res = await fetch(`${BATCH_API_BASE}/${batchId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`Batch API HTTP ${res.status}`);
  const json = await res.json();
  const certificates = Array.isArray(json?.batchInfo?.certificates)
    ? json.batchInfo.certificates.filter(cert => cert?.certificate_id)
    : [];

  if (certificates.length > 0) {
    return {
      certIds: certificates.map(cert => cert.certificate_id),
      certById: certificates.reduce((acc, cert) => {
        acc[cert.certificate_id] = cert.certificate_name || cert.certificate_id;
        return acc;
      }, {}),
    };
  }

  const cert = json?.batchInfo?.certificate;
  if (cert?.certificate_id) {
    return {
      certIds: [cert.certificate_id],
      certById: {
        [cert.certificate_id]: cert.certificate_name || cert.certificate_id,
      },
    };
  }
  return null;
}

async function fetchTraineeData(traineeId, token) {
  const res = await fetch(`${BASE_URL}/api/v1/trainee/${traineeId}?isVr=false`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`Trainee API HTTP ${res.status}`);
  return res.json();
}

async function fetchSubmissions(resourceId, token) {
  const res = await fetch(`${BASE_URL}/api/v1/get-submissions?resource_id=${resourceId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`Submissions API HTTP ${res.status}`);
  const json = await res.json();
  return Array.isArray(json) ? json : (json.data ?? []);
}

async function fetchPracTestAttemptDetails(resourceId, token) {
  const res = await fetch(`${BASE_URL}/api/v1/prac-test-attempt-details/${resourceId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`Attempt details API HTTP ${res.status}`);
  const json = await res.json();
  return Array.isArray(json?.data) ? json.data : [];
}

async function fetchPractice12Results(resourceId, token) {
  const res = await fetch(`${BASE_URL}/api/v1/practice-i-ii?resource_id=${encodeURIComponent(resourceId)}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`Practice results API HTTP ${res.status}`);
  const json = await res.json();
  return Array.isArray(json) ? json : (Array.isArray(json?.data) ? json.data : []);
}

async function fetchActivityLastScores(token) {
  const res = await fetch(`${BASE_URL}/api/v1/activity-last-scores`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`Activity last scores API HTTP ${res.status}`);
  const json = await res.json();
  return Array.isArray(json) ? json : (Array.isArray(json?.data) ? json.data : []);
}

async function fetchMindSparkQuestions(resourceId, token) {
  const params = new URLSearchParams({ resource_id: resourceId, mindspark_no: '1' });
  const res = await fetch(`${BASE_URL}/api/v1/mind-spark-questions?${params.toString()}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`Mindspark questions API HTTP ${res.status}`);
  const json = await res.json();
  return Array.isArray(json?.data) ? json.data : [];
}

async function fetchMindSparkAttemptDetails(resourceId, token, sessionId = '') {
  const params = new URLSearchParams({ resource_id: resourceId });
  if (sessionId) params.append('session_id', sessionId);

  const res = await fetch(`${BASE_URL}/api/v1/mind-spark-attempt-details?${params.toString()}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`Mindspark attempt API HTTP ${res.status}`);
  return res.json();
}

// ─── DATA TRANSFORMATION ──────────────────────────────────────────────────────

/**
 * batchCert: { certId, certName } | null
 *
 * The trainee API returns ALL certificates the trainee is enrolled in across
 * the whole platform (e.g. BTC + "Principle of Ultrasound"). We only want the
 * one belonging to this batch, so we filter rawData by batchCert.certId first.
 * After that filter, the cert label is simply batchCert.certName — no guessing.
 */
const isRemovedUfcProbeMovementsMindSpark = (item, batchCert) => {
  const certLabel = normalizeCertTabLabel(
    batchCert?.certById?.[item?.certificate_id] ?? item?.certificate_name ?? item?.course_name ?? '',
    item?.certificate_id
  );
  if (certLabel !== 'UFC') return false;
  const modLabel = normalizeModuleSortLabel(item?.unit_name || item?.module_name || item?.course_name || '');
  if (modLabel !== 'Probe Movements') return false;
  const topicKey = normalizeSortKey(item?.resource_topic || '');
  const nameKey = normalizeSortKey(item?.resource_name || '');
  return (topicKey === 'probe movements' || !topicKey) && (
    nameKey === 'mindsparks - probe movements' ||
    nameKey === 'mind sparks - probe movements' ||
    nameKey === 'mindsparks - probe movement' ||
    nameKey === 'mind sparks - probe movement'
  );
};

function transformApiData(apiResponse, batchCert = null, batchCertificateIds = [], activityLastScores = []) {
  const { data: rawData = [], reAttempts = [] } = apiResponse;
  const batchCertIds = new Set((batchCert?.certIds || []).filter(Boolean));
  const scopedCertificateIds = new Set((batchCertificateIds || []).filter(Boolean));
  const allowedCertificateIds = batchCertIds.size > 0 ? batchCertIds : scopedCertificateIds;
  const activityScoreMap = new Map(
    (activityLastScores || [])
      .filter(row => row?.resource_id)
      .map(row => [row.resource_id, row])
  );

  // ── Filter to batch certificate only ─────────────────────────────────────
  const data = allowedCertificateIds.size > 0
    ? rawData.filter(item =>
      allowedCertificateIds.has(item.certificate_id) &&
      item.is_hidden !== true &&
      !isRemovedUfcProbeMovementsMindSpark(item, batchCert)
    )
    : [];

  // ── Re-attempt lookup ─────────────────────────────────────────────────────
  const reAttemptMap = {};
  reAttempts.forEach(ra => {
    if (!ra.resource_id) return;
    if (!reAttemptMap[ra.resource_id]) reAttemptMap[ra.resource_id] = [];
    reAttemptMap[ra.resource_id].push(ra);
  });

  // ── Completion lookup ─────────────────────────────────────────────────────
  const completionMap = {};
  data.forEach(item => {
    if (item.resource_id) completionMap[item.resource_id] = item.is_completed === true;
  });

  // ── Unique certificates ───────────────────────────────────────────────────
  const certOrder = [];
  const certSeen = new Set();
  data.forEach(item => {
    if (!item.certificate_id || certSeen.has(item.certificate_id)) return;
    certSeen.add(item.certificate_id);
    const rawLabel =
      batchCert?.certById?.[item.certificate_id] ??
      item.certificate_name ??
      item.course_name ??
      item.certificate_id;
    certOrder.push({
      id: item.certificate_id,
      label: normalizeCertTabLabel(rawLabel, item.certificate_id),
    });
  });

  // ── Modules grouped by certificate ───────────────────────────────────────
  const modulesByCert = {};
  const resourcesByLMID = {};

  data.forEach(item => {
    const { certificate_id, learning_module_id, unit_name, course_name } = item;

    if (!modulesByCert[certificate_id]) modulesByCert[certificate_id] = new Map();
    const certModules = modulesByCert[certificate_id];

    if (!certModules.has(learning_module_id)) {
      certModules.set(learning_module_id, {
        id: learning_module_id,
        label: unit_name || course_name || learning_module_id,
        locked: false, hasAnyResource: false, done: 0, total: 0,
      });
    }

    if (item.resource_id) certModules.get(learning_module_id).hasAnyResource = true;
    if (!item.resource_id) return;

    if (!resourcesByLMID[learning_module_id]) resourcesByLMID[learning_module_id] = [];
    if (resourcesByLMID[learning_module_id].some(r => r.id === item.resource_id)) return;

    const typeKey = getResourceTypeKey(item.resource_type);
    const moduleLabel = normalizeModuleSortLabel(unit_name || course_name || '');
    const resourceName = (item.resource_name || '').trim();
    const displayResourceName = getDisplayResourceName(moduleLabel, resourceName, item.resource_topic || '');
    const resourceTopic = getDisplayResourceTopic(moduleLabel, item.resource_topic || '', resourceName);
    const completionSource = typeKey === 'resource'
      ? deriveCompletionSource(displayResourceName, resourceTopic)
      : typeKey === 'challenge'
        ? 'activity'
        : null;
    const isDone = completionMap[item.resource_id] === true;
    const activityScore = activityScoreMap.get(item.resource_id);
    const isMindSparkResource = isMindSpark(item.resource_name || '');

    const resourceRow = {
      id: item.resource_id,
      certificateId: certificate_id,
      learningModuleId: learning_module_id,
      name: displayResourceName,
      type: typeKey,
      topic: resourceTopic,
      unit_name: item.unit_name || item.course_name || '',
      module_name: item.module_name || item.unit_name || '',
      course_name: item.course_name || '',
      moduleLabel,
      displayOrder: item.display_order ?? null,
      completionSource,
      done: isDone,
      updatedAt: item.updated_at || null,
      reAttempts: reAttemptMap[item.resource_id] || [],
      activityData: completionSource === 'activity'
        ? {
          attempts: activityScore
            ? Number(activityScore.attempt_count || 1)
            : (isMindSparkResource ? 0 : (isDone ? 1 : 0)),
          correct: activityScore
            ? Number(activityScore.correct_answers || 0)
            : (isMindSparkResource ? 0 : (isDone ? 1 : 0)),
          wrong: activityScore ? Number(activityScore.wrong_answers || 0) : 0,
          total: activityScore
            ? Number(activityScore.total_questions || 0)
            : (isMindSparkResource ? 0 : (isDone ? 1 : 0)),
          scorePercentage: activityScore?.score_percentage !== null && activityScore?.score_percentage !== undefined
            ? Number(activityScore.score_percentage)
            : (isMindSparkResource ? null : (isDone ? 100 : null)),
          sessionDate: activityScore?.session_date || null,
          sessionId: activityScore?.session_id || null,
          resourceId: activityScore?.resource_id || item.resource_id,
          resourceType: activityScore?.resource_type || item.resource_type || null,
          resourceTopic: activityScore?.resource_topic || item.resource_topic || '',
          configuredQuestionCount: Number(activityScore?.configured_question_count || 0),
        }
        : undefined,
    };

    const duplicateResource = resourcesByLMID[learning_module_id].find(r =>
      r.type === resourceRow.type &&
      normalizeSortKey(r.topic) === normalizeSortKey(resourceRow.topic) &&
      normalizeSortKey(r.name) === normalizeSortKey(resourceRow.name)
    );

    if (duplicateResource) {
      duplicateResource.done = duplicateResource.done || resourceRow.done;
      duplicateResource.updatedAt = [duplicateResource.updatedAt, resourceRow.updatedAt].filter(Boolean).sort().pop() || null;
      duplicateResource.reAttempts = [...(duplicateResource.reAttempts || []), ...(resourceRow.reAttempts || [])];
      const resourceAttempts = resourceRow.activityData?.attempts || 0;
      const duplicateAttempts = duplicateResource.activityData?.attempts || 0;
      const resourceSessionDate = Date.parse(resourceRow.activityData?.sessionDate || '') || 0;
      const duplicateSessionDate = Date.parse(duplicateResource.activityData?.sessionDate || '') || 0;
      if (
        resourceAttempts > duplicateAttempts ||
        (resourceAttempts === duplicateAttempts && resourceSessionDate > duplicateSessionDate)
      ) {
        duplicateResource.activityData = resourceRow.activityData;
      }
      return;
    }

    resourcesByLMID[learning_module_id].push(resourceRow);
  });

  // ── Sort modules per certificate ──────────────────────────────────────────
  const modulesByCertFinal = {};
  certOrder.forEach(cert => {
    const modMap = modulesByCert[cert.id];
    if (!modMap) { modulesByCertFinal[cert.id] = []; return; }
    modulesByCertFinal[cert.id] = Array.from(modMap.values())
      .map(mod => ({ ...mod, locked: !mod.hasAnyResource }))
      .sort((a, b) => {
        const ai = MODULE_ORDER.indexOf(normalizeModuleSortLabel(a.label));
        const bi = MODULE_ORDER.indexOf(normalizeModuleSortLabel(b.label));
        return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
      });
  });

  // ── Sort resources within each module ────────────────────────────────────
  const sortedResources = {};
  Object.entries(resourcesByLMID).forEach(([lmid, items]) => {
    let unitName = '';
    Object.values(modulesByCertFinal).forEach(mods =>
      mods.forEach(m => { if (m.id === lmid) unitName = m.label; })
    );
    const normalizedUnitName = normalizeModuleSortLabel(unitName);
    sortedResources[lmid] = [...items].sort((a, b) => {
      const aTopicOrder = a.type === 'resource' ? getTopicSortIndex(normalizedUnitName, a.topic) : 999;
      const bTopicOrder = b.type === 'resource' ? getTopicSortIndex(normalizedUnitName, b.topic) : 999;

      if (aTopicOrder !== bTopicOrder) {
        return aTopicOrder - bTopicOrder;
      }

      const pa = a.type === 'resource'
        ? getResourceSortIndex(normalizedUnitName, a.name, a.displayOrder, a.topic)
        : (NON_RESOURCE_ORDER[a.type]?.[normalizeSortKey(a.name)] ?? 999);
      const pb = b.type === 'resource'
        ? getResourceSortIndex(normalizedUnitName, b.name, b.displayOrder, b.topic)
        : (NON_RESOURCE_ORDER[b.type]?.[normalizeSortKey(b.name)] ?? 999);
      return pa - pb;
    });
  });

  // ── Compute done / total counts per module ────────────────────────────────
  Object.values(modulesByCertFinal).forEach(mods => {
    mods.forEach(mod => {
      const res = sortedResources[mod.id] || [];
      mod.total = res.length;
      mod.done = res.filter(isResourceDone).length;
    });
  });

  return { certs: certOrder, modules: modulesByCertFinal, resources: sortedResources };
}

// ─── SUBMISSION HELPERS ───────────────────────────────────────────────────────

const getConfiguredAnswerKey = answer => String(
  answer?.key ?? answer?.value ?? answer?.answer ?? answer?.option ?? answer?.label ?? ''
);

const normalizeAnswerValue = value => String(value ?? '').trim().toLowerCase();

const getLeadingAnswerToken = value => {
  const normalizedValue = normalizeAnswerValue(value);
  const markerMatch = normalizedValue.match(/^([a-z]|\d{1,3})\s*[-).:]\s*/);
  return markerMatch?.[1] || normalizedValue;
};

const optionMatchesConfiguredKey = (option, answer, optionIndex) => {
  const normalizedAnswer = normalizeAnswerValue(answer);
  if (!normalizedAnswer) return false;

  const answerToken = getLeadingAnswerToken(normalizedAnswer);
  const indexToken = optionIndex !== undefined ? String(optionIndex + 1) : '';
  const optionValues = [option?.key, option?.value, option?.label, option?.text, indexToken]
    .map(normalizeAnswerValue)
    .filter(Boolean);

  return optionValues.some(optionValue =>
    optionValue === normalizedAnswer ||
    getLeadingAnswerToken(optionValue) === answerToken
  );
};

const getConfiguredOptionDetails = (options, key) => {
  return (Array.isArray(options) ? options : []).find((item, index) =>
    optionMatchesConfiguredKey(item, key, index)
  ) || null;
};

const getConfiguredOptionText = (options, key) => {
  const option = getConfiguredOptionDetails(options, key);
  return option?.text ?? option?.label ?? option?.value ?? '';
};

const groupQuestionsByType = (rows) => {
  const byType = {};
  (Array.isArray(rows) ? rows : []).forEach((row) => {
    const type = row.question_type || 'unknown';
    if (!byType[type]) byType[type] = [];
    byType[type].push(row);
  });
  return byType;
};

const getConfiguredAnswerTimeframe = answer => String(
  answer?.timeframe ?? answer?.expected_timeframe ?? ''
).trim();

const getQuestionMetadataList = (metadata, key) => {
  const value = metadata?.[key];
  if (Array.isArray(value)) return value.filter(Boolean);
  if (typeof value === 'string') {
    return value.split(',').map(item => item.trim()).filter(Boolean);
  }
  return [];
};

// ─── BPD/HC FIND THE IMAGE DEFAULT/CONFIGURED QUESTIONS ───────────────────────
const BPD_HC_FIND_THE_IMAGE_QUESTIONS = {
  1: {
    question_no: 1,
    question_type: 'type1',
    prompt: 'Which image shows the biparietal diameter measurement plane with the thalami, arrow sign, midline falx, and cavum septi pellucidi visible?',
    options: [
      { key: 'A', value: '1', text: 'Only A' },
      { key: 'B', value: '2', text: 'Both A & D' },
      { key: 'C', value: '3', text: 'Only C' },
      { key: 'D', value: '4', text: 'Both A & C' },
    ],
    correct_answer: { key: 'C', value: 'Only C', answer: 'C. (Only C)' },
    feedback_correct: 'You correctly identified the BPD measurement plane, which shows the thalami, arrow sign, midline falx, and cavum septi pellucidi, consistent with the transthalamic view.',
    feedback_wrong: 'The selected image does not correspond to the transthalamic plane. Ensure the thalami, CSP, arrow sign, and midline falx are clearly visualized for accurate BPD measurement.',
  },
  2: {
    question_no: 2,
    question_type: 'type1',
    prompt: 'Which image shows the midline falx, arrow sign, thalami, and CSP essential for BPD measurement?',
    options: [
      { key: 'A', value: '1', text: 'Only B' },
      { key: 'B', value: '2', text: 'Both B & D' },
      { key: 'C', value: '3', text: 'Only D' },
      { key: 'D', value: '4', text: 'Both B & C' },
    ],
    correct_answer: { key: 'B', value: 'Both B & D', answer: 'B. (Both B & D)' },
    feedback_correct: 'Correct! You selected the transthalamic images, which show the midline falx, thalami, arrow sign, and cavum septi pellucidi, essential landmarks for BPD measurement.',
    feedback_wrong: 'Incorrect. B & D are the correct images with all the key landmarks.',
  },
  3: {
    question_no: 3,
    question_type: 'type1',
    prompt: 'Which of the following images corresponds to the transthalamic section without visualization of the cerebellum or orbits?',
    options: [
      { key: 'A', value: '1', text: 'Both B & C' },
      { key: 'B', value: '2', text: 'Both B & A' },
      { key: 'C', value: '3', text: 'Only A' },
      { key: 'D', value: '4', text: 'None of the above' },
    ],
    correct_answer: { key: 'A', value: 'Both B & C', answer: 'A. Both B & C' },
    feedback_correct: 'Correct! You chose the transthalamic section showing the thalami, arrow sign, midline falx and CSP, while excluding the cerebellum and orbits.',
    feedback_wrong: 'Incorrect! Images B and C actually show the correct transthalamic plane with visible thalami, arrow sign, falx and CSP, and without cerebellum or orbits.',
  },
  4: {
    question_no: 4,
    question_type: 'type1',
    prompt: 'Select the correct image for BPD measurement.',
    options: [
      { key: 'A', value: '1', text: 'A' },
      { key: 'B', value: '2', text: 'B' },
      { key: 'C', value: '3', text: 'C' },
      { key: 'D', value: '4', text: 'D' },
    ],
    correct_answer: { key: 'B', value: 'B', answer: 'B' },
    feedback_correct: 'Excellent! You chose the correct transthalamic image suitable for BPD measurement where thalami and CSP are seen clearly.',
    feedback_wrong: 'The selected image corresponds to a transventricular plane. Remember, the BPD is measured in the transthalamic section showing falx, arrow sign, thalami and CSP.',
  },
  5: {
    question_no: 5,
    question_type: 'type1',
    prompt: 'Select the correct image for HC measurement',
    options: [
      { key: 'A', value: '1', text: 'A' },
      { key: 'B', value: '2', text: 'B' },
      { key: 'C', value: '3', text: 'C' },
      { key: 'D', value: '4', text: 'D' },
    ],
    correct_answer: { key: 'C', value: 'C', answer: 'C' },
    feedback_correct: 'Correct! You identified the appropriate image for HC measurement - a symmetrical transthalamic plane with the midline falx, arrow sign, thalami and CSP in view.',
    feedback_wrong: 'Incorrect. The chosen image is not suitable for HC measurement.',
  },
  6: {
    question_no: 6,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal head and find the correct timeframe revealing the transthalamic plane',
    options: [],
    correct_answer: { answer: 'Transthalamic plane frame', timeframe: 'Transthalamic plane', expected_timeframe: 'Transthalamic plane' },
    feedback_correct: 'Perfect freeze! The image consists of all the key landmarks: midline falx, box-shaped CSP, and symmetric thalami.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  7: {
    question_no: 7,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal head and find the correct timeframe revealing the transthalamic plane',
    options: [],
    correct_answer: { answer: 'Transthalamic plane frame', timeframe: 'Transthalamic plane', expected_timeframe: 'Transthalamic plane' },
    feedback_correct: 'Perfect freeze! The image consists of all the key landmarks: midline falx, box-shaped CSP, and symmetric thalami.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  8: {
    question_no: 8,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal head and find the correct timeframe revealing the transthalamic plane',
    options: [],
    correct_answer: { answer: 'Transthalamic plane frame', timeframe: 'Transthalamic plane', expected_timeframe: 'Transthalamic plane' },
    feedback_correct: 'Perfect freeze! The image consists of all the key landmarks: midline falx, box-shaped CSP, and symmetric thalami.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  9: {
    question_no: 9,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal head and find the correct timeframe revealing the transthalamic plane',
    options: [],
    correct_answer: { answer: 'Transthalamic plane frame', timeframe: 'Transthalamic plane', expected_timeframe: 'Transthalamic plane' },
    feedback_correct: 'Perfect freeze! The image consists of all the key landmarks: midline falx, box-shaped CSP, and symmetric thalami.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  10: {
    question_no: 10,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal head and find the correct timeframe revealing the transthalamic plane',
    options: [],
    correct_answer: { answer: 'Transthalamic plane frame', timeframe: 'Transthalamic plane', expected_timeframe: 'Transthalamic plane' },
    feedback_correct: 'Perfect freeze! The image consists of all the key landmarks: midline falx, box-shaped CSP, and symmetric thalami.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
};

// ─── BPD/HC FREEZE THE PLANE DEFAULT/CONFIGURED QUESTIONS (Q6-Q10 & Q11-Q15) ──
const BPD_HC_FREEZE_THE_PLANE_QUESTIONS = {
  6: {
    question_no: 6,
    question_type: 'freeze',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal head and find the correct timeframe revealing the transthalamic plane',
    options: [],
    correct_answer: { answer: 'Transthalamic plane frame', timeframe: 'Transthalamic plane', expected_timeframe: 'Transthalamic plane' },
    feedback_correct: 'Perfect freeze! The image consists of all the key landmarks: midline falx, box-shaped CSP, and symmetric thalami.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  7: {
    question_no: 7,
    question_type: 'freeze',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal head and find the correct timeframe revealing the transthalamic plane',
    options: [],
    correct_answer: { answer: 'Transthalamic plane frame', timeframe: 'Transthalamic plane', expected_timeframe: 'Transthalamic plane' },
    feedback_correct: 'Perfect freeze! The image consists of all the key landmarks: midline falx, box-shaped CSP, and symmetric thalami.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  8: {
    question_no: 8,
    question_type: 'freeze',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal head and find the correct timeframe revealing the transthalamic plane',
    options: [],
    correct_answer: { answer: 'Transthalamic plane frame', timeframe: 'Transthalamic plane', expected_timeframe: 'Transthalamic plane' },
    feedback_correct: 'Perfect freeze! The image consists of all the key landmarks: midline falx, box-shaped CSP, and symmetric thalami.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  9: {
    question_no: 9,
    question_type: 'freeze',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal head and find the correct timeframe revealing the transthalamic plane',
    options: [],
    correct_answer: { answer: 'Transthalamic plane frame', timeframe: 'Transthalamic plane', expected_timeframe: 'Transthalamic plane' },
    feedback_correct: 'Perfect freeze! The image consists of all the key landmarks: midline falx, box-shaped CSP, and symmetric thalami.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  10: {
    question_no: 10,
    question_type: 'freeze',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal head and find the correct timeframe revealing the transthalamic plane',
    options: [],
    correct_answer: { answer: 'Transthalamic plane frame', timeframe: 'Transthalamic plane', expected_timeframe: 'Transthalamic plane' },
    feedback_correct: 'Perfect freeze! The image consists of all the key landmarks: midline falx, box-shaped CSP, and symmetric thalami.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  11: {
    question_no: 11,
    question_type: 'freeze',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal head and find the correct timeframe revealing the transthalamic plane',
    options: [],
    correct_answer: { answer: 'Transthalamic plane frame', timeframe: 'Transthalamic plane', expected_timeframe: 'Transthalamic plane' },
    feedback_correct: 'Perfect freeze! The image consists of all the key landmarks: midline falx, box-shaped CSP, and symmetric thalami.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  12: {
    question_no: 12,
    question_type: 'freeze',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal head and find the correct timeframe revealing the transthalamic plane',
    options: [],
    correct_answer: { answer: 'Transthalamic plane frame', timeframe: 'Transthalamic plane', expected_timeframe: 'Transthalamic plane' },
    feedback_correct: 'Perfect freeze! The image consists of all the key landmarks: midline falx, box-shaped CSP, and symmetric thalami.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  13: {
    question_no: 13,
    question_type: 'freeze',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal head and find the correct timeframe revealing the transthalamic plane',
    options: [],
    correct_answer: { answer: 'Transthalamic plane frame', timeframe: 'Transthalamic plane', expected_timeframe: 'Transthalamic plane' },
    feedback_correct: 'Perfect freeze! The image consists of all the key landmarks: midline falx, box-shaped CSP, and symmetric thalami.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  14: {
    question_no: 14,
    question_type: 'freeze',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal head and find the correct timeframe revealing the transthalamic plane',
    options: [],
    correct_answer: { answer: 'Transthalamic plane frame', timeframe: 'Transthalamic plane', expected_timeframe: 'Transthalamic plane' },
    feedback_correct: 'Perfect freeze! The image consists of all the key landmarks: midline falx, box-shaped CSP, and symmetric thalami.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  15: {
    question_no: 15,
    question_type: 'freeze',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal head and find the correct timeframe revealing the transthalamic plane',
    options: [],
    correct_answer: { answer: 'Transthalamic plane frame', timeframe: 'Transthalamic plane', expected_timeframe: 'Transthalamic plane' },
    feedback_correct: 'Perfect freeze! The image consists of all the key landmarks: midline falx, box-shaped CSP, and symmetric thalami.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
};

// ─── BPD/HC ANNOTATION 1 (DRAG AND DROP) DEFAULT/CONFIGURED QUESTIONS (Q1-Q5) ─
const BPD_HC_ANNOTATION1_FEEDBACK_WRONG_CASES = {
  case1: 'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the transthalamic plane and understand the key landmarks.\nThe correct landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
  case2: 'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the transthalamic plane to learn and improve your understanding.\nThe correct landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
  case3: 'Your annotations are ALMOST CORRECT!\nAlmost there! You have labelled some landmarks correctly, but have also included non-essential landmarks.\nRefer to the annotated reference image of the transthalamic plane to learn and improve your understanding.\nThe correct landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
  case4: 'Your annotations are ALMOST CORRECT!\nAlmost there! You have labelled some landmarks correctly and missed out on some.\nRefer to the annotated reference image of the transthalamic plane to learn and improve your understanding.\nThe correct landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
  case5: 'Your annotations are NEARLY CORRECT! INCLUDED EXTRA LANDMARKS!\nAlmost there! You have correctly labelled all the key landmarks, but have also included non-essential landmarks.\nRefer to the annotated reference image of the transthalamic plane to learn and improve your understanding.\nThe correct landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
  case6: 'Your annotations are ALMOST CORRECT!\nAlmost there! You have correctly identified some landmarks.\nRefer to the annotated reference image of the transthalamic plane to learn and improve your understanding.\nThe correct landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
};

function getBpdAnnotation1WrongFeedback(submission) {
  const correct = Number(submission?.correct_label_count ?? 0);
  const wrong = Number(submission?.wrong_label_count ?? 0);
  const unused = Number(submission?.unused_label_count ?? 0);

  if (correct >= 5 && wrong > 0) return BPD_HC_ANNOTATION1_FEEDBACK_WRONG_CASES.case5;
  if (correct > 0 && correct < 5 && wrong > 0) return BPD_HC_ANNOTATION1_FEEDBACK_WRONG_CASES.case3;
  if (correct > 0 && correct < 5 && wrong === 0) return BPD_HC_ANNOTATION1_FEEDBACK_WRONG_CASES.case4;
  if (correct === 0) {
    if (unused === 5 || (wrong === 0 && unused > 0)) {
      return BPD_HC_ANNOTATION1_FEEDBACK_WRONG_CASES.case2;
    }
    return BPD_HC_ANNOTATION1_FEEDBACK_WRONG_CASES.case1;
  }
  return BPD_HC_ANNOTATION1_FEEDBACK_WRONG_CASES.case6;
}

const BPD_HC_ANNOTATION1_QUESTIONS = {
  1: {
    question_no: 1,
    question_type: 'annotation1',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 5,
      expected_landmarks: ['Arrow Sign', 'Midline Falx', 'Thalamus', 'CSP', 'Cranium'],
    },
    metadata: {
      expected_landmarks: ['Arrow Sign', 'Midline Falx', 'Thalamus', 'CSP', 'Cranium'],
    },
    feedback_correct: 'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the transthalamic plane.\nThe expected landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
    feedback_wrong: BPD_HC_ANNOTATION1_FEEDBACK_WRONG_CASES.case1,
  },
  2: {
    question_no: 2,
    question_type: 'annotation1',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 5,
      expected_landmarks: ['Arrow Sign', 'Midline Falx', 'Thalamus', 'CSP', 'Cranium'],
    },
    metadata: {
      expected_landmarks: ['Arrow Sign', 'Midline Falx', 'Thalamus', 'CSP', 'Cranium'],
    },
    feedback_correct: 'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the transthalamic plane.\nThe expected landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
    feedback_wrong: BPD_HC_ANNOTATION1_FEEDBACK_WRONG_CASES.case1,
  },
  3: {
    question_no: 3,
    question_type: 'annotation1',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 5,
      expected_landmarks: ['Arrow Sign', 'Midline Falx', 'Thalamus', 'CSP', 'Cranium'],
    },
    metadata: {
      expected_landmarks: ['Arrow Sign', 'Midline Falx', 'Thalamus', 'CSP', 'Cranium'],
    },
    feedback_correct: 'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the transthalamic plane.\nThe expected landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
    feedback_wrong: BPD_HC_ANNOTATION1_FEEDBACK_WRONG_CASES.case1,
  },
  4: {
    question_no: 4,
    question_type: 'annotation1',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 5,
      expected_landmarks: ['Arrow Sign', 'Midline Falx', 'Thalamus', 'CSP', 'Cranium'],
    },
    metadata: {
      expected_landmarks: ['Arrow Sign', 'Midline Falx', 'Thalamus', 'CSP', 'Cranium'],
    },
    feedback_correct: 'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the transthalamic plane.\nThe expected landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
    feedback_wrong: BPD_HC_ANNOTATION1_FEEDBACK_WRONG_CASES.case1,
  },
  5: {
    question_no: 5,
    question_type: 'annotation1',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 5,
      expected_landmarks: ['Arrow Sign', 'Midline Falx', 'Thalamus', 'CSP', 'Cranium'],
    },
    metadata: {
      expected_landmarks: ['Arrow Sign', 'Midline Falx', 'Thalamus', 'CSP', 'Cranium'],
    },
    feedback_correct: 'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the transthalamic plane.\nThe expected landmarks to be labelled are Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
    feedback_wrong: BPD_HC_ANNOTATION1_FEEDBACK_WRONG_CASES.case1,
  },
};

// ─── BPD/HC ANNOTATION 2 (LABELLING) DEFAULT/CONFIGURED QUESTIONS (Q1-Q5) ───
const BPD_HC_ANNOTATION2_FEEDBACK_WRONG_CASES = {
  case1: 'Your annotations are WRONG!\nOops! None of the labelling was done! \nRefer to the annotated reference image of the transthalamic plane and label the key landmarks. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
  case2: 'Your annotations are WRONG! \nOops! Only non-essential landmarks were labelled. \nRefer to the annotated reference image of the transthalamic plane and label the key landmarks. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
  case3: 'Your annotations are NEARLY CORRECT! INCLUDED EXTRA LANDMARKS! \nAlmost there!You have correctly labelled the key landmarks, but have also used non-essential landmarks. \nRefer to the annotated reference image of the transthalamic plane and label the key landmarks. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
  case4: 'Your annotations are WRONG! \nOops! You have selected the correct landmarks, but placed them in wrong positions. \nRefer to the annotated reference image of the transthalamic plane and correct your placements. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
  case5: 'Your annotations are ALMOST CORRECT! \nAlmost there! You have correctly labelled some landmarks, but also used non-essential landmarks. \nRefer to the annotated reference image of the transthalamic plane and correct your placements. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
  case6: 'Your annotations are ALMOST CORRECT! \nAlmost there! You have correctly labelled some landmarks, but missed out on some. \nRefer to the annotated reference image of the transthalamic plane and correct your placements. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
  case7: 'Your annotations are WRONG! \nOops! None of the key landmarks were correctly labelled and also used non-essential landmarks. \nRefer to the annotated reference image of the transthalamic plane and correct your placements. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
  case8: 'Your annotations are WRONG! \nOops! The landmarks you selected are correct, but they are placed in wrong positions. \nRefer to the annotated reference image of the transthalamic plane and correct your placements. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
  case9: 'Your annotations are ALMOST CORRECT! \nAlmost there! You have identified all the correct landmarks, but some are placed in wrong positions. \nRefer to the annotated reference image of the transthalamic plane and correct your placements. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
  case10: 'Your annotations are ALMOST CORRECT! \nAlmost there! You have identified the correct landmarks, but misplaced and also used non-essential landmarks. \nRefer to the annotated reference image of the transthalamic plane and correct your placements. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
};

function getBpdAnnotation2WrongFeedback(submission) {
  const explicitCaseKey = String(
    submission?.case_no ?? submission?.caseNo ?? submission?.feedback_case ?? submission?.feedbackCase ?? submission?.case ?? ''
  ).toLowerCase().trim();
  const matchedKey = explicitCaseKey.startsWith('case') ? explicitCaseKey : (explicitCaseKey ? `case${explicitCaseKey}` : '');
  if (matchedKey && BPD_HC_ANNOTATION2_FEEDBACK_WRONG_CASES[matchedKey]) {
    return BPD_HC_ANNOTATION2_FEEDBACK_WRONG_CASES[matchedKey];
  }

  const correct = Number(submission?.correct_label_count ?? 0);
  const wrong = Number(submission?.wrong_label_count ?? 0);
  const unused = Number(submission?.unused_label_count ?? 0);
  const misplaced = Number(submission?.misplaced_label_count ?? submission?.misplacedCount ?? submission?.wrong_position_count ?? 0);

  if (misplaced > 0) {
    if (wrong > 0) return BPD_HC_ANNOTATION2_FEEDBACK_WRONG_CASES.case10;
    if (correct > 0 && correct + misplaced >= 5) return BPD_HC_ANNOTATION2_FEEDBACK_WRONG_CASES.case9;
    if (correct === 0 && misplaced >= 5) return BPD_HC_ANNOTATION2_FEEDBACK_WRONG_CASES.case4;
    return BPD_HC_ANNOTATION2_FEEDBACK_WRONG_CASES.case8;
  }

  if (correct >= 5 && wrong > 0) return BPD_HC_ANNOTATION2_FEEDBACK_WRONG_CASES.case3;
  if (correct > 0 && correct < 5 && wrong > 0) return BPD_HC_ANNOTATION2_FEEDBACK_WRONG_CASES.case5;
  if (correct > 0 && correct < 5 && wrong === 0) return BPD_HC_ANNOTATION2_FEEDBACK_WRONG_CASES.case6;
  if (correct === 0) {
    if (wrong === 0 && (unused === 5 || unused > 0)) {
      return BPD_HC_ANNOTATION2_FEEDBACK_WRONG_CASES.case1;
    }
    if (wrong > 0) {
      return BPD_HC_ANNOTATION2_FEEDBACK_WRONG_CASES.case2;
    }
    return BPD_HC_ANNOTATION2_FEEDBACK_WRONG_CASES.case1;
  }
  return BPD_HC_ANNOTATION2_FEEDBACK_WRONG_CASES.case6;
}

const BPD_HC_ANNOTATION2_QUESTIONS = {
  1: {
    question_no: 1,
    question_type: 'annotation2',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 5,
      expected_landmarks: ['Arrow Sign', 'Midline Falx', 'Thalamus', 'CSP', 'Cranium'],
      answer: 'Arrow Sign, Midline Falx, Thalamus, CSP, Cranium',
    },
    metadata: {
      expected_landmarks: ['Arrow Sign', 'Midline Falx', 'Thalamus', 'CSP', 'Cranium'],
    },
    feedback_correct: 'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the transthalamic plane. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
    feedback_wrong: BPD_HC_ANNOTATION2_FEEDBACK_WRONG_CASES.case1,
  },
  2: {
    question_no: 2,
    question_type: 'annotation2',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 5,
      expected_landmarks: ['Arrow Sign', 'Midline Falx', 'Thalamus', 'CSP', 'Cranium'],
      answer: 'Arrow Sign, Midline Falx, Thalamus, CSP, Cranium',
    },
    metadata: {
      expected_landmarks: ['Arrow Sign', 'Midline Falx', 'Thalamus', 'CSP', 'Cranium'],
    },
    feedback_correct: 'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the transthalamic plane. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
    feedback_wrong: BPD_HC_ANNOTATION2_FEEDBACK_WRONG_CASES.case1,
  },
  3: {
    question_no: 3,
    question_type: 'annotation2',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 5,
      expected_landmarks: ['Arrow Sign', 'Midline Falx', 'Thalamus', 'CSP', 'Cranium'],
      answer: 'Arrow Sign, Midline Falx, Thalamus, CSP, Cranium',
    },
    metadata: {
      expected_landmarks: ['Arrow Sign', 'Midline Falx', 'Thalamus', 'CSP', 'Cranium'],
    },
    feedback_correct: 'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the transthalamic plane. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
    feedback_wrong: BPD_HC_ANNOTATION2_FEEDBACK_WRONG_CASES.case1,
  },
  4: {
    question_no: 4,
    question_type: 'annotation2',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 5,
      expected_landmarks: ['Arrow Sign', 'Midline Falx', 'Thalamus', 'CSP', 'Cranium'],
      answer: 'Arrow Sign, Midline Falx, Thalamus, CSP, Cranium',
    },
    metadata: {
      expected_landmarks: ['Arrow Sign', 'Midline Falx', 'Thalamus', 'CSP', 'Cranium'],
    },
    feedback_correct: 'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the transthalamic plane. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
    feedback_wrong: BPD_HC_ANNOTATION2_FEEDBACK_WRONG_CASES.case1,
  },
  5: {
    question_no: 5,
    question_type: 'annotation2',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 5,
      expected_landmarks: ['Arrow Sign', 'Midline Falx', 'Thalamus', 'CSP', 'Cranium'],
      answer: 'Arrow Sign, Midline Falx, Thalamus, CSP, Cranium',
    },
    metadata: {
      expected_landmarks: ['Arrow Sign', 'Midline Falx', 'Thalamus', 'CSP', 'Cranium'],
    },
    feedback_correct: 'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the transthalamic plane. \nThe expected landmarks to be labelled are the Arrow Sign, Midline Falx, Thalamus, CSP and Cranium.',
    feedback_wrong: BPD_HC_ANNOTATION2_FEEDBACK_WRONG_CASES.case1,
  },
};

// ─── BPD/HC MEASUREMENT DEFAULT/CONFIGURED QUESTIONS (Q1-Q15) ────────────────
const BPD_HC_MEASUREMENT_BPD_FEEDBACK_WRONG_CASES = {
  case1: 'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, BPD values between the 5th and 95th percentiles are considered normal. ',
  case2: 'Your interpretation is clinically correct, but the caliper placement is inaccurate. \nThe placement is suboptimal and does not align with the standard reference positioning. ',
  case3: 'The measurement and interpretation are both incorrect. \nAccording to standard biometry charts, BPD values between the 5th and 95th percentiles are considered normal. ',
};

const BPD_HC_MEASUREMENT_HC_CALIPER_FEEDBACK_WRONG_CASES = {
  case1: 'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, BPD values between the 5th and 95th percentiles are considered normal. ',
  case2: 'Your interpretation is clinically correct, but the caliper placement is inaccurate. \nThe placement is suboptimal and does not align with the standard reference positioning. ',
  case3: 'The measurement and interpretation are both incorrect. \nAccording to standard biometry charts, BPD values between the 5th and 95th percentiles are considered normal. ',
};

const BPD_HC_MEASUREMENT_HC_ELLIPSE_FEEDBACK_WRONG_CASES = {
  case1: 'Good attempt! \nThe ellipse is correctly placed along the outer border of the cranium; however, the interpretation is incorrect. \nAccording to standard biometry charts, HC values between the 5th and 95th percentiles are considered normal. ',
  case2: 'The interpretation is correct; however, the ellipse placement does not match the reference standard. \nEnsure the ellipse is positioned accurately along the outer border of the cranium to obtain a valid measurement. ',
  case3: 'The measurement and interpretation are both incorrect. \nThe ellipse placement does not match the reference standard and is not positioned along the outer skin edge of the fetal abdomen. \nAccording to standard biometry charts, AC values between the 5th and 95th percentiles are considered normal. ',
};

function getBpdHcMeasurementWrongFeedback(submission, qNo = 1, prompt = '') {
  const num = Number(qNo);
  const promptStr = String(prompt || '').toLowerCase();
  const isEllipse = promptStr.includes('ellipse') || num >= 11;
  const isHcCaliper = !isEllipse && (promptStr.includes('bpd and ofd') || promptStr.includes('ofd') || (num >= 6 && num <= 10));

  const cases = isEllipse
    ? BPD_HC_MEASUREMENT_HC_ELLIPSE_FEEDBACK_WRONG_CASES
    : (isHcCaliper ? BPD_HC_MEASUREMENT_HC_CALIPER_FEEDBACK_WRONG_CASES : BPD_HC_MEASUREMENT_BPD_FEEDBACK_WRONG_CASES);

  const explicitCase = submission?.case || submission?.case_no || submission?.caseNo || submission?.case_num || submission?.feedback_case;
  if (explicitCase) {
    const caseKey = String(explicitCase).toLowerCase().startsWith('case') ? String(explicitCase).toLowerCase() : `case${explicitCase}`;
    if (cases[caseKey]) {
      return cases[caseKey];
    }
  }

  const placementStr = String(
    submission?.caliper_placement_interpretation ?? submission?.caliperPlacementInterpretation ?? submission?.placement ?? ''
  ).toLowerCase();
  const interpStr = String(submission?.interpretation ?? '').toLowerCase();

  const isPlacementGood = /good|accurate|correct|normal/i.test(placementStr) && !/inaccurate|suboptimal|incorrect|wrong|bad/i.test(placementStr);
  const isPlacementBad = /inaccurate|suboptimal|incorrect|wrong|bad/i.test(placementStr);

  const isInterpGood = /good|accurate|correct|normal/i.test(interpStr) && !/incorrect|inaccurate|wrong|bad/i.test(interpStr);
  const isInterpBad = /incorrect|inaccurate|wrong|bad/i.test(interpStr);

  if (isPlacementGood && isInterpBad) {
    return cases.case1;
  }
  if (isInterpGood && isPlacementBad) {
    return cases.case2;
  }
  if (isPlacementBad && isInterpBad) {
    return cases.case3;
  }

  const partial = Number(submission?.partial);
  if (partial === 0.5) {
    if (isPlacementGood) return cases.case1;
    if (isInterpGood) return cases.case2;
    return cases.case1;
  }
  if (partial === 0) {
    return cases.case3;
  }

  return cases.case3;
}

const BPD_HC_MEASUREMENT_QUESTIONS = {
  1: {
    question_no: 1,
    question_type: 'measurement',
    prompt: 'Place the caliper and measure the Biparietal diameter and interpret the values, given the gestational age for each case.',
    options: [],
    correct_answer: { answer: 'Normal BPD', measurement_type: 'BPD', method: 'caliper' },
    metadata: {
      measurement_type: 'BPD',
      method: 'caliper',
      feedback_wrong_cases: BPD_HC_MEASUREMENT_BPD_FEEDBACK_WRONG_CASES,
    },
    feedback_correct: 'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct.',
    feedback_wrong: BPD_HC_MEASUREMENT_BPD_FEEDBACK_WRONG_CASES.case1,
  },
  2: {
    question_no: 2,
    question_type: 'measurement',
    prompt: 'Place the caliper and measure the Biparietal diameter and interpret the values, given the gestational age for each case.',
    options: [],
    correct_answer: { answer: 'Normal BPD', measurement_type: 'BPD', method: 'caliper' },
    metadata: {
      measurement_type: 'BPD',
      method: 'caliper',
      feedback_wrong_cases: BPD_HC_MEASUREMENT_BPD_FEEDBACK_WRONG_CASES,
    },
    feedback_correct: 'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct.',
    feedback_wrong: BPD_HC_MEASUREMENT_BPD_FEEDBACK_WRONG_CASES.case1,
  },
  3: {
    question_no: 3,
    question_type: 'measurement',
    prompt: 'Place the caliper and measure the Biparietal diameter and interpret the values, given the gestational age for each case.',
    options: [],
    correct_answer: { answer: 'Normal BPD', measurement_type: 'BPD', method: 'caliper' },
    metadata: {
      measurement_type: 'BPD',
      method: 'caliper',
      feedback_wrong_cases: BPD_HC_MEASUREMENT_BPD_FEEDBACK_WRONG_CASES,
    },
    feedback_correct: 'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct.',
    feedback_wrong: BPD_HC_MEASUREMENT_BPD_FEEDBACK_WRONG_CASES.case1,
  },
  4: {
    question_no: 4,
    question_type: 'measurement',
    prompt: 'Place the caliper and measure the Biparietal diameter and interpret the values, given the gestational age for each case.',
    options: [],
    correct_answer: { answer: 'Normal BPD', measurement_type: 'BPD', method: 'caliper' },
    metadata: {
      measurement_type: 'BPD',
      method: 'caliper',
      feedback_wrong_cases: BPD_HC_MEASUREMENT_BPD_FEEDBACK_WRONG_CASES,
    },
    feedback_correct: 'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct.',
    feedback_wrong: BPD_HC_MEASUREMENT_BPD_FEEDBACK_WRONG_CASES.case1,
  },
  5: {
    question_no: 5,
    question_type: 'measurement',
    prompt: 'Place the caliper and measure the Biparietal diameter and interpret the values, given the gestational age for each case.',
    options: [],
    correct_answer: { answer: 'Normal BPD', measurement_type: 'BPD', method: 'caliper' },
    metadata: {
      measurement_type: 'BPD',
      method: 'caliper',
      feedback_wrong_cases: BPD_HC_MEASUREMENT_BPD_FEEDBACK_WRONG_CASES,
    },
    feedback_correct: 'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct.',
    feedback_wrong: BPD_HC_MEASUREMENT_BPD_FEEDBACK_WRONG_CASES.case1,
  },
  6: {
    question_no: 6,
    question_type: 'measurement',
    prompt: 'Place the caliper and measure the Head circumference by measuring  BPD and OFD, and interpret the values given the gestational age given in each case.',
    options: [],
    correct_answer: { answer: 'Normal HC', measurement_type: 'HC', method: 'caliper_bpd_ofd' },
    metadata: {
      measurement_type: 'HC',
      method: 'caliper_bpd_ofd',
      feedback_wrong_cases: BPD_HC_MEASUREMENT_HC_CALIPER_FEEDBACK_WRONG_CASES,
    },
    feedback_correct: 'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct.',
    feedback_wrong: BPD_HC_MEASUREMENT_HC_CALIPER_FEEDBACK_WRONG_CASES.case1,
  },
  7: {
    question_no: 7,
    question_type: 'measurement',
    prompt: 'Place the caliper and measure the Head circumference by measuring  BPD and OFD, and interpret the values given the gestational age given in each case.',
    options: [],
    correct_answer: { answer: 'Normal HC', measurement_type: 'HC', method: 'caliper_bpd_ofd' },
    metadata: {
      measurement_type: 'HC',
      method: 'caliper_bpd_ofd',
      feedback_wrong_cases: BPD_HC_MEASUREMENT_HC_CALIPER_FEEDBACK_WRONG_CASES,
    },
    feedback_correct: 'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct.',
    feedback_wrong: BPD_HC_MEASUREMENT_HC_CALIPER_FEEDBACK_WRONG_CASES.case1,
  },
  8: {
    question_no: 8,
    question_type: 'measurement',
    prompt: 'Place the caliper and measure the Head circumference by measuring  BPD and OFD, and interpret the values given the gestational age given in each case.',
    options: [],
    correct_answer: { answer: 'Normal HC', measurement_type: 'HC', method: 'caliper_bpd_ofd' },
    metadata: {
      measurement_type: 'HC',
      method: 'caliper_bpd_ofd',
      feedback_wrong_cases: BPD_HC_MEASUREMENT_HC_CALIPER_FEEDBACK_WRONG_CASES,
    },
    feedback_correct: 'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct.',
    feedback_wrong: BPD_HC_MEASUREMENT_HC_CALIPER_FEEDBACK_WRONG_CASES.case1,
  },
  9: {
    question_no: 9,
    question_type: 'measurement',
    prompt: 'Place the caliper and measure the Head circumference by measuring  BPD and OFD, and interpret the values given the gestational age given in each case.',
    options: [],
    correct_answer: { answer: 'Normal HC', measurement_type: 'HC', method: 'caliper_bpd_ofd' },
    metadata: {
      measurement_type: 'HC',
      method: 'caliper_bpd_ofd',
      feedback_wrong_cases: BPD_HC_MEASUREMENT_HC_CALIPER_FEEDBACK_WRONG_CASES,
    },
    feedback_correct: 'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct.',
    feedback_wrong: BPD_HC_MEASUREMENT_HC_CALIPER_FEEDBACK_WRONG_CASES.case1,
  },
  10: {
    question_no: 10,
    question_type: 'measurement',
    prompt: 'Place the caliper and measure the Head circumference by measuring  BPD and OFD, and interpret the values given the gestational age given in each case.',
    options: [],
    correct_answer: { answer: 'Normal HC', measurement_type: 'HC', method: 'caliper_bpd_ofd' },
    metadata: {
      measurement_type: 'HC',
      method: 'caliper_bpd_ofd',
      feedback_wrong_cases: BPD_HC_MEASUREMENT_HC_CALIPER_FEEDBACK_WRONG_CASES,
    },
    feedback_correct: 'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct.',
    feedback_wrong: BPD_HC_MEASUREMENT_HC_CALIPER_FEEDBACK_WRONG_CASES.case1,
  },
  11: {
    question_no: 11,
    question_type: 'measurement',
    prompt: 'Measure the head circumference using the ellipse method. Compare the measurement with the percentile chart to interpret it based on the given gestational age.',
    options: [],
    correct_answer: { answer: 'Normal HC', measurement_type: 'HC', method: 'ellipse' },
    metadata: {
      measurement_type: 'HC',
      method: 'ellipse',
      feedback_wrong_cases: BPD_HC_MEASUREMENT_HC_ELLIPSE_FEEDBACK_WRONG_CASES,
    },
    feedback_correct: 'Excellent work! \nThe ellipse is correctly positioned along the outer border of the cranium. \nYour interpretation based on this measurement is also accurate. ',
    feedback_wrong: BPD_HC_MEASUREMENT_HC_ELLIPSE_FEEDBACK_WRONG_CASES.case1,
  },
  12: {
    question_no: 12,
    question_type: 'measurement',
    prompt: 'Measure the head circumference using the ellipse method. Compare the measurement with the percentile chart to interpret it based on the given gestational age.',
    options: [],
    correct_answer: { answer: 'Normal HC', measurement_type: 'HC', method: 'ellipse' },
    metadata: {
      measurement_type: 'HC',
      method: 'ellipse',
      feedback_wrong_cases: BPD_HC_MEASUREMENT_HC_ELLIPSE_FEEDBACK_WRONG_CASES,
    },
    feedback_correct: 'Excellent work! \nThe ellipse is correctly positioned along the outer border of the cranium. \nYour interpretation based on this measurement is also accurate. ',
    feedback_wrong: BPD_HC_MEASUREMENT_HC_ELLIPSE_FEEDBACK_WRONG_CASES.case1,
  },
  13: {
    question_no: 13,
    question_type: 'measurement',
    prompt: 'Measure the head circumference using the ellipse method. Compare the measurement with the percentile chart to interpret it based on the given gestational age.',
    options: [],
    correct_answer: { answer: 'Normal HC', measurement_type: 'HC', method: 'ellipse' },
    metadata: {
      measurement_type: 'HC',
      method: 'ellipse',
      feedback_wrong_cases: BPD_HC_MEASUREMENT_HC_ELLIPSE_FEEDBACK_WRONG_CASES,
    },
    feedback_correct: 'Excellent work! \nThe ellipse is correctly positioned along the outer border of the cranium. \nYour interpretation based on this measurement is also accurate. ',
    feedback_wrong: BPD_HC_MEASUREMENT_HC_ELLIPSE_FEEDBACK_WRONG_CASES.case1,
  },
  14: {
    question_no: 14,
    question_type: 'measurement',
    prompt: 'Measure the head circumference using the ellipse method. Compare the measurement with the percentile chart to interpret it based on the given gestational age.',
    options: [],
    correct_answer: { answer: 'Normal HC', measurement_type: 'HC', method: 'ellipse' },
    metadata: {
      measurement_type: 'HC',
      method: 'ellipse',
      feedback_wrong_cases: BPD_HC_MEASUREMENT_HC_ELLIPSE_FEEDBACK_WRONG_CASES,
    },
    feedback_correct: 'Excellent work! \nThe ellipse is correctly positioned along the outer border of the cranium. \nYour interpretation based on this measurement is also accurate. ',
    feedback_wrong: BPD_HC_MEASUREMENT_HC_ELLIPSE_FEEDBACK_WRONG_CASES.case1,
  },
  15: {
    question_no: 15,
    question_type: 'measurement',
    prompt: 'Measure the head circumference using the ellipse method. Compare the measurement with the percentile chart to interpret it based on the given gestational age.',
    options: [],
    correct_answer: { answer: 'Normal HC', measurement_type: 'HC', method: 'ellipse' },
    metadata: {
      measurement_type: 'HC',
      method: 'ellipse',
      feedback_wrong_cases: BPD_HC_MEASUREMENT_HC_ELLIPSE_FEEDBACK_WRONG_CASES,
    },
    feedback_correct: 'Excellent work! \nThe ellipse is correctly positioned along the outer border of the cranium. \nYour interpretation based on this measurement is also accurate. ',
    feedback_wrong: BPD_HC_MEASUREMENT_HC_ELLIPSE_FEEDBACK_WRONG_CASES.case1,
  },
};

const BPD_HC_ALL_QUESTIONS = {
  ...BPD_HC_FIND_THE_IMAGE_QUESTIONS,
  ...BPD_HC_FREEZE_THE_PLANE_QUESTIONS,
  ...BPD_HC_ANNOTATION1_QUESTIONS,
  ...BPD_HC_ANNOTATION2_QUESTIONS,
  ...BPD_HC_MEASUREMENT_QUESTIONS,
};

// ─── AC FIND THE IMAGE DEFAULT/CONFIGURED QUESTIONS (Q1-Q5) ───────────────────
const AC_FIND_THE_IMAGE_QUESTIONS = {
  1: {
    question_no: 1,
    question_type: 'type1',
    prompt: 'Which among the given planes are used to measure AC?',
    options: [
      { key: 'A', value: '1', text: 'Both A & C' },
      { key: 'B', value: '2', text: 'Both B & D' },
      { key: 'C', value: '3', text: 'Only C' },
      { key: 'D', value: '4', text: 'None of the above' },
    ],
    correct_answer: { key: 'A', value: 'Both A & C', answer: 'A. (Both A & C)' },
    feedback_correct: 'Well done! A and C represent the correct transverse abdominal planes for AC measurement.',
    feedback_wrong: 'Incorrect! Both A and C show the standard AC measurement view with symmetrical appearance and correct landmarks.',
  },
  2: {
    question_no: 2,
    question_type: 'type1',
    prompt: 'Choose the correct option for measuring AC',
    options: [
      { key: 'A', value: '1', text: 'Both A & D' },
      { key: 'B', value: '2', text: 'Only B' },
      { key: 'C', value: '3', text: 'Both B & D' },
      { key: 'D', value: '4', text: 'None of the above' },
    ],
    correct_answer: { key: 'B', value: 'Only B', answer: 'B. (Only B)' },
    feedback_correct: 'Perfect! You accurately selected image B — it displays the proper transverse view for measuring the fetal abdominal circumference.',
    feedback_wrong: 'Incorrect! The selected image does not represent the correct AC measurement plane. If they select None of the above: Your selection is incorrect. The correct AC plane present in B.',
  },
  3: {
    question_no: 3,
    question_type: 'type1',
    prompt: 'Select among the given planes are used to measure AC?',
    options: [
      { key: 'A', value: '1', text: 'A' },
      { key: 'B', value: '2', text: 'B' },
      { key: 'C', value: '3', text: 'C' },
      { key: 'D', value: '4', text: 'D' },
    ],
    correct_answer: { key: 'C', value: 'C', answer: 'C' },
    feedback_correct: 'Well done! You identified the correct AC measurement plane that includes the stomach bubble, portal vein, ribs and cross-section of the spine.',
    feedback_wrong: 'The selected image does not represent the proper AC plane.',
  },
  4: {
    question_no: 4,
    question_type: 'type1',
    prompt: 'Which among the given planes are used to measure AC?',
    options: [
      { key: 'A', value: '1', text: 'A' },
      { key: 'B', value: '2', text: 'B' },
      { key: 'C', value: '3', text: 'C' },
      { key: 'D', value: '4', text: 'D' },
    ],
    correct_answer: { key: 'D', value: 'D', answer: 'D' },
    feedback_correct: 'Good job! You correctly identified D as the AC measurement plane with the appropriate fetal abdominal landmarks.',
    feedback_wrong: 'The chosen plane is incorrect. The AC plane should include the fetal stomach and spine in a true transverse circular section of the abdomen.',
  },
  5: {
    question_no: 5,
    question_type: 'type1',
    prompt: 'Select the correct planes for AC measurement',
    options: [
      { key: 'A', value: '1', text: 'A' },
      { key: 'B', value: '2', text: 'B' },
      { key: 'C', value: '3', text: 'C' },
      { key: 'D', value: '4', text: 'D' },
    ],
    correct_answer: { key: 'D', value: 'D', answer: 'D' },
    feedback_correct: 'Great work! You selected D — the correct plane for AC measurement that includes the stomach bubble and spine in a circular section.',
    feedback_wrong: 'The chosen plane is not correct.',
  },
  6: {
    question_no: 6,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal abdomen and find the correct timeframe revealing the transabdominal plane',
    options: [],
    correct_answer: { answer: 'Transabdominal plane frame', timeframe: 'Transabdominal plane', expected_timeframe: 'Transabdominal plane' },
    feedback_correct: 'Perfect freeze! The image shows all the key landmarks: the stomach bubble, ribs, portal vein, and spine.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  7: {
    question_no: 7,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal abdomen and find the correct timeframe revealing the transabdominal plane',
    options: [],
    correct_answer: { answer: 'Transabdominal plane frame', timeframe: 'Transabdominal plane', expected_timeframe: 'Transabdominal plane' },
    feedback_correct: 'Perfect freeze! The image shows all the key landmarks: the stomach bubble, ribs, portal vein, and spine.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  8: {
    question_no: 8,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal abdomen and find the correct timeframe revealing the transabdominal plane',
    options: [],
    correct_answer: { answer: 'Transabdominal plane frame', timeframe: 'Transabdominal plane', expected_timeframe: 'Transabdominal plane' },
    feedback_correct: 'Perfect freeze! The image shows all the key landmarks: the stomach bubble, ribs, portal vein, and spine.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  9: {
    question_no: 9,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal abdomen and find the correct timeframe revealing the transabdominal plane',
    options: [],
    correct_answer: { answer: 'Transabdominal plane frame', timeframe: 'Transabdominal plane', expected_timeframe: 'Transabdominal plane' },
    feedback_correct: 'Perfect freeze! The image shows all the key landmarks: the stomach bubble, ribs, portal vein, and spine.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  10: {
    question_no: 10,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal abdomen and find the correct timeframe revealing the transabdominal plane',
    options: [],
    correct_answer: { answer: 'Transabdominal plane frame', timeframe: 'Transabdominal plane', expected_timeframe: 'Transabdominal plane' },
    feedback_correct: 'Perfect freeze! The image shows all the key landmarks: the stomach bubble, ribs, portal vein, and spine.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
};

// ─── AC FREEZE THE PLANE DEFAULT/CONFIGURED QUESTIONS (Q6-Q10) ───────────────
const AC_FREEZE_THE_PLANE_QUESTIONS = {
  6: {
    question_no: 6,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal abdomen and find the correct timeframe revealing the transabdominal plane',
    options: [],
    correct_answer: { answer: 'Transabdominal plane frame', timeframe: 'Transabdominal plane', expected_timeframe: 'Transabdominal plane' },
    feedback_correct: 'Perfect freeze! The image shows all the key landmarks: the stomach bubble, ribs, portal vein, and spine.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  7: {
    question_no: 7,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal abdomen and find the correct timeframe revealing the transabdominal plane',
    options: [],
    correct_answer: { answer: 'Transabdominal plane frame', timeframe: 'Transabdominal plane', expected_timeframe: 'Transabdominal plane' },
    feedback_correct: 'Perfect freeze! The image shows all the key landmarks: the stomach bubble, ribs, portal vein, and spine.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  8: {
    question_no: 8,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal abdomen and find the correct timeframe revealing the transabdominal plane',
    options: [],
    correct_answer: { answer: 'Transabdominal plane frame', timeframe: 'Transabdominal plane', expected_timeframe: 'Transabdominal plane' },
    feedback_correct: 'Perfect freeze! The image shows all the key landmarks: the stomach bubble, ribs, portal vein, and spine.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  9: {
    question_no: 9,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal abdomen and find the correct timeframe revealing the transabdominal plane',
    options: [],
    correct_answer: { answer: 'Transabdominal plane frame', timeframe: 'Transabdominal plane', expected_timeframe: 'Transabdominal plane' },
    feedback_correct: 'Perfect freeze! The image shows all the key landmarks: the stomach bubble, ribs, portal vein, and spine.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  10: {
    question_no: 10,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal abdomen and find the correct timeframe revealing the transabdominal plane',
    options: [],
    correct_answer: { answer: 'Transabdominal plane frame', timeframe: 'Transabdominal plane', expected_timeframe: 'Transabdominal plane' },
    feedback_correct: 'Perfect freeze! The image shows all the key landmarks: the stomach bubble, ribs, portal vein, and spine.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
};

// ─── AC ANNOTATION 1 (DRAG AND DROP) DEFAULT/CONFIGURED QUESTIONS (Q1-Q5) ───
const AC_ANNOTATION1_FEEDBACK_WRONG_CASES = {
  case1: 'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the abdominal plane and understand the key landmarks.\nThe correct landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
  case2: 'Your annotations are ALMOST CORRECT!\nAlmost there! You have labelled some landmarks correctly, but have also included non-essential landmarks.\nRefer to the annotated reference image of the abdominal plane to learn and improve your understanding.\nThe correct landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
  case3: 'Your annotations are ALMOST CORRECT!\nAlmost there! You have labelled some landmarks correctly and missed out on some.\nRefer to the annotated reference image of the abdominal plane to learn and improve your understanding.\nThe correct landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
  case4: 'Your annotations are NEARLY CORRECT! INCLUDED EXTRA LANDMARKS!\nAlmost there! You have correctly labelled all the key landmarks, but have also included non-essential landmarks.\nRefer to the annotated reference image of the abdominal plane to learn and improve your understanding.\nThe correct landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
  case5: 'Your annotations are ALMOST CORRECT!\nAlmost there! You have correctly identified some landmarks.\nRefer to the annotated reference image of the abdominal plane to learn and improve your understanding.\nThe correct landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
};

function getAcAnnotation1WrongFeedback(submission) {
  const correct = Number(submission?.correct_label_count ?? 0);
  const wrong = Number(submission?.wrong_label_count ?? 0);

  if (correct >= 5 && wrong > 0) return AC_ANNOTATION1_FEEDBACK_WRONG_CASES.case4;
  if (correct > 0 && correct < 5 && wrong > 0) return AC_ANNOTATION1_FEEDBACK_WRONG_CASES.case2;
  if (correct > 0 && correct < 5 && wrong === 0) return AC_ANNOTATION1_FEEDBACK_WRONG_CASES.case3;
  if (correct === 0) return AC_ANNOTATION1_FEEDBACK_WRONG_CASES.case1;
  return AC_ANNOTATION1_FEEDBACK_WRONG_CASES.case5;
}

const AC_ANNOTATION1_QUESTIONS = {
  1: {
    question_no: 1,
    question_type: 'annotation1',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 5,
      expected_landmarks: ['Rib 1', 'Rib 2', 'Stomach bubble', 'Spine', 'Portal vein'],
      answer: 'Rib 1, Rib 2, Stomach bubble, Spine, Portal vein',
    },
    metadata: {
      expected_landmarks: ['Rib 1', 'Rib 2', 'Stomach bubble', 'Spine', 'Portal vein'],
    },
    feedback_correct: 'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the abdominal plane.\nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
    feedback_wrong: AC_ANNOTATION1_FEEDBACK_WRONG_CASES.case1,
  },
  2: {
    question_no: 2,
    question_type: 'annotation1',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 5,
      expected_landmarks: ['Rib 1', 'Rib 2', 'Stomach bubble', 'Spine', 'Portal vein'],
      answer: 'Rib 1, Rib 2, Stomach bubble, Spine, Portal vein',
    },
    metadata: {
      expected_landmarks: ['Rib 1', 'Rib 2', 'Stomach bubble', 'Spine', 'Portal vein'],
    },
    feedback_correct: 'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the abdominal plane.\nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
    feedback_wrong: AC_ANNOTATION1_FEEDBACK_WRONG_CASES.case1,
  },
  3: {
    question_no: 3,
    question_type: 'annotation1',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 5,
      expected_landmarks: ['Rib 1', 'Rib 2', 'Stomach bubble', 'Spine', 'Portal vein'],
      answer: 'Rib 1, Rib 2, Stomach bubble, Spine, Portal vein',
    },
    metadata: {
      expected_landmarks: ['Rib 1', 'Rib 2', 'Stomach bubble', 'Spine', 'Portal vein'],
    },
    feedback_correct: 'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the abdominal plane.\nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
    feedback_wrong: AC_ANNOTATION1_FEEDBACK_WRONG_CASES.case1,
  },
  4: {
    question_no: 4,
    question_type: 'annotation1',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 5,
      expected_landmarks: ['Rib 1', 'Rib 2', 'Stomach bubble', 'Spine', 'Portal vein'],
      answer: 'Rib 1, Rib 2, Stomach bubble, Spine, Portal vein',
    },
    metadata: {
      expected_landmarks: ['Rib 1', 'Rib 2', 'Stomach bubble', 'Spine', 'Portal vein'],
    },
    feedback_correct: 'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the abdominal plane.\nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
    feedback_wrong: AC_ANNOTATION1_FEEDBACK_WRONG_CASES.case1,
  },
  5: {
    question_no: 5,
    question_type: 'annotation1',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 5,
      expected_landmarks: ['Rib 1', 'Rib 2', 'Stomach bubble', 'Spine', 'Portal vein'],
      answer: 'Rib 1, Rib 2, Stomach bubble, Spine, Portal vein',
    },
    metadata: {
      expected_landmarks: ['Rib 1', 'Rib 2', 'Stomach bubble', 'Spine', 'Portal vein'],
    },
    feedback_correct: 'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the abdominal plane.\nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
    feedback_wrong: AC_ANNOTATION1_FEEDBACK_WRONG_CASES.case1,
  },
};

// ─── AC ANNOTATION 2 (LABELLING) DEFAULT/CONFIGURED QUESTIONS (Q1-Q5) ────────
const AC_ANNOTATION2_FEEDBACK_WRONG_CASES = {
  case1: 'Your annotations are WRONG! \nOops! None of the labelling was done! \nRefer to the annotated reference image of the abdominal plane and label the key landmarks. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein. ',
  case2: 'Your annotations are WRONG! \nOops! Only non-essential landmarks were labelled. \nRefer to the annotated reference image of the abdominal plane and label the key landmarks. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein. ',
  case3: 'Your annotations are NEARLY CORRECT! INCLUDED EXTRA LANDMARKS! \nAlmost there! You have correctly labelled the key landmarks, but have also used non-essential landmarks. \nRefer to the annotated reference image of the abdominal plane and label the key landmarks. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.',
  case4: 'Your annotations are WRONG! \nOops! You have selected the correct landmarks, but placed them in wrong positions. \nRefer to the annotated reference image of the abdominal plane and correct your placements. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein.  ',
  case5: 'Your annotations are ALMOST CORRECT! \nAlmost there! You have correctly labelled some landmarks, but also used non-essential landmarks. \nRefer to the annotated reference image of the abdominal plane and correct your placements. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein. ',
  case6: 'Your annotations are ALMOST CORRECT! \nAlmost there! You have correctly labelled some landmarks, but missed out on some. \nRefer to the annotated reference image of the abdominal plane and correct your placements. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein. ',
  case7: 'Your annotations are WRONG! \nOops! None of the key landmarks were correctly labelled and also used non-essential landmarks. \nRefer to the annotated reference image of the abdominal plane and correct your placements. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein. ',
  case8: 'Your annotations are WRONG! \nOops! The landmarks you selected are correct, but they are placed in wrong positions. \nRefer to the annotated reference image of the abdominal plane and correct your placements. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein. ',
  case9: 'Your annotations are ALMOST CORRECT! \nAlmost there! You have identified all the correct landmarks, but some are placed in wrong positions. \nRefer to the annotated reference image of the abdominal plane and correct your placements. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein. ',
  case10: 'Your annotations are ALMOST CORRECT! \nAlmost there! You have identified the correct landmarks, but misplaced and also used non-essential landmarks. \nRefer to the annotated reference image of the abdominal plane and improve your understanding. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein. ',
  case11: 'Your annotations are REVIEW NEEDED \nReview needed Please review your selections. \nRefer to the annotated reference image of the abdominal plane and try again. ',
};

function getAcAnnotation2WrongFeedback(submission) {
  const explicitCase = submission?.case || submission?.case_no || submission?.caseNo || submission?.case_num || submission?.feedback_case;
  if (explicitCase) {
    const caseKey = String(explicitCase).toLowerCase().startsWith('case') ? String(explicitCase).toLowerCase() : `case${explicitCase}`;
    if (AC_ANNOTATION2_FEEDBACK_WRONG_CASES[caseKey]) {
      return AC_ANNOTATION2_FEEDBACK_WRONG_CASES[caseKey];
    }
  }

  const correct = Number(submission?.correct_label_count ?? 0);
  const wrong = Number(submission?.wrong_label_count ?? 0);
  const misplaced = Number(submission?.misplaced_label_count ?? submission?.misplaced_count ?? 0);
  const unused = Number(submission?.unused_label_count ?? 0);
  const totalPlaced = Number(submission?.total_placed ?? (correct + wrong + misplaced));

  if (submission?.status === 'review_needed' || submission?.review_needed) {
    return AC_ANNOTATION2_FEEDBACK_WRONG_CASES.case11;
  }

  if (misplaced > 0) {
    if (wrong > 0) return AC_ANNOTATION2_FEEDBACK_WRONG_CASES.case10;
    if (correct > 0 && (correct + misplaced >= 5)) return AC_ANNOTATION2_FEEDBACK_WRONG_CASES.case9;
    if (correct === 0 && misplaced >= 5) return AC_ANNOTATION2_FEEDBACK_WRONG_CASES.case4;
    return AC_ANNOTATION2_FEEDBACK_WRONG_CASES.case8;
  }

  if (correct >= 5 && wrong > 0) return AC_ANNOTATION2_FEEDBACK_WRONG_CASES.case3;
  if (correct > 0 && correct < 5 && wrong > 0) return AC_ANNOTATION2_FEEDBACK_WRONG_CASES.case5;
  if (correct > 0 && correct < 5 && wrong === 0) return AC_ANNOTATION2_FEEDBACK_WRONG_CASES.case6;
  if (correct === 0 && wrong === 0 && (unused > 0 || totalPlaced === 0)) return AC_ANNOTATION2_FEEDBACK_WRONG_CASES.case1;
  if (correct === 0 && wrong > 0) return AC_ANNOTATION2_FEEDBACK_WRONG_CASES.case2;

  return AC_ANNOTATION2_FEEDBACK_WRONG_CASES.case11;
}

const AC_ANNOTATION2_QUESTIONS = {
  1: {
    question_no: 1,
    question_type: 'annotation2',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 5,
      expected_landmarks: ['Rib 1', 'Rib 2', 'Stomach bubble', 'Spine', 'Portal vein'],
      answer: 'Rib 1, Rib 2, Stomach bubble, Spine, Portal vein',
    },
    metadata: {
      expected_landmarks: ['Rib 1', 'Rib 2', 'Stomach bubble', 'Spine', 'Portal vein'],
    },
    feedback_correct: 'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the abdominal plane. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein. ',
    feedback_wrong: AC_ANNOTATION2_FEEDBACK_WRONG_CASES.case1,
  },
  2: {
    question_no: 2,
    question_type: 'annotation2',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 5,
      expected_landmarks: ['Rib 1', 'Rib 2', 'Stomach bubble', 'Spine', 'Portal vein'],
      answer: 'Rib 1, Rib 2, Stomach bubble, Spine, Portal vein',
    },
    metadata: {
      expected_landmarks: ['Rib 1', 'Rib 2', 'Stomach bubble', 'Spine', 'Portal vein'],
    },
    feedback_correct: 'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the abdominal plane. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein. ',
    feedback_wrong: AC_ANNOTATION2_FEEDBACK_WRONG_CASES.case1,
  },
  3: {
    question_no: 3,
    question_type: 'annotation2',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 5,
      expected_landmarks: ['Rib 1', 'Rib 2', 'Stomach bubble', 'Spine', 'Portal vein'],
      answer: 'Rib 1, Rib 2, Stomach bubble, Spine, Portal vein',
    },
    metadata: {
      expected_landmarks: ['Rib 1', 'Rib 2', 'Stomach bubble', 'Spine', 'Portal vein'],
    },
    feedback_correct: 'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the abdominal plane. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein. ',
    feedback_wrong: AC_ANNOTATION2_FEEDBACK_WRONG_CASES.case1,
  },
  4: {
    question_no: 4,
    question_type: 'annotation2',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 5,
      expected_landmarks: ['Rib 1', 'Rib 2', 'Stomach bubble', 'Spine', 'Portal vein'],
      answer: 'Rib 1, Rib 2, Stomach bubble, Spine, Portal vein',
    },
    metadata: {
      expected_landmarks: ['Rib 1', 'Rib 2', 'Stomach bubble', 'Spine', 'Portal vein'],
    },
    feedback_correct: 'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the abdominal plane. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein. ',
    feedback_wrong: AC_ANNOTATION2_FEEDBACK_WRONG_CASES.case1,
  },
  5: {
    question_no: 5,
    question_type: 'annotation2',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 5,
      expected_landmarks: ['Rib 1', 'Rib 2', 'Stomach bubble', 'Spine', 'Portal vein'],
      answer: 'Rib 1, Rib 2, Stomach bubble, Spine, Portal vein',
    },
    metadata: {
      expected_landmarks: ['Rib 1', 'Rib 2', 'Stomach bubble', 'Spine', 'Portal vein'],
    },
    feedback_correct: 'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the abdominal plane. \nThe expected landmarks to be labelled are Rib 1, Rib 2, Stomach bubble, Spine, Portal vein. ',
    feedback_wrong: AC_ANNOTATION2_FEEDBACK_WRONG_CASES.case1,
  },
};

// ─── AC MEASUREMENT DEFAULT/CONFIGURED QUESTIONS (Q1-Q10) ───────────────────
const AC_MEASUREMENT_APAD_TAD_FEEDBACK_WRONG_CASES = {
  case1: 'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, AC values between the 5th and 95th percentiles are considered normal. ',
  case2: 'Your interpretation is clinically correct, but the caliper placement is inaccurate. \nThe placement is suboptimal and does not align with the standard reference positioning. ',
  case3: 'The measurement and interpretation are both incorrect. \nAccording to standard biometry charts, AC values between the 5th and 95th percentiles are considered normal. ',
};

const AC_MEASUREMENT_ELLIPSE_FEEDBACK_WRONG_CASES = {
  case1: 'Good attempt! \nThe ellipse is accurately placed along the outer skin edge of the fetal abdomen; however, the interpretation is incorrect. \nAccording to standard biometry charts, AC values between the 5th and 95th percentiles are considered normal. ',
  case2: 'The interpretation is correct; however, the ellipse placement does not match the reference standard. \nEnsure the ellipse is positioned along the outer skin edge of the fetal abdomen to obtain a valid measurement. ',
  case3: 'The measurement and interpretation are both incorrect. \nThe ellipse placement does not match the reference standard and is not positioned along the outer skin edge of the fetal abdomen. \nAccording to standard biometry charts, AC values between the 5th and 95th percentiles are considered normal. ',
};

function getAcMeasurementWrongFeedback(submission, qNo = 1, prompt = '') {
  const num = Number(qNo);
  const promptStr = String(prompt || '').toLowerCase();
  const isEllipse = promptStr.includes('ellipse') || num >= 6;

  const cases = isEllipse
    ? AC_MEASUREMENT_ELLIPSE_FEEDBACK_WRONG_CASES
    : AC_MEASUREMENT_APAD_TAD_FEEDBACK_WRONG_CASES;

  const explicitCase = submission?.case || submission?.case_no || submission?.caseNo || submission?.case_num || submission?.feedback_case;
  if (explicitCase) {
    const caseKey = String(explicitCase).toLowerCase().startsWith('case') ? String(explicitCase).toLowerCase() : `case${explicitCase}`;
    if (cases[caseKey]) {
      return cases[caseKey];
    }
  }

  const placementStr = String(
    submission?.caliper_placement_interpretation ?? submission?.caliperPlacementInterpretation ?? submission?.placement ?? ''
  ).toLowerCase();
  const interpStr = String(submission?.interpretation ?? '').toLowerCase();

  const isPlacementGood = /good|accurate|correct|normal/i.test(placementStr) && !/inaccurate|suboptimal|incorrect|wrong|bad/i.test(placementStr);
  const isPlacementBad = /inaccurate|suboptimal|incorrect|wrong|bad/i.test(placementStr);

  const isInterpGood = /good|accurate|correct|normal/i.test(interpStr) && !/incorrect|inaccurate|wrong|bad/i.test(interpStr);
  const isInterpBad = /incorrect|inaccurate|wrong|bad/i.test(interpStr);

  if (isPlacementGood && isInterpBad) {
    return cases.case1;
  }
  if (isInterpGood && isPlacementBad) {
    return cases.case2;
  }
  if (isPlacementBad && isInterpBad) {
    return cases.case3;
  }

  const partial = Number(submission?.partial);
  if (partial === 0.5) {
    if (isPlacementGood) return cases.case1;
    if (isInterpGood) return cases.case2;
    return cases.case1;
  }
  if (partial === 0) {
    return cases.case3;
  }

  return cases.case3;
}

const AC_MEASUREMENT_QUESTIONS = {
  1: {
    question_no: 1,
    question_type: 'measurement',
    prompt: 'Measure the AC through the APAD and TAD method and interpret the image, given the gestational age',
    options: [],
    correct_answer: { answer: 'Normal AC', measurement_type: 'AC', method: 'caliper_apad_tad' },
    metadata: {
      measurement_type: 'AC',
      method: 'caliper_apad_tad',
      feedback_wrong_cases: AC_MEASUREMENT_APAD_TAD_FEEDBACK_WRONG_CASES,
    },
    feedback_correct: 'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct. ',
    feedback_wrong: AC_MEASUREMENT_APAD_TAD_FEEDBACK_WRONG_CASES.case1,
  },
  2: {
    question_no: 2,
    question_type: 'measurement',
    prompt: 'Measure the AC through the APAD and TAD method and interpret the image, given the gestational age',
    options: [],
    correct_answer: { answer: 'Normal AC', measurement_type: 'AC', method: 'caliper_apad_tad' },
    metadata: {
      measurement_type: 'AC',
      method: 'caliper_apad_tad',
      feedback_wrong_cases: AC_MEASUREMENT_APAD_TAD_FEEDBACK_WRONG_CASES,
    },
    feedback_correct: 'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct. ',
    feedback_wrong: AC_MEASUREMENT_APAD_TAD_FEEDBACK_WRONG_CASES.case1,
  },
  3: {
    question_no: 3,
    question_type: 'measurement',
    prompt: 'Measure the AC through the APAD and TAD method and interpret the image, given the gestational age',
    options: [],
    correct_answer: { answer: 'Normal AC', measurement_type: 'AC', method: 'caliper_apad_tad' },
    metadata: {
      measurement_type: 'AC',
      method: 'caliper_apad_tad',
      feedback_wrong_cases: AC_MEASUREMENT_APAD_TAD_FEEDBACK_WRONG_CASES,
    },
    feedback_correct: 'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct. ',
    feedback_wrong: AC_MEASUREMENT_APAD_TAD_FEEDBACK_WRONG_CASES.case1,
  },
  4: {
    question_no: 4,
    question_type: 'measurement',
    prompt: 'Measure the AC through the APAD and TAD method and interpret the image, given the gestational age',
    options: [],
    correct_answer: { answer: 'Normal AC', measurement_type: 'AC', method: 'caliper_apad_tad' },
    metadata: {
      measurement_type: 'AC',
      method: 'caliper_apad_tad',
      feedback_wrong_cases: AC_MEASUREMENT_APAD_TAD_FEEDBACK_WRONG_CASES,
    },
    feedback_correct: 'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct. ',
    feedback_wrong: AC_MEASUREMENT_APAD_TAD_FEEDBACK_WRONG_CASES.case1,
  },
  5: {
    question_no: 5,
    question_type: 'measurement',
    prompt: 'Measure the AC through the APAD and TAD method and interpret the image, given the gestational age',
    options: [],
    correct_answer: { answer: 'Normal AC', measurement_type: 'AC', method: 'caliper_apad_tad' },
    metadata: {
      measurement_type: 'AC',
      method: 'caliper_apad_tad',
      feedback_wrong_cases: AC_MEASUREMENT_APAD_TAD_FEEDBACK_WRONG_CASES,
    },
    feedback_correct: 'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct. ',
    feedback_wrong: AC_MEASUREMENT_APAD_TAD_FEEDBACK_WRONG_CASES.case1,
  },
  6: {
    question_no: 6,
    question_type: 'measurement',
    prompt: 'Measure the abdominal circumference using the ellipse method. Compare the measurement with the percentile chart to interpret it based on the given gestational age.',
    options: [],
    correct_answer: { answer: 'Normal AC', measurement_type: 'AC', method: 'ellipse' },
    metadata: {
      measurement_type: 'AC',
      method: 'ellipse',
      feedback_wrong_cases: AC_MEASUREMENT_ELLIPSE_FEEDBACK_WRONG_CASES,
    },
    feedback_correct: 'Excellent work! \nThe ellipse is correctly positioned along the outer skin edge of the fetal abdomen. \nYour interpretation based on this measurement is also accurate. ',
    feedback_wrong: AC_MEASUREMENT_ELLIPSE_FEEDBACK_WRONG_CASES.case1,
  },
  7: {
    question_no: 7,
    question_type: 'measurement',
    prompt: 'Measure the abdominal circumference using the ellipse method. Compare the measurement with the percentile chart to interpret it based on the given gestational age.',
    options: [],
    correct_answer: { answer: 'Normal AC', measurement_type: 'AC', method: 'ellipse' },
    metadata: {
      measurement_type: 'AC',
      method: 'ellipse',
      feedback_wrong_cases: AC_MEASUREMENT_ELLIPSE_FEEDBACK_WRONG_CASES,
    },
    feedback_correct: 'Excellent work! \nThe ellipse is correctly positioned along the outer skin edge of the fetal abdomen. \nYour interpretation based on this measurement is also accurate. ',
    feedback_wrong: AC_MEASUREMENT_ELLIPSE_FEEDBACK_WRONG_CASES.case1,
  },
  8: {
    question_no: 8,
    question_type: 'measurement',
    prompt: 'Measure the abdominal circumference using the ellipse method. Compare the measurement with the percentile chart to interpret it based on the given gestational age.',
    options: [],
    correct_answer: { answer: 'Normal AC', measurement_type: 'AC', method: 'ellipse' },
    metadata: {
      measurement_type: 'AC',
      method: 'ellipse',
      feedback_wrong_cases: AC_MEASUREMENT_ELLIPSE_FEEDBACK_WRONG_CASES,
    },
    feedback_correct: 'Excellent work! \nThe ellipse is correctly positioned along the outer skin edge of the fetal abdomen. \nYour interpretation based on this measurement is also accurate. ',
    feedback_wrong: AC_MEASUREMENT_ELLIPSE_FEEDBACK_WRONG_CASES.case1,
  },
  9: {
    question_no: 9,
    question_type: 'measurement',
    prompt: 'Measure the abdominal circumference using the ellipse method. Compare the measurement with the percentile chart to interpret it based on the given gestational age.',
    options: [],
    correct_answer: { answer: 'Normal AC', measurement_type: 'AC', method: 'ellipse' },
    metadata: {
      measurement_type: 'AC',
      method: 'ellipse',
      feedback_wrong_cases: AC_MEASUREMENT_ELLIPSE_FEEDBACK_WRONG_CASES,
    },
    feedback_correct: 'Excellent work! \nThe ellipse is correctly positioned along the outer skin edge of the fetal abdomen. \nYour interpretation based on this measurement is also accurate. ',
    feedback_wrong: AC_MEASUREMENT_ELLIPSE_FEEDBACK_WRONG_CASES.case1,
  },
  10: {
    question_no: 10,
    question_type: 'measurement',
    prompt: 'Measure the abdominal circumference using the ellipse method. Compare the measurement with the percentile chart to interpret it based on the given gestational age.',
    options: [],
    correct_answer: { answer: 'Normal AC', measurement_type: 'AC', method: 'ellipse' },
    metadata: {
      measurement_type: 'AC',
      method: 'ellipse',
      feedback_wrong_cases: AC_MEASUREMENT_ELLIPSE_FEEDBACK_WRONG_CASES,
    },
    feedback_correct: 'Excellent work! \nThe ellipse is correctly positioned along the outer skin edge of the fetal abdomen. \nYour interpretation based on this measurement is also accurate. ',
    feedback_wrong: AC_MEASUREMENT_ELLIPSE_FEEDBACK_WRONG_CASES.case1,
  },
};

const AC_ALL_QUESTIONS = {
  ...AC_FIND_THE_IMAGE_QUESTIONS,
  ...AC_FREEZE_THE_PLANE_QUESTIONS,
  ...AC_ANNOTATION1_QUESTIONS,
  ...AC_ANNOTATION2_QUESTIONS,
  ...AC_MEASUREMENT_QUESTIONS,
};

// ─── FL MEASUREMENT DEFAULT/CONFIGURED QUESTIONS (Q1-Q5) ────────────────────
const FL_MEASUREMENT_FEEDBACK_WRONG_CASES = {
  case1: 'Well done! Your caliper placement is accurate, but the interpretation is incorrect. \nAccording to standard biometry charts, FL values between the 5th and 95th percentiles are considered normal. ',
  case2: 'Your interpretation is clinically correct, but the caliper placement is inaccurate. \nThe placement is suboptimal and does not align with the standard reference positioning. ',
  case3: 'The measurement and interpretation are both incorrect. \nAccording to standard biometry charts, FL values between the 5th and 95th percentiles are considered normal. ',
};

function getFlMeasurementWrongFeedback(submission) {
  const explicitCase = submission?.case || submission?.case_no || submission?.caseNo || submission?.case_num || submission?.feedback_case;
  if (explicitCase) {
    const caseKey = String(explicitCase).toLowerCase().startsWith('case') ? String(explicitCase).toLowerCase() : `case${explicitCase}`;
    if (FL_MEASUREMENT_FEEDBACK_WRONG_CASES[caseKey]) {
      return FL_MEASUREMENT_FEEDBACK_WRONG_CASES[caseKey];
    }
  }

  const placementStr = String(
    submission?.caliper_placement_interpretation ?? submission?.caliperPlacementInterpretation ?? submission?.placement ?? ''
  ).toLowerCase();
  const interpStr = String(submission?.interpretation ?? '').toLowerCase();
  const isPlacementGood = /good|accurate|correct|normal/i.test(placementStr) && !/inaccurate|suboptimal|incorrect|wrong|bad/i.test(placementStr);
  const isPlacementBad = /inaccurate|suboptimal|incorrect|wrong|bad/i.test(placementStr);
  const isInterpGood = /good|accurate|correct|normal/i.test(interpStr) && !/incorrect|inaccurate|wrong|bad/i.test(interpStr);
  const isInterpBad = /incorrect|inaccurate|wrong|bad/i.test(interpStr);

  if (isPlacementGood && isInterpBad) return FL_MEASUREMENT_FEEDBACK_WRONG_CASES.case1;
  if (isInterpGood && isPlacementBad) return FL_MEASUREMENT_FEEDBACK_WRONG_CASES.case2;
  if (isPlacementBad && isInterpBad) return FL_MEASUREMENT_FEEDBACK_WRONG_CASES.case3;
  if (Number(submission?.partial) === 0.5) {
    if (isPlacementGood) return FL_MEASUREMENT_FEEDBACK_WRONG_CASES.case1;
    if (isInterpGood) return FL_MEASUREMENT_FEEDBACK_WRONG_CASES.case2;
  }
  return FL_MEASUREMENT_FEEDBACK_WRONG_CASES.case3;
}

const FL_MEASUREMENT_QUESTIONS = Object.fromEntries([1, 2, 3, 4, 5].map(questionNo => [
  questionNo,
  {
    question_no: questionNo,
    question_type: 'measurement',
    prompt: 'Measure the Femur length (FL) and interpret the image, given the gestational age (GA) for each case.',
    options: [],
    correct_answer: { answer: 'Normal FL', measurement_type: 'FL', method: 'caliper' },
    metadata: {
      measurement_type: 'FL',
      method: 'caliper',
      feedback_wrong_cases: FL_MEASUREMENT_FEEDBACK_WRONG_CASES,
    },
    feedback_correct: 'Excellent work! Your caliper placement is accurately positioned, and your interpretation is correct.',
    feedback_wrong: FL_MEASUREMENT_FEEDBACK_WRONG_CASES.case1,
  },
]));

// ─── FL FIND THE IMAGE DEFAULT/CONFIGURED QUESTIONS (Q1-Q5) ───────────────────
const FL_FIND_THE_IMAGE_QUESTIONS = {
  1: {
    question_no: 1,
    question_type: 'type1',
    prompt: 'Select the correct planes for the Femur Length measurement',
    options: [
      { key: 'A', value: '1', text: 'Both A & B' },
      { key: 'B', value: '2', text: 'A, B & D' },
      { key: 'C', value: '3', text: 'Both B & D' },
      { key: 'D', value: '4', text: 'None of the above' },
    ],
    correct_answer: { key: 'A', value: 'Both A & B', answer: 'a.  Both A & B' },
    feedback_correct: 'Correct! The selected planes show the femur in proper orientation for measurement.',
    feedback_wrong: 'Not correct! Both A and B are the correct femur diaphysis.',
  },
  2: {
    question_no: 2,
    question_type: 'type1',
    prompt: 'Select the correct planes for Femur Length(FL) measurement',
    options: [
      { key: 'A', value: '1', text: 'Both A & D' },
      { key: 'B', value: '2', text: 'A, B & D' },
      { key: 'C', value: '3', text: 'A, B & C' },
      { key: 'D', value: '4', text: 'None of the above' },
    ],
    correct_answer: { key: 'C', value: 'A, B & C', answer: 'c. A, B & C' },
    feedback_correct: 'Great! You selected all correct FL planes, clearly depicting the long axis of the femur suitable for accurate biometry.',
    feedback_wrong: 'Incorrect. A, B & C images represent the proper femur orientation.',
  },
  3: {
    question_no: 3,
    question_type: 'type1',
    prompt: 'Select the correct planes for Femur Length(FL) measurement',
    options: [
      { key: 'A', value: '1', text: 'Both A & C' },
      { key: 'B', value: '2', text: 'Only D' },
      { key: 'C', value: '3', text: 'Both C & D' },
      { key: 'D', value: '4', text: 'None of the above' },
    ],
    correct_answer: { key: 'A', value: 'Both A & C', answer: 'a. Both A & C' },
    feedback_correct: 'Nice work! You correctly picked the planes displaying the femur in its entirety, suitable for accurate length measurement.',
    feedback_wrong: 'Incorrect selection! Both A and C are the accurate femur diaphysis length.',
  },
  4: {
    question_no: 4,
    question_type: 'type1',
    prompt: 'Choose the correct options that contain the correct plane for  measuring Femur Length.',
    options: [
      { key: 'A', value: '1', text: 'Both A & D' },
      { key: 'B', value: '2', text: 'Only C' },
      { key: 'C', value: '3', text: 'Both C & D' },
      { key: 'D', value: '4', text: 'None of the above' },
    ],
    correct_answer: { key: 'B', value: 'Only C', answer: 'B Only C' },
    feedback_correct: 'Perfect! You selected the correct femur plane showing a clear and complete visualization of the femoral shaft.',
    feedback_wrong: 'Incorrect. The selected planes do not show the femur.',
  },
  5: {
    question_no: 5,
    question_type: 'type1',
    prompt: 'Select the correct planes for Femur Length(FL) measurement',
    options: [
      { key: 'A', value: '1', text: 'A' },
      { key: 'B', value: '2', text: 'B' },
      { key: 'C', value: '3', text: 'C' },
      { key: 'D', value: '4', text: 'D' },
    ],
    correct_answer: { key: 'A', value: 'A', answer: 'A' },
    feedback_correct: 'You accurately identified the correct FL plane with full femur visualization.',
    feedback_wrong: 'Incorrect choice! The selected image does not represent the proper femur orientation.',
  },
  6: {
    question_no: 6,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal femur and find the correct timeframe revealing the femur plane',
    options: [],
    correct_answer: { answer: 'Femur plane frame', timeframe: 'Femur plane', expected_timeframe: 'Femur plane' },
    feedback_correct: 'Perfect freeze! The image shows all the key landmarks: the diaphysis and metaphysis.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  7: {
    question_no: 7,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal femur and find the correct timeframe revealing the femur plane',
    options: [],
    correct_answer: { answer: 'Femur plane frame', timeframe: 'Femur plane', expected_timeframe: 'Femur plane' },
    feedback_correct: 'Perfect freeze! The image shows all the key landmarks: the diaphysis and metaphysis.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  8: {
    question_no: 8,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal femur and find the correct timeframe revealing the femur plane',
    options: [],
    correct_answer: { answer: 'Femur plane frame', timeframe: 'Femur plane', expected_timeframe: 'Femur plane' },
    feedback_correct: 'Perfect freeze! The image shows all the key landmarks: the diaphysis and metaphysis.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  9: {
    question_no: 9,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal femur and find the correct timeframe revealing the femur plane',
    options: [],
    correct_answer: { answer: 'Femur plane frame', timeframe: 'Femur plane', expected_timeframe: 'Femur plane' },
    feedback_correct: 'Perfect freeze! The image shows all the key landmarks: the diaphysis and metaphysis.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  10: {
    question_no: 10,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal femur and find the correct timeframe revealing the femur plane',
    options: [],
    correct_answer: { answer: 'Femur plane frame', timeframe: 'Femur plane', expected_timeframe: 'Femur plane' },
    feedback_correct: 'Perfect freeze! The image shows all the key landmarks: the diaphysis and metaphysis.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
};

function getFlFindImageWrongFeedback(submission, qNoStr, fallbackWrong) {
  if (Number(qNoStr) === 4) {
    const sel = String(submission?.option_chosen ?? '').trim().toLowerCase();
    if (sel === 'd' || sel === '4' || sel.includes('none')) {
      return 'Your selection is incorrect. The correct FL planes are present in C.';
    }
    return 'Incorrect. The selected planes do not show the femur.';
  }
  return fallbackWrong;
}

// ─── FL FREEZE THE PLANE DEFAULT/CONFIGURED QUESTIONS (Q6-Q10 & Q11-Q15) ──────
const FL_FREEZE_THE_PLANE_QUESTIONS = {
  6: {
    question_no: 6,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal femur and find the correct timeframe revealing the femur plane',
    options: [],
    correct_answer: { answer: 'Femur plane frame', timeframe: 'Femur plane', expected_timeframe: 'Femur plane' },
    feedback_correct: 'Perfect freeze! The image shows all the key landmarks: the diaphysis and metaphysis.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  7: {
    question_no: 7,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal femur and find the correct timeframe revealing the femur plane',
    options: [],
    correct_answer: { answer: 'Femur plane frame', timeframe: 'Femur plane', expected_timeframe: 'Femur plane' },
    feedback_correct: 'Perfect freeze! The image shows all the key landmarks: the diaphysis and metaphysis.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  8: {
    question_no: 8,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal femur and find the correct timeframe revealing the femur plane',
    options: [],
    correct_answer: { answer: 'Femur plane frame', timeframe: 'Femur plane', expected_timeframe: 'Femur plane' },
    feedback_correct: 'Perfect freeze! The image shows all the key landmarks: the diaphysis and metaphysis.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  9: {
    question_no: 9,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal femur and find the correct timeframe revealing the femur plane',
    options: [],
    correct_answer: { answer: 'Femur plane frame', timeframe: 'Femur plane', expected_timeframe: 'Femur plane' },
    feedback_correct: 'Perfect freeze! The image shows all the key landmarks: the diaphysis and metaphysis.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  10: {
    question_no: 10,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal femur and find the correct timeframe revealing the femur plane',
    options: [],
    correct_answer: { answer: 'Femur plane frame', timeframe: 'Femur plane', expected_timeframe: 'Femur plane' },
    feedback_correct: 'Perfect freeze! The image shows all the key landmarks: the diaphysis and metaphysis.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  11: {
    question_no: 11,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal femur and find the correct timeframe revealing the femur plane',
    options: [],
    correct_answer: { answer: 'Femur plane frame', timeframe: 'Femur plane', expected_timeframe: 'Femur plane' },
    feedback_correct: 'Perfect freeze! The image shows all the key landmarks: the diaphysis and metaphysis.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  12: {
    question_no: 12,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal femur and find the correct timeframe revealing the femur plane',
    options: [],
    correct_answer: { answer: 'Femur plane frame', timeframe: 'Femur plane', expected_timeframe: 'Femur plane' },
    feedback_correct: 'Perfect freeze! The image shows all the key landmarks: the diaphysis and metaphysis.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  13: {
    question_no: 13,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal femur and find the correct timeframe revealing the femur plane',
    options: [],
    correct_answer: { answer: 'Femur plane frame', timeframe: 'Femur plane', expected_timeframe: 'Femur plane' },
    feedback_correct: 'Perfect freeze! The image shows all the key landmarks: the diaphysis and metaphysis.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  14: {
    question_no: 14,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal femur and find the correct timeframe revealing the femur plane',
    options: [],
    correct_answer: { answer: 'Femur plane frame', timeframe: 'Femur plane', expected_timeframe: 'Femur plane' },
    feedback_correct: 'Perfect freeze! The image shows all the key landmarks: the diaphysis and metaphysis.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
  15: {
    question_no: 15,
    question_type: 'type1',
    prompt: 'Watch the ultrasound video of the angulation of the probe over the fetal femur and find the correct timeframe revealing the femur plane',
    options: [],
    correct_answer: { answer: 'Femur plane frame', timeframe: 'Femur plane', expected_timeframe: 'Femur plane' },
    feedback_correct: 'Perfect freeze! The image shows all the key landmarks: the diaphysis and metaphysis.',
    feedback_wrong: 'Incorrect freeze! The frozen frame lacks one or more key landmarks',
  },
};

// ─── FL ANNOTATION 1 (DRAG AND DROP) DEFAULT/CONFIGURED QUESTIONS (Q1-Q5) ───
const FL_ANNOTATION1_FEEDBACK_WRONG_CASES = {
  case1: 'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the transfemoral plane and understand the key landmarks.\nThe correct landmarks to be labelled are Diaphysis and Metaphysis.',
  case2: 'Your annotations are WRONG!\nOops! None of the key landmarks were correctly labelled.\nRefer to the annotated reference image of the transfemoral plane to learn and improve your understanding.\nThe correct landmarks to be labelled are Diaphysis and Metaphysis.',
  case3: 'Your annotations are ALMOST CORRECT!\nAlmost there! You have labelled some landmarks correctly, but have also included non-essential landmarks.\nRefer to the annotated reference image of the transfemoral plane to learn and improve your understanding.\nThe correct landmarks to be labelled are Diaphysis and Metaphysis.',
  case4: 'Your annotations are ALMOST CORRECT!\nAlmost there! You have labelled some landmarks correctly and missed out on some.\nRefer to the annotated reference image of the transfemoral plane to learn and improve your understanding.\nThe correct landmarks to be labelled are Diaphysis and Metaphysis.',
  case5: 'Your annotations are NEARLY CORRECT! INCLUDED EXTRA LANDMARKS!\nAlmost there! You have correctly labelled all the key landmarks, but have also included non-essential landmarks.\nRefer to the annotated reference image of the transfemoral plane to learn and improve your understanding.\nThe correct landmarks to be labelled are Diaphysis and Metaphysis.',
  case6: 'Your annotations are ALMOST CORRECT!\nAlmost there! You have correctly identified some landmarks.\nRefer to the annotated reference image of the transfemoral plane to learn and improve your understanding.\nThe correct landmarks to be labelled are Diaphysis and Metaphysis.',
};

function getFlAnnotation1WrongFeedback(submission) {
  const correct = Number(submission?.correct_label_count ?? 0);
  const wrong = Number(submission?.wrong_label_count ?? 0);
  const unused = Number(submission?.unused_label_count ?? 0);

  if (correct >= 2 && wrong > 0) return FL_ANNOTATION1_FEEDBACK_WRONG_CASES.case5;
  if (correct > 0 && correct < 2 && wrong > 0) return FL_ANNOTATION1_FEEDBACK_WRONG_CASES.case3;
  if (correct > 0 && correct < 2 && wrong === 0) return FL_ANNOTATION1_FEEDBACK_WRONG_CASES.case4;
  if (correct === 0) {
    if (unused === 2 || (wrong === 0 && unused > 0)) {
      return FL_ANNOTATION1_FEEDBACK_WRONG_CASES.case2;
    }
    return FL_ANNOTATION1_FEEDBACK_WRONG_CASES.case1;
  }
  return FL_ANNOTATION1_FEEDBACK_WRONG_CASES.case6;
}

const FL_ANNOTATION1_QUESTIONS = {
  1: {
    question_no: 1,
    question_type: 'annotation1',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 2,
      expected_landmarks: ['Diaphysis', 'Metaphysis'],
      answer: 'Diaphysis and Metaphysis',
    },
    metadata: {
      expected_landmarks: ['Diaphysis', 'Metaphysis'],
    },
    feedback_correct: 'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the transfemoral plane.\nThe expected landmarks to be labelled are Diaphysis and Metaphysis.',
    feedback_wrong: FL_ANNOTATION1_FEEDBACK_WRONG_CASES.case1,
  },
  2: {
    question_no: 2,
    question_type: 'annotation1',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 2,
      expected_landmarks: ['Diaphysis', 'Metaphysis'],
      answer: 'Diaphysis and Metaphysis',
    },
    metadata: {
      expected_landmarks: ['Diaphysis', 'Metaphysis'],
    },
    feedback_correct: 'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the transfemoral plane.\nThe expected landmarks to be labelled are Diaphysis and Metaphysis.',
    feedback_wrong: FL_ANNOTATION1_FEEDBACK_WRONG_CASES.case1,
  },
  3: {
    question_no: 3,
    question_type: 'annotation1',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 2,
      expected_landmarks: ['Diaphysis', 'Metaphysis'],
      answer: 'Diaphysis and Metaphysis',
    },
    metadata: {
      expected_landmarks: ['Diaphysis', 'Metaphysis'],
    },
    feedback_correct: 'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the transfemoral plane.\nThe expected landmarks to be labelled are Diaphysis and Metaphysis.',
    feedback_wrong: FL_ANNOTATION1_FEEDBACK_WRONG_CASES.case1,
  },
  4: {
    question_no: 4,
    question_type: 'annotation1',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 2,
      expected_landmarks: ['Diaphysis', 'Metaphysis'],
      answer: 'Diaphysis and Metaphysis',
    },
    metadata: {
      expected_landmarks: ['Diaphysis', 'Metaphysis'],
    },
    feedback_correct: 'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the transfemoral plane.\nThe expected landmarks to be labelled are Diaphysis and Metaphysis.',
    feedback_wrong: FL_ANNOTATION1_FEEDBACK_WRONG_CASES.case1,
  },
  5: {
    question_no: 5,
    question_type: 'annotation1',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 2,
      expected_landmarks: ['Diaphysis', 'Metaphysis'],
      answer: 'Diaphysis and Metaphysis',
    },
    metadata: {
      expected_landmarks: ['Diaphysis', 'Metaphysis'],
    },
    feedback_correct: 'Your annotations are CORRECT!\nWell done! You have correctly labelled all the key landmarks of the transfemoral plane.\nThe expected landmarks to be labelled are Diaphysis and Metaphysis.',
    feedback_wrong: FL_ANNOTATION1_FEEDBACK_WRONG_CASES.case1,
  },
};

// ─── FL ANNOTATION 2 (LABELLING) DEFAULT/CONFIGURED QUESTIONS (Q1-Q5) ────────
const FL_ANNOTATION2_FEEDBACK_WRONG_CASES = {
  case1: 'Your annotations are WRONG! \nOops! None of the labelling was done! \nRefer to the annotated reference image of the transfemoral plane and label the key landmarks. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis. ',
  case2: 'Your annotations are WRONG! \nOops! Only non-essential landmarks were labelled. \nRefer to the annotated reference image of the transfemoral plane and label the key landmarks. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis. ',
  case3: 'Your annotations are NEARLY CORRECT! INCLUDED EXTRA LANDMARKS! \nAlmost there!, You have correctly labelled the key landmarks, but have also used non-essential landmarks. \nRefer to the annotated reference image of the transfemoral plane and label the key landmarks. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis. ',
  case4: 'Your annotations are WRONG! \nOops! You have selected the correct landmarks, but placed them in wrong positions. \nRefer to the annotated reference image of the transfemoral plane and correct your placements. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis. ',
  case5: 'Your annotations are ALMOST CORRECT! \nAlmost there! You have correctly labelled some landmarks, but also used non-essential landmarks. \nRefer to the annotated reference image of the transfemoral plane and correct your placements. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis. ',
  case6: 'Your annotations are ALMOST CORRECT! \nAlmost there! You have correctly labelled some landmarks, but missed out on some. \nRefer to the annotated reference image of the transfemoral plane and correct your placements. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis. ',
  case7: 'Your annotations are WRONG! \nOops! None of the key landmarks were correctly labelled and also used non-essential landmarks. \nRefer to the annotated reference image of the transfemoral plane and correct your placements. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis. ',
  case8: 'Your annotations are WRONG! \nOops! The landmarks you selected are correct, but they are placed in wrong positions. \nRefer to the annotated reference image of the transfemoral plane and correct your placements. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis. ',
  case9: 'Your annotations are ALMOST CORRECT! \nAlmost there! You have identified all the correct landmarks, but some are placed in wrong positions. \nRefer to the annotated reference image of the transfemoral plane and correct your placements. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis. ',
  case10: 'Your annotations are ALMOST CORRECT! \nAlmost there! You have identified the correct landmarks, but misplaced and also used non-essential landmarks. \nRefer to the annotated reference image of the transfemoral plane and improve your understanding. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis. ',
  case11: 'Your annotations are REVIEW NEEDED \nReview needed Please review your selections. \nRefer to the annotated reference image of the transfemoral plane and try again. ',
};

function getFlAnnotation2WrongFeedback(submission) {
  const explicitCase = submission?.case || submission?.case_no || submission?.caseNo || submission?.case_num || submission?.feedback_case;
  if (explicitCase) {
    const caseKey = String(explicitCase).toLowerCase().startsWith('case') ? String(explicitCase).toLowerCase() : `case${explicitCase}`;
    if (FL_ANNOTATION2_FEEDBACK_WRONG_CASES[caseKey]) {
      return FL_ANNOTATION2_FEEDBACK_WRONG_CASES[caseKey];
    }
  }

  const correct = Number(submission?.correct_label_count ?? 0);
  const wrong = Number(submission?.wrong_label_count ?? 0);
  const misplaced = Number(submission?.misplaced_label_count ?? submission?.misplaced_count ?? 0);
  const unused = Number(submission?.unused_label_count ?? 0);
  const totalPlaced = Number(submission?.total_placed ?? (correct + wrong + misplaced));

  if (submission?.status === 'review_needed' || submission?.review_needed) {
    return FL_ANNOTATION2_FEEDBACK_WRONG_CASES.case11;
  }

  if (misplaced > 0) {
    if (wrong > 0) {
      if (correct === 0) return FL_ANNOTATION2_FEEDBACK_WRONG_CASES.case7;
      return FL_ANNOTATION2_FEEDBACK_WRONG_CASES.case10;
    }
    if (correct > 0 && (correct + misplaced >= 2)) return FL_ANNOTATION2_FEEDBACK_WRONG_CASES.case9;
    if (correct === 0 && misplaced >= 2) return FL_ANNOTATION2_FEEDBACK_WRONG_CASES.case4;
    return FL_ANNOTATION2_FEEDBACK_WRONG_CASES.case8;
  }

  if (correct >= 2 && wrong > 0) return FL_ANNOTATION2_FEEDBACK_WRONG_CASES.case3;
  if (correct > 0 && correct < 2 && wrong > 0) return FL_ANNOTATION2_FEEDBACK_WRONG_CASES.case5;
  if (correct > 0 && correct < 2 && wrong === 0) return FL_ANNOTATION2_FEEDBACK_WRONG_CASES.case6;
  if (correct === 0 && wrong === 0 && (unused > 0 || totalPlaced === 0)) return FL_ANNOTATION2_FEEDBACK_WRONG_CASES.case1;
  if (correct === 0 && wrong > 0) return FL_ANNOTATION2_FEEDBACK_WRONG_CASES.case2;

  return FL_ANNOTATION2_FEEDBACK_WRONG_CASES.case11;
}

const FL_ANNOTATION2_QUESTIONS = {
  1: {
    question_no: 1,
    question_type: 'annotation2',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 2,
      expected_landmarks: ['Diaphysis', 'Metaphysis'],
      answer: 'Diaphysis and Metaphysis',
    },
    metadata: {
      expected_landmarks: ['Diaphysis', 'Metaphysis'],
    },
    feedback_correct: 'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the transfemoral plane. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis. ',
    feedback_wrong: FL_ANNOTATION2_FEEDBACK_WRONG_CASES.case1,
  },
  2: {
    question_no: 2,
    question_type: 'annotation2',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 2,
      expected_landmarks: ['Diaphysis', 'Metaphysis'],
      answer: 'Diaphysis and Metaphysis',
    },
    metadata: {
      expected_landmarks: ['Diaphysis', 'Metaphysis'],
    },
    feedback_correct: 'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the transfemoral plane. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis. ',
    feedback_wrong: FL_ANNOTATION2_FEEDBACK_WRONG_CASES.case1,
  },
  3: {
    question_no: 3,
    question_type: 'annotation2',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 2,
      expected_landmarks: ['Diaphysis', 'Metaphysis'],
      answer: 'Diaphysis and Metaphysis',
    },
    metadata: {
      expected_landmarks: ['Diaphysis', 'Metaphysis'],
    },
    feedback_correct: 'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the transfemoral plane. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis. ',
    feedback_wrong: FL_ANNOTATION2_FEEDBACK_WRONG_CASES.case1,
  },
  4: {
    question_no: 4,
    question_type: 'annotation2',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 2,
      expected_landmarks: ['Diaphysis', 'Metaphysis'],
      answer: 'Diaphysis and Metaphysis',
    },
    metadata: {
      expected_landmarks: ['Diaphysis', 'Metaphysis'],
    },
    feedback_correct: 'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the transfemoral plane. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis. ',
    feedback_wrong: FL_ANNOTATION2_FEEDBACK_WRONG_CASES.case1,
  },
  5: {
    question_no: 5,
    question_type: 'annotation2',
    prompt: 'Label the correct anatomical parts in the image',
    options: [],
    correct_answer: {
      expected_label_count: 2,
      expected_landmarks: ['Diaphysis', 'Metaphysis'],
      answer: 'Diaphysis and Metaphysis',
    },
    metadata: {
      expected_landmarks: ['Diaphysis', 'Metaphysis'],
    },
    feedback_correct: 'Your annotations are CORRECT! \nWell done! You have correctly labelled all the key landmarks of the transfemoral plane. \nThe expected landmarks to be labelled are Diaphysis and Metaphysis. ',
    feedback_wrong: FL_ANNOTATION2_FEEDBACK_WRONG_CASES.case1,
  },
};

const FL_ALL_QUESTIONS = {
  ...FL_FIND_THE_IMAGE_QUESTIONS,
  ...FL_FREEZE_THE_PLANE_QUESTIONS,
  ...FL_ANNOTATION1_QUESTIONS,
  ...FL_ANNOTATION2_QUESTIONS,
};

function buildImageInterpretationSessions(submissions, questions, resource = null) {
  const resName = String(resource?.name || '').trim().toLowerCase();
  const resTopic = String(resource?.topic || '').trim().toLowerCase();

  const isFlResource = Boolean(
    /\bfl\b|femur|femoral/i.test(String(resource?.name || '')) ||
    /\bfl\b|femur|femoral/i.test(String(resource?.topic || '')) ||
    /\bfl\b|femur|femoral/i.test(String(resource?.unit_name || '')) ||
    /\bfl\b|femur|femoral/i.test(String(resource?.moduleLabel || '')) ||
    /\bfl\b|femur|femoral/i.test(String(resource?.module_name || '')) ||
    /\bfl\b|femur|femoral/i.test(String(resource?.course_name || '')) ||
    (Array.isArray(questions) && questions.some(q => /\bfl\b|femur|femoral/i.test(String(q?.prompt || ''))))
  );

  const isAcResource = !isFlResource && Boolean(
    /ac\b|abdomen|abdominal/i.test(String(resource?.name || '')) ||
    /ac\b|abdomen|abdominal/i.test(String(resource?.topic || '')) ||
    /ac\b|abdomen|abdominal/i.test(String(resource?.unit_name || '')) ||
    /ac\b|abdomen|abdominal/i.test(String(resource?.moduleLabel || '')) ||
    /ac\b|abdomen|abdominal/i.test(String(resource?.module_name || '')) ||
    /ac\b|abdomen|abdominal/i.test(String(resource?.course_name || '')) ||
    (Array.isArray(questions) && questions.some(q => /ac\b|abdomen|abdominal|transabdominal|apad|tad|fetal abdomen/i.test(String(q?.prompt || '')))) ||
    (Array.isArray(questions) && questions.some(q => /abdominal plane|stomach bubble|portal vein|fetal abdomen/i.test(String(q?.feedback_correct || ''))))
  );

  const isExplicitFindImage = Boolean(
    resName.includes('find the image') ||
    resName.includes('find image') ||
    resName === 'find' ||
    (!resName.includes('measure') && !resTopic.includes('measure') &&
      !resName.includes('drag') && !resName.includes('annotation') && !resName.includes('label') &&
      !resName.includes('freeze') && (
        !resource || resource?.type === 'interpret' || resName === ''
      ))
  );

  const isMeasurementResource = !isExplicitFindImage && Boolean(
    resName.includes('measure') ||
    resTopic.includes('measure') ||
    (Array.isArray(questions) && questions.some(q => q?.question_type === 'measurement')) ||
    (Array.isArray(submissions) && submissions.some(s => s?.question_type === 'measurement'))
  );

  const isAnnotation2Resource = !isExplicitFindImage && !isMeasurementResource && Boolean(
    resName.includes('label') ||
    resName.includes('annotation 2') ||
    resName.includes('annotation: label') ||
    (Array.isArray(questions) && questions.some(q => q?.question_type === 'annotation2')) ||
    (Array.isArray(submissions) && submissions.some(s => s?.question_type === 'annotation2'))
  );

  const isAnnotation1Resource = !isExplicitFindImage && !isMeasurementResource && !isAnnotation2Resource && Boolean(
    resName.includes('drag') ||
    (resName.includes('annotation') && !resName.includes('label') && !resName.includes('2')) ||
    (Array.isArray(questions) && questions.some(q => q?.question_type === 'annotation1')) ||
    (Array.isArray(submissions) && submissions.some(s => s?.question_type === 'annotation1'))
  );

  const isFreezePlaneResource = !isExplicitFindImage && !isMeasurementResource && !isAnnotation1Resource && !isAnnotation2Resource && (
    resName.includes('freeze') ||
    (Array.isArray(questions) && questions.some(q => ((Number(q?.question_no) >= 6 && Number(q?.question_no) <= 10) || (Number(q?.question_no) >= 11 && Number(q?.question_no) <= 15)) && /freeze|timeframe|angulation/i.test(String(q?.prompt || ''))))
  );

  const isFindImageResource = isExplicitFindImage || (!isMeasurementResource && !isAnnotation1Resource && !isAnnotation2Resource && !isFreezePlaneResource);

  const rawQuestions = (Array.isArray(questions) ? [...questions] : []).filter(
    q => {
      const qNo = Number(q?.question_no);
      if (isFindImageResource) return qNo >= 1 && qNo <= 10;
      if (isFreezePlaneResource) return (qNo >= 6 && qNo <= 10) || (qNo >= 11 && qNo <= 15);
      if (isFlResource && isMeasurementResource) return qNo >= 1 && qNo <= 5;
      if (isAcResource && isMeasurementResource) return qNo >= 1 && qNo <= 10;
      return isMeasurementResource ? true : !(qNo >= 11 && qNo <= 15);
    }
  );

  const questionMap = {};
  if (isFindImageResource) {
    if (isFlResource) {
      Object.values(FL_FIND_THE_IMAGE_QUESTIONS).forEach(q => {
        questionMap[String(q.question_no)] = { ...q };
      });
    } else if (isAcResource) {
      Object.values(AC_FIND_THE_IMAGE_QUESTIONS).forEach(q => {
        questionMap[String(q.question_no)] = { ...q };
      });
    } else {
      Object.values(BPD_HC_FIND_THE_IMAGE_QUESTIONS).forEach(q => {
        questionMap[String(q.question_no)] = { ...q };
      });
    }
  } else if (isFlResource) {
    if (isMeasurementResource) {
      Object.values(FL_MEASUREMENT_QUESTIONS).forEach(q => {
        questionMap[String(q.question_no)] = { ...q };
      });
    } else if (isAnnotation2Resource) {
      Object.values(FL_ANNOTATION2_QUESTIONS).forEach(q => {
        questionMap[String(q.question_no)] = { ...q };
      });
    } else if (isAnnotation1Resource) {
      Object.values(FL_ANNOTATION1_QUESTIONS).forEach(q => {
        questionMap[String(q.question_no)] = { ...q };
      });
    } else if (isFreezePlaneResource && !String(resource?.name || '').toLowerCase().includes('find')) {
      [6, 7, 8, 9, 10].forEach(qNo => {
        if (FL_FREEZE_THE_PLANE_QUESTIONS[qNo]) {
          questionMap[String(qNo)] = { ...FL_FREEZE_THE_PLANE_QUESTIONS[qNo] };
        }
      });
    } else {
      Object.values(FL_FIND_THE_IMAGE_QUESTIONS).forEach(q => {
        questionMap[String(q.question_no)] = { ...q };
      });
    }
  } else if (isAcResource) {
    if (isMeasurementResource) {
      Object.values(AC_MEASUREMENT_QUESTIONS).forEach(q => {
        questionMap[String(q.question_no)] = { ...q };
      });
    } else if (isAnnotation2Resource) {
      Object.values(AC_ANNOTATION2_QUESTIONS).forEach(q => {
        questionMap[String(q.question_no)] = { ...q };
      });
    } else if (isAnnotation1Resource) {
      Object.values(AC_ANNOTATION1_QUESTIONS).forEach(q => {
        questionMap[String(q.question_no)] = { ...q };
      });
    } else if (isFreezePlaneResource && !String(resource?.name || '').toLowerCase().includes('find')) {
      Object.values(AC_FREEZE_THE_PLANE_QUESTIONS).forEach(q => {
        questionMap[String(q.question_no)] = { ...q };
      });
    } else {
      Object.values(AC_FIND_THE_IMAGE_QUESTIONS).forEach(q => {
        questionMap[String(q.question_no)] = { ...q };
      });
    }
  } else if (isMeasurementResource) {
    Object.values(isAcResource ? AC_MEASUREMENT_QUESTIONS : BPD_HC_MEASUREMENT_QUESTIONS).forEach(q => {
      questionMap[String(q.question_no)] = { ...q };
    });
  } else if (isAnnotation2Resource) {
    Object.values(BPD_HC_ANNOTATION2_QUESTIONS).forEach(q => {
      questionMap[String(q.question_no)] = { ...q };
    });
  } else if (isAnnotation1Resource) {
    Object.values(BPD_HC_ANNOTATION1_QUESTIONS).forEach(q => {
      questionMap[String(q.question_no)] = { ...q };
    });
  } else if (isFreezePlaneResource) {
    [6, 7, 8, 9, 10].forEach(qNo => {
      if (BPD_HC_FREEZE_THE_PLANE_QUESTIONS[qNo]) {
        questionMap[String(qNo)] = { ...BPD_HC_FREEZE_THE_PLANE_QUESTIONS[qNo] };
      }
    });
  } else if (isFindImageResource) {
    Object.values(BPD_HC_FIND_THE_IMAGE_QUESTIONS).forEach(q => {
      questionMap[String(q.question_no)] = { ...q };
    });
  }
  rawQuestions.forEach(q => {
    const qNoStr = String(q.question_no ?? '');
    if (isFindImageResource && (Number(qNoStr) < 1 || Number(qNoStr) > 10)) return;
    if (isFreezePlaneResource && (Number(qNoStr) < 6 || Number(qNoStr) > 15)) return;
    if (isFlResource && isMeasurementResource && (Number(qNoStr) < 1 || Number(qNoStr) > 5)) return;
    if (isAcResource && isMeasurementResource && (Number(qNoStr) < 1 || Number(qNoStr) > 10)) return;
    if (!isMeasurementResource && !isFreezePlaneResource && Number(qNoStr) >= 11 && Number(qNoStr) <= 15) return;
    const bpdFallback = isMeasurementResource
      ? (isFlResource ? FL_MEASUREMENT_QUESTIONS[Number(qNoStr)] : (isAcResource ? AC_MEASUREMENT_QUESTIONS[Number(qNoStr)] : BPD_HC_MEASUREMENT_QUESTIONS[Number(qNoStr)]))
      : (isAnnotation2Resource
        ? BPD_HC_ANNOTATION2_QUESTIONS[Number(qNoStr)]
        : (isAnnotation1Resource
          ? (isFlResource ? FL_ANNOTATION1_QUESTIONS[Number(qNoStr)] : (isAcResource ? AC_ANNOTATION1_QUESTIONS[Number(qNoStr)] : BPD_HC_ANNOTATION1_QUESTIONS[Number(qNoStr)]))
          : (isFreezePlaneResource ? BPD_HC_FREEZE_THE_PLANE_QUESTIONS[Number(qNoStr)] : BPD_HC_FIND_THE_IMAGE_QUESTIONS[Number(qNoStr)])));
    const fallback = questionMap[qNoStr] || (
      isFlResource ? (isMeasurementResource ? FL_MEASUREMENT_QUESTIONS[Number(qNoStr)] : (isAnnotation2Resource ? FL_ANNOTATION2_QUESTIONS[Number(qNoStr)] : (isAnnotation1Resource ? FL_ANNOTATION1_QUESTIONS[Number(qNoStr)] : FL_ALL_QUESTIONS[Number(qNoStr)]))) :
        isAcResource ? (isMeasurementResource ? AC_MEASUREMENT_QUESTIONS[Number(qNoStr)] : (isAnnotation2Resource ? AC_ANNOTATION2_QUESTIONS[Number(qNoStr)] : (isAnnotation1Resource ? AC_ANNOTATION1_QUESTIONS[Number(qNoStr)] : AC_ALL_QUESTIONS[Number(qNoStr)]))) :
          bpdFallback
    );
    if (fallback) {
      if (isFindImageResource) {
        questionMap[qNoStr] = {
          ...fallback,
          question_type: 'type1',
          assets: (Array.isArray(q.assets) && q.assets.length > 0) ? q.assets : fallback.assets,
        };
        return;
      }
      if (isFreezePlaneResource) {
        const targetQNo = (Number(qNoStr) >= 11 && Number(qNoStr) <= 15) ? String(Number(qNoStr) - 5) : qNoStr;
        questionMap[targetQNo] = {
          ...fallback,
          ...q,
          question_no: Number(targetQNo),
          question_type: 'freeze',
          prompt: fallback.prompt || q.prompt || '',
          options: [],
          correct_answer: fallback.correct_answer || q.correct_answer,
          feedback_correct: fallback.feedback_correct || q.feedback_correct,
          feedback_wrong: fallback.feedback_wrong || q.feedback_wrong,
          assets: (Array.isArray(q.assets) && q.assets.length > 0) ? q.assets : fallback.assets,
        };
        return;
      }
      const hasCompleteOptions = Array.isArray(q.options) && q.options.length >= 4 && q.options.every(o => o?.text || o?.label);
      const isQuestion4 = Number(qNoStr) === 4 && !isAnnotation1Resource && !isAnnotation2Resource && !isMeasurementResource;
      const authoritativeAnswer = (isFlResource || isAcResource || isAnnotation1Resource || isAnnotation2Resource || isMeasurementResource)
        ? (fallback.correct_answer || q.correct_answer)
        : (isQuestion4 ? { key: 'B', value: 'B', answer: 'B' } : (fallback.correct_answer || q.correct_answer));
      questionMap[qNoStr] = {
        ...fallback,
        ...q,
        prompt: (isAnnotation1Resource || isAnnotation2Resource || isMeasurementResource) ? fallback.prompt : (q.prompt || fallback.prompt),
        options: isFlResource && isMeasurementResource ? [] : (hasCompleteOptions ? q.options : (fallback.options || q.options)),
        correct_answer: authoritativeAnswer,
        feedback_correct: fallback.feedback_correct || q.feedback_correct,
        feedback_wrong: fallback.feedback_wrong || q.feedback_wrong,
      };
    } else {
      questionMap[qNoStr] = q;
    }
  });

  const questionRows = Object.values(questionMap).sort((a, b) => Number(a.question_no || 0) - Number(b.question_no || 0));

  if ((!Array.isArray(submissions) || submissions.length === 0) && questionRows.length > 0) {
    return [{
      session_id: 'configured-questions',
      created_at: null,
      byType: groupQuestionsByType(questionRows),
      isConfiguredOnly: true,
    }];
  }

  const submissionsBySession = {};
  (Array.isArray(submissions) ? submissions : []).forEach((submission) => {
    const rawQNo = Number(submission?.question_no);
    if (isFindImageResource && (rawQNo < 1 || rawQNo > 10)) return;
    if (isFreezePlaneResource && (rawQNo < 6 || rawQNo > 15)) return;
    if (isFlResource && isMeasurementResource && (rawQNo < 1 || rawQNo > 5)) return;
    if (isAcResource && isMeasurementResource && (rawQNo < 1 || rawQNo > 10)) return;
    const normalizedSubmission = (!isMeasurementResource && rawQNo >= 11 && rawQNo <= 15)
      ? { ...submission, question_no: rawQNo - 5 }
      : submission;
    if (!isMeasurementResource && !isFreezePlaneResource && Number(normalizedSubmission?.question_no) >= 11 && Number(normalizedSubmission?.question_no) <= 15) return;
    if (isFindImageResource && (Number(normalizedSubmission?.question_no) < 1 || Number(normalizedSubmission?.question_no) > 10)) return;
    if (isFreezePlaneResource && (Number(normalizedSubmission?.question_no) < 6 || Number(normalizedSubmission?.question_no) > 10)) return;
    const sessionId = normalizedSubmission.session_id || 'unknown';
    if (!submissionsBySession[sessionId]) {
      submissionsBySession[sessionId] = [];
    }
    submissionsBySession[sessionId].push(normalizedSubmission);
  });

  return Object.entries(submissionsBySession)
    .map(([sessionId, sessionRows]) => {
      const latestByQuestion = {};
      sessionRows.forEach((row) => {
        const questionNo = String(row.question_no ?? '');
        const previous = latestByQuestion[questionNo];
        const rowTime = new Date(row.created_at || row.submitted_at || row.timestamp || row.updated_at || 0).getTime();
        const prevTime = previous ? new Date(previous.created_at || previous.submitted_at || previous.timestamp || previous.updated_at || 0).getTime() : 0;
        if (!previous || rowTime >= prevTime) {
          latestByQuestion[questionNo] = row;
        }
      });

      const allQNos = Array.from(new Set([
        ...questionRows.map(q => String(q.question_no ?? '')),
        ...Object.keys(latestByQuestion),
      ])).filter(qNo => {
        if (!qNo) return false;
        const n = Number(qNo);
        if (isFindImageResource) return n >= 1 && n <= 10;
        if (isFreezePlaneResource) return n >= 6 && n <= 10;
        if (isFlResource && isMeasurementResource) return n >= 1 && n <= 5;
        if (isAcResource && isMeasurementResource) return n >= 1 && n <= 10;
        return isMeasurementResource || !(n >= 11 && n <= 15);
      }).sort((a, b) => Number(a) - Number(b));

      const mergedRows = allQNos.map((qNoStr) => {
        const question = questionMap[qNoStr] || {};
        const submission = latestByQuestion[qNoStr] || {};
        const bpdFallback = isMeasurementResource
          ? (isFlResource ? FL_MEASUREMENT_QUESTIONS[Number(qNoStr)] : (isAcResource ? AC_MEASUREMENT_QUESTIONS[Number(qNoStr)] : BPD_HC_MEASUREMENT_QUESTIONS[Number(qNoStr)]))
          : (isAnnotation2Resource
            ? BPD_HC_ANNOTATION2_QUESTIONS[Number(qNoStr)]
            : (isAnnotation1Resource
              ? (isFlResource ? FL_ANNOTATION1_QUESTIONS[Number(qNoStr)] : (isAcResource ? AC_ANNOTATION1_QUESTIONS[Number(qNoStr)] : BPD_HC_ANNOTATION1_QUESTIONS[Number(qNoStr)]))
              : (isFreezePlaneResource ? BPD_HC_FREEZE_THE_PLANE_QUESTIONS[Number(qNoStr)] : BPD_HC_FIND_THE_IMAGE_QUESTIONS[Number(qNoStr)])));
        const fallback = (
          isFlResource ? (isMeasurementResource ? FL_MEASUREMENT_QUESTIONS[Number(qNoStr)] : (isAnnotation2Resource ? FL_ANNOTATION2_QUESTIONS[Number(qNoStr)] : (isAnnotation1Resource ? FL_ANNOTATION1_QUESTIONS[Number(qNoStr)] : FL_ALL_QUESTIONS[Number(qNoStr)]))) :
            isAcResource ? (isMeasurementResource ? AC_MEASUREMENT_QUESTIONS[Number(qNoStr)] : (isAnnotation2Resource ? AC_ANNOTATION2_QUESTIONS[Number(qNoStr)] : (isAnnotation1Resource ? AC_ANNOTATION1_QUESTIONS[Number(qNoStr)] : AC_ALL_QUESTIONS[Number(qNoStr)]))) :
              bpdFallback
        ) || {};

        if (isFindImageResource) {
          const options = Array.isArray(fallback.options) && fallback.options.length > 0 ? fallback.options : (Array.isArray(question.options) ? question.options : []);
          const correctAnswer = fallback.correct_answer || question.correct_answer || null;
          const correctKey = getConfiguredAnswerKey(correctAnswer);
          const selectedKey = String(submission.option_chosen ?? '');
          let isCorrect = submission.is_correct;

          if (submission.option_chosen !== undefined && submission.option_chosen !== null && String(submission.option_chosen).trim() !== '') {
            const selectedMatchesCorrect = optionMatchesConfiguredKey(
              getConfiguredOptionDetails(options, correctKey),
              selectedKey
            ) || selectedKey.trim().toUpperCase() === correctKey.trim().toUpperCase() ||
              (correctKey === 'A' && (selectedKey === '1' || selectedKey.toUpperCase() === 'A')) ||
              (correctKey === 'B' && (selectedKey === '2' || selectedKey.toUpperCase() === 'B')) ||
              (correctKey === 'C' && (selectedKey === '3' || selectedKey.toUpperCase() === 'C')) ||
              (correctKey === 'D' && (selectedKey === '4' || selectedKey.toUpperCase() === 'D'));
            isCorrect = selectedMatchesCorrect;
          } else if (submission.is_correct !== undefined && submission.is_correct !== null) {
            isCorrect = submission.is_correct === true || String(submission.is_correct).toLowerCase() === 'true' || submission.is_correct === 1;
          }

          const feedbackWrong = isFlResource
            ? getFlFindImageWrongFeedback(submission, qNoStr, fallback.feedback_wrong)
            : (fallback.feedback_wrong || question.feedback_wrong || null);

          return {
            ...fallback,
            ...question,
            ...submission,
            question_no: Number(qNoStr) || question.question_no || submission.question_no,
            question_type: 'type1',
            prompt: fallback.prompt || question.prompt || '',
            options,
            correct_answer: correctAnswer,
            feedback_correct: fallback.feedback_correct || question.feedback_correct || null,
            feedback_wrong: feedbackWrong,
            is_correct: isCorrect,
            assets: Array.isArray(question.assets) && question.assets.length > 0 ? question.assets : (Array.isArray(submission.assets) ? submission.assets : []),
            metadata: {},
          };
        }

        if (isFreezePlaneResource) {
          let isCorrect = submission.is_correct;
          if (submission.is_correct !== undefined && submission.is_correct !== null) {
            isCorrect = submission.is_correct === true || String(submission.is_correct).toLowerCase() === 'true' || submission.is_correct === 1;
          }

          return {
            ...fallback,
            ...question,
            ...submission,
            question_no: Number(qNoStr),
            question_type: 'freeze',
            prompt: fallback.prompt || question.prompt || '',
            options: [],
            correct_answer: fallback.correct_answer || question.correct_answer,
            feedback_correct: fallback.feedback_correct || question.feedback_correct || null,
            feedback_wrong: fallback.feedback_wrong || question.feedback_wrong || null,
            is_correct: isCorrect,
            assets: Array.isArray(question.assets) && question.assets.length > 0 ? question.assets : (Array.isArray(submission.assets) ? submission.assets : []),
            metadata: {},
          };
        }

        const hasCompleteOptions = Array.isArray(question.options) && question.options.length >= 4 && question.options.every(o => o?.text || o?.label);
        const options = isFlResource && isMeasurementResource
          ? []
          : (hasCompleteOptions
            ? question.options
            : (fallback.options || (Array.isArray(question.options) ? question.options : [])));

        const isMeasurement = question.question_type === 'measurement' || submission.question_type === 'measurement' || fallback.question_type === 'measurement' || isMeasurementResource;
        const isAnnotation2 = !isMeasurement && (question.question_type === 'annotation2' || submission.question_type === 'annotation2' || fallback.question_type === 'annotation2' || isAnnotation2Resource);
        const isAnnotation1 = !isMeasurement && !isAnnotation2 && (question.question_type === 'annotation1' || submission.question_type === 'annotation1' || fallback.question_type === 'annotation1' || isAnnotation1Resource);
        const isAnnotation = isAnnotation1 || isAnnotation2;
        const isQuestion4 = Number(qNoStr) === 4 && !isAnnotation && !isMeasurement;
        const correctAnswer = (isFlResource || isAcResource || isAnnotation || isMeasurement)
          ? (fallback.correct_answer || question.correct_answer || null)
          : (isQuestion4 ? { key: 'B', value: 'B', answer: 'B' } : (fallback.correct_answer || question.correct_answer || null));
        const correctKey = getConfiguredAnswerKey(correctAnswer);
        const selectedKey = String(submission.option_chosen ?? '');

        let isCorrect = submission.is_correct;
        if (isMeasurement) {
          if (submission.is_correct !== undefined && submission.is_correct !== null) {
            isCorrect = submission.is_correct === true || String(submission.is_correct).toLowerCase() === 'true' || submission.is_correct === 1;
          } else if (submission.partial !== undefined && submission.partial !== null) {
            isCorrect = Number(submission.partial) >= 1;
          } else if (submission.caliper_placement_interpretation || submission.caliperPlacementInterpretation || submission.interpretation || submission.placement) {
            const placementStr = String(
              submission.caliper_placement_interpretation ?? submission.caliperPlacementInterpretation ?? submission.placement ?? ''
            ).toLowerCase();
            const interpStr = String(submission.interpretation ?? '').toLowerCase();
            const isPlacementGood = /good|accurate|correct|normal/i.test(placementStr) && !/inaccurate|suboptimal|incorrect|wrong|bad/i.test(placementStr);
            const isInterpGood = /good|accurate|correct|normal/i.test(interpStr) && !/incorrect|inaccurate|wrong|bad/i.test(interpStr);
            isCorrect = isPlacementGood && isInterpGood;
          }
        } else if (isAnnotation && (submission.correct_label_count !== undefined || submission.wrong_label_count !== undefined)) {
          const cCount = Number(submission.correct_label_count ?? 0);
          const wCount = Number(submission.wrong_label_count ?? 0);
          const expectedCount = Number(fallback?.correct_answer?.expected_label_count || question?.correct_answer?.expected_label_count || (isFlResource ? 2 : 5));
          if (cCount >= expectedCount && wCount === 0) {
            isCorrect = true;
          } else if (cCount > 0 || wCount > 0 || submission.unused_label_count !== undefined) {
            isCorrect = false;
          }
        } else if (selectedKey && correctKey && submission.option_chosen !== undefined && submission.option_chosen !== null) {
          const selectedMatchesCorrect = optionMatchesConfiguredKey(
            getConfiguredOptionDetails(options, correctKey),
            selectedKey
          ) || selectedKey.trim().toUpperCase() === correctKey.trim().toUpperCase() ||
            (correctKey === 'A' && (selectedKey === '1' || selectedKey.toUpperCase() === 'A')) ||
            (correctKey === 'B' && (selectedKey === '2' || selectedKey.toUpperCase() === 'B')) ||
            (correctKey === 'C' && (selectedKey === '3' || selectedKey.toUpperCase() === 'C')) ||
            (correctKey === 'D' && (selectedKey === '4' || selectedKey.toUpperCase() === 'D'));
          if (selectedMatchesCorrect) {
            isCorrect = true;
          } else if (isCorrect === true && !selectedMatchesCorrect) {
            isCorrect = false;
          }
        }

        const feedbackCorrect = isMeasurement
          ? (fallback.feedback_correct || question.feedback_correct)
          : (isAnnotation
            ? (fallback.feedback_correct || question.feedback_correct)
            : (isFlResource || isAcResource)
              ? (fallback.feedback_correct || question.feedback_correct || null)
              : (isQuestion4
                ? 'Excellent! You chose the correct transthalamic image suitable for BPD measurement where thalami and CSP are seen clearly.'
                : (fallback.feedback_correct || question.feedback_correct || null)));

        const isFlAnnotation = isAnnotation1 && (isFlResource || /transfemoral|femur|diaphysis|metaphysis/i.test(String(question.feedback_correct || fallback.feedback_correct || '')));
        const isAcAnnotation = !isFlAnnotation && isAnnotation1 && (isAcResource || /abdominal|stomach|portal/i.test(String(question.feedback_correct || fallback.feedback_correct || '')));
        const isFlAnnotation2Type = isAnnotation2 && (isFlResource || /transfemoral|femur|diaphysis|metaphysis/i.test(String(question.feedback_correct || fallback.feedback_correct || '')));
        const isAcAnnotation2Type = !isFlAnnotation2Type && isAnnotation2 && (isAcResource || /abdominal|stomach|portal|rib 1/i.test(String(question.feedback_correct || fallback.feedback_correct || '')));
        const isAcMeasurementType = isMeasurement && (isAcResource || /apad|tad|fetal abdomen|abdominal circumference/i.test(fallback.prompt || question.prompt || ''));
        const isFlMeasurementType = isMeasurement && isFlResource;
        const feedbackWrong = isMeasurement
          ? (isCorrect === false
            ? (isFlMeasurementType
              ? getFlMeasurementWrongFeedback(submission)
              : (isAcMeasurementType
                ? getAcMeasurementWrongFeedback(submission, qNoStr, fallback.prompt || question.prompt)
                : getBpdHcMeasurementWrongFeedback(submission, qNoStr, fallback.prompt || question.prompt)))
            : (fallback.feedback_wrong || question.feedback_wrong || null))
          : (isAnnotation2
            ? (isCorrect === false
              ? (isFlAnnotation2Type ? getFlAnnotation2WrongFeedback(submission) : (isAcAnnotation2Type ? getAcAnnotation2WrongFeedback(submission) : getBpdAnnotation2WrongFeedback(submission)))
              : (fallback.feedback_wrong || question.feedback_wrong || null))
            : (isAnnotation1
              ? (isCorrect === false
                ? (isFlAnnotation ? getFlAnnotation1WrongFeedback(submission) : (isAcAnnotation ? getAcAnnotation1WrongFeedback(submission) : getBpdAnnotation1WrongFeedback(submission)))
                : (fallback.feedback_wrong || question.feedback_wrong || null))
              : (isFlResource || isAcResource)
                ? (fallback.feedback_wrong || question.feedback_wrong || null)
                : (isQuestion4
                  ? 'The selected image corresponds to a transventricular plane. Remember, the BPD is measured in the transthalamic section showing falx, arrow sign, thalami and CSP.'
                  : (fallback.feedback_wrong || question.feedback_wrong || null))));

        return {
          ...fallback,
          ...question,
          ...submission,
          question_no: Number(qNoStr) || question.question_no || submission.question_no,
          question_type: question.question_type || submission.question_type || fallback.question_type || (isMeasurement ? 'measurement' : 'type1'),
          prompt: isMeasurement
            ? (fallback.prompt || question.prompt || '')
            : (isAnnotation ? (fallback.prompt || question.prompt || 'Label the correct anatomical parts in the image') : (fallback.prompt || question.prompt || submission.prompt || '')),
          options,
          correct_answer: correctAnswer,
          feedback_correct: feedbackCorrect,
          feedback_wrong: feedbackWrong,
          is_correct: isCorrect,
          assets: Array.isArray(question.assets) && question.assets.length > 0 ? question.assets : (Array.isArray(submission.assets) ? submission.assets : []),
        };
      });

      const byType = groupQuestionsByType(mergedRows);

      const latestCreatedAt = sessionRows.reduce((latest, row) => {
        const rawDate = row.created_at || row.submitted_at || row.timestamp || row.updated_at;
        const rowDate = rawDate ? new Date(rawDate) : new Date(0);
        return rowDate > latest ? rowDate : latest;
      }, new Date(0));

      return {
        session_id: sessionId,
        created_at: latestCreatedAt.toISOString(),
        byType,
      };
    })
    .sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
}

function sessionSummary(session) {
  const all = Object.values(session.byType).flat();
  const total = all.length;
  const isCorrect = q => q.is_correct === true || String(q.is_correct).toLowerCase() === 'true' || q.is_correct === 1;
  const isWrong = q => q.is_correct === false || String(q.is_correct).toLowerCase() === 'false' || q.is_correct === 0;
  const correct = all.filter(isCorrect).length;
  const wrong = all.filter(isWrong).length;
  const answered = correct + wrong;
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
  return { total, correct, wrong, answered, pct };
}

// ─── TOPIC GROUPS ─────────────────────────────────────────────────────────────

function buildTopicGroups(items, orderScope = '') {
  const topicMap = {};
  const directRows = [];
  const scopedTopicOrder = TOPIC_ORDER_BY_MODULE[normalizeSortKey(orderScope)] || TOPIC_ORDER_INDEX;
  const useDisplayOrder = !isMappedOrderScope(orderScope);
  items.forEach(r => {
    if (!r.topic) { directRows.push(r); return; }
    if (!topicMap[r.topic]) topicMap[r.topic] = [];
    topicMap[r.topic].push(r);
  });
  const accordions = Object.entries(topicMap)
    .map(([topic, topicItems]) => ({ topic, items: topicItems }))
    .sort((a, b) => {
      const aDisplayOrder = Math.min(...a.items.map(item => Number(item.displayOrder)).filter(Number.isFinite));
      const bDisplayOrder = Math.min(...b.items.map(item => Number(item.displayOrder)).filter(Number.isFinite));

      if (useDisplayOrder && Number.isFinite(aDisplayOrder) && Number.isFinite(bDisplayOrder) && aDisplayOrder !== bDisplayOrder) {
        return aDisplayOrder - bDisplayOrder;
      }

      const ai = scopedTopicOrder[normalizeSortKey(a.topic)] ?? 999;
      const bi = scopedTopicOrder[normalizeSortKey(b.topic)] ?? 999;
      return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
    });
  return { accordions, directRows };
}

export { transformApiData, buildTopicGroups };

// ─── IMAGE INTERPRETATION MODAL ───────────────────────────────────────────────

function QuestionRow({ q }) {
  const answered = q.is_correct === true || q.is_correct === false;
  const right = q.is_correct === true;
  const questionType = String(q.question_type || '');
  const isFindImage = questionType === 'type1';
  const isFreeze = questionType === 'freeze' || /freeze/i.test(questionType) || (Number(q.question_no) >= 6 && Number(q.question_no) <= 10);
  const isImageUpload = questionType === 'type2';
  const isAnnotation = q.question_type === 'annotation1' || q.question_type === 'annotation2';
  const isMeasurement = q.question_type === 'measurement';
  const options = Array.isArray(q.options) ? q.options : [];
  const correctKey = getConfiguredAnswerKey(q.correct_answer);
  const expectedTimeframe = getConfiguredAnswerTimeframe(q.correct_answer) || String(q.metadata?.expected_timeframe ?? '').trim();
  const selectedKey = String(q.option_chosen ?? '');
  const selectedText = getConfiguredOptionText(options, selectedKey);
  const correctText = getConfiguredOptionText(options, correctKey);
  const selectedOption = getConfiguredOptionDetails(options, selectedKey);
  const correctOption = getConfiguredOptionDetails(options, correctKey);
  const expectedLandmarks = getQuestionMetadataList(q.metadata, 'expected_landmarks').length > 0
    ? getQuestionMetadataList(q.metadata, 'expected_landmarks')
    : (Array.isArray(q.correct_answer?.expected_landmarks) ? q.correct_answer.expected_landmarks : []);

  return (
    <div className={`rounded-xl border bg-white p-3 ${right ? 'border-[#8DC63F]/40' : answered ? 'border-red-200' : 'border-gray-200'
      }`}>
      <div className="flex items-start gap-3">
        <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${right ? 'bg-[#8DC63F]/10 text-[#8DC63F]' : answered ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-400'
          }`}>
          {right ? <CheckCircle2 size={15} /> : answered ? <X size={15} /> : q.question_no}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${right ? 'bg-[#8DC63F]/10 text-[#8DC63F]' : answered ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-400'
              }`}>
              {right ? 'Right' : answered ? 'Wrong' : 'Not answered'}
            </span>
            <span className="text-[10px] text-gray-400">Question {q.question_no}</span>
          </div>

          {q.prompt && (
            <p className="text-sm font-semibold text-gray-800">{q.prompt}</p>
          )}

          {Array.isArray(q.assets) && q.assets.length > 0 && (
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {q.assets.map((asset, assetIndex) => (
                <div key={assetIndex} className="rounded-lg border border-gray-100 bg-gray-50 overflow-hidden">
                  {asset?.url ? (
                    <img
                      src={asset.url}
                      alt={asset.alt || `Question asset ${assetIndex + 1}`}
                      className="w-full max-h-44 object-contain"
                    />
                  ) : (
                    <div className="p-2 text-[11px] text-gray-500 break-all">{asset?.name || JSON.stringify(asset)}</div>
                  )}
                </div>
              ))}
            </div>
          )}

          {options.length > 0 && (
            <div className="mt-3 grid gap-2">
              {options.map((option, optionIndex) => {
                const optionKey = String(option.key ?? option.value ?? String.fromCharCode(65 + optionIndex));
                const optionText = option.text ?? option.label ?? (typeof option === 'string' ? option : '');
                const optionImageUrl = option.image_url ?? option.imageUrl ?? option.url ?? option.asset_url;
                const isOptionSelected = answered && (
                  optionMatchesConfiguredKey(option, selectedKey, optionIndex) ||
                  (right && optionMatchesConfiguredKey(option, correctKey, optionIndex))
                );
                const isCorrectOption = optionMatchesConfiguredKey(option, correctKey, optionIndex);

                return (
                  <div
                    key={`${q.question_id || q.question_no}-${optionKey}-${optionIndex}`}
                    className={`rounded-lg border px-3 py-2 text-xs transition-all ${isOptionSelected
                        ? right
                          ? 'border-[#8DC63F]/50 bg-[#8DC63F]/5'
                          : 'border-red-200 bg-red-50'
                        : isCorrectOption
                          ? 'border-[#8DC63F]/30 bg-[#8DC63F]/5'
                          : 'border-gray-100 bg-gray-50'
                      }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-gray-700">
                        <span className="mr-2 font-semibold">{optionKey}.</span>
                        {optionText && optionText !== '[object Object]' ? optionText : ''}
                      </span>
                      <div className="flex gap-1">
                        {isOptionSelected && <span className="rounded-full bg-gray-900/5 px-2 py-0.5 text-[10px] text-gray-600">Selected</span>}
                        {isCorrectOption && <span className="rounded-full bg-[#8DC63F]/10 px-2 py-0.5 text-[10px] text-[#5d8f20]">Correct</span>}
                      </div>
                    </div>
                    {optionImageUrl && (
                      <div className="mt-2 h-28 rounded-md bg-white overflow-hidden flex items-center justify-center">
                        <img
                          src={optionImageUrl}
                          alt={option.image_alt || optionText || `Option ${optionKey}`}
                          className="h-full w-full object-contain"
                          onError={(e) => { e.currentTarget.parentElement.style.display = 'none'; }}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {isFindImage && !isFreeze && options.length === 0 && (
            <div className="mt-3 rounded-lg border border-blue-100 bg-blue-50/50 px-3 py-2 text-xs text-blue-600">
              No image options are configured for this Find the Image question.
            </div>
          )}

          {isFreeze && options.length === 0 && (
            <div className="mt-3 rounded-lg border border-cyan-100 bg-cyan-50/50 px-3 py-2 text-xs text-cyan-700">
              Ultrasound video freeze timeframe question.
            </div>
          )}

          <div className="mt-3 space-y-2">
            {(isFindImage || isFreeze) && (answered || options.length > 0 || correctKey || expectedTimeframe) && (
              <div className="grid gap-2 text-xs">
                <div className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-2">
                  <span className="text-gray-400">Selected: </span>
                  <span className={right ? 'font-semibold text-[#8DC63F]' : answered ? 'font-semibold text-red-500' : 'font-semibold text-gray-500'}>
                    {answered ? (
                      selectedOption
                        ? `${selectedOption.key}. ${selectedText && selectedText !== selectedOption.key ? selectedText : ''}`.trim()
                        : right && correctOption
                          ? `${correctOption.key}. ${correctText && correctText !== correctOption.key ? correctText : ''}`.trim()
                          : (selectedText || q.option_chosen || q.selected_timeframe || '—')
                    ) : '—'}
                  </span>
                </div>
                <div className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-2">
                  <span className="text-gray-400">Correct answer: </span>
                  <span className="font-semibold text-gray-700">
                    {q.correct_answer?.answer || (correctOption && correctText && correctText !== correctOption.key ? `${correctOption.key}. (${correctText})` : correctOption?.key || correctKey || expectedTimeframe || '—')}
                  </span>
                </div>
              </div>
            )}
          </div>

          {isImageUpload && (
            <div className="mt-3 rounded-lg border border-indigo-100 bg-indigo-50/50 px-3 py-2 text-xs text-indigo-600">
              This question is answered by uploading an interpreted image.
            </div>
          )}

          {isAnnotation && (
            <div className="mt-3 space-y-2 text-xs">
              {expectedLandmarks.length > 0 && (
                <div className="rounded-lg border border-purple-100 bg-purple-50/50 px-3 py-2 text-purple-600">
                  Expected landmarks: <span className="font-medium">{expectedLandmarks.join(', ')}</span>
                </div>
              )}
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[#8DC63F] font-medium">Correct labels: {q.correct_label_count ?? 0}</span>
                <span className="text-red-500 font-medium">Wrong labels: {q.wrong_label_count ?? 0}</span>
                <span className="text-gray-400">Unused: {q.unused_label_count ?? 0}</span>
              </div>
            </div>
          )}

          {isMeasurement && (
            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
              {q.value != null && (
                <span className="text-gray-600">Value: <span className="font-semibold">{q.value}</span></span>
              )}
              {q.interpretation && (
                <span className={`capitalize font-medium ${q.interpretation === 'good' ? 'text-[#8DC63F]' : 'text-red-500'}`}>
                  Interpretation: {q.interpretation}
                </span>
              )}
              {q.caliper_placement_interpretation && (
                <span className={`capitalize font-medium ${q.caliper_placement_interpretation === 'good' ? 'text-[#8DC63F]' : 'text-amber-500'}`}>
                  Caliper: {q.caliper_placement_interpretation}
                </span>
              )}
            </div>
          )}

          {q.public_url && (
            <a
              href={q.public_url}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1 text-[10px] text-blue-500 hover:underline"
            >
              <Eye size={10} /> View submitted image
            </a>
          )}

          {answered && (right ? q.feedback_correct : q.feedback_wrong) && (
            <div className={`mt-2 rounded-lg p-2.5 text-xs ${right ? 'bg-[#8DC63F]/10 border border-[#8DC63F]/20 text-[#3b6311]' : 'bg-red-50 border border-red-100 text-red-700'}`}>
              <span className="font-semibold">Feedback: </span>
              <span className="whitespace-pre-line">{right ? q.feedback_correct : q.feedback_wrong}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SessionCard({ session, attemptNo, isLatest }) {
  const { total, correct, pct } = sessionSummary(session);
  const sm = scoreMeta(pct);
  const [open, setOpen] = React.useState(isLatest);
  const types = Object.keys(session.byType);
  const configuredOnly = session.isConfiguredOnly === true;

  return (
    <div className={`border rounded-xl overflow-hidden ${isLatest ? 'border-[#8DC63F]/40' : 'border-gray-200'}`}>
      <button
        onClick={() => setOpen(p => !p)}
        className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors
          ${open ? 'bg-gray-50' : 'bg-white hover:bg-gray-50'}`}
      >
        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm
          ${isLatest ? 'bg-[#8DC63F] text-white' : 'bg-gray-100 text-gray-500'}`}>
          {configuredOnly ? <FileText size={15} /> : attemptNo}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-gray-700">
              {configuredOnly ? 'Configured Questions' : attemptNo === 1 ? 'First Attempt' : `Re-attempt ${attemptNo - 1}`}
            </span>
            {isLatest && !configuredOnly && (
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#8DC63F]/15 text-[#8DC63F]">Latest</span>
            )}
          </div>
          <p className="text-[11px] text-gray-400 mt-0.5">
            {configuredOnly
              ? `${total} configured question${total !== 1 ? 's' : ''} · ${types.length} question type${types.length > 1 ? 's' : ''}`
              : `${formatDateTime(session.created_at)} · ${types.length} question type${types.length > 1 ? 's' : ''}`}
          </p>
        </div>
        {!configuredOnly && (
          <div className="text-right flex-shrink-0 mr-2">
            <p className={`text-lg font-bold leading-none ${sm.cls}`}>
              {correct}<span className="text-sm font-normal text-gray-400">/{total}</span>
            </p>
            <p className={`text-[11px] font-semibold ${sm.cls}`}>{pct}%</p>
          </div>
        )}
        {!configuredOnly && (
          <div className="w-16 flex-shrink-0">
            <div className="w-full bg-gray-100 rounded-full h-1.5">
              <div className="h-1.5 rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: sm.hex }} />
            </div>
          </div>
        )}
        <ChevronDown size={15} className={`flex-shrink-0 transition-transform ${open ? 'rotate-180 text-[#8DC63F]' : 'text-gray-300'}`} />
      </button>

      {open && (
        <div className="px-4 pb-4 pt-2 space-y-4 bg-white border-t border-gray-100">
          {types.map(type => {
            const qs = session.byType[type].slice().sort((a, b) => a.question_no - b.question_no);
            const typeCorrect = qs.filter(q => q.is_correct).length;
            const tm = QUESTION_TYPE_META[type] || { label: type, color: 'bg-gray-100 text-gray-600 border-gray-200' };
            return (
              <div key={type}>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${tm.color}`}>{tm.label}</span>
                  <span className="text-[11px] text-gray-400">
                    {configuredOnly ? `${qs.length} question${qs.length !== 1 ? 's' : ''}` : `${typeCorrect}/${qs.length} correct`}
                  </span>
                </div>
                <div className="space-y-1.5">
                  {qs.map(q => <QuestionRow key={q.id || q.question_id || `${type}-${q.question_no}`} q={q} />)}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function ImageInterpretModal({ r, token, onClose }) {
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const [sessions, setSessions] = React.useState([]);

  React.useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    Promise.all([
      fetchSubmissions(r.id, token),
      fetchMindSparkQuestions(r.id, token),
    ])
      .then(([submissionData, questionData]) => {
        if (!active) return;
        setSessions(buildImageInterpretationSessions(submissionData, questionData, r));
      })
      .catch(err => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [r.id, token]);

  const attemptSessions = sessions.filter(session => !session.isConfiguredOnly);
  const configuredQuestionCount = sessions
    .filter(session => session.isConfiguredOnly)
    .reduce((sum, sess) => sum + Object.values(sess.byType).flat().length, 0);
  const latest = attemptSessions[attemptSessions.length - 1] || null;
  const latestSum = latest ? sessionSummary(latest) : null;
  const latestSm = latestSum ? scoreMeta(latestSum.pct) : null;
  const totalSubs = attemptSessions.reduce((s, sess) => s + Object.values(sess.byType).flat().length, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100 flex-shrink-0">
          <div className="w-9 h-9 rounded-lg bg-purple-50 border border-purple-200 flex items-center justify-center flex-shrink-0">
            <Eye size={16} className="text-purple-500" />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-sm font-bold text-gray-800 truncate">{r.name}</h2>
            <p className="text-[11px] text-gray-400 mt-0.5">
              Image Interpretation · {attemptSessions.length > 0
                ? `${attemptSessions.length} attempt${attemptSessions.length !== 1 ? 's' : ''}`
                : configuredQuestionCount > 0
                  ? `${configuredQuestionCount} configured question${configuredQuestionCount !== 1 ? 's' : ''}`
                  : '0 attempts'}
            </p>
          </div>
          {latestSum && latestSm && (
            <div className="text-center mr-2 flex-shrink-0">
              <p className={`text-xl font-bold leading-none ${latestSm.cls}`}>
                {latestSum.correct}<span className="text-sm font-normal text-gray-400">/{latestSum.total}</span>
              </p>
              <p className={`text-[10px] font-semibold ${latestSm.cls}`}>Latest</p>
            </div>
          )}
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors flex-shrink-0"
          >
            <X size={16} className="text-gray-400" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          {loading && (
            <div className="flex items-center justify-center py-16 text-gray-400">
              <Loader2 size={24} className="animate-spin mr-2" />
              <span className="text-sm">Loading submissions…</span>
            </div>
          )}
          {error && !loading && (
            <div className="flex flex-col items-center justify-center py-16 text-red-400">
              <p className="text-sm font-medium">Failed to load submissions</p>
              <p className="text-xs mt-1 text-gray-400">{error}</p>
            </div>
          )}
          {!loading && !error && sessions.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-gray-400">
              <Eye size={32} className="mb-3 text-gray-300" />
              <p className="text-sm font-medium">No submissions yet</p>
              <p className="text-xs mt-1">This resource hasn't been attempted</p>
            </div>
          )}
          {!loading && !error && sessions.map((session, idx) => (
            <SessionCard
              key={session.session_id}
              session={session}
              attemptNo={session.isConfiguredOnly ? 0 : idx + 1}
              isLatest={idx === sessions.length - 1}
            />
          ))}
        </div>

        {!loading && sessions.length > 0 && (
          <div className="flex items-center justify-between px-5 py-3 border-t border-gray-100 bg-gray-50 flex-shrink-0">
            <span className="text-xs text-gray-400">
              {attemptSessions.length > 0
                ? `${attemptSessions.length} session${attemptSessions.length !== 1 ? 's' : ''} · ${totalSubs} total submissions`
                : `${configuredQuestionCount} question${configuredQuestionCount !== 1 ? 's' : ''} configured`}
            </span>
            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-lg border border-gray-200 hover:border-[#8DC63F] hover:text-[#8DC63F] transition-colors text-xs font-medium text-gray-500"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── PRACTICE EXPANDED PANEL ──────────────────────────────────────────────────

const formatAttemptValue = (value, decimals = 2) => {
  if (value === null || value === undefined || value === '') return '—';
  const num = Number(value);
  if (Number.isFinite(num)) return Number.isInteger(num) ? String(num) : num.toFixed(decimals);
  return String(value);
};

const parsePractice12ResultList = (rawResults) => {
  let results = rawResults;

  if (typeof results === 'string') {
    try {
      results = JSON.parse(results);
    } catch {
      results = [];
    }
  }

  if (!Array.isArray(results)) return [];

  return results
    .map((item, idx) => ({
      index: item?.index ?? idx + 1,
      time: Number(item?.time ?? item?.Time ?? 0),
    }))
    .filter(item => Number.isFinite(item.time) && item.time >= 0)
    .sort((a, b) => Number(a.index) - Number(b.index));
};

function Practice12VisualizationPanel({ r, token }) {
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const [rows, setRows] = React.useState([]);

  React.useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    fetchPractice12Results(r.id, token)
      .then(data => {
        if (active) setRows(data);
      })
      .catch(err => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [r.id, token]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-10 text-gray-400">
        <Loader2 size={18} className="animate-spin mr-2" />
        <span className="text-sm">Loading practice data...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-red-400">
        <p className="text-sm font-medium">Failed to load practice data</p>
        <p className="text-xs mt-1 text-gray-400">{error}</p>
      </div>
    );
  }

  const latest = rows[0] || null;
  const points = parsePractice12ResultList(latest?.results);

  if (points.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-gray-400">
        <Target size={28} className="mb-2 text-gray-300" />
        <p className="text-sm font-medium">No practice data found</p>
        <p className="text-xs mt-1">This resource has no saved timing data yet</p>
      </div>
    );
  }

  const totalTime = points.reduce((sum, item) => sum + item.time, 0);
  const averageTime = totalTime / points.length;
  const fastest = Math.min(...points.map(item => item.time));
  const slowest = Math.max(...points.map(item => item.time));
  const maxTime = Math.max(slowest, 1);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {[
          ['Steps', points.length],
          ['Total Time', `${formatAttemptValue(totalTime)} s`],
          ['Average', `${formatAttemptValue(averageTime)} s`],
          ['Fastest', `${formatAttemptValue(fastest)} s`],
        ].map(([label, value]) => (
          <div key={label} className="rounded-lg border border-gray-100 bg-white px-3 py-2">
            <p className="text-[10px] text-gray-400">{label}</p>
            <p className="text-sm font-semibold text-gray-700">{value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-gray-100 bg-white p-3">
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <Target size={13} className="text-[#8DC63F]" />
            <span className="text-xs font-semibold text-gray-600">Time by step</span>
          </div>
          <span className="text-[10px] text-gray-400">
            Practice {latest?.practice_number || getPracticeNumber(r.name) || ''}
          </span>
        </div>

        <div className="space-y-2.5">
          {points.map(point => {
            const width = `${Math.max(5, Math.round((point.time / maxTime) * 100))}%`;
            return (
              <div key={point.index} className="grid grid-cols-[64px_1fr_58px] items-center gap-2 text-xs">
                <span className="text-gray-500 font-medium">Step {point.index}</span>
                <div className="h-3 rounded-full bg-gray-100 overflow-hidden">
                  <div className="h-full rounded-full bg-[#8DC63F]" style={{ width }} />
                </div>
                <span className="text-right font-semibold text-gray-700">{formatAttemptValue(point.time)} s</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-xl border border-blue-100 bg-blue-50/40 px-3 py-3">
        <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
          <p>Slowest: <span className="font-semibold text-gray-700">{formatAttemptValue(slowest)} s</span></p>
          <p>Resource: <span className="font-semibold text-gray-700">{r.name}</span></p>
        </div>
      </div>
    </div>
  );
}

function SubmittedAttemptCard({ attempt, isLatest }) {
  const [open, setOpen] = React.useState(isLatest);
  const { payload } = attempt;
  const score = payload?.scores?.percentage ?? null;
  const scoreText = score !== null ? `${formatAttemptValue(score)}%` : '—';
  const imageMetrics = payload?.imageOptimization
    ? [
      ['Gain', payload.imageOptimization.gain],
      ['Depth', payload.imageOptimization.depth],
      ['Zoom', payload.imageOptimization.zoom],
      ['Focus', payload.imageOptimization.focus],
      ['Dynamic Range', payload.imageOptimization.dynamicRange],
    ]
    : [];

  return (
    <div className={`border rounded-xl overflow-hidden ${isLatest ? 'border-[#8DC63F]/40' : 'border-gray-200'}`}>
      <button
        type="button"
        onClick={() => setOpen(p => !p)}
        className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${open ? 'bg-gray-50' : 'bg-white hover:bg-gray-50'}`}
      >
        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm ${isLatest ? 'bg-[#8DC63F] text-white' : 'bg-gray-100 text-gray-500'}`}>
          {attempt.attemptNumber}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-gray-700">
              {attempt.attemptNumber === 1 ? 'First Attempt' : `Re-attempt ${attempt.attemptNumber - 1}`}
            </span>
            {isLatest && (
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#8DC63F]/15 text-[#8DC63F]">Latest</span>
            )}
          </div>
          <p className="text-[11px] text-gray-400 mt-0.5">
            {attempt.attemptedAt ? formatDateTime(attempt.attemptedAt) : 'Attempt details'}
          </p>
        </div>
        <div className="text-right flex-shrink-0 mr-2">
          <p className="text-lg font-bold leading-none text-gray-700">{scoreText}</p>
          <p className="text-[10px] text-gray-400">{attempt.sessionType} {attempt.sessionNumber}</p>
        </div>
        <ChevronDown size={15} className={`flex-shrink-0 transition-transform ${open ? 'rotate-180 text-[#8DC63F]' : 'text-gray-300'}`} />
      </button>

      {open && (
        <div className="px-4 pb-4 pt-2 space-y-4 bg-white border-t border-gray-100">
          {payload?.scores && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Target size={12} className="text-[#8DC63F]" />
                <span className="text-xs font-semibold text-gray-600">Scores</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                {[
                  ['Plane', payload.scores.planeIdentification],
                  ['Image', payload.scores.imageOptimization],
                  ['Measure', payload.scores.measurement],
                  ['Diagnosis', payload.scores.diagnosticInterpretation],
                  ['Total', `${formatAttemptValue(payload.scores.totalScore)}/${formatAttemptValue(payload.scores.maxScore)}`],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-2">
                    <p className="text-[10px] text-gray-400">{label}</p>
                    <p className="text-sm font-semibold text-gray-700">{typeof value === 'string' ? value : formatAttemptValue(value)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {payload?.planeIdentification && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Target size={12} className="text-blue-500" />
                <span className="text-xs font-semibold text-gray-600">Plane Identification</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                <div className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-2">
                  <p className="text-[10px] text-gray-400">Time User</p>
                  <p className="text-sm font-semibold text-gray-700">{formatAttemptValue(payload.planeIdentification.timeTakenSeconds.user)} s</p>
                </div>
                <div className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-2">
                  <p className="text-[10px] text-gray-400">Time Expert</p>
                  <p className="text-sm font-semibold text-gray-700">{formatAttemptValue(payload.planeIdentification.timeTakenSeconds.expertExpected)} s</p>
                </div>
                <div className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-2">
                  <p className="text-[10px] text-gray-400">Probe Position</p>
                  <p className="text-sm font-semibold text-gray-700">
                    {formatAttemptValue(payload.planeIdentification.probePosition.score)}/{formatAttemptValue(payload.planeIdentification.probePosition.maxScore)}
                  </p>
                </div>
                <div className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-2">
                  <p className="text-[10px] text-gray-400">Probe Rotation</p>
                  <p className="text-sm font-semibold text-gray-700">
                    {formatAttemptValue(payload.planeIdentification.probeRotationScore.score)}/{formatAttemptValue(payload.planeIdentification.probeRotationScore.maxScore)}
                  </p>
                </div>
              </div>
            </div>
          )}

          {imageMetrics.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <FileText size={12} className="text-amber-500" />
                <span className="text-xs font-semibold text-gray-600">Image Optimization</span>
              </div>
              <div className="space-y-2">
                {imageMetrics.map(([label, metric]) => (
                  <div key={label} className="grid grid-cols-4 gap-2 rounded-lg border border-gray-100 bg-gray-50 px-3 py-2 text-xs">
                    <div>
                      <p className="text-[10px] text-gray-400">{label}</p>
                      <p className="font-semibold text-gray-700">{formatAttemptValue(metric.user)}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400">Expert</p>
                      <p className="font-semibold text-gray-700">{formatAttemptValue(metric.expertExpected)}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400">Score</p>
                      <p className="font-semibold text-gray-700">{formatAttemptValue(metric.score)}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-400">Max</p>
                      <p className="font-semibold text-gray-700">{formatAttemptValue(metric.maxScore)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {payload?.measurements?.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Ruler size={12} className="text-purple-500" />
                <span className="text-xs font-semibold text-gray-600">Measurements</span>
              </div>
              <div className="space-y-2">
                {payload.measurements.map((measurement) => (
                  <div key={`${attempt.sessionId}-${measurement.type}`} className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-3">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-semibold text-gray-700">{measurement.type}</span>
                      <span className="text-[10px] text-gray-400">{measurement.caliperPlacement.method}</span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                      <div>
                        <p className="text-[10px] text-gray-400">Value User</p>
                        <p className="font-semibold text-gray-700">{formatAttemptValue(measurement.value.user)} {measurement.value.unit}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-400">Value Expert</p>
                        <p className="font-semibold text-gray-700">{formatAttemptValue(measurement.value.expertExpected)} {measurement.value.unit}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-400">Value Score</p>
                        <p className="font-semibold text-gray-700">{formatAttemptValue(measurement.value.score)}/{formatAttemptValue(measurement.value.maxScore)}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-400">Caliper Score</p>
                        <p className="font-semibold text-gray-700">{formatAttemptValue(measurement.caliperPlacement.score)}/{formatAttemptValue(measurement.caliperPlacement.maxScore)}</p>
                      </div>
                    </div>
                    {(measurement.userImageUrl || measurement.expertImageUrl) && (
                      <div className="flex flex-wrap gap-3 mt-2">
                        {measurement.userImageUrl && (
                          <a href={measurement.userImageUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[10px] text-blue-500 hover:underline">
                            <Eye size={10} /> User image
                          </a>
                        )}
                        {measurement.expertImageUrl && (
                          <a href={measurement.expertImageUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[10px] text-blue-500 hover:underline">
                            <Eye size={10} /> Expert image
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {payload?.diagnosticInterpretation && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <FileText size={12} className="text-pink-500" />
                <span className="text-xs font-semibold text-gray-600">Diagnostic Interpretation</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                <div className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-2">
                  <p className="text-[10px] text-gray-400">Chart</p>
                  <p className="font-semibold text-gray-700">
                    {payload.diagnosticInterpretation.chartInterpretation.user} / {payload.diagnosticInterpretation.chartInterpretation.expertExpected}
                  </p>
                </div>
                <div className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-2">
                  <p className="text-[10px] text-gray-400">Range</p>
                  <p className="font-semibold text-gray-700">
                    {payload.diagnosticInterpretation.rangeInterpretation.user} / {payload.diagnosticInterpretation.rangeInterpretation.expertExpected}
                  </p>
                </div>
              </div>
            </div>
          )}

          {payload?.feedback && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <MessageSquare size={12} className="text-blue-500" />
                <span className="text-xs font-semibold text-gray-600">Submitted Feedback Payload</span>
              </div>
              <div className="rounded-lg border border-blue-100 bg-blue-50/40 px-3 py-3">
                <p className="text-xs text-gray-700">{payload.feedback.overall || 'No overall feedback'}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {(payload.feedback.needsPractice || []).length > 0 ? (
                    payload.feedback.needsPractice.map((item, idx) => (
                      <span key={`${attempt.sessionId}-need-${idx}`} className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-white border border-blue-200 text-blue-600">
                        {item}
                      </span>
                    ))
                  ) : (
                    <span className="text-[10px] text-gray-400">No needs-practice items</span>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function SubmittedContentPanel({ r, token }) {
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const [attempts, setAttempts] = React.useState([]);

  React.useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    fetchPracTestAttemptDetails(r.id, token)
      .then((data) => {
        if (active) setAttempts(data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [r.id, token]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-10 text-gray-400">
        <Loader2 size={18} className="animate-spin mr-2" />
        <span className="text-sm">Loading submitted content…</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-red-400">
        <p className="text-sm font-medium">Failed to load submitted content</p>
        <p className="text-xs mt-1 text-gray-400">{error}</p>
      </div>
    );
  }

  if (attempts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-gray-400">
        <FileText size={28} className="mb-2 text-gray-300" />
        <p className="text-sm font-medium">No submitted content found</p>
        <p className="text-xs mt-1">This user has no saved session payload for this resource yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {attempts.map((attempt, idx) => (
        <SubmittedAttemptCard key={attempt.sessionId} attempt={attempt} isLatest={idx === 0} />
      ))}
    </div>
  );
}

const getMindSparkAnswerKey = answer => String(
  answer?.key ?? answer?.value ?? answer?.answer ?? answer?.option ?? answer?.label ?? ''
);

const getMindSparkOptionText = (options, key) => {
  const option = getConfiguredOptionDetails(options, key);
  return option?.text ?? option?.label ?? option?.value ?? '';
};

function MindSparkAttemptDetailsPanel({ r, token }) {
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const [details, setDetails] = React.useState([]);
  const [summary, setSummary] = React.useState(null);
  const isOBResource = isOBBooster(r.topic);
  const activityLabel = isOBResource ? 'OB Booster' : 'Mindspark';
  const attemptResourceId = r.activityData?.resourceId || r.id;

  React.useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    fetchMindSparkAttemptDetails(attemptResourceId, token, r.activityData?.sessionId)
      .then(json => {
        if (!active) return;
        setDetails(Array.isArray(json?.data) ? json.data : []);
        setSummary(json?.summary || null);
      })
      .catch(err => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [attemptResourceId, r.activityData?.sessionId, token]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12 text-gray-400">
        <Loader2 size={22} className="animate-spin mr-2" />
        <span className="text-sm">Loading {activityLabel} details...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-500">
        {error}
      </div>
    );
  }

  if (!details.length) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-gray-400">
        <Zap size={28} className="mb-2 text-gray-300" />
        <p className="text-sm font-medium">No {activityLabel} attempt found</p>
        <p className="text-xs mt-1">This resource has no mapped attempt details yet</p>
      </div>
    );
  }

  const correct = Number(summary?.correct_answers || 0);
  const total = Number(summary?.total_questions || details.length);
  const wrong = Number(summary?.wrong_answers || 0);
  const pct = summary?.score_percentage !== null && summary?.score_percentage !== undefined
    ? Number(summary.score_percentage)
    : (total > 0 ? (correct / total) * 100 : null);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        <div className="rounded-lg border border-gray-100 bg-white px-3 py-2">
          <p className="text-[10px] text-gray-400">Score</p>
          <p className="text-sm font-semibold text-gray-700">{pct !== null ? `${Math.round(pct)}%` : '—'}</p>
        </div>
        <div className="rounded-lg border border-gray-100 bg-white px-3 py-2">
          <p className="text-[10px] text-gray-400">Correct</p>
          <p className="text-sm font-semibold text-[#8DC63F]">{correct}</p>
        </div>
        <div className="rounded-lg border border-gray-100 bg-white px-3 py-2">
          <p className="text-[10px] text-gray-400">Wrong</p>
          <p className="text-sm font-semibold text-red-500">{wrong}</p>
        </div>
        <div className="rounded-lg border border-gray-100 bg-white px-3 py-2">
          <p className="text-[10px] text-gray-400">Questions</p>
          <p className="text-sm font-semibold text-gray-700">{total}</p>
        </div>
      </div>

      {details.map((item, index) => {
        const options = Array.isArray(item.options) ? item.options : [];
        const correctKey = getMindSparkAnswerKey(item.correct_answer);
        const selectedText = getMindSparkOptionText(options, item.option_chosen);
        const correctText = getMindSparkOptionText(options, correctKey);
        const answered = item.is_correct === true || item.is_correct === false;
        const right = item.is_correct === true;
        const selectedKey = String(item.option_chosen ?? '');

        return (
          <div
            key={item.question_id || `${item.question_no}-${index}`}
            className={`rounded-xl border bg-white p-3 ${right ? 'border-[#8DC63F]/40' : answered ? 'border-red-200' : 'border-gray-200'}`}
          >
            <div className="flex items-start gap-3">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${right ? 'bg-[#8DC63F]/10 text-[#8DC63F]' : answered ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-400'
                }`}>
                {right ? <CheckCircle2 size={15} /> : answered ? <X size={15} /> : item.question_no || index + 1}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${right ? 'bg-[#8DC63F]/10 text-[#8DC63F]' : answered ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-400'
                    }`}>
                    {right ? 'Right' : answered ? 'Wrong' : 'Not answered'}
                  </span>
                  <span className="text-[10px] text-gray-400">Question {item.question_no || index + 1}</span>
                </div>
                <p className="text-sm font-semibold text-gray-800">{item.prompt}</p>
                {item.assets?.length > 0 && (
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {item.assets.map((asset, assetIndex) => (
                      <div key={assetIndex} className="rounded-lg border border-gray-100 bg-gray-50 overflow-hidden">
                        {asset.url ? (
                          <img src={asset.url} alt={asset.alt || `Question asset ${assetIndex + 1}`} className="w-full max-h-44 object-contain" />
                        ) : (
                          <div className="p-2 text-[11px] text-gray-500 break-all">{asset.name || JSON.stringify(asset)}</div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
                {options.length > 0 && (
                  <div className="mt-3 grid gap-2">
                    {options.map((option, optionIndex) => {
                      const optionKey = String(option.key ?? option.value ?? optionIndex + 1);
                      const optionText = option.text ?? option.label ?? String(option);
                      const optionImageUrl = option.image_url ?? option.imageUrl ?? option.url ?? option.asset_url;
                      const selected = answered && optionMatchesConfiguredKey(option, selectedKey);
                      const correctOption = optionMatchesConfiguredKey(option, correctKey);

                      return (
                        <div
                          key={`${item.question_id || item.question_no}-${optionKey}`}
                          className={`rounded-lg border px-3 py-2 text-xs ${selected
                              ? right
                                ? 'border-[#8DC63F]/50 bg-[#8DC63F]/5'
                                : 'border-red-200 bg-red-50'
                              : correctOption
                                ? 'border-[#8DC63F]/30 bg-[#8DC63F]/5'
                                : 'border-gray-100 bg-gray-50'
                            }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-medium text-gray-700">
                              <span className="mr-2">{optionKey}.</span>
                              {optionText && optionText !== '[object Object]' ? optionText : ''}
                            </span>
                            <div className="flex gap-1">
                              {selected && <span className="rounded-full bg-gray-900/5 px-2 py-0.5 text-[10px] text-gray-600">Selected</span>}
                              {correctOption && <span className="rounded-full bg-[#8DC63F]/10 px-2 py-0.5 text-[10px] text-[#5d8f20]">Correct</span>}
                            </div>
                          </div>
                          {optionImageUrl && (
                            <div className="mt-2 h-28 rounded-md bg-white overflow-hidden flex items-center justify-center">
                              <img src={optionImageUrl} alt={option.image_alt || optionText || `Option ${optionKey}`} className="h-full w-full object-contain" />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
                <div className="mt-3 grid gap-2 text-xs">
                  <div className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-2">
                    <span className="text-gray-400">Selected: </span>
                    <span className={right ? 'font-semibold text-[#8DC63F]' : answered ? 'font-semibold text-red-500' : 'font-semibold text-gray-500'}>
                      {answered ? (selectedText || item.option_chosen || '—') : '—'}
                    </span>
                  </div>
                  <div className="rounded-lg border border-gray-100 bg-gray-50 px-3 py-2">
                    <span className="text-gray-400">Correct answer: </span>
                    <span className="font-semibold text-gray-700">{correctText || correctKey || '—'}</span>
                  </div>
                </div>
                {(right ? item.feedback_correct : item.feedback_wrong) && (
                  <p className="mt-2 text-xs text-gray-500">{right ? item.feedback_correct : item.feedback_wrong}</p>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ActivityAttemptPanel({ r, token }) {
  if (isMindSpark(r.name) || isOBBooster(r.topic)) {
    return <MindSparkAttemptDetailsPanel r={r} token={token} />;
  }

  const activity = r.activityData || {};
  const attempts = Number(activity.attempts || 0);
  const correct = Number(activity.correct || 0);
  const wrong = Number(activity.wrong || 0);
  const total = Number(activity.total || 0);
  const scorePercentage = activity.scorePercentage;

  if (attempts === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-gray-400">
        <Zap size={28} className="mb-2 text-gray-300" />
        <p className="text-sm font-medium">No activity attempt found</p>
        <p className="text-xs mt-1">This resource has not been attempted yet</p>
      </div>
    );
  }

  return (
    <div className="border border-gray-100 rounded-xl bg-gray-50/60 overflow-hidden">
      <div className="flex items-center gap-4 px-4 py-2.5 bg-white border-b border-gray-100 text-xs text-gray-500">
        <div className="flex items-center gap-1.5">
          <Target size={12} className="text-[#8DC63F]" />
          <span><span className="font-semibold text-gray-700">{correct}</span>/<span className="font-semibold text-gray-700">{total}</span> correct</span>
        </div>
        <div className="flex items-center gap-1.5">
          <History size={12} className="text-slate-500" />
          <span><span className="font-semibold text-gray-700">{attempts}</span> attempt{attempts !== 1 ? 's' : ''}</span>
        </div>
        {activity.sessionDate && (
          <div className="flex items-center gap-1.5 ml-auto">
            <Calendar size={11} className="text-gray-400" />
            <span>Last: {formatDate(activity.sessionDate)}</span>
          </div>
        )}
      </div>

      <div className="p-3 space-y-3">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          <div className="rounded-lg border border-gray-100 bg-white px-3 py-2">
            <p className="text-[10px] text-gray-400">Score</p>
            <p className="text-sm font-semibold text-gray-700">
              {scorePercentage !== null && scorePercentage !== undefined ? `${Math.round(scorePercentage)}%` : '—'}
            </p>
          </div>
          <div className="rounded-lg border border-gray-100 bg-white px-3 py-2">
            <p className="text-[10px] text-gray-400">Correct</p>
            <p className="text-sm font-semibold text-[#8DC63F]">{correct}</p>
          </div>
          <div className="rounded-lg border border-gray-100 bg-white px-3 py-2">
            <p className="text-[10px] text-gray-400">Wrong</p>
            <p className="text-sm font-semibold text-red-500">{wrong}</p>
          </div>
          <div className="rounded-lg border border-gray-100 bg-white px-3 py-2">
            <p className="text-[10px] text-gray-400">Questions</p>
            <p className="text-sm font-semibold text-gray-700">{total}</p>
          </div>
        </div>

        <div className="rounded-xl border border-blue-100 bg-blue-50/40 px-3 py-3">
          <div className="flex items-center gap-2 mb-2">
            {isMindSpark(r.name)
              ? <Zap size={12} className="text-yellow-500" />
              : <Puzzle size={12} className="text-pink-500" />
            }
            <span className="text-xs font-semibold text-gray-600">Latest activity snapshot</span>
          </div>
          <div className="space-y-1.5 text-xs text-gray-600">
            <p>Resource: <span className="font-medium text-gray-700">{r.name}</span></p>
            <p>Topic: <span className="font-medium text-gray-700">{activity.resourceTopic || r.topic || '—'}</span></p>
            <p>Source: <span className="font-medium text-gray-700">{activity.resourceType || 'Activity Submission'}</span></p>
            <p>Session ID: <span className="font-medium text-gray-700 break-all">{activity.sessionId || '—'}</span></p>
            <p>Attempted At: <span className="font-medium text-gray-700">{activity.sessionDate ? formatDateTime(activity.sessionDate) : '—'}</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AttemptHistoryModal({ r, showFeedback, onClose, token, showSubmission }) {
  const meta = TYPE_META[r.type] || TYPE_META.practice;
  const isActivity = r.completionSource === 'activity';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100 flex-shrink-0">
          <div className={`w-9 h-9 rounded-lg border flex items-center justify-center flex-shrink-0 ${meta.bg} ${meta.border}`}>
            <History size={16} className={meta.color} />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-sm font-bold text-gray-800 truncate">{r.name}</h2>
            <p className="text-[11px] text-gray-400 mt-0.5">{isActivity ? 'Activity attempt details' : 'Attempt history'}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors flex-shrink-0"
          >
            <X size={16} className="text-gray-400" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 bg-gray-50">
          {isActivity
            ? <ActivityAttemptPanel r={r} token={token} />
            : <PracticeExpandedPanel r={r} showFeedback={showFeedback} showSubmission={showSubmission} token={token} className="mt-0" />
          }
        </div>
      </div>
    </div>
  );
}

function MindSparkQuizModal({ r, token, onClose }) {
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const [questions, setQuestions] = React.useState([]);

  React.useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    fetchMindSparkQuestions(r.id, token)
      .then(data => {
        if (active) setQuestions(data);
      })
      .catch(err => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [r.id, token]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100 flex-shrink-0">
          <div className="w-9 h-9 rounded-lg bg-yellow-50 border border-yellow-200 flex items-center justify-center flex-shrink-0">
            <Zap size={16} className="text-yellow-500" />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-sm font-bold text-gray-800 truncate">{r.name}</h2>
            <p className="text-[11px] text-gray-400 mt-0.5">Mindspark questions</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors flex-shrink-0"
          >
            <X size={16} className="text-gray-400" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 bg-gray-50">
          {loading && (
            <div className="flex items-center justify-center py-16 text-gray-400">
              <Loader2 size={24} className="animate-spin mr-2" />
              <span className="text-sm">Loading Mindspark questions...</span>
            </div>
          )}

          {error && !loading && (
            <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-500">
              {error}
            </div>
          )}

          {!loading && questions.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-gray-400">
              <Zap size={32} className="mb-3 text-gray-300" />
              <p className="text-sm font-medium">No Mindspark questions configured</p>
              <p className="text-xs mt-1">Ask the admin to configure this resource.</p>
            </div>
          )}

          {!loading && questions.map((question, index) => {
            const options = Array.isArray(question.options) ? question.options : [];
            const isOrderingQuestion = String(question.question_type || '').toUpperCase() === 'ORDERING';

            return (
              <div key={question.question_id} className="rounded-xl border border-gray-200 bg-white p-4">
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-full bg-yellow-50 border border-yellow-200 text-yellow-600 flex items-center justify-center text-xs font-bold flex-shrink-0">
                    {question.question_no ?? index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800">{question.prompt}</p>
                    {question.assets?.length > 0 && (
                      <div className="mt-3 grid grid-cols-2 gap-3">
                        {question.assets.map((asset, assetIndex) => (
                          <div key={assetIndex} className="rounded-lg border border-gray-100 overflow-hidden bg-gray-50">
                            {asset.url ? (
                              <img src={asset.url} alt={asset.alt || `Question asset ${assetIndex + 1}`} className="w-full max-h-56 object-contain bg-black/5" />
                            ) : (
                              <div className="p-3 text-xs text-gray-500 break-all">{asset.name || JSON.stringify(asset)}</div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  {options.length > 0 ? options.map((option, optionIndex) => {
                    const key = String(option.key ?? option.value ?? optionIndex + 1);
                    const optionText = option.text ?? option.label ?? String(option);
                    const optionImageUrl = option.image_url ?? option.imageUrl ?? option.url ?? option.asset_url;
                    const optionImageAlt = option.image_alt ?? option.imageAlt ?? option.alt ?? optionText ?? `Option ${key}`;

                    return (
                      <div
                        key={`${question.question_id}-${key}`}
                        className="w-full rounded-lg border border-gray-100 bg-white px-3 py-2 text-sm text-gray-700"
                      >
                        <div>
                          {!isOrderingQuestion && <span className="font-semibold mr-2">{key}.</span>}
                          {optionText && optionText !== "[object Object]" && <span>{optionText}</span>}
                        </div>
                        {optionImageUrl && (
                          <div className="mt-2 h-36 rounded-md bg-gray-50 overflow-hidden flex items-center justify-center">
                            <img src={optionImageUrl} alt={optionImageAlt} className="h-full w-full object-contain" />
                          </div>
                        )}
                      </div>
                    );
                  }) : (
                    <div className="rounded-lg bg-white px-3 py-2 text-sm text-gray-400">
                      No options configured
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {!loading && questions.length > 0 && (
          <div className="flex items-center justify-between px-5 py-3 border-t border-gray-100 bg-white flex-shrink-0">
            <span className="text-xs text-gray-400">
              {questions.length} question{questions.length !== 1 ? 's' : ''}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={onClose}
                className="px-4 py-1.5 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors text-xs font-medium text-gray-500"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ReattemptLog({ reAttempts, updatedAt }) {
  const attempts = reAttempts.length > 0
    ? reAttempts
    : (updatedAt ? [{ attempted_at: updatedAt, score: null, is_completed: true, attempt_number: 1 }] : []);

  if (attempts.length === 0) {
    return (
      <div className="flex items-center gap-2 text-gray-400 py-2 px-3">
        <History size={13} /><span className="text-xs">No attempt history yet</span>
      </div>
    );
  }

  return (
    <div className="space-y-1.5">
      {attempts.map((attempt, idx) => {
        const attemptNo = attempt.attempt_number ?? (attempts.length - idx);
        const isReattempt = attemptNo > 1;
        const score = attempt.score ?? attempt.percentage ?? null;
        const passed = attempt.is_completed === true || attempt.passed === true;
        return (
          <div key={idx} className={`flex items-center gap-3 px-3 py-2 rounded-lg border text-xs
            ${isReattempt ? 'border-amber-200 bg-amber-50/60' : 'border-gray-100 bg-gray-50'}`}>
            <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-[10px]
              ${passed ? 'bg-[#8DC63F] text-white' : 'bg-red-100 text-red-500'}`}>
              {attemptNo}
            </div>
            <div className="flex-1 min-w-0">
              <span className={`font-medium ${isReattempt ? 'text-amber-700' : 'text-gray-600'}`}>
                {isReattempt ? `Re-attempt ${attemptNo - 1}` : 'First attempt'}
              </span>
              {attempt.attempted_at && (
                <span className="ml-2 text-gray-400">{formatDateTime(attempt.attempted_at)}</span>
              )}
            </div>
            {score !== null && (
              <span className={`font-semibold flex-shrink-0
                ${score >= 80 ? 'text-[#8DC63F]' : score >= 50 ? 'text-amber-500' : 'text-red-500'}`}>
                {score}%
              </span>
            )}
            <div className={`flex items-center gap-1 flex-shrink-0 ${passed ? 'text-[#8DC63F]' : 'text-red-400'}`}>
              {passed
                ? <><CheckCheck size={12} /><span className="text-[10px] font-medium">Pass</span></>
                : <><X size={12} /><span className="text-[10px] font-medium">Fail</span></>
              }
            </div>
          </div>
        );
      })}
    </div>
  );
}

function FeedbackPanel({ reAttempts }) {
  const entries = reAttempts.flatMap(ra => {
    const list = [];
    if (ra.feedback || ra.instructor_feedback || ra.expert_feedback) {
      list.push({
        type: 'text',
        text: ra.feedback || ra.instructor_feedback || ra.expert_feedback,
        by: ra.feedback_by || ra.instructor_name || 'Instructor',
        date: ra.feedback_at || ra.attempted_at,
      });
    }
    if (ra.user_measurement !== undefined || ra.expert_measurement !== undefined) {
      list.push({
        type: 'measurement',
        userValue: ra.user_measurement,
        expertValue: ra.expert_measurement,
        offset: ra.offset,
        unit: ra.unit || 'mm',
        date: ra.attempted_at,
      });
    }
    if (ra.guidance_notes) {
      list.push({
        type: 'guidance',
        notes: Array.isArray(ra.guidance_notes) ? ra.guidance_notes : [ra.guidance_notes],
        date: ra.feedback_at || ra.attempted_at,
      });
    }
    return list;
  });

  if (entries.length === 0) {
    return (
      <div className="flex items-center gap-2 text-gray-400 py-2 px-3">
        <MessageSquare size={13} /><span className="text-xs">No feedback available yet</span>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {entries.map((entry, idx) => {
        if (entry.type === 'measurement') {
          const off = parseFloat(entry.offset);
          const ok = !isNaN(off) && Math.abs(off) <= 2;
          return (
            <div key={idx} className="border border-purple-100 bg-purple-50/40 rounded-lg p-3">
              <div className="flex items-center gap-1.5 mb-2">
                <Ruler size={12} className="text-purple-500" />
                <span className="text-[11px] font-semibold text-purple-700">Measurement Comparison</span>
                <span className="ml-auto text-[10px] text-gray-400">{formatDate(entry.date)}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-white rounded-lg px-2 py-1.5 border border-gray-100">
                  <p className="text-[9px] text-gray-400 mb-0.5">Your Measure</p>
                  <p className="text-sm font-bold text-gray-700">
                    {entry.userValue ?? '—'}<span className="text-[10px] font-normal text-gray-400 ml-0.5">{entry.unit}</span>
                  </p>
                </div>
                <div className="bg-white rounded-lg px-2 py-1.5 border border-gray-100">
                  <p className="text-[9px] text-gray-400 mb-0.5">Expert Measure</p>
                  <p className="text-sm font-bold text-[#8DC63F]">
                    {entry.expertValue ?? '—'}<span className="text-[10px] font-normal text-gray-400 ml-0.5">{entry.unit}</span>
                  </p>
                </div>
                <div className={`rounded-lg px-2 py-1.5 border ${ok ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'}`}>
                  <p className="text-[9px] text-gray-400 mb-0.5">Offset</p>
                  <p className={`text-sm font-bold ${ok ? 'text-[#8DC63F]' : 'text-red-500'}`}>
                    {entry.offset !== undefined ? `${entry.offset}${entry.unit}` : '—'}
                  </p>
                </div>
              </div>
            </div>
          );
        }
        if (entry.type === 'text') {
          return (
            <div key={idx} className="border border-blue-100 bg-blue-50/40 rounded-lg p-3">
              <div className="flex items-center gap-1.5 mb-1.5">
                <MessageSquare size={12} className="text-blue-500" />
                <span className="text-[11px] font-semibold text-blue-700">{entry.by}</span>
                <span className="ml-auto text-[10px] text-gray-400">{formatDate(entry.date)}</span>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">{entry.text}</p>
            </div>
          );
        }
        if (entry.type === 'guidance') {
          return (
            <div key={idx} className="border border-amber-100 bg-amber-50/40 rounded-lg p-3">
              <div className="flex items-center gap-1.5 mb-2">
                <StickyNote size={12} className="text-amber-500" />
                <span className="text-[11px] font-semibold text-amber-700">Guidance Notes</span>
                <span className="ml-auto text-[10px] text-gray-400">{formatDate(entry.date)}</span>
              </div>
              <ul className="space-y-1">
                {entry.notes.map((note, ni) => (
                  <li key={ni} className="flex items-start gap-1.5 text-xs text-gray-600">
                    <span className="mt-0.5 w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0" />{note}
                  </li>
                ))}
              </ul>
            </div>
          );
        }
        return null;
      })}
    </div>
  );
}

function PracticeExpandedPanel({ r, showFeedback, showSubmission = false, token, className = '' }) {
  const practiceNumber = getPracticeNumber(r.name);
  const showVisualization = r.type === 'practice' && (practiceNumber === 1 || practiceNumber === 2);
  const [activeTab, setActiveTab] = React.useState(showVisualization ? 'visualization' : 'log');
  const tabs = [
    { id: 'log', label: 'Attempt Log', icon: History },
    ...(showVisualization ? [{ id: 'visualization', label: 'Visualization', icon: Target }] : []),
    ...(showFeedback ? [{ id: 'feedback', label: 'Feedback', icon: MessageSquare }] : []),
    ...(showSubmission ? [{ id: 'submission', label: 'Submitted Content', icon: FileText }] : []),
  ];
  const totalAttempts = r.reAttempts.length || (r.done ? 1 : 0);
  const reattemptCount = Math.max(0, totalAttempts - 1);

  return (
    <div className={`border border-gray-100 rounded-xl bg-gray-50/60 overflow-hidden ${className}`.trim()}>
      <div className="flex items-center gap-4 px-4 py-2.5 bg-white border-b border-gray-100 text-xs text-gray-500">
        <div className="flex items-center gap-1.5">
          <Target size={12} className="text-[#8DC63F]" />
          <span><span className="font-semibold text-gray-700">{totalAttempts}</span> total attempt{totalAttempts !== 1 ? 's' : ''}</span>
        </div>
        {reattemptCount > 0 && (
          <div className="flex items-center gap-1.5">
            <RotateCcw size={12} className="text-amber-500" />
            <span><span className="font-semibold text-amber-600">{reattemptCount}</span> re-attempt{reattemptCount !== 1 ? 's' : ''}</span>
          </div>
        )}
        {r.updatedAt && (
          <div className="flex items-center gap-1.5 ml-auto">
            <Calendar size={11} className="text-gray-400" />
            <span>Last: {formatDate(r.updatedAt)}</span>
          </div>
        )}
      </div>

      {tabs.length > 1 && (
        <div className="flex border-b border-gray-100 bg-white">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-4 py-2 text-xs font-medium transition-colors border-b-2
                  ${activeTab === tab.id
                    ? 'border-[#8DC63F] text-[#8DC63F] bg-[#8DC63F]/5'
                    : 'border-transparent text-gray-400 hover:text-gray-600'}`}
              >
                <Icon size={12} />{tab.label}
              </button>
            );
          })}
        </div>
      )}

      <div className="p-3">
        {activeTab === 'log' && <ReattemptLog reAttempts={r.reAttempts} updatedAt={r.updatedAt} />}
        {activeTab === 'visualization' && <Practice12VisualizationPanel r={r} token={token} />}
        {activeTab === 'feedback' && <FeedbackPanel reAttempts={r.reAttempts} />}
        {activeTab === 'submission' && <SubmittedContentPanel r={r} token={token} />}
      </div>
    </div>
  );
}

// ─── COMPLETION STATUS ────────────────────────────────────────────────────────

function CompletionStatus({ r }) {
  if (r.completionSource === 'progress') {
    return r.done ? (
      <div className="flex items-center gap-1 text-[#8DC63F] flex-shrink-0">
        <CheckCircle2 size={15} className="fill-[#8DC63F] text-white" />
        <span className="text-[11px] font-semibold">Completed</span>
      </div>
    ) : (
      <span className="text-[10px] text-gray-400 border border-gray-200 rounded-full px-2 py-0.5 flex-shrink-0">
        Not started
      </span>
    );
  }

  if (r.completionSource === 'activity') {
    const { attempts = 0, correct = 0, total = 1 } = r.activityData || {};
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    if (attempts === 0) {
      return (
        <div className="flex items-center gap-1.5 flex-shrink-0">
          {isMindSpark(r.name)
            ? <Zap size={13} className="text-yellow-400" />
            : <Puzzle size={13} className="text-pink-400" />
          }
          <span className="text-[10px] text-gray-400 border border-gray-200 rounded-full px-2 py-0.5">Not attempted</span>
        </div>
      );
    }
    return (
      <div className="flex items-center gap-2 flex-shrink-0">
        <div className="text-right">
          <p className={`text-[11px] font-semibold leading-none ${pct === 100 ? 'text-[#8DC63F]' : 'text-yellow-500'}`}>{correct}/{total}</p>
          <p className="text-[9px] text-gray-400 mt-0.5">{attempts} attempt{attempts !== 1 ? 's' : ''}</p>
        </div>
        <div className="w-12 bg-gray-100 rounded-full h-1.5">
          <div className={`h-1.5 rounded-full transition-all duration-500 ${pct === 100 ? 'bg-[#8DC63F]' : 'bg-yellow-400'}`}
            style={{ width: `${pct}%` }} />
        </div>
        {pct === 100 && <CheckCircle2 size={14} className="fill-[#8DC63F] text-white flex-shrink-0" />}
      </div>
    );
  }

  return r.done ? (
    <div className="flex items-center gap-1 text-[#8DC63F] flex-shrink-0">
      <CheckCircle2 size={15} className="fill-[#8DC63F] text-white" />
      <span className="text-[11px] font-semibold">Completed</span>
    </div>
  ) : (
    <ChevronRight size={16} className="text-gray-300 group-hover:text-[#8DC63F] transition-colors flex-shrink-0" />
  );
}

// ─── RESOURCE ICON & TYPE BADGE ───────────────────────────────────────────────

function ResourceIcon({ r }) {
  if (isMindSpark(r.name)) return (
    <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 bg-yellow-50 border border-yellow-200">
      <Zap size={16} className="text-yellow-500" />
    </div>
  );
  if (isOBBooster(r.topic)) return (
    <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 bg-pink-50 border border-pink-200">
      <Puzzle size={16} className="text-pink-500" />
    </div>
  );
  const meta = TYPE_META[r.type] || TYPE_META.resource;
  const Icon = meta.icon;
  return (
    <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${meta.bg} ${meta.border} border`}>
      <Icon size={16} className={meta.color} />
    </div>
  );
}

function ResourceTypeBadge({ r }) {
  if (isMindSpark(r.name)) return (
    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 bg-yellow-50 text-yellow-600 border border-yellow-200">
      Mind Sparks
    </span>
  );
  if (isOBBooster(r.topic)) return (
    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 bg-pink-50 text-pink-500 border border-pink-200">
      OB Booster
    </span>
  );
  const meta = TYPE_META[r.type] || TYPE_META.resource;
  return (
    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${meta.bg} ${meta.color} border ${meta.border}`}>
      {meta.label}
    </span>
  );
}

// ─── RESOURCE ROW ─────────────────────────────────────────────────────────────

// function ResourceRow({ r, token, onOpenInterpretModal }) {
//   const done           = isResourceDone(r);
//   const isPractice     = r.type === 'practice';
//   const isInterpret    = r.type === 'interpret';
//   const showLog        = isPractice && practiceShowsLog(r.name);
//   const showFeedback   = isPractice && practiceShowsFeedback(r.name);
//   const isClickable    = isInterpret || showLog;
//   const reattemptCount = r.reAttempts?.length > 1 ? r.reAttempts.length - 1 : 0;
//   const [expanded, setExpanded] = React.useState(false);

//   const handleClick = () => {
//     if (isInterpret) onOpenInterpretModal(r);
//     else if (showLog) setExpanded(p => !p);
//   };

//   return (
//     <div className={`rounded-xl border bg-white transition-all
//       ${done ? 'border-[#8DC63F]/40 bg-[#8DC63F]/[0.02]' : 'border-gray-200'}
//       ${isClickable ? 'hover:shadow-sm' : ''}`}
//     >
//       <div
//         onClick={handleClick}
//         className={`flex items-center gap-3 p-3 group ${isClickable ? 'cursor-pointer' : 'cursor-default'}`}
//       >
//         <ResourceIcon r={r} />
//         <div className="flex-1 min-w-0">
//           <p className={`text-sm font-medium truncate
//             ${done && r.completionSource === 'progress' ? 'text-gray-400' : 'text-gray-700 group-hover:text-[#8DC63F]'}`}>
//             {r.name}
//           </p>
//           {showLog && reattemptCount > 0 && (
//             <div className="flex items-center gap-1 mt-0.5">
//               <RotateCcw size={10} className="text-amber-500" />
//               <span className="text-[10px] text-amber-600 font-medium">
//                 {reattemptCount} re-attempt{reattemptCount !== 1 ? 's' : ''}
//               </span>
//             </div>
//           )}
//         </div>
//         <ResourceTypeBadge r={r} />
//         {isInterpret && (
//           <span className="flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-purple-50 text-purple-500 border border-purple-200 flex-shrink-0">
//             <Eye size={9} /> View Scores
//           </span>
//         )}
//         {showFeedback && (
//           <span className="flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-500 border border-blue-200 flex-shrink-0">
//             <MessageSquare size={9} /> Feedback
//           </span>
//         )}
//         <CompletionStatus r={r} />
//         {isInterpret && (
//           <ChevronRight size={15} className="text-purple-300 group-hover:text-purple-500 transition-colors flex-shrink-0" />
//         )}
//         {showLog && (
//           <div className={`flex-shrink-0 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}>
//             <ChevronDown size={15} className={expanded ? 'text-[#8DC63F]' : 'text-gray-300'} />
//           </div>
//         )}
//       </div>
//       {showLog && expanded && (
//         <div className="px-3 pb-3">
//           <PracticeExpandedPanel r={r} showFeedback={showFeedback} />
//         </div>
//       )}
//     </div>
//   );
// }

//working good
function ResourceRow({ r, token, onOpenInterpretModal, onOpenAttemptModal, onOpenMindSparkQuiz }) {
  const done = isResourceDone(r);
  const isPractice = r.type === 'practice';
  const isInterpret = r.type === 'interpret';
  const isTest = r.type === 'test';
  const isActivity = r.completionSource === 'activity';
  const isMindSparkResource = isMindSpark(r.name);

  const showLog = (isPractice && practiceShowsLog(r.name)) || (isTest && testShowsLog(r.name));
  const showFeedback = (isPractice && practiceShowsFeedback(r.name)) || (isTest && testShowsFeedback(r.name));
  const showSubmission = (isPractice && practiceShowsFeedback(r.name)) || isTest;
  const showActivityView = isActivity && !isMindSparkResource;

  const isClickable = isInterpret || isMindSparkResource;
  const reattemptCount = r.reAttempts?.length > 1 ? r.reAttempts.length - 1 : 0;

  const handleClick = () => {
    if (isInterpret) onOpenInterpretModal(r);
    if (isMindSparkResource) onOpenMindSparkQuiz(r);
  };

  return (
    <div className={`rounded-xl border bg-white transition-all
      ${done ? 'border-[#8DC63F]/40 bg-[#8DC63F]/[0.02]' : 'border-gray-200'}
      ${isClickable ? 'hover:shadow-sm' : ''}`}
    >
      <div
        onClick={handleClick}
        className={`flex items-center gap-3 p-3 group ${isClickable ? 'cursor-pointer' : 'cursor-default'}`}
      >
        <ResourceIcon r={r} />
        <div className="flex-1 min-w-0">
          <p className={`text-sm font-medium truncate
            ${done && r.completionSource === 'progress' ? 'text-gray-400' : 'text-gray-700 group-hover:text-[#8DC63F]'}`}>
            {r.name}
          </p>
          {showLog && reattemptCount > 0 && (
            <div className="flex items-center gap-1 mt-0.5">
              <RotateCcw size={10} className="text-amber-500" />
              <span className="text-[10px] text-amber-600 font-medium">
                {reattemptCount} re-attempt{reattemptCount !== 1 ? 's' : ''}
              </span>
            </div>
          )}
        </div>
        <ResourceTypeBadge r={r} />
        {isInterpret && (
          <span className="flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-purple-50 text-purple-500 border border-purple-200 flex-shrink-0">
            <Eye size={9} /> View Scores
          </span>
        )}
        {isMindSparkResource && (
          <button
            type="button"
            onClick={e => {
              e.stopPropagation();
              onOpenMindSparkQuiz(r);
            }}
            className="inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-1 rounded-full bg-yellow-50 text-yellow-600 border border-yellow-200 hover:border-[#8DC63F] hover:text-[#8DC63F] transition-colors flex-shrink-0"
          >
            <Zap size={10} /> View Questions
          </button>
        )}
        {isMindSparkResource && (
          <button
            type="button"
            onClick={e => {
              e.stopPropagation();
              onOpenAttemptModal({ resource: r, showFeedback: false, showSubmission: false });
            }}
            className="inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-1 rounded-full bg-slate-50 text-slate-600 border border-slate-200 hover:border-[#8DC63F] hover:text-[#8DC63F] transition-colors flex-shrink-0"
          >
            <History size={10} /> Score
          </button>
        )}
        {(showLog || showActivityView) && (
          <button
            type="button"
            onClick={e => {
              e.stopPropagation();
              onOpenAttemptModal({ resource: r, showFeedback, showSubmission });
            }}
            className="inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-1 rounded-full bg-slate-50 text-slate-600 border border-slate-200 hover:border-[#8DC63F] hover:text-[#8DC63F] transition-colors flex-shrink-0"
          >
            <History size={10} /> View
          </button>
        )}
        <CompletionStatus r={r} />
        {isInterpret && (
          <ChevronRight size={15} className="text-purple-300 group-hover:text-purple-500 transition-colors flex-shrink-0" />
        )}
      </div>
    </div>
  );
}


// ─── TOPIC ACCORDION ──────────────────────────────────────────────────────────
const getTestNumber = (name = '') => {
  const m = name.match(/test\s+(\d+)/i);
  return m ? parseInt(m[1], 10) : null;
};

const testShowsLog = name => { const n = getTestNumber(name); return n !== null; };
const testShowsFeedback = name => { const n = getTestNumber(name); return n !== null; };
function TopicAccordion({ topic, items, isOpen, onToggle, token, onOpenInterpretModal, onOpenAttemptModal, onOpenMindSparkQuiz }) {
  const TopicIcon = TOPIC_ICONS[normalizeSortKey(topic)] || BookOpen;
  const topicDone = items.filter(isResourceDone).length;
  const pct = items.length ? Math.round((topicDone / items.length) * 100) : 0;

  return (
    <div className="mb-3">
      <button
        onClick={onToggle}
        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border transition-all cursor-pointer
          ${isOpen
            ? 'border-[#8DC63F] bg-[#8DC63F]/5'
            : 'border-gray-200 bg-white hover:border-[#8DC63F]/50 hover:bg-[#8DC63F]/[0.02]'}`}
      >
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors
          ${isOpen ? 'bg-[#8DC63F] text-white' : 'bg-gray-100 text-gray-400'}`}>
          <TopicIcon size={15} />
        </div>
        <div className="flex-1 text-left">
          <p className={`text-sm font-semibold transition-colors ${isOpen ? 'text-[#8DC63F]' : 'text-gray-700'}`}>{topic}</p>
          <p className="text-[11px] text-gray-400 mt-0.5">{topicDone}/{items.length} completed</p>
        </div>
        <div className="w-20 bg-gray-100 rounded-full h-1.5 flex-shrink-0">
          <div className="h-1.5 rounded-full bg-[#8DC63F] transition-all duration-500" style={{ width: `${pct}%` }} />
        </div>
        {isOpen
          ? <ChevronDown size={16} className="text-[#8DC63F] flex-shrink-0" />
          : <ChevronRight size={16} className="text-gray-300 flex-shrink-0" />
        }
      </button>
      {isOpen && (
        <div className="mt-2 flex flex-col gap-2 pl-4 border-l-2 border-[#8DC63F]/20 ml-4">
          {items.map(r => (
            <ResourceRow key={r.id} r={r} token={token} onOpenInterpretModal={onOpenInterpretModal} onOpenAttemptModal={onOpenAttemptModal} onOpenMindSparkQuiz={onOpenMindSparkQuiz} />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── TYPE SECTION ─────────────────────────────────────────────────────────────

function TypeSection({ typeKey, accordions, directRows, flatList, openTopics, onToggleTopic, token, onOpenInterpretModal, onOpenAttemptModal, onOpenMindSparkQuiz }) {
  const meta = TYPE_META[typeKey] || TYPE_META.resource;
  const Icon = meta.icon;
  const total = accordions.reduce((s, g) => s + g.items.length, 0) + directRows.length;

  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-3">
        <Icon size={13} className={meta.color} />
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{meta.label}</span>
        <div className="flex-1 h-px bg-gray-100" />
        <span className="text-[10px] text-gray-400">{total}</span>
      </div>
      {flatList ? (
        <div className="flex flex-col gap-2">
          {directRows.map(r => (
            <ResourceRow key={r.id} r={r} token={token} onOpenInterpretModal={onOpenInterpretModal} onOpenAttemptModal={onOpenAttemptModal} onOpenMindSparkQuiz={onOpenMindSparkQuiz} />
          ))}
        </div>
      ) : (
        <>
          {directRows.length > 0 && (
            <div className="flex flex-col gap-2 mt-1 mb-3">
              {directRows.map(r => (
                <ResourceRow key={r.id} r={r} token={token} onOpenInterpretModal={onOpenInterpretModal} onOpenAttemptModal={onOpenAttemptModal} onOpenMindSparkQuiz={onOpenMindSparkQuiz} />
              ))}
            </div>
          )}
          {accordions.map(({ topic, items }) => (
            <TopicAccordion
              key={topic}
              topic={topic}
              items={items}
              isOpen={!!openTopics[`${typeKey}::${topic}`]}
              onToggle={() => onToggleTopic(`${typeKey}::${topic}`)}
              token={token}
              onOpenInterpretModal={onOpenInterpretModal}
              onOpenAttemptModal={onOpenAttemptModal}
              onOpenMindSparkQuiz={onOpenMindSparkQuiz}
            />
          ))}
        </>
      )}
    </div>
  );
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────

function MyLearning() {
  const [buttonOpen, setButtonOpen] = React.useState(true);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const [certs, setCerts] = React.useState([]);
  const [modules, setModules] = React.useState({});
  const [resources, setResources] = React.useState({});
  const [taggedCustomCourses, setTaggedCustomCourses] = React.useState([]);
  const [activeCert, setActiveCert] = React.useState('');
  const [activeModule, setActiveModule] = React.useState('');
  const [activeFilter, setActiveFilter] = React.useState('all');
  const [search, setSearch] = React.useState('');
  const [openTopics, setOpenTopics] = React.useState({});
  const [interpretModal, setInterpretModal] = React.useState(null);
  const [attemptModal, setAttemptModal] = React.useState(null);
  const [mindSparkQuizModal, setMindSparkQuizModal] = React.useState(null);
  const [ufcTestRecord, setUfcTestRecord] = React.useState(null);

  // ── Auth ─────────────────────────────────────────────────────────────────
  const token = localStorage.getItem('user_token');
  let decoded = null;
  try { decoded = token ? jwtDecode(token) : null; } catch (_) { }
  const traineeId = decoded?.id || decoded?.sub || decoded?.userId || localStorage.getItem('people_id');

  // ── Fetch batch cert + trainee data in parallel ───────────────────────────
  React.useEffect(() => {
    if (!traineeId || !token) return;

    setLoading(true);
    setError(null);

    (async () => {
      try {
        const [traineeJson, activityLastScores, customCourses] = await Promise.all([
          fetchTraineeData(traineeId, token),
          fetchActivityLastScores(token).catch(() => []),
          fetch(`${BASE_URL}/api/v1/course-mappings?module_name=Custom%20Course`, {
            headers: { Authorization: `Bearer ${token}` },
          }).then(res => res.ok ? res.json() : null).catch(() => null),
        ]);
        setTaggedCustomCourses((Array.isArray(customCourses?.data) ? customCourses.data : [])
          .filter(course => course.tagged_unit_name));
        const currentBatch = traineeJson?.currentBatches?.[0];
        const batchId = currentBatch?.batch_id || null;
        const batchCertificateIds = Array.isArray(currentBatch?.certification_data)
          ? currentBatch.certification_data.filter(Boolean)
          : [];

        const batchCert = batchId
          ? await fetchBatchCert(batchId, token).catch(() => null)
          : null;

        const t = transformApiData(traineeJson, batchCert, batchCertificateIds, activityLastScores);
        setCerts(t.certs);
        setModules(t.modules);
        setResources(t.resources);

        const ufcCert = t.certs.find(c => c.label === 'UFC');
        const ufcTestRes = ufcCert
          ? (t.modules[ufcCert.id] || [])
              .flatMap(m => t.resources[m.id] || [])
              .find(r => r.certificateId === ufcCert.id && (r.type === 'test' || normalizeSortKey(r.name).includes('certification test')))
          : null;
        if (ufcTestRes?.id) {
          fetch(`${BASE_URL}/api/v1/ufc-tests/${ufcTestRes.id}`, {
            headers: { Authorization: `Bearer ${token}` },
          })
            .then(res => (res.ok ? res.json() : null))
            .then(scoreData => setUfcTestRecord(scoreData || null))
            .catch(() => setUfcTestRecord(null));
        } else {
          setUfcTestRecord(null);
        }

        const first = t.certs[0];
        if (first) {
          setActiveCert(first.id);
          const mods = t.modules[first.id] || [];
          const unlocked = mods.find(m => !m.locked);
          setActiveModule(unlocked?.id || mods[0]?.id || '');
        } else {
          setActiveCert('');
          setActiveModule('');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [traineeId, token]);

  if (!decoded?.role) return <Navigate to="/" replace />;

  // ── Handlers ─────────────────────────────────────────────────────────────
  const toggleTopic = key => setOpenTopics(prev => ({ ...prev, [key]: !prev[key] }));

  const handleCertChange = certId => {
    setActiveCert(certId);
    const mods = modules[certId] || [];
    const unlocked = mods.find(m => !m.locked);
    setActiveModule(unlocked?.id || mods[0]?.id || '');
    setActiveFilter('all');
    setSearch('');
    setOpenTopics({});
  };

  const handleModuleChange = mod => {
    if (mod.locked) return;
    setActiveModule(mod.id);
    setActiveFilter('all');
    setSearch('');
    setOpenTopics({});
  };

  // ── Derived ───────────────────────────────────────────────────────────────
  const currentModules = modules[activeCert] || [];
  const activeModMeta = currentModules.find(m => m.id === activeModule);
  const activeCertMeta = certs.find(cert => cert.id === activeCert);
  const isUfcContext = activeCertMeta?.label === 'UFC' ||
    normalizeModuleSortLabel(activeModMeta?.label) === 'Principles of ultrasound';
  const visibleTypeFilters = isUfcContext ? UFC_TYPE_FILTERS : TYPE_FILTERS;
  const allRes = (resources[activeModule] || []).filter(resource =>
    resource.learningModuleId === activeModule && resource.certificateId === activeCert
  );
  const doneCount = activeModMeta?.done ?? 0;
  const totalCount = activeModMeta?.total ?? 0;
  const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;

  const filtered = allRes.filter(r => {
    const matchType = activeFilter === 'all' || r.type === activeFilter;
    const matchSearch = r.name.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  const activeUnit = normalizeModuleSortLabel(activeModMeta?.label);
  const isUfcTab = activeCertMeta?.label === 'UFC';
  const isCertificationTestSelected = isUfcTab && activeModule === UFC_CERTIFICATION_TEST_ID;
  const allUfcResources = isUfcTab
    ? currentModules.flatMap(m => (resources[m.id] || []).filter(r => r.certificateId === activeCert))
    : [];
  const ufcCertTestSteps = UFC_CERTIFICATION_TEST_TOPICS
    .filter(item => item.kind !== 'summary')
    .map(item => {
      const matchedRes = allUfcResources.find(r => {
        const nameKey = normalizeSortKey(r.name);
        const topicKey = normalizeSortKey(r.topic);
        return item.matchers.some(m => nameKey.includes(m) || topicKey.includes(m));
      }) || null;

      let score = 0;
      let hasScore = false;
      if (item.kind === 'challenge') {
        if (ufcTestRecord && ufcTestRecord[item.scoreField] !== undefined && ufcTestRecord[item.scoreField] !== null) {
          score = Number(ufcTestRecord[item.scoreField]);
          hasScore = true;
        } else if (matchedRes?.activityData) {
          if (matchedRes.activityData.total === item.maxMarks) {
            score = Number(matchedRes.activityData.correct || 0);
            hasScore = isResourceDone(matchedRes);
          } else if (matchedRes.activityData.scorePercentage !== null && matchedRes.activityData.scorePercentage !== undefined) {
            score = Math.round((Number(matchedRes.activityData.scorePercentage) / 100) * item.maxMarks);
            hasScore = isResourceDone(matchedRes);
          } else if (isResourceDone(matchedRes)) {
            score = item.maxMarks;
            hasScore = true;
          }
        } else if (matchedRes && isResourceDone(matchedRes)) {
          score = item.maxMarks;
          hasScore = true;
        }
      }

      const completed = item.kind === 'challenge'
        ? (ufcTestRecord != null && hasScore) || (matchedRes ? isResourceDone(matchedRes) : false)
        : ufcTestRecord != null || (matchedRes ? isResourceDone(matchedRes) : false);

      return {
        ...item,
        matchedRes,
        completed,
        score,
        progressPct: completed ? 100 : 0,
      };
    });
  const ufcCertChallengeEntries = ufcCertTestSteps.filter(item => item.kind === 'challenge');
  const ufcCertCompletedSteps = ufcCertTestSteps.filter(item => item.completed).length;
  const ufcCertTotalSteps = ufcCertTestSteps.length;
  const ufcCertStepProgressPct = ufcCertTotalSteps
    ? Math.round((ufcCertCompletedSteps / ufcCertTotalSteps) * 100)
    : 0;
  const ufcCertEarnedMarks = ufcCertChallengeEntries.reduce(
    (sum, item) => sum + (item.completed ? item.score : 0),
    0
  );
  const ufcCertMaxMarks = ufcCertChallengeEntries.reduce((sum, item) => sum + item.maxMarks, 0);
  const ufcCertOverallPct = ufcCertMaxMarks
    ? Math.round((ufcCertEarnedMarks / ufcCertMaxMarks) * 100)
    : 0;
  const ufcCertTestItems = [
    ...ufcCertTestSteps,
    {
      ...UFC_CERTIFICATION_TEST_TOPICS[UFC_CERTIFICATION_TEST_TOPICS.length - 1],
      completed: ufcCertCompletedSteps === ufcCertTotalSteps && ufcCertTotalSteps > 0,
      progressPct: ufcCertStepProgressPct,
      score: ufcCertEarnedMarks,
    },
  ];
  const visibleCertTestTopics = ufcCertTestItems.filter(item =>
    !search.trim() || item.title.toLowerCase().includes(search.trim().toLowerCase())
  );
  const visibleCustomCourses = taggedCustomCourses
    .filter(course => activeCertMeta?.label === course.tagged_certificate_name &&
      activeUnit === course.tagged_unit_name &&
      activeFilter === 'all' &&
      course.course_name?.toLowerCase().includes(search.toLowerCase()));

  const byType = filtered.reduce((acc, r) => {
    if (!acc[r.type]) acc[r.type] = [];
    acc[r.type].push(r);
    return acc;
  }, {});

  const sections = SECTION_ORDER
    .filter(k => byType[k]?.length > 0)
    .map(typeKey => {
      const isFlat = typeKey === 'interpret' || typeKey === 'challenge';
      if (isFlat) return { typeKey, flatList: true, accordions: [], directRows: byType[typeKey] || [] };
      const { accordions, directRows } = buildTopicGroups(byType[typeKey] || [], activeModMeta?.label || '');
      return { typeKey, flatList: false, accordions, directRows };
    });

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">

      {interpretModal && (
        <ImageInterpretModal
          r={interpretModal}
          token={token}
          onClose={() => setInterpretModal(null)}
        />
      )}

      {attemptModal && (
        <AttemptHistoryModal
          r={attemptModal.resource}
          showFeedback={attemptModal.showFeedback}
          showSubmission={attemptModal.showSubmission}
          token={token}
          onClose={() => setAttemptModal(null)}
        />
      )}

      {mindSparkQuizModal && (
        <MindSparkQuizModal
          r={mindSparkQuizModal}
          token={token}
          onClose={() => setMindSparkQuizModal(null)}
        />
      )}

      <div className="fixed top-0 left-0 w-full z-10 h-12 shadow bg-white">
        <NavBar />
      </div>

      <div className="flex flex-grow pt-12">
        <SideBar handleButtonOpen={() => setButtonOpen(p => !p)} buttonOpen={buttonOpen} />

        <div className={`${buttonOpen ? 'ms-[221px]' : 'ms-[55.5px]'} flex-grow`}>

          {/* Breadcrumb */}
          <div className="text-gray-500 bg-white px-3 py-2 flex items-center gap-2 border-b text-sm">
            <LayoutDashboard size={15} /> Dashboard /
            <Notebook size={15} />
            <span className="text-gray-500 font-medium">My Learning</span>
          </div>

          <div className="p-5">

            {loading && (
              <div className="flex items-center justify-center py-24 text-gray-400">
                <Loader2 size={32} className="animate-spin mr-3" />
                <span className="text-sm">Loading your learning data…</span>
              </div>
            )}

            {error && !loading && (
              <div className="flex flex-col items-center justify-center py-24 text-red-400">
                <p className="text-sm font-medium">Failed to load data</p>
                <p className="text-xs mt-1 text-gray-400">{error}</p>
              </div>
            )}

            {!loading && !error && (
              <>
                {/* Cert tabs */}
                <div className="flex items-center gap-3 mb-5">
                  {certs.map(cert => (
                    <button
                      key={cert.id}
                      onClick={() => handleCertChange(cert.id)}
                      className={`px-5 py-1.5 rounded-2xl border text-sm font-medium cursor-pointer transition-colors
                        ${activeCert === cert.id
                          ? 'bg-[#8DC63F] text-white border-[#8DC63F]'
                          : 'border-[#8DC63F] text-[#8DC63F] hover:bg-[#8DC63F] hover:text-white'}`}
                    >
                      {cert.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-5">

                  {/* Module list */}
                  <div className="col-span-1 border rounded-xl bg-white p-4">
                    <p className="text-sm font-semibold text-gray-700 mb-3">Modules</p>
                    <div className="flex flex-col gap-2">
                      {currentModules.map(mod => {
                        const isActive = activeModule === mod.id;
                        const modPct = mod.total ? Math.round((mod.done / mod.total) * 100) : 0;
                        return (
                          <button
                            key={mod.id}
                            onClick={() => handleModuleChange(mod)}
                            disabled={mod.locked}
                            className={`w-full text-left p-3 rounded-lg border transition-all
                              ${mod.locked
                                ? 'opacity-40 cursor-not-allowed bg-gray-50 border-gray-200'
                                : isActive
                                  ? 'border-[#8DC63F] bg-[#8DC63F]/5 cursor-pointer'
                                  : 'border-gray-200 hover:border-[#8DC63F] hover:bg-[#8DC63F]/5 cursor-pointer'}`}
                          >
                            <div className="flex justify-between items-center mb-1.5">
                              <span className={`text-sm font-medium ${isActive ? 'text-[#8DC63F]' : 'text-gray-700'}`}>
                                {mod.label}
                              </span>
                              {mod.locked
                                ? <Lock size={13} className="text-gray-400" />
                                : <span className={`text-xs ${isActive ? 'text-[#8DC63F] font-semibold' : 'text-gray-400'}`}>{mod.done}/{mod.total}</span>
                              }
                            </div>
                            {!mod.locked && (
                              <div className="w-full bg-gray-100 rounded-full h-1.5">
                                <div className="h-1.5 rounded-full bg-[#8DC63F] transition-all duration-500" style={{ width: `${modPct}%` }} />
                              </div>
                            )}
                            {mod.locked && <p className="text-[10px] text-gray-400 mt-0.5">Coming soon</p>}
                          </button>
                        );
                      })}
                      {isUfcTab && (
                        <button
                          type="button"
                          onClick={() => {
                            setActiveModule(UFC_CERTIFICATION_TEST_ID);
                            setActiveFilter('all');
                            setSearch('');
                            setOpenTopics({});
                          }}
                          className={`w-full text-left p-3 rounded-lg border transition-all
                            ${isCertificationTestSelected
                              ? 'border-[#8DC63F] bg-[#8DC63F]/5 cursor-pointer'
                              : 'border-gray-200 hover:border-[#8DC63F] hover:bg-[#8DC63F]/5 cursor-pointer'}`}
                        >
                          <div className="flex justify-between items-center">
                            <span className={`text-sm font-medium ${isCertificationTestSelected ? 'text-[#8DC63F]' : 'text-gray-700'}`}>
                              Certification Test
                            </span>
                            <ChevronRight
                              size={15}
                              className={isCertificationTestSelected ? 'text-[#8DC63F]' : 'text-gray-400'}
                            />
                          </div>
                        </button>
                      )}
                    </div>

                    {activeModMeta && !activeModMeta.locked && (
                      <div className="mt-4 pt-4 border-t">
                        <div className="flex justify-between items-center mb-1.5">
                          <span className="text-xs text-gray-500">{activeModMeta.label}</span>
                          <span className="text-xs font-semibold text-[#8DC63F]">{pct}%</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2">
                          <div className="h-2 rounded-full bg-[#8DC63F] transition-all duration-500" style={{ width: `${pct}%` }} />
                        </div>
                        <p className="text-[11px] text-gray-400 mt-1.5">{doneCount} of {totalCount} resources completed</p>
                      </div>
                    )}
                  </div>

                  {/* Resource list */}
                  <div className="col-span-2">
                    <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
                      <div className="flex items-center gap-2 flex-wrap">
                        {visibleTypeFilters.map(f => (
                          <button
                            key={f.id}
                            onClick={() => setActiveFilter(f.id)}
                            className={`px-3 py-1.5 rounded-2xl border text-xs font-medium cursor-pointer transition-colors
                              ${activeFilter === f.id
                                ? 'bg-[#8DC63F] text-white border-[#8DC63F]'
                                : 'border-[#8DC63F] text-[#8DC63F] hover:bg-[#8DC63F] hover:text-white'}`}
                          >
                            {f.label}
                          </button>
                        ))}
                      </div>
                      <div className="relative">
                        <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Search resources…"
                          value={search}
                          onChange={e => setSearch(e.target.value)}
                          className="pl-8 pr-3 py-1.5 text-xs border border-gray-200 rounded-lg outline-none focus:border-[#8DC63F] w-48 transition-colors"
                        />
                      </div>
                    </div>

                    {isCertificationTestSelected ? (
                      <div className="mb-6">
                        <div className="flex items-center gap-2 mb-3">
                          <ClipboardCheck size={13} className="text-[#8DC63F]" />
                          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                            Certification Test
                          </span>
                          <div className="flex-1 h-px bg-gray-100" />
                          <span className="text-[10px] text-gray-400">{visibleCertTestTopics.length}</span>
                        </div>
                        {visibleCertTestTopics.length === 0 ? (
                          <div className="flex flex-col items-center justify-center py-16 text-gray-400 border rounded-xl bg-white">
                            <BookOpen size={36} className="mb-3 text-gray-300" />
                            <p className="text-sm font-medium">No resources found</p>
                            <p className="text-xs mt-1">Try adjusting your filter or search</p>
                          </div>
                        ) : (
                          <div className="flex flex-col gap-3">
                            {visibleCertTestTopics.map(item => {
                              const topicKey = `cert-test::${item.id}`;
                              const isOpen = !!openTopics[topicKey];
                              const isSummary = item.kind === 'summary';
                              return (
                                <div key={item.id}>
                                  <button
                                    type="button"
                                    onClick={() => toggleTopic(topicKey)}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border transition-all cursor-pointer
                                      ${isOpen
                                        ? 'border-[#8DC63F] bg-[#8DC63F]/5'
                                        : 'border-gray-200 bg-white hover:border-[#8DC63F]/50 hover:bg-[#8DC63F]/[0.02]'}`}
                                  >
                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors
                                      ${isOpen || item.completed ? 'bg-[#8DC63F] text-white' : 'bg-gray-100 text-gray-400'}`}>
                                      <ClipboardCheck size={15} />
                                    </div>
                                    <div className="flex-1 text-left min-w-0">
                                      <p className={`text-sm font-semibold transition-colors ${isOpen ? 'text-[#8DC63F]' : 'text-gray-700'}`}>
                                        {item.title}
                                      </p>
                                      <p className="text-[11px] text-gray-400 mt-0.5">
                                        {isSummary
                                          ? `${ufcCertCompletedSteps}/${ufcCertTotalSteps} completed • Overall: ${ufcCertOverallPct}%`
                                          : item.kind === 'challenge'
                                            ? `${item.completed ? '1/1 completed' : 'Not completed'} • Score: ${item.completed ? item.score : 0}/${item.maxMarks}`
                                            : (item.completed ? '1/1 completed' : 'Not completed')}
                                      </p>
                                    </div>
                                    <div className="w-20 bg-gray-100 rounded-full h-1.5 flex-shrink-0">
                                      <div
                                        className="h-1.5 rounded-full bg-[#8DC63F] transition-all duration-500"
                                        style={{ width: `${item.progressPct}%` }}
                                      />
                                    </div>
                                    {item.completed ? (
                                      <div className="flex items-center gap-1 text-[#8DC63F] flex-shrink-0">
                                        <CheckCircle2 size={15} className="fill-[#8DC63F] text-white" />
                                        <span className="text-[11px] font-semibold">Completed</span>
                                      </div>
                                    ) : (
                                      <span className="text-[10px] font-medium text-amber-600 bg-amber-50 border border-amber-200 rounded-full px-2 py-0.5 flex-shrink-0">
                                        Not completed
                                      </span>
                                    )}
                                    {isOpen
                                      ? <ChevronDown size={16} className="text-[#8DC63F] flex-shrink-0" />
                                      : <ChevronRight size={16} className="text-gray-300 flex-shrink-0" />
                                    }
                                  </button>
                                  {isOpen && (
                                    <div className="mt-2 pl-4 border-l-2 border-[#8DC63F]/20 ml-4">
                                      {isSummary ? (
                                        <div className="p-4 rounded-xl border border-gray-200 bg-white space-y-3">
                                          <div className="flex items-center justify-between">
                                            <span className="text-xs font-semibold text-gray-700">Challenge Scores</span>
                                            <span className={`text-[11px] font-semibold ${item.completed ? 'text-[#8DC63F]' : 'text-amber-600'}`}>
                                              {item.completed ? 'Completed' : 'Not completed'}
                                            </span>
                                          </div>

                                          <div className="space-y-2">
                                            {ufcCertChallengeEntries.map(ch => (
                                              <div
                                                key={ch.id}
                                                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg border border-gray-100 bg-gray-50"
                                              >
                                                <div className="min-w-0">
                                                  <p className="text-xs font-medium text-gray-700 truncate">
                                                    {ch.shortTitle}
                                                  </p>
                                                  <p className="text-[11px] text-gray-400">
                                                    {ch.completed ? 'Completed' : 'Not completed'}
                                                  </p>
                                                </div>
                                                <span className="text-xs font-semibold text-gray-800 shrink-0">
                                                  {ch.completed ? ch.score : 0} / {ch.maxMarks} Marks
                                                </span>
                                              </div>
                                            ))}
                                          </div>

                                          <div className="pt-3 border-t border-gray-100">
                                            <div className="flex items-center justify-between mb-1.5">
                                              <span className="text-xs font-semibold text-gray-700">
                                                Overall Percentage ({ufcCertEarnedMarks} / {ufcCertMaxMarks} Marks)
                                              </span>
                                              <span className="text-sm font-bold text-[#8DC63F]">
                                                {ufcCertOverallPct}%
                                              </span>
                                            </div>
                                            <div className="w-full bg-gray-100 rounded-full h-2">
                                              <div
                                                className="h-2 rounded-full bg-[#8DC63F] transition-all duration-500"
                                                style={{ width: `${ufcCertOverallPct}%` }}
                                              />
                                            </div>
                                          </div>
                                        </div>
                                      ) : (
                                        <div className="px-4 py-3 rounded-xl border border-gray-200 bg-white flex items-center justify-between gap-3">
                                          <div>
                                            <p className="text-xs font-medium text-gray-700">{item.title}</p>
                                            <p className="text-[11px] text-gray-400 mt-0.5">
                                              Progress: {item.progressPct}%
                                              {item.kind === 'challenge'
                                                ? ` • Score: ${item.completed ? item.score : 0} / ${item.maxMarks} Marks`
                                                : ''}
                                            </p>
                                          </div>
                                          {item.completed ? (
                                            <span className="text-[11px] font-semibold text-[#8DC63F]">Completed</span>
                                          ) : (
                                            <span className="text-[10px] font-medium text-amber-600 bg-amber-50 border border-amber-200 rounded-full px-2 py-0.5">
                                              Not completed
                                            </span>
                                          )}
                                        </div>
                                      )}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    ) : (
                      <>
                        {visibleCustomCourses.length > 0 && (
                          <div className="mb-6">
                            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Custom Courses</h3>
                            <div className="flex flex-col gap-2">
                              {visibleCustomCourses.map(course => (
                                <div key={course.mapping_id} className="px-4 py-3 rounded-xl border border-[#8DC63F]/30 bg-white">
                                  <div className="text-sm font-semibold text-gray-700">{course.course_name}</div>
                                  <div className="text-xs text-gray-500 mt-1">{course.cluster_name || 'Cluster'}</div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {filtered.length === 0 && visibleCustomCourses.length === 0 && (
                          <div className="flex flex-col items-center justify-center py-16 text-gray-400 border rounded-xl bg-white">
                            <BookOpen size={36} className="mb-3 text-gray-300" />
                            <p className="text-sm font-medium">No resources found</p>
                            <p className="text-xs mt-1">Try adjusting your filter or search</p>
                          </div>
                        )}

                        {sections.map(({ typeKey, flatList, accordions, directRows }) => (
                          <TypeSection
                            key={typeKey}
                            typeKey={typeKey}
                            flatList={flatList}
                            accordions={accordions}
                            directRows={directRows}
                            openTopics={openTopics}
                            onToggleTopic={toggleTopic}
                            token={token}
                            onOpenInterpretModal={setInterpretModal}
                            onOpenAttemptModal={setAttemptModal}
                            onOpenMindSparkQuiz={setMindSparkQuizModal}
                          />
                        ))}
                      </>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
export default MyLearning;