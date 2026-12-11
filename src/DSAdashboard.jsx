import { useState } from "react";
import StudyCourse from "./StudyCourse";
import { dsaLessons } from "./dsaData";
import "./DSAdashboard.css";
function ProgrammingLanguageLogo({language}) {
  if(language==='cpp') return <svg viewBox="0 0 80 80" width="68" height="68" role="img" aria-label="C++ logo"><path fill="#659ad2" d="M40 2 73 21v38L40 78 7 59V21Z"/><path fill="#fff" d="M43 22a22 22 0 1 0 0 36v-10a12 12 0 1 1 0-16V22Z"/><path fill="#fff" d="M49 37h8v-7h5v7h7v5h-7v7h-5v-7h-8Z"/></svg>;
  if(language==='python') return <svg viewBox="0 0 80 80" width="68" height="68" role="img" aria-label="Python logo"><path fill="#3776ab" d="M39 6C18 6 15 14 15 25v10h27v5H9C2 40 2 57 10 62c6 4 12 5 18 5V56c0-8 5-13 14-13h13c7 0 11-5 11-12V25C66 12 59 6 39 6Z"/><circle cx="29" cy="19" r="3" fill="#fff"/><path fill="#ffd43b" d="M41 74c21 0 24-8 24-19V45H38v-5h33c7 0 7-17-1-22-3-2-6-3-10-4v11c0 8-5 13-14 13H33c-7 0-11 5-11 12v6c0 13 7 18 19 18Z"/><circle cx="51" cy="61" r="3" fill="#fff"/></svg>;
  return <svg viewBox="0 0 80 80" width="68" height="68" role="img" aria-label="Java logo"><path d="M38 10c13 11-14 15 1 27M47 7c8 12-8 18-6 24" fill="none" stroke="#f89820" strokeWidth="4" strokeLinecap="round"/><path d="M22 40h33v10c0 10-7 16-16 16s-17-6-17-16V40ZM55 43h5c11 0 7 15-5 15M17 70c15 7 33 7 47 0" fill="none" stroke="#5382a1" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round"/></svg>;
}
export default function DSADashboard({onBack}) {
 const [language,setLanguage]=useState(null);
 if(language) return <StudyCourse key={language} title={language==='cpp'?'DSA · C++':'DSA · Java'} lessons={dsaLessons} language={language} dsa onBack={()=>setLanguage(null)} backLabel="Back to Languages"/>;
 return <div className="programming-screen"><p className="learning-eyebrow">DATA STRUCTURES & ALGORITHMS</p><h1>Choose your language</h1><p className="programming-description">The same roadmap, the same exercises, and guided solutions in your chosen language.</p><div className="language-grid">{[{id:'cpp',title:'C++',desc:'Learn DSA using C++ and the Standard Template Library.'},{id:'java',title:'Java',desc:'Learn the same algorithms using Java and its Collections Framework.'}].map(l=><div className="language-card" key={l.id}><div className="language-icon"><ProgrammingLanguageLogo language={l.id}/></div><span className="subject-label">DSA LEARNING PATH</span><h2>{l.title}</h2><p>{l.desc}</p><button className="subject-button" onClick={()=>setLanguage(l.id)}>Start Learning →</button></div>)}</div><button className="back-button" onClick={onBack}>← Back to Subjects</button></div>;
}
