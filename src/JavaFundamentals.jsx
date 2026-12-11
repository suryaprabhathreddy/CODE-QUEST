import { StudyLesson } from "./StudyCourse";
import { javaExtraLessons } from "./courseData";
import { useEffect, useState } from "react";
import "./CODEQUEST_Visualizer_Theme.css";
import "./JavaFundamentals.css";

// Java Variables & Data Types lesson — integrated in this file

const types=[
 ['byte','100','byte small = 100;','8 bits','Small whole numbers'],['short','2000','short count = 2000;','16 bits','Whole numbers with a smaller range than int'],['int','20','int age = 20;','32 bits','Common whole numbers'],['long','9000000000','long population = 9000000000L;','64 bits','Large whole numbers'],['float','87.5','float percentage = 87.5f;','32 bits','Decimal numbers with about 6–7 significant digits'],['double','125000.50','double fees = 125000.50;','64 bits','Decimal numbers with about 15–16 significant digits'],['char','A',"char grade = 'A';",'16 bits','One UTF-16 code unit'],['boolean','true','boolean passed = true;','Storage size unspecified','True or false']
];
const wrapper=(...lines)=>['public class Main {','    public static void main(String[] args) {',...lines.map(x=>'        '+x),'    }','}'];
const programs=[
 {title:'Declare and Print Variables',goal:'Watch two variables receive values before they are printed.',code:wrapper('int age = 20;','String name = "Rahul";','','System.out.println("Name: " + name);','System.out.println("Age: " + age);'),steps:[{line:2,vars:{age:20},desc:'Create age and store 20.'},{line:3,vars:{age:20,name:'Rahul'},desc:'Create name and store Rahul.'},{line:5,out:'Name: Rahul\n',desc:'Print the name.'},{line:6,out:'Name: Rahul\nAge: 20\n',desc:'Print the age.'}]},
 {title:'Different Data Types',goal:'See six different typed values being stored and printed.',code:wrapper('int age = 20;','float percentage = 87.5f;','double fees = 125000.50;',"char grade = 'A';",'boolean passed = true;','String name = "Rahul";','','System.out.println(name);','System.out.println(age);','System.out.println(percentage);','System.out.println(fees);','System.out.println(grade);','System.out.println(passed);'),steps:(()=>{let vars={},out='';const data=[['age',20,'int'],['percentage',87.5,'float'],['fees',125000.5,'double'],['grade','A','char'],['passed',true,'boolean'],['name','Rahul','String']];const s=[];data.forEach(([k,v,t],i)=>{vars={...vars,[k]:v};s.push({line:i+2,vars,desc:`Store ${String(v)} in the ${t} variable ${k}.`});});[5,0,1,2,3,4].forEach((j,i)=>{const [k,v]=data[j];out+=String(v)+'\n';s.push({line:9+i,vars,out,desc:`Print ${k}. Previously printed output stays visible.`});});return s;})()},
 {title:"Change a Variable's Value",goal:'Observe reassignment without changing previous output.',code:wrapper('int score = 50;','System.out.println(score);','score = 80;','System.out.println(score);'),steps:[{line:2,vars:{score:50},desc:'Store 50 in score.'},{line:3,out:'50\n',desc:'Print 50.'},{line:4,vars:{score:80},desc:'Replace 50 with 80. The previously printed 50 does not change.'},{line:5,out:'50\n80\n',desc:'Print the updated score 80.'}]},
 {title:'Type Conversion',goal:'Compare automatic widening with explicit casting.',code:wrapper('int num = 10;','double result = num;','double price = 99.75;','int whole = (int) price;','System.out.println(result);','System.out.println(whole);'),steps:[{line:2,vars:{num:10},desc:'Store an integer.'},{line:3,vars:{result:'10.0'},equation:'int 10 → double 10.0',desc:'Widen int to double automatically.'},{line:4,vars:{price:99.75},desc:'Store the decimal price.'},{line:5,vars:{whole:99},equation:'99.75 → 99 (not 100)',desc:'Casting to int discards the fractional part; it does not round.'},{line:6,out:'10.0\n',desc:'Print the double.'},{line:7,out:'10.0\n99\n',desc:'Print the cast integer.'}]},
 {title:'Student Information',goal:'Build a student profile, then print each field.',code:wrapper('String name = "Rahul";','int age = 20;','float percentage = 87.5f;',"char grade = 'A';",'boolean passed = true;','','System.out.println("Name: " + name);','System.out.println("Age: " + age);','System.out.println("Percentage: " + percentage);','System.out.println("Grade: " + grade);','System.out.println("Passed: " + passed);'),steps:(()=>{let vars={},out='';const d=[['name','Rahul'],['age',20],['percentage',87.5],['grade','A'],['passed',true]];const s=[];d.forEach(([k,v],i)=>{vars={...vars,[k]:v};s.push({line:i+2,vars,desc:`Fill the ${k} field of the student profile.`});});d.forEach(([k,v],i)=>{out+=`${k[0].toUpperCase()+k.slice(1)}: ${v}\n`;s.push({line:i+8,vars,out,desc:`Print the ${k} field.`});});return s;})()}
];
const questions=[
 ['What is a variable?',['A named storage location used to hold a value','A type of loop','A Java package','An output command'],[0],'Variables have names and hold typed values.'],
 ['Which Java data type commonly stores whole numbers?',['float','int','boolean','String'],[1],'int is the standard choice for whole numbers.'],
 ['Which statement correctly declares a String?',["String name = 'Rahul';",'string name = "Rahul";','String name = "Rahul";','char name = "Rahul";'],[2],'String has an uppercase S and text uses double quotes.'],
 ['Select ALL types that can represent decimal numbers.',['int','float','double','boolean'],[1,2],'float and double represent floating-point numbers.'],
 ['How are char and String different?',['Both are primitives','Both must use single quotes','String holds only one character','char holds a UTF-16 code unit; String represents a sequence of characters'],[3],'char is primitive; String is a reference type.'],
 ['What is printed by int age = 20; age = 25; System.out.println(age);?',['25','20','45','Compilation error'],[0],'Reassignment replaces the previous value.'],
 ['Which boolean declaration is valid?',['boolean passed = "true";','boolean passed = true;','bool passed = true;','boolean passed = 1;'],[1],'Java boolean literals are true and false without quotes.'],
 ['Why write 87.5f?',['To create a double','To convert it to int','To mark the literal as float','To make it a String'],[2],'The f suffix marks a float literal.'],
 ['What is (int) 99.75?',['100','99.75','0','99'],[3],'Casting discards the fractional part.'],
 ['Select ALL correct statements.',['Java has eight primitive data types.','String is a reference type.','Variables can be reassigned unless declared final.','Every Java variable can store any data type.'],[0,1,2],'Java has eight primitives; String is a reference type; non-final variables can be reassigned.']
];
function CodeLines({code,line}){return <div className="jv-code"><div className="jv-code-head">Main.java <span>JAVA</span></div>{code.map((x,i)=><div key={i} className={`jv-code-line ${line===i?'jv-active':''}`}><span>{i+1}</span><code>{x||' '}</code></div>)}</div>}
function StepVisualizer({code,steps,large=false}){const [step,setStep]=useState(-1);const state=step<0?{}:steps.slice(0,step+1).reduce((a,s)=>({...a,...s,vars:{...(a.vars||{}),...(s.vars||{})}}),{});const active=steps[step];const keys=[...new Set(steps.flatMap(s=>Object.keys(s.vars||{})))];return <div className={`jv-viz ${large?'jv-viz-large':''}`}><div className="jv-viz-head"><strong>INTERACTIVE EXECUTION</strong><span>Step {step+1} / {steps.length}</span></div><div className="jv-meter"><span style={{width:`${100*(step+1)/steps.length}%`}}/></div><div className="jv-viz-grid"><CodeLines code={code} line={active?.line}/><div className="jv-stage"><div className="jv-explain"><small>WHAT'S HAPPENING NOW?</small><h3>{active?`Step ${step+1}`:'Ready to run'}</h3><p>{active?.desc||'Press Next Step to watch values enter and change in the boxes.'}</p></div><div className="jv-boxes">{keys.map(k=><div key={k} className={`jv-box ${Object.hasOwn(state.vars||{},k)?'jv-filled':''}`}><small>{k}</small><strong>{Object.hasOwn(state.vars||{},k)?String(state.vars[k]):'Not assigned'}</strong></div>)}</div>{state.equation&&<div className="jv-equation">{state.equation}</div>}<div className="jv-console"><small>● LIVE OUTPUT</small><pre>{state.out||'Waiting for output…'}</pre></div></div></div><div className="jv-controls"><button className="back-button" disabled={step<0} onClick={()=>setStep(s=>s-1)}>← Previous</button><button className="back-button" onClick={()=>setStep(-1)}>↻ Restart</button><button className="primary-button" disabled={step===steps.length-1} onClick={()=>setStep(s=>s+1)}>Next Step →</button></div><p className="jv-footnote">This is a deterministic learning simulation, not a Java compiler. Only executed print statements update the output.</p></div>}
function Mistake({title,wrong,right,why}){const [show,setShow]=useState(false);return <div className="jv-mistake"><h3>{title}</h3><small>FIND THE MISTAKE</small><pre>{wrong}</pre><button className="back-button" onClick={()=>setShow(x=>!x)}>{show?'Hide Fix':'Show Fix →'}</button>{show&&<div className="jv-fix"><small>✓ CORRECT CODE</small><pre>{right}</pre><p>{why}</p></div>}</div>}
function JavaVariablesQuiz({onBack,onComplete}){const [idx,setIdx]=useState(0),[answers,setAnswers]=useState({}),[done,setDone]=useState(false);const q=questions[idx],chosen=answers[idx]||[],multi=q[2].length>1;const correct=(i)=>{const a=answers[i]||[],b=questions[i][2];return a.length===b.length&&a.every(x=>b.includes(x))};const score=questions.filter((_,i)=>correct(i)).length;return <div className="jv-lesson"><button className="back-button" onClick={onBack}>← Back to Variables & Data Types</button><p className="lesson-number">JAVA · KNOWLEDGE CHECK</p><h1>Variables & Data Types Quiz</h1>{done&&<section className="lesson-card intro-section"><h2>Your score: {score} / 10</h2><p>Review your answers or retake the quiz.</p></section>}<section className="lesson-card intro-section"><span className="subject-label">QUESTION {idx+1} OF 10 {multi?'· SELECT ALL THAT APPLY':''}</span><h2>{q[0]}</h2><div className="java-quiz-options">{q[1].map((opt,i)=>{const sel=chosen.includes(i),status=done?(q[2].includes(i)?'correct':sel?'incorrect':''):sel?'selected':'';return <button key={i} disabled={done} className={`java-quiz-option ${status}`} onClick={()=>setAnswers(a=>({...a,[idx]:multi?(sel?chosen.filter(x=>x!==i):[...chosen,i]):[i]}))}><span>{multi?(sel?'☑':'☐'):`${String.fromCharCode(65+i)}.`}</span> {opt}</button>})}</div>{done&&<div className="java-quiz-feedback"><strong>{correct(idx)?'✓ Correct':'✗ Incorrect'}</strong><p>{q[3]}</p></div>}<div className="java-quiz-controls"><button className="back-button" disabled={idx===0} onClick={()=>setIdx(i=>i-1)}>← Previous</button>{done?<button className="primary-button" onClick={()=>{setIdx(0);setAnswers({});setDone(false)}}>Retake Quiz ↻</button>:idx===9?<button className="primary-button" onClick={()=>{setDone(true);onComplete()}}>Submit Quiz →</button>:<button className="primary-button" onClick={()=>setIdx(i=>i+1)}>Next Question →</button>}{done&&idx<9&&<button className="back-button" onClick={()=>setIdx(i=>i+1)}>Next Answer →</button>}</div></section></div>}
function JavaVariablesLesson({onStartQuiz}){const [part,setPart]=useState('age'),[type,setType]=useState(2),[char,setChar]=useState(0),[comparison,setComparison]=useState(0),[casting,setCasting]=useState(0);const bits=types[type];const word='Rahul';return <div className="jv-lesson"><p className="lesson-number">LESSON 03 · JAVA FUNDAMENTALS</p><h1>Variables & Data Types</h1><p className="lesson-intro">See values being stored, changed, converted, and printed—one step at a time.</p>
<section className="lesson-card intro-section"><span className="subject-label">01 · THE BASICS</span><h2>What Is a Variable?</h2><p><strong>Definition:</strong> A variable is a named storage location used to hold a value of a particular data type during program execution.</p><p><strong>In simple words:</strong> A variable is a named box where a program keeps information. For example, <code>age</code> stores <code>20</code>, and we can change that value later.</p><p><strong>Java syntax:</strong> <code>dataType variableName = value;</code></p><p>Click each part of <code>int age = 20;</code> to see what it means.</p><div className="jv-tokens">{[['int','Data type'],['age','Variable name'],['=','Assignment operator'],['20','Stored value']].map(([v])=><button key={v} className={part===v?'selected':''} onClick={()=>setPart(v)}>{v}</button>)}</div><div className="jv-explain"><small>SELECTED CODE PART</small><h3>{part}</h3><p>{({'int':'The int type stores whole numbers.','age':'age is the name of this variable.','=':'The assignment operator stores a value in the variable.','20':'20 is the integer value stored in age.'})[part]}</p></div><div className="jv-boxes"><div className="jv-box jv-filled"><small>int · age</small><strong>20</strong></div></div><p className="jv-footnote">The box is a teaching illustration, not a literal Java memory diagram.</p></section>
<section className="lesson-card intro-section"><span className="subject-label">02 · STEP BY STEP</span><h2>Declaration, Assignment & Reassignment</h2><p><strong>First, understand these three terms.</strong> They describe three different actions in a Java program. Read each example, then use the visualizer below to watch them happen.</p>
<div className="jv-mistakes">
  <div className="jv-mistake"><h3>1. Declaration — Create the variable</h3><p><strong>Formal definition:</strong> Declaration introduces a variable by specifying its data type and name.</p><p><strong>In simple words:</strong> Tell Java that you want a box called <code>age</code> which can store whole numbers.</p><pre className="jv-snippet">int age;</pre><p><strong>After this line:</strong> The local variable exists, but no value has been assigned to it yet. You cannot print its value now.</p></div>
  <div className="jv-mistake"><h3>2. Assignment — Store a value</h3><p><strong>Formal definition:</strong> Assignment stores a value in an existing variable using the <code>=</code> operator.</p><p><strong>In simple words:</strong> Put the number <code>20</code> into the <code>age</code> box.</p><pre className="jv-snippet">age = 20;</pre><p><strong>After this line:</strong> The variable <code>age</code> contains <code>20</code>, so Java can now read and print it.</p></div>
  <div className="jv-mistake"><h3>3. Reassignment — Change the stored value</h3><p><strong>Formal definition:</strong> Reassignment assigns a new value to a variable that already has a value.</p><p><strong>In simple words:</strong> Replace the old <code>20</code> in the <code>age</code> box with <code>25</code>.</p><pre className="jv-snippet">age = 25;</pre><p><strong>After this line:</strong> <code>age</code> now contains <code>25</code>, not <code>20</code>.</p></div>
</div>
<p><strong>Important:</strong> You can also declare and initialize a variable in one statement: <code>int age = 20;</code>. Local variables must be assigned before their values are read.</p>
<h3>Watch the three actions happen</h3><p>Click <strong>Next Step</strong> to see the empty box appear, receive <code>20</code>, and then change to <code>25</code>. Use <strong>Previous</strong> to compare the states.</p><StepVisualizer large code={wrapper('int age;','age = 20;','age = 25;')} steps={[{line:2,desc:'Declare the local variable age. It has no assigned value yet.'},{line:3,vars:{age:20},desc:'Assign 20 to age.'},{line:4,vars:{age:25},desc:'Replace the old value 20 with 25.'}]}/></section>
<section className="lesson-card intro-section"><span className="subject-label">03 · CATEGORIES</span><h2>What Are Data Types?</h2><p><strong>Definition:</strong> A data type specifies the kind of value a variable can hold and the operations applicable to it.</p><p>Java has eight primitive types. String is a reference type used for text. Click a type below to explore it.</p><div className="jv-types">{types.map((t,i)=><button key={t[0]} className={i===type?'selected':''} onClick={()=>setType(i)}><small>{t[0]}</small><strong>{t[1]}</strong></button>)}</div></section>
<section className="lesson-card intro-section"><span className="subject-label">04 · INTERACTIVE EXPLORER</span><h2>Java Primitive Data Types</h2><div className="jv-type-detail"><div><h3>{bits[0]}</h3><p>{bits[4]}</p><small>{bits[3]}</small><pre>{bits[2]}</pre></div><div className="jv-box jv-filled"><small>{bits[0]} value</small><strong>{bits[1]}</strong></div></div><p className="jv-footnote">boolean has no guaranteed Java storage size. char represents a UTF-16 code unit, which may be part of a supplementary Unicode character.</p></section>
<section className="lesson-card intro-section"><span className="subject-label">05 · TEXT</span><h2>String — Storing Text</h2><p>A String represents a sequence of characters. Unlike primitive char, String is a reference type. Strings are immutable.</p><pre className="jv-snippet">String name = "Rahul";</pre><div className="jv-chars">{[...word].map((c,i)=><button key={i} className={char===i?'selected':''} onClick={()=>setChar(i)}><small>{i}</small><strong>{c}</strong></button>)}</div><p>Selected index <strong>{char}</strong> contains <code>'{word[char]}'</code>. Strings use double quotes; char literals use single quotes.</p></section>
<section className="lesson-card intro-section"><span className="subject-label">06 · COMPARE</span><h2>Important Data Type Comparisons</h2><div className="jv-tabs">{['int vs long','float vs double','char vs String'].map((t,i)=><button key={t} className={comparison===i?'selected':''} onClick={()=>setComparison(i)}>{t}</button>)}</div>{comparison===0?<div className="jv-type-detail"><div className="jv-box jv-filled"><small>int</small><strong>20</strong></div><div className="jv-box jv-filled"><small>long</small><strong>9000000000L</strong></div><p>Both store whole numbers. long supports a larger range; large long literals use L.</p></div>:comparison===1?<div className="jv-type-detail"><div className="jv-box jv-filled"><small>float</small><strong>87.5f</strong></div><div className="jv-box jv-filled"><small>double</small><strong>125000.50</strong></div><p>double generally has more precision. Use f to write a float literal.</p></div>:<div className="jv-type-detail"><div className="jv-box jv-filled"><small>char</small><strong>'A'</strong></div><div className="jv-box jv-filled"><small>String</small><strong>"Rahul"</strong></div><p>char stores one UTF-16 code unit; String represents text.</p></div>}</section>
<section className="lesson-card intro-section"><span className="subject-label">07 · CONVERSION</span><h2>Type Conversion & Casting</h2><div className="jv-tabs"><button className={!casting?'selected':''} onClick={()=>setCasting(0)}>Widening</button><button className={casting?'selected':''} onClick={()=>setCasting(1)}>Explicit Casting</button></div>{!casting?<><pre className="jv-snippet">{'int num = 10;\ndouble result = num;'}</pre><div className="jv-convert"><div className="jv-box jv-filled"><small>int</small><strong>10</strong></div><b>→</b><div className="jv-box jv-filled"><small>double</small><strong>10.0</strong></div></div><p>Java automatically allows this widening conversion.</p></>:<><pre className="jv-snippet">{'double price = 99.75;\nint whole = (int) price;'}</pre><div className="jv-convert"><div className="jv-box jv-filled"><small>double</small><strong>99.75</strong></div><b>→</b><div className="jv-box jv-filled"><small>int</small><strong>99</strong></div></div><p>Casting discards the fractional part; it does not round to 100.</p></>}</section>
<section className="lesson-card intro-section"><span className="subject-label">08 · PRACTICE VISUALIZERS</span><h2>Five Complete Java Programs</h2><p>Each program shows its complete Java code. Step through the variable boxes and watch the console output build only when printing occurs.</p>{programs.map((p,i)=><div className="jv-program" key={i}><span className="subject-label">PROGRAM {i+1} OF 5</span><h3>{p.title}</h3><p>{p.goal}</p><StepVisualizer code={p.code} steps={p.steps} large={i===2||i===3}/><details><summary>Expected final output</summary><pre>{p.steps.at(-1).out}</pre></details></div>)}</section>
<section className="lesson-card intro-section"><span className="subject-label">09 · FIX THE BUG</span><h2>Common Beginner Mistakes</h2><div className="jv-mistakes"><Mistake title="Uninitialized local variable" wrong={'int age;\nSystem.out.println(age);'} right={'int age = 20;\nSystem.out.println(age);'} why="Local variables must be assigned before being read."/><Mistake title="Missing String quotes" wrong="String name = Rahul;" right={'String name = "Rahul";'} why="String literals need double quotation marks."/><Mistake title="Incorrect boolean literal" wrong={'boolean passed = "true";'} right="boolean passed = true;" why="boolean literals true and false do not use quotation marks."/><Mistake title="Decimal assigned to int" wrong="int num = 10.5;" right="double num = 10.5;" why="Use double for decimal values; int stores whole numbers."/></div></section>
<section className="lesson-card intro-section"><span className="subject-label">10 · KNOWLEDGE CHECK</span><h2>Ready for the Quiz?</h2><p>Ten questions, including two select-all-that-apply questions.</p><button className="primary-button" onClick={onStartQuiz}>Start Quiz →</button></section></div>}



// Java Operators — kept inside JavaFundamentals.jsx, alongside every other Java lesson.
const joWrap = (...lines) => ['public class Main {','    public static void main(String[] args) {',...lines.map(s=>'        '+s),'    }','}'];
const joPrograms = [
 {title:'Arithmetic Operators',objective:'Watch five integer calculations execute.',code:joWrap('int a = 10;','int b = 3;','System.out.println("Addition: " + (a + b));','System.out.println("Subtraction: " + (a - b));','System.out.println("Multiplication: " + (a * b));','System.out.println("Division: " + (a / b));','System.out.println("Remainder: " + (a % b));'),steps:[{line:3,vars:{a:10,b:3},why:'Store the two integer operands.'},...['Addition: 13','Subtraction: 7','Multiplication: 30','Division: 3','Remainder: 1'].map((out,i)=>({line:i+5,calc:['10 + 3 = 13','10 - 3 = 7','10 × 3 = 30','10 / 3 = 3 (integer division)','10 % 3 = 1 (remainder)'][i],out:out+'\n',why:['Add both values.','Subtract b from a.','Multiply both values.','Integer division drops the fractional part.','The remainder after 10 ÷ 3 is 1.'][i]}))]},
 {title:'Relational Operators',objective:'Compare two values and print true or false.',code:joWrap('int a = 10;','int b = 5;',...['>','<','==','!=','>=','<='].map(op=>`System.out.println(a ${op} b);`)),steps:[{line:3,vars:{a:10,b:5},why:'Store a and b.'},...['>','<','==','!=','>=','<='].map((op,i)=>({line:5+i,calc:`10 ${op} 5 → ${[true,false,false,true,true,false][i]}`,out:String([true,false,false,true,true,false][i])+'\n',why:'Compare 10 and 5 using '+op+'.'}))]},
 {title:'Logical Operators',objective:'Evaluate AND, OR, and NOT.',code:joWrap('boolean a = true;','boolean b = false;','System.out.println(a && b);','System.out.println(a || b);','System.out.println(!a);'),steps:[{line:3,vars:{a:true,b:false},why:'Store the two boolean conditions.'},{line:5,calc:'true && false → false',out:'false\n',why:'AND needs both conditions true.'},{line:6,calc:'true || false → true',out:'true\n',why:'OR needs at least one condition true.'},{line:7,calc:'!true → false',out:'false\n',why:'NOT reverses a boolean.'}]},
 {title:'Assignment Operators',objective:'See a variable change after each compound assignment.',code:joWrap('int score = 10;','score += 5;','score -= 3;','score *= 2;','score /= 4;','score %= 3;','System.out.println(score);'),steps:[{line:2,vars:{score:10},why:'Initialize score with 10.'},{line:3,vars:{score:15},calc:'10 + 5 = 15',why:'score += 5 adds and stores the result.'},{line:4,vars:{score:12},calc:'15 - 3 = 12',why:'Subtract 3 from the current value.'},{line:5,vars:{score:24},calc:'12 × 2 = 24',why:'Multiply the current value by 2.'},{line:6,vars:{score:6},calc:'24 / 4 = 6',why:'Divide the current value by 4.'},{line:7,vars:{score:0},calc:'6 % 3 = 0',why:'Store the remainder.'},{line:8,out:'0\n',why:'Print the final score.'}]},
 {title:'Prefix and Postfix',objective:'Watch when the old or new value is assigned.',code:joWrap('int a = 5;','int b = a++;','System.out.println(a);','System.out.println(b);','int c = 5;','int d = ++c;','System.out.println(c);','System.out.println(d);'),steps:[{line:2,vars:{a:5},why:'Start a at 5.'},{line:3,vars:{a:6,b:5},calc:'b = old a (5), then a becomes 6',why:'Postfix uses the old value before incrementing.'},{line:4,out:'6\n',why:'Print the updated a.'},{line:5,out:'5\n',why:'Print b, which kept the old value.'},{line:6,vars:{c:5},why:'Start another counter at 5.'},{line:7,vars:{c:6,d:6},calc:'increment c to 6, then d = 6',why:'Prefix increments before assigning.'},{line:8,out:'6\n',why:'Print c.'},{line:9,out:'6\n',why:'Print d.'}]},
 {title:'Bitwise Operators',objective:'Observe AND, OR, XOR, and shifts.',code:joWrap('int a = 5;','int b = 3;','System.out.println(a & b);','System.out.println(a | b);','System.out.println(a ^ b);','System.out.println(a << 1);','System.out.println(a >> 1);'),steps:[{line:3,vars:{a:5,b:3},why:'5 is 0101 and 3 is 0011 in four-bit display.'},{line:9,calc:'0101 & 0011 = 0001 → 1',out:'1\n',why:'AND keeps bits that are 1 in both numbers.'},{line:9,calc:'0101 | 0011 = 0111 → 7',out:'7\n',why:'OR keeps bits that are 1 in either number.'},{line:9,calc:'0101 ^ 0011 = 0110 → 6',out:'6\n',why:'XOR keeps bits that differ.'},{line:9,calc:'0101 << 1 → 1010 = 10',out:'10\n',why:'Left shift moves bits one position left.'},{line:9,calc:'0101 >> 1 → 0010 = 2',out:'2\n',why:'Signed right shift moves bits right.'}]}];
const joQuizData=[
 ['What is an operator?',['A symbol that performs an operation','A Java file name','A variable type','A comment'],[0],'Operators act on one or more operands.'],
 ['What is 10 / 3 when both operands are int?',['3.33','3','4','1'],[1],'Integer division truncates the fractional part.'],
 ['Which operator tests equality?',['=','!=','==','+='],[2],'== compares values; = assigns a value.'],
 ['What does true && false evaluate to?',['true','1','null','false'],[3],'AND is true only when both conditions are true.'],
 ['Which statement adds 5 to score?',['score += 5;','score == 5;','score =+ 5;','score && 5;'],[0],'+= adds the right operand to the current value and assigns it.'],
 ['After int a=5; int b=a++; what is b?',['6','5','4','0'],[1],'Postfix returns the original value before increasing a.'],
 ['Which bitwise operators are valid in Java?',['&&','&','|','^'],[1,2,3],'&, |, and ^ are bitwise operators on integers; && is logical AND.'],
 ['What is 5 & 3?',['7','6','1','3'],[2],'0101 & 0011 = 0001, or 1.'],
 ['What is the result of 10 + 5 * 2?',['30','25','15','20'],[3],'Multiplication happens before addition.'],
 ['Which statements are true?',['% returns the remainder','!= tests inequality','++ increases a numeric variable by 1','= tests equality'],[0,1,2],'% gives the remainder, != compares for inequality, and ++ increments.']
];
function JavaOperatorsQuiz({onBack,onComplete}) {const [index,setIndex]=useState(0),[answers,setAnswers]=useState({}),[done,setDone]=useState(false);const q=joQuizData[index],chosen=answers[index]||[],multi=q[2].length>1;const isRight=i=>{const a=answers[i]||[],b=joQuizData[i][2];return a.length===b.length&&a.every(v=>b.includes(v));};const score=joQuizData.filter((_,i)=>isRight(i)).length;return <div className="jo-lesson"><button className="back-button" onClick={onBack}>← Back to Operators</button><p className="lesson-number">JAVA · KNOWLEDGE CHECK</p><h1>Operators Quiz</h1>{done&&<section className="lesson-card intro-section"><h2>Score: {score} / 10</h2><p>Review your answers, then retake the quiz if you wish.</p></section>}<section className="lesson-card intro-section"><span className="subject-label">QUESTION {index+1} / 10 {multi?'· SELECT ALL THAT APPLY':''}</span><h2>{q[0]}</h2><div className="java-quiz-options">{q[1].map((option,i)=>{const selected=chosen.includes(i);return <button key={i} disabled={done} className={`java-quiz-option ${done?(q[2].includes(i)?'correct':selected?'incorrect':''):selected?'selected':''}`} onClick={()=>setAnswers(a=>({...a,[index]:multi?(selected?chosen.filter(v=>v!==i):[...chosen,i]):[i]}))}>{multi?(selected?'☑ ':'☐ '):String.fromCharCode(65+i)+'. '}{option}</button>})}</div>{done&&<div className="java-quiz-feedback"><strong>{isRight(index)?'✓ Correct':'✗ Incorrect'}</strong><p>{q[3]}</p></div>}<div className="java-quiz-controls"><button className="back-button" disabled={index===0} onClick={()=>setIndex(v=>v-1)}>← Previous</button>{done?<button className="primary-button" onClick={()=>{setIndex(0);setAnswers({});setDone(false)}}>Retake Quiz ↻</button>:index===9?<button className="primary-button" onClick={()=>{setDone(true);onComplete()}}>Submit Quiz →</button>:<button className="primary-button" onClick={()=>setIndex(v=>v+1)}>Next Question →</button>}{done&&index<9&&<button className="back-button" onClick={()=>setIndex(v=>v+1)}>Next Answer →</button>}</div></section></div>}
function JOBox({label,value,active=false}){return <div className={`jo-box ${active?'jo-active':''}`}><small>{label}</small><strong>{String(value)}</strong></div>}
function JOControls({step,max,setStep}){return <div className="jo-controls"><button className="back-button" disabled={step===0} onClick={()=>setStep(v=>v-1)}>← Previous</button><button className="back-button" onClick={()=>setStep(0)}>↻ Restart</button><button className="primary-button" disabled={step===max} onClick={()=>setStep(v=>v+1)}>Next Step →</button></div>}
function JOProgram({item}){const [step,setStep]=useState(0);const state=item.steps.slice(0,step).reduce((a,s)=>({...a,vars:{...a.vars,...s.vars},output:a.output+(s.out||'')}),{vars:{},output:''});const current=item.steps[step-1];const names=[...new Set(item.steps.flatMap(s=>Object.keys(s.vars||{})))];return <div className="jo-program"><h3>{item.title}</h3><p>{item.objective}</p><div className="jo-simulator"><div className="jo-sim-header"><strong>INTERACTIVE EXECUTION</strong><span>Step {step} / {item.steps.length}</span></div><div className="jo-progress"><span style={{width:`${100*step/item.steps.length}%`}}/></div><div className="jo-sim-grid"><div className="jo-code"><div className="jo-code-header">Main.java <span>JAVA</span></div>{item.code.map((line,i)=><div key={i} className={`jo-code-line ${current?.line===i+1?'jo-code-active':''}`}><span>{i+1}</span><code>{line||' '}</code></div>)}</div><div className="jo-stage"><div className="jo-explain"><small>WHAT'S HAPPENING NOW?</small><h4>{current?`Step ${step}`:'Ready to run'}</h4><p>{current?.why||'Press Next Step to watch the program execute.'}</p></div><div className="jo-box-row">{names.map(k=><JOBox key={k} label={k} value={Object.prototype.hasOwnProperty.call(state.vars,k)?state.vars[k]:'Not assigned'} active={Object.prototype.hasOwnProperty.call(state.vars,k)}/>)}</div>{current?.calc&&<div className="jo-result" key={step}>{current.calc}</div>}<div className="jo-terminal"><small>● LIVE OUTPUT</small><pre>{state.output||'Waiting for output…'}</pre></div></div></div><JOControls step={step} max={item.steps.length} setStep={setStep}/></div></div>}
function JOExplorer({title,definition,children}){return <section className="lesson-card intro-section"><span className="subject-label">INTERACTIVE EXPLORER</span><h2>{title}</h2><p><strong>Formal definition:</strong> {definition}</p>{children}</section>}
function JOMistake({title,bad,good,why}){const [open,setOpen]=useState(false);return <div className="jo-mistake"><h3>{title}</h3><small>FIND THE MISTAKE</small><pre>{bad}</pre><button className="back-button" onClick={()=>setOpen(v=>!v)}>{open?'Hide Fix':'Show Fix →'}</button>{open&&<div className="jo-fix"><small>CORRECT CODE</small><pre>{good}</pre><p>{why}</p></div>}</div>}
function JavaOperatorsLesson({onStartQuiz}){
 const [a,setA]=useState('10'),[b,setB]=useState('5'),[arith,setArith]=useState('+'),[rel,setRel]=useState('>'),[logic,setLogic]=useState('&&'),[boolA,setBoolA]=useState(true),[boolB,setBoolB]=useState(false),[score,setScore]=useState(10),[counter,setCounter]=useState(5),[prefix,setPrefix]=useState('post'),[prefixStep,setPrefixStep]=useState(0),[bitOp,setBitOp]=useState('&'),[bitStep,setBitStep]=useState(4),[precedence,setPrecedence]=useState(0);
 const x=Number(a),y=Number(b),valid=a.trim()!==''&&b.trim()!==''&&Number.isInteger(x)&&Number.isInteger(y)&&Math.abs(x)<=1000000&&Math.abs(y)<=1000000;
 const arithmetic=valid?(arith==='+'?x+y:arith==='-'?x-y:arith==='*'?x*y:y===0?null:arith==='/'?Math.trunc(x/y):x%y):null;
 const relVal=valid?({'==':x===y,'!=':x!==y,'>':x>y,'<':x<y,'>=':x>=y,'<=':x<=y})[rel]:null;
 const logicVal=logic==='!'?!boolA:logic==='&&'?boolA&&boolB:boolA||boolB;
 const bitValue=bitOp==='&'?5&3:bitOp==='|'?5|3:bitOp==='^'?5^3:bitOp==='~'?~5:bitOp==='<<'?5<<1:5>>1;
 const binary=v=>(v>>>0).toString(2).padStart(32,'0');
 const assignmentOps=['+=','-=','*=','/=','%='];
 const applyAssignment=op=>setScore(old=>op==='+='?old+5:op==='-='?old-5:op==='*='?old*5:op==='/='?Math.trunc(old/5):old%5);
 return <div className="jo-lesson"><p className="lesson-number">LESSON 04 · JAVA FUNDAMENTALS</p><h1>Operators</h1><p className="lesson-intro">Watch calculations, comparisons, and variable updates happen in real time.</p>
 <section className="lesson-card intro-section"><span className="subject-label">01 · THE BASICS</span><h2>What Is an Operator?</h2><p><strong>Formal definition:</strong> An operator is a symbol that performs an operation on one or more operands.</p><p><strong>In simple words:</strong> Operators tell Java what action to perform on values. In <code>int sum = a + b;</code>, <code>a</code> and <code>b</code> are operands and <code>+</code> adds them.</p><div className="jo-box-row"><JOBox label="a" value="10"/><JOBox label="OPERATOR" value="+" active/><JOBox label="b" value="5"/><JOBox label="sum" value="15" active/></div></section>
 <JOExplorer title="Arithmetic Operators" definition="Arithmetic operators perform mathematical calculations on numeric operands."><p>Choose an operator and change the two integer values.</p><div className="jo-inputs"><label>Value a<input value={a} onChange={e=>setA(e.target.value)} inputMode="numeric"/></label><label>Value b<input value={b} onChange={e=>setB(e.target.value)} inputMode="numeric"/></label></div><div className="jo-choice">{['+','-','*','/','%'].map(op=><button key={op} className={arith===op?'selected':''} onClick={()=>setArith(op)}>{op}</button>)}</div><div className="jo-box-row"><JOBox label="a" value={a||'—'}/><JOBox label="operator" value={arith} active/><JOBox label="b" value={b||'—'}/><JOBox label="result" value={arithmetic===null?'—':arithmetic} active/></div><p className="jo-note">{!valid?'Enter two whole numbers between -1,000,000 and 1,000,000.':arithmetic===null?'Cannot divide or take remainder by zero.':arith==='/'?'Java integer division discards the fractional part.':arith==='%'?`${x} ÷ ${y} leaves a remainder of ${arithmetic}.`:`${x} ${arith} ${y} = ${arithmetic}`}</p></JOExplorer>
 <JOExplorer title="Relational Operators" definition="Relational operators compare values and produce a boolean result."><p>Try equality, inequality, and ordering comparisons using the same editable values above.</p><div className="jo-choice">{['==','!=','>','<','>=','<='].map(op=><button key={op} className={rel===op?'selected':''} onClick={()=>setRel(op)}>{op}</button>)}</div><div className="jo-box-row"><JOBox label="a" value={a||'—'}/><JOBox label="comparison" value={rel} active/><JOBox label="b" value={b||'—'}/><JOBox label="boolean result" value={relVal===null?'—':String(relVal)} active/></div><p className="jo-note">{valid?`${x} ${rel} ${y} evaluates to ${String(relVal)}.`:'Enter valid integers in the Arithmetic section.'}</p></JOExplorer>
 <JOExplorer title="Logical Operators" definition="Logical operators combine or modify boolean expressions."><p>Click each condition to toggle true or false, then select AND, OR, or NOT.</p><div className="jo-choice"><button className={boolA?'selected':''} onClick={()=>setBoolA(v=>!v)}>Condition A: {String(boolA)}</button><button className={boolB?'selected':''} onClick={()=>setBoolB(v=>!v)}>Condition B: {String(boolB)}</button></div><div className="jo-choice">{['&&','||','!'].map(op=><button key={op} className={logic===op?'selected':''} onClick={()=>setLogic(op)}>{op}</button>)}</div><div className="jo-box-row"><JOBox label="expression" value={logic==='!'?`!${boolA}`:`${boolA} ${logic} ${boolB}`}/><JOBox label="result" value={String(logicVal)} active/></div><p className="jo-note">{logic==='&&'?'AND is true only if both conditions are true.':logic==='||'?'OR is true if at least one condition is true.':'NOT reverses the first condition.'} Java short-circuits <code>&&</code> when the first operand is false, and <code>||</code> when it is true.</p><table className="jo-truth"><thead><tr><th>A</th><th>B</th><th>A &amp;&amp; B</th><th>A || B</th></tr></thead><tbody>{[true,false].flatMap(v=>[true,false].map(w=><tr key={`${v}-${w}`} className={v===boolA&&w===boolB?'active':''}><td>{String(v)}</td><td>{String(w)}</td><td>{String(v&&w)}</td><td>{String(v||w)}</td></tr>))}</tbody></table><p>NOT: <code>!true → false</code>, <code>!false → true</code>.</p></JOExplorer>
 <JOExplorer title="Assignment Operators" definition="Assignment operators store or update a variable's value."><p>Start with <code>score = 10</code>. Each click updates the current value.</p><div className="jo-box-row"><JOBox label="score" value={score} active/></div><div className="jo-choice">{assignmentOps.map(op=><button key={op} onClick={()=>applyAssignment(op)}>score {op} 5</button>)}<button onClick={()=>setScore(10)}>↻ Reset</button></div><p className="jo-note"><code>score += 5</code> means add 5 to the current score and store the result. The other compound assignments work similarly.</p></JOExplorer>
 <JOExplorer title="Increment & Decrement Operators" definition="Increment and decrement operators increase or decrease a numeric variable by one."><div className="jo-box-row"><JOBox label="counter" value={counter} active/></div><div className="jo-choice"><button onClick={()=>setCounter(v=>v+1)}>counter++</button><button onClick={()=>setCounter(v=>v-1)}>counter--</button><button onClick={()=>setCounter(5)}>↻ Reset</button></div><h3>Prefix vs Postfix</h3><p>Watch the order of operations, not just the final values.</p><div className="jo-choice"><button className={prefix==='post'?'selected':''} onClick={()=>{setPrefix('post');setPrefixStep(0)}}>b = a++</button><button className={prefix==='pre'?'selected':''} onClick={()=>{setPrefix('pre');setPrefixStep(0)}}>b = ++a</button></div><div className="jo-box-row"><JOBox label="a" value={prefixStep===0?5:prefix==='post'?(prefixStep===1?5:6):6} active/><JOBox label="b" value={prefixStep<2?'Not assigned':prefix==='post'?5:6} active={prefixStep===2}/></div><p className="jo-note">{prefixStep===0?'Start with a = 5; b has not been assigned.':prefix==='post'?(prefixStep===1?'Read the old value 5 for b.':'Assign b = 5, then increment a to 6.'):(prefixStep===1?'Increment a from 5 to 6 first.':'Assign the new value 6 to b. Both are 6.')}</p><JOControls step={prefixStep} max={2} setStep={setPrefixStep}/></JOExplorer>
 <JOExplorer title="Bitwise Operators" definition="Bitwise operators work on the binary representations of integer values."><p>For these examples, a = 5 (<code>0101</code>) and b = 3 (<code>0011</code>).</p><div className="jo-choice">{['&','|','^','~','<<','>>'].map(op=><button key={op} className={bitOp===op?'selected':''} onClick={()=>{setBitOp(op);setBitStep(4)}}>{op}</button>)}</div><div className="jo-bits"><div><small>a = 5</small><code>{binary(5).slice(-4).split('').map((v,i)=><span key={i} className={i===bitStep?'active':''}>{v}</span>)}</code></div>{!['~','<<','>>'].includes(bitOp)&&<div><small>b = 3</small><code>{binary(3).slice(-4).split('').map((v,i)=><span key={i} className={i===bitStep?'active':''}>{v}</span>)}</code></div>}<div><small>result = {bitValue}</small><code>{binary(bitValue).slice(-4).split('').map((v,i)=><span key={i} className={i===bitStep?'active':''}>{v}</span>)}</code></div></div><div className="jo-controls"><button className="back-button" disabled={bitStep===0} onClick={()=>setBitStep(v=>v-1)}>← Previous Bit</button><button className="back-button" onClick={()=>setBitStep(4)}>↻ Reset</button><button className="primary-button" disabled={bitStep===4} onClick={()=>setBitStep(v=>v+1)}>Next Bit →</button></div><p className="jo-note">{bitOp==='~'?'~5 is -6 for Java int. The four bits shown are only the low four bits of a 32-bit signed result.':bitOp==='<<'?'Left shift moves bits left; 5 << 1 is 10.':bitOp==='>>'?'Signed right shift moves bits right; 5 >> 1 is 2.':`Each bit position is evaluated separately. Result: ${bitValue}.`} Java also supports unsigned right shift <code>&gt;&gt;&gt;</code>.</p></JOExplorer>
 <JOExplorer title="Operator Precedence" definition="Precedence rules determine how operators are grouped in an expression."><div className="jo-choice"><button className={precedence===0?'selected':''} onClick={()=>setPrecedence(0)}>10 + 5 * 2</button><button className={precedence===1?'selected':''} onClick={()=>setPrecedence(1)}>(10 + 5) * 2</button></div><div className="jo-box-row"><JOBox label="first operation" value={precedence===0?'5 × 2 = 10':'10 + 5 = 15'} active/><JOBox label="then" value={precedence===0?'10 + 10 = 20':'15 × 2 = 30'} active/></div><p>Multiplication normally takes priority over addition. Parentheses change the grouping.</p></JOExplorer>
 <section className="lesson-card intro-section"><span className="subject-label">09 · COMPLETE PROGRAMS</span><h2>Six Java Programs — Step-by-Step</h2><p>Follow the highlighted code, watch variable boxes update, and see output appear only after each print statement.</p>{joPrograms.map((item,i)=><JOProgram key={i} item={item}/>)}</section>
 <section className="lesson-card intro-section"><span className="subject-label">10 · BEGINNER MISTAKES</span><h2>Find the Mistake</h2><div className="jo-mistakes"><JOMistake title="Assignment vs comparison" bad={'if (a = 5) { }'} good={'if (a == 5) { }'} why="For integer values, == compares; = assigns and cannot serve as a boolean condition here."/><JOMistake title="Integer division" bad={'double result = 10 / 3; // expecting 3.333...'} good={'double result = 10.0 / 3;'} why="Two int operands use integer division before assignment to double."/><JOMistake title="Division by zero" bad={'int answer = 10 / 0;'} good={'int divisor = 2;\nint answer = 10 / divisor;'} why="Integer division by zero is invalid; use a nonzero divisor."/><JOMistake title="Confusing prefix and postfix" bad={'int a = 5;\nint b = a++; // expecting b == 6'} good={'int a = 5;\nint b = ++a; // b == 6'} why="Postfix uses the old value, while prefix increments before its value is used."/></div></section>
 <section className="lesson-card intro-section"><span className="subject-label">11 · KNOWLEDGE CHECK</span><h2>Ready for the Operators Quiz?</h2><p>10 questions covering arithmetic, comparisons, logic, assignment, increment, bitwise operations, and precedence.</p><button className="primary-button" onClick={onStartQuiz}>Start Quiz →</button></section>
 </div>
}


// Java Conditional Statements — integrated directly into JavaFundamentals.jsx
const JCQuizQuestions = [
 ['What does an if statement do?',['Repeats code','Executes a block when its condition is true','Declares a class','Always executes both branches'],[1],'An if block executes only when its condition is true.'],
 ['What is 10 > 5?',['true','false','10','Error'],[0],'10 is greater than 5.'],
 ['If an if condition is false and there is no else, what happens?',['Program stops','if block is skipped','if block runs','Java prints false'],[1],'Java skips the block and continues afterward.'],
 ['What does else do?',['Runs before if','Runs if the preceding condition chain is false','Repeats the if','Always runs'],[1],'Else handles the alternative path.'],
 ['If marks = 30 and passing requires 40, what prints?',['Pass','40','Fail','Nothing'],[2],'30 >= 40 is false, so else prints Fail.'],
 ['How does an else-if ladder work?',['Runs every branch','Checks from bottom up','Stops at first true branch','Checks randomly'],[2],'Java checks in order and stops after the first matching branch.'],
 ['What is nested if?',['An if inside another conditional block','A loop','A method','A switch'],[0],'The inner decision is only reached when the outer path allows it.'],
 ['What does break do in a traditional switch?',['Restarts switch','Exits switch','Runs default','Skips declaration'],[1],'Break exits the switch.'],
 ['What does age = 16 ? "Adult" : "Minor" produce when the condition is age >= 18?',['Adult','Minor','true','Error'],[1],'Age 16 is below 18, so the false expression is selected.'],
 ['Select all correct statements.',['An if condition must be boolean','Else is optional','Switch can have default','Every if requires else'],[0,1,2],'Java conditions are boolean; else and switch default are optional.']
];
function JCQuiz({onBack,onComplete}){
 const [index,setIndex]=useState(0),[answers,setAnswers]=useState({}),[done,setDone]=useState(false);
 const q=JCQuizQuestions[index],selected=answers[index]||[],multi=q[2].length>1;
 const correct=i=>{const a=answers[i]||[],b=JCQuizQuestions[i][2];return a.length===b.length&&a.every(v=>b.includes(v))};
 const score=JCQuizQuestions.filter((_,i)=>correct(i)).length;
 return <div className="jc-lesson"><button className="back-button" onClick={onBack}>← Back to Conditional Statements</button><p className="lesson-number">JAVA · KNOWLEDGE CHECK</p><h1>Conditional Statements Quiz</h1>{done&&<section className="lesson-card intro-section"><h2>Score: {score} / 10</h2><p>Review each answer or retake the quiz.</p></section>}<section className="lesson-card intro-section"><span className="subject-label">QUESTION {index+1} OF 10 {multi?'· SELECT ALL THAT APPLY':''}</span><h2>{q[0]}</h2><div className="java-quiz-options">{q[1].map((option,i)=>{const chosen=selected.includes(i);return <button key={i} disabled={done} className={`java-quiz-option ${done?(q[2].includes(i)?'correct':chosen?'incorrect':''):chosen?'selected':''}`} onClick={()=>setAnswers(a=>({...a,[index]:multi?(chosen?selected.filter(v=>v!==i):[...selected,i]):[i]}))}>{multi?(chosen?'☑ ':'☐ '):String.fromCharCode(65+i)+'. '}{option}</button>})}</div>{done&&<div className="java-quiz-feedback"><strong>{correct(index)?'✓ Correct':'✗ Incorrect'}</strong><p>{q[3]}</p></div>}<div className="java-quiz-controls"><button className="back-button" disabled={index===0} onClick={()=>setIndex(i=>i-1)}>← Previous</button>{done?<button className="primary-button" onClick={()=>{setIndex(0);setAnswers({});setDone(false)}}>Retake Quiz ↻</button>:index===9?<button className="primary-button" onClick={()=>{setDone(true);onComplete()}}>Submit Quiz →</button>:<button className="primary-button" onClick={()=>setIndex(i=>i+1)}>Next Question →</button>}{done&&index<9&&<button className="back-button" onClick={()=>setIndex(i=>i+1)}>Next Answer →</button>}</div></section></div>
}
const JCScenarios = {
 if: {title:'Check Voting Eligibility Using if',objective:'Execute a print statement only when age is at least 18.',code:['int age = {age};','if (age >= 18) {','    System.out.println("Eligible to vote");','}'],build:v=>{const ok=v.age>=18;return [{line:0,title:'Store the age',explain:`age receives ${v.age}.`,vars:{age:v.age}},{line:1,title:'Evaluate the condition',explain:`${v.age} >= 18 is ${ok}.`,vars:{age:v.age},checks:[['age >= 18',ok?'true':'false','current']]},{line:ok?2:1,title:ok?'TRUE → execute if block':'FALSE → skip if block',explain:ok?'The condition is true, so Java enters the if block.':'The condition is false. There is no else, so Java skips the print.',vars:{age:v.age},checks:[['TRUE path',ok?'TAKEN':'SKIPPED',ok?'taken':'skipped'],['FALSE path',ok?'SKIPPED':'TAKEN',ok?'skipped':'taken']]},...(ok?[{line:2,title:'Print the message',explain:'The print statement executes now.',vars:{age:v.age},output:'Eligible to vote'}]:[])]}},
 ifelse:{title:'Check Pass or Fail Using if-else',objective:'Follow exactly one of two branches.',code:['int marks = {marks};','if (marks >= 40) {','    System.out.println("Pass");','} else {','    System.out.println("Fail");','}'],build:v=>{const ok=v.marks>=40;return [{line:0,title:'Store marks',explain:`marks receives ${v.marks}.`,vars:{marks:v.marks}},{line:1,title:'Check pass condition',explain:`${v.marks} >= 40 is ${ok}.`,vars:{marks:v.marks},checks:[['marks >= 40',String(ok),'current']]},{line:1,title:'Choose one branch',explain:`The ${ok?'TRUE':'FALSE'} branch is selected; the other is skipped.`,vars:{marks:v.marks},checks:[['TRUE → Pass',ok?'TAKEN':'SKIPPED',ok?'taken':'skipped'],['FALSE → Fail',ok?'SKIPPED':'TAKEN',ok?'skipped':'taken']]},{line:ok?2:4,title:'Print result',explain:`Java prints ${ok?'Pass':'Fail'}.`,vars:{marks:v.marks},output:ok?'Pass':'Fail',checks:[['Pass',ok?'EXECUTED':'SKIPPED',ok?'taken':'skipped'],['Fail',ok?'SKIPPED':'EXECUTED',ok?'skipped':'taken']]}]}},
 ladder:{title:'Grade Calculator Using else-if',objective:'Check conditions in order and stop at the first true match.',code:['int marks = {marks};','if (marks >= 90) {','    System.out.println("Grade A");','} else if (marks >= 75) {','    System.out.println("Grade B");','} else if (marks >= 50) {','    System.out.println("Grade C");','} else {','    System.out.println("Fail");','}'],build:v=>{const tests=[['marks >= 90',90,1,'Grade A',2],['marks >= 75',75,3,'Grade B',4],['marks >= 50',50,5,'Grade C',6]];const states=[{line:0,title:'Store marks',explain:`marks = ${v.marks}.`,vars:{marks:v.marks}}];let match=-1;tests.forEach((t,i)=>{if(match>=0)return;const ok=v.marks>=t[1];states.push({line:t[2],title:`Check condition ${i+1}`,explain:`${v.marks} >= ${t[1]} is ${ok}.`,vars:{marks:v.marks},checks:tests.map((x,j)=>[x[0],j<i?'FALSE':j===i?(ok?'TRUE':'FALSE'):'NOT CHECKED',j<i?'false':j===i?(ok?'taken':'false'):'skipped'])});if(ok)match=i});const output=match<0?'Fail':tests[match][3];states.push({line:match<0?8:tests[match][4],title:'Select first matching branch',explain:match<0?'No condition matched; use else.':`Condition ${match+1} matched; later conditions are not evaluated.`,vars:{marks:v.marks},checks:[...tests.map((t,i)=>[t[0],i<match||match<0?'FALSE':i===match?'TRUE':'SKIPPED',i<match||match<0?'false':i===match?'taken':'skipped']),['else',match<0?'TAKEN':'SKIPPED',match<0?'taken':'skipped']]});states.push({line:match<0?9:tests[match][4],title:'Print grade',explain:`Only ${output} is printed.`,vars:{marks:v.marks},output});return states}},
 nested:{title:'Exam Entry Using Nested if',objective:'Check registration before checking hall ticket.',code:['boolean registered = {registered};','boolean hallTicket = {hallTicket};','if (registered) {','    if (hallTicket) {','        System.out.println("Allowed");','    } else {','        System.out.println("Hall ticket required");','    }','} else {','    System.out.println("Registration required");','}'],build:v=>{const r=v.registered,h=v.hallTicket;const output=!r?'Registration required':h?'Allowed':'Hall ticket required';return [{line:0,title:'Store registration',explain:`registered = ${r}.`,vars:{registered:String(r)}},{line:1,title:'Store hall ticket',explain:`hallTicket = ${h}.`,vars:{registered:String(r),hallTicket:String(h)}},{line:2,title:'Check outer if',explain:`registered is ${r}.`,vars:{registered:String(r),hallTicket:String(h)},checks:[['Registered?',String(r),r?'taken':'false']]},...(r?[{line:3,title:'Check inner if',explain:`Registration passed, so Java checks hallTicket = ${h}.`,vars:{registered:String(r),hallTicket:String(h)},checks:[['Registered?','TRUE','taken'],['Hall ticket?',String(h),h?'taken':'false']]}]:[{line:9,title:'Skip inner if',explain:'Registration is false. The hall-ticket condition is NOT checked.',vars:{registered:String(r),hallTicket:String(h)},checks:[['Registered?','FALSE','false'],['Hall ticket?','NOT CHECKED','skipped']]}]),{line:!r?9:h?4:6,title:'Print decision',explain:`Java prints ${output}.`,vars:{registered:String(r),hallTicket:String(h)},output,checks:[['Allowed',r&&h?'EXECUTED':'SKIPPED',r&&h?'taken':'skipped'],['Hall ticket required',r&&!h?'EXECUTED':'SKIPPED',r&&!h?'taken':'skipped'],['Registration required',!r?'EXECUTED':'SKIPPED',!r?'taken':'skipped']]}]}},
 switch:{title:'Day of the Week Using switch',objective:'Match a case, print the day, and exit using break.',code:['int day = {day};','switch (day) {','    case 1:','        System.out.println("Monday");','        break;','    case 2:','        System.out.println("Tuesday");','        break;','    case 3:','        System.out.println("Wednesday");','        break;','    default:','        System.out.println("Invalid day");','}'],build:v=>{const day=v.day,labels=['Monday','Tuesday','Wednesday'],match=day>=1&&day<=3?day:0;const output=match?labels[match-1]:'Invalid day';const states=[{line:0,title:'Store day',explain:`day = ${day}.`,vars:{day}},{line:1,title:'Enter switch',explain:`Java compares day (${day}) with each case label.`,vars:{day}}];for(let i=1;i<=3;i++){if(match&&i>match)break;states.push({line:2+(i-1)*3,title:`Check case ${i}`,explain:`day ${day} ${day===i?'matches':'does not match'} case ${i}.`,vars:{day},checks:[...Array.from({length:3},(_,j)=>[`case ${j+1}`,j+1<i?'NO MATCH':j+1===i?(day===i?'MATCH':'NO MATCH'):'NOT CHECKED',j+1<i?'false':j+1===i?(day===i?'taken':'false'):'skipped']),['default',match?'SKIPPED':'PENDING','skipped']]})}states.push({line:match?3+(match-1)*3:12,title:'Print selected case',explain:`Java prints ${output}.`,vars:{day},output,checks:[...Array.from({length:3},(_,j)=>[`case ${j+1}`,match===j+1?'TAKEN':'SKIPPED',match===j+1?'taken':'skipped']),['default',match?'SKIPPED':'TAKEN',match?'skipped':'taken']]});if(match)states.push({line:4+(match-1)*3,title:'break exits switch',explain:'Java exits the switch; remaining cases are skipped.',vars:{day},output});return states}},
 ternary:{title:'Adult or Minor Using Ternary Operator',objective:'Choose one value from two alternatives.',code:['int age = {age};','String result = (age >= 18) ? "Adult" : "Minor";','System.out.println(result);'],build:v=>{const ok=v.age>=18,result=ok?'Adult':'Minor';return [{line:0,title:'Store age',explain:`age = ${v.age}.`,vars:{age:v.age}},{line:1,title:'Evaluate condition',explain:`${v.age} >= 18 is ${ok}.`,vars:{age:v.age},checks:[['age >= 18',String(ok),'current']]},{line:1,title:'Choose expression',explain:`Java selects ${result}; the other value is skipped.`,vars:{age:v.age,result},checks:[['"Adult"',ok?'TAKEN':'SKIPPED',ok?'taken':'skipped'],['"Minor"',ok?'SKIPPED':'TAKEN',ok?'skipped':'taken']]},{line:2,title:'Print result',explain:`System.out.println prints ${result}.`,vars:{age:v.age,result},output:result}]}},
};
function JCExecution({kind,values}){
 const spec=JCScenarios[kind],states=spec.build(values),[step,setStep]=useState(0);

 const state=step?states[step-1]:{line:-1,title:'Ready to run',explain:'Press Next Step to watch Java execute each decision.',vars:{},checks:[]};
 const code=['public class Main {','    public static void main(String[] args) {',...spec.code.map(x=>'        '+x.replace(/\{(age|marks|day|registered|hallTicket)\}/g,(_,key)=>String(values[key]))),'    }','}'];
 return <div className="jc-sim"><div className="jc-sim-head"><strong>INTERACTIVE EXECUTION</strong><span>Step {step} / {states.length}</span></div><div className="jc-meter"><span style={{width:`${step/states.length*100}%`}}/></div><div className="jc-sim-grid"><div className="jc-code"><div className="jc-code-head"><span>Main.java</span><span>JAVA</span></div>{code.map((line,i)=><div key={i} className={`jc-code-line ${step&&i===state.line+2?'active':''}`}><span>{i+1}</span><code>{line}</code></div>)}</div><div className="jc-stage"><div className="jc-explain"><small>WHAT'S HAPPENING NOW?</small><h3>{state.title}</h3><p>{state.explain}</p></div><div className="jc-vars">{Object.entries(state.vars||{}).map(([name,value])=><div className="jc-var" key={name}><small>{name}</small><strong>{String(value)}</strong></div>)}</div>{state.checks&&state.checks.length>0&&<div className="jc-branches">{state.checks.map(([label,value,status],i)=><div key={i} className={`jc-branch ${status}`}><span>{label}</span><strong>{value}</strong></div>)}</div>}<div className="jc-terminal"><small>● LIVE OUTPUT</small><pre>{state.output||'Waiting for output…'}</pre></div></div></div><div className="jc-controls"><button className="back-button" disabled={!step} onClick={()=>setStep(i=>Math.max(0,i-1))}>← Previous</button><button className="back-button" onClick={()=>setStep(0)}>↻ Restart</button><button className="primary-button" disabled={step===states.length} onClick={()=>setStep(i=>Math.min(states.length,i+1))}>Next Step →</button></div><p className="jc-note">This is an educational execution simulator. Only reached print statements produce output.</p></div>
}
const JCInfo = [
 ['The if Statement','An if statement executes a block only when its condition is true.','If the question is true, do the action; otherwise skip it.','if (condition) {\n    // statements\n}','int age = 20;\nif (age >= 18) {\n    System.out.println("Eligible to vote");\n}','A standalone if has no automatic else branch.','if'],
 ['The if-else Statement','An if-else statement chooses one of two alternative blocks.','True follows if; false follows else. Never both.','if (condition) {\n    // true branch\n} else {\n    // false branch\n}','int marks = 65;\nif (marks >= 40) {\n    System.out.println("Pass");\n} else {\n    System.out.println("Fail");\n}','Exactly one branch executes.','ifelse'],
 ['The else-if Ladder','An else-if ladder checks conditions in order and executes the first matching branch.','Use it when there are more than two possible results.','if (condition1) {\n} else if (condition2) {\n} else {\n}','int marks = 85;\nif (marks >= 90) System.out.println("Grade A");\nelse if (marks >= 75) System.out.println("Grade B");\nelse if (marks >= 50) System.out.println("Grade C");\nelse System.out.println("Fail");','Once a condition is true, later conditions are skipped.','ladder'],
 ['Nested if Statements','A nested if is an if statement placed inside another conditional block.','Java checks the second condition only after reaching it through the first.','if (outerCondition) {\n    if (innerCondition) {\n        // statements\n    }\n}','boolean registered = true;\nboolean hallTicket = true;\nif (registered) {\n    if (hallTicket) System.out.println("Allowed");\n}','If registration is false, the hall-ticket condition is not checked.','nested'],
 ['The switch Statement','A switch selects a code path based on the value of an expression.','Use it to choose among fixed options such as day numbers.','switch (value) {\n    case 1: /* action */ break;\n    default: /* fallback */\n}','int day = 2;\nswitch (day) {\n    case 1: System.out.println("Monday"); break;\n    case 2: System.out.println("Tuesday"); break;\n    default: System.out.println("Invalid day");\n}','break exits the switch. Without break, execution may fall through.','switch'],
 ['The Ternary Operator','The conditional operator selects one of two expressions using a boolean condition.','It is a shorter way to choose between two values.','condition ? valueIfTrue : valueIfFalse','int age = 20;\nString result = age >= 18 ? "Adult" : "Minor";\nSystem.out.println(result);','The ternary operator produces a value.','ternary']
];
const JCMistakes=[
 ['Using = instead of ==','int age = 20;\nif (age = 18) { System.out.println("Equal"); }','if (age == 18) { System.out.println("Equal"); }','A boolean condition needs a comparison. = assigns; == compares.'],
 ['Missing braces','if (age >= 18)\n    System.out.println("Adult");\n    System.out.println("Welcome");','if (age >= 18) {\n    System.out.println("Adult");\n    System.out.println("Welcome");\n}','Without braces only the first statement belongs to the if. Braces are recommended, not always mandatory.'],
 ['Wrong else-if order','if (marks >= 50) System.out.println("Grade C");\nelse if (marks >= 90) System.out.println("Grade A");','if (marks >= 90) System.out.println("Grade A");\nelse if (marks >= 50) System.out.println("Grade C");','Check the highest threshold first or 95 will incorrectly receive Grade C.'],
 ['Missing break in switch','case 1:\n    System.out.println("Monday");\ncase 2:\n    System.out.println("Tuesday");','case 1:\n    System.out.println("Monday");\n    break;\ncase 2:\n    System.out.println("Tuesday");\n    break;','Without break, matching case 1 falls through into case 2.'],
 ['Semicolon after if','if (age >= 18);\n{ System.out.println("Adult"); }','if (age >= 18) {\n    System.out.println("Adult");\n}','The semicolon ends the if statement. The following block runs independently.']
];
function JCMistake({item}){const [show,setShow]=useState(false);return <div className="jc-mistake"><h3>{item[0]}</h3><small>FIND THE MISTAKE</small><pre>{item[1]}</pre><button className="back-button" onClick={()=>setShow(v=>!v)}>{show?'Hide Fix':'Show Fix →'}</button>{show&&<div className="jc-fix"><small>✓ CORRECTED CODE</small><pre>{item[2]}</pre><p>{item[3]}</p></div>}</div>}
function JCInput({label,value,onChange,min=-100,max=100}){return <label>{label}<input type="number" min={min} max={max} value={value} onChange={e=>onChange(Number(e.target.value))}/></label>}
function JCSection({number,title,definition,simple,syntax,example,takeaway,children}){return <section className="lesson-card intro-section"><span className="subject-label">{String(number).padStart(2,'0')} · LEARN THE CONCEPT</span><h2>{title}</h2><p><strong>Formal definition:</strong> {definition}</p><p><strong>In simple words:</strong> {simple}</p>{syntax&&<><h3>Syntax</h3><pre className="jc-snippet">{syntax.replace(/\\n/g,'\n')}</pre></>}{example&&<><h3>Small Java example</h3><pre className="jc-snippet">{example.replace(/\\n/g,'\n')}</pre></>}{children}<p className="jc-takeaway"><strong>Key takeaway:</strong> {takeaway}</p></section>}
function JavaConditionsLesson({onStartQuiz}){
 const [age,setAge]=useState(20),[marks,setMarks]=useState(65),[day,setDay]=useState(2),[registered,setRegistered]=useState(true),[hallTicket,setHallTicket]=useState(true),[a,setA]=useState(10),[b,setB]=useState(5),[op,setOp]=useState('>');
 const comparison={'==':a===b,'!=':a!==b,'>':a>b,'<':a<b,'>=':a>=b,'<=':a<=b}[op];

 return <div className="jc-lesson"><p className="lesson-number">LESSON 05 · JAVA FUNDAMENTALS</p><h1>Conditional Statements</h1><p className="lesson-intro">Watch Java make decisions: condition → true/false → selected branch → executed code → output.</p>
 <JCSection number={1} title="What Is Decision-Making?" definition="Decision-making selects which instructions execute based on whether a condition is true or false." simple="A program can choose what to do. A student passes when marks are at least 40; otherwise they fail." takeaway="Java makes a decision by evaluating a condition."><div className="jc-inputs"><JCInput label="Try marks" value={marks} onChange={setMarks} min={0} max={100}/></div><div className="jc-flow"><div className="jc-flow-start">START</div><div className="jc-diamond"><span>{marks} ≥ 40 ?</span></div><div className="jc-branches"><div className={`jc-branch ${marks>=40?'taken':'skipped'}`}><span>TRUE</span><strong>PASS</strong></div><div className={`jc-branch ${marks<40?'taken':'skipped'}`}><span>FALSE</span><strong>FAIL</strong></div></div></div></JCSection>
 <JCSection number={2} title="Understanding Conditions — TRUE and FALSE" definition="A condition is an expression that evaluates to a boolean value: true or false." simple="It is a question Java can answer with true or false." takeaway="Conditions produce booleans, not numbers."><div className="jc-inputs"><JCInput label="a" value={a} onChange={setA}/><JCInput label="b" value={b} onChange={setB}/></div><div className="jc-choice">{['>','<','==','!=','>=','<='].map(x=><button key={x} className={op===x?'selected':''} onClick={()=>setOp(x)}>{x}</button>)}</div><div className="jc-branches"><div className="jc-branch current"><span>{a} {op} {b}</span><strong>{String(comparison).toUpperCase()}</strong></div></div><p className="jc-note">Java evaluates {a} {op} {b} as {String(comparison)}.</p></JCSection>
 {JCInfo.map((item,i)=><JCSection key={item[6]} number={i+3} title={item[0]} definition={item[1]} simple={item[2]} syntax={item[3]} example={item[4]} takeaway={item[5]}><div className="jc-inputs">{['if','ternary'].includes(item[6])&&<JCInput label="Change age" value={age} onChange={setAge} min={0} max={120}/>}{['ifelse','ladder'].includes(item[6])&&<JCInput label="Change marks" value={marks} onChange={setMarks} min={0} max={100}/>}{item[6]==='switch'&&<JCInput label="Choose day (1–3 or other)" value={day} onChange={setDay} min={0} max={7}/>}{item[6]==='nested'&&<><button className={registered?'jc-toggle active':'jc-toggle'} onClick={()=>setRegistered(v=>!v)}>Registered: {String(registered)}</button><button className={hallTicket?'jc-toggle active':'jc-toggle'} onClick={()=>setHallTicket(v=>!v)}>Hall ticket: {String(hallTicket)}</button></>}</div><JCExecution key={JSON.stringify([item[6], item[6]==='if'||item[6]==='ternary'?{age}:item[6]==='ifelse'||item[6]==='ladder'?{marks}:item[6]==='switch'?{day}:{registered,hallTicket}])} kind={item[6]} values={item[6]==='if'||item[6]==='ternary'?{age}:item[6]==='ifelse'||item[6]==='ladder'?{marks}:item[6]==='switch'?{day}:{registered,hallTicket}}/></JCSection>)}
 <section className="lesson-card intro-section"><span className="subject-label">09 · PRACTICE PROGRAMS</span><h2>Six Complete Java Programs</h2><p>Each interactive example above includes a complete Java program, live variable state, line-by-line execution, selected and skipped branches, output, and Previous/Next/Restart controls. Experiment with the inputs to explore every path.</p></section>
 <section className="lesson-card intro-section"><span className="subject-label">10 · BEGINNER MISTAKES</span><h2>Find and Fix Common Mistakes</h2><div className="jc-mistakes">{JCMistakes.map((item,i)=><JCMistake key={i} item={item}/>)}</div></section>
 <section className="lesson-card intro-section"><span className="subject-label">11 · KNOWLEDGE CHECK</span><h2>Ready for the Quiz?</h2><p>Ten beginner-friendly questions. Answer one at a time, then review your score and explanations.</p><button className="primary-button" onClick={onStartQuiz}>Start Quiz →</button></section>
 </div>
}

const topics = [
  ["introduction", "Introduction"],
  ["io", "Input & Output"],
  ["variables", "Variables and Data Types"],
  ["operators", "Operators"],
  ["conditions", "Conditional Statements"],
  ["loops", "Loops"],
  ["methods", "Methods"],
  ["arrays", "Arrays"],
  ["strings", "Strings"],
  ["references", "Java References & Objects"],
  ["collections", "Java Collections Basics"],
];

const program = [
  "public class Main {",
  "    public static void main(String[] args) {",
  '        System.out.println("Hello, World!");',
  "    }",
  "}",
];

const steps = [
  { line: 0, title: "Class declaration", description: "Main is the class that contains our program. The class declaration organizes the code.", status: "Main class", output: "" },
  { line: 1, title: "The JVM enters main()", description: "The JVM calls main() to begin the program. This is where our executable instructions start.", status: "main() running", output: "" },
  { line: 2, title: "Print the message", description: 'System.out.println prints "Hello, World!" and adds a newline.', status: "Printing", output: "Hello, World!" },
  { line: 3, title: "Return from main()", description: "The method has no more instructions, so execution of main() ends.", status: "main() finished", output: "Hello, World!" },
  { line: 4, title: "Execution complete", description: "The Java program has finished. The last brace closes the class declaration.", status: "Completed", output: "Hello, World!" },
];

function ExecutionVisualizer() {
  const [step, setStep] = useState(0);
  const current = steps[step];
  return (
    <section className="lesson-card intro-section cq-execution">
      <span className="subject-label">INTERACTIVE · EXECUTION VISUALIZER</span>
      <h2>Watch Your First Java Program Run</h2>
      <p>Use Next Step and Previous to see how each instruction contributes to the output.</p>
      <div className="cq-viz-top">
        <span className="cq-viz-count">Program execution</span>
        <span className="cq-viz-count">Step {step + 1} / {steps.length}</span>
      </div>
      <div className="cq-viz-track"><span style={{ width: `${100 * (step + 1) / steps.length}%` }} /></div>
      <div className="cq-viz-layout">
        <div className="cq-viz-editor">
          <div className="cq-viz-editor-head"><span>Main.java</span><span>JAVA</span></div>
          <div className="cq-code-lines">
            {program.map((line, i) => (
              <div key={i} className={i === current.line ? "cq-code-active" : ""}>
                <span>{i + 1}</span><code>{line}</code>
              </div>
            ))}
          </div>
        </div>
        <div className="cq-viz-right">
          <div className="cq-execution-state">
            <small>WHAT'S HAPPENING NOW?</small>
            <h3>{current.title}</h3>
            <p>{current.description}</p>
          </div>
          <div className="cq-viz-panel">
            <h3>Execution State</h3>
            <div className="cq-viz-memory">
              <div className="cq-viz-memory-item">
                <small>PROGRAM</small><strong>Status</strong><code>{current.status}</code>
              </div>
            </div>
          </div>
          <div className="cq-viz-terminal">
            <div className="cq-viz-terminal-head"><span className="cq-viz-dot" /> Console Output</div>
            <pre>{current.output || "Waiting for output..."}</pre>
          </div>
        </div>
      </div>
      <div className="cq-execution-controls">
        <button className="back-button" disabled={step === 0} onClick={() => setStep(s => s - 1)}>← Previous</button>
        <button className="back-button" onClick={() => setStep(0)}>Restart</button>
        <button className="primary-button" disabled={step === steps.length - 1} onClick={() => setStep(s => s + 1)}>Next Step →</button>
      </div>
      <p className="java-simulation-note">Guided execution simulation — not a live Java compiler.</p>
    </section>
  );
}


const introQuestions = [
  { question: "What is programming?", options: ["Writing instructions a computer can execute", "Only designing websites", "Repairing computer hardware", "Installing software"], answer: 0, explanation: "Programming means writing instructions that tell a computer what to do." },
  { question: "What is the entry-point method in our Java program?", options: ["start()", "main()", "print()", "runCode()"], answer: 1, explanation: "Java begins executing our example inside main()." },
  { question: "Which Java statement prints Hello, World!?", options: ['cout << "Hello, World!";', 'print("Hello, World!")', 'System.out.println("Hello, World!");', 'Console.WriteLine("Hello, World!");'], answer: 2, explanation: "System.out.println displays the text and ends the output line." },
  { question: "What does public class Main declare?", options: ["A variable named Main", "An input method", "A package named Main", "A class named Main"], answer: 3, explanation: "The declaration creates a class named Main." },
  { question: "Which is a common Java syntax mistake?", options: ["Writing system instead of System", "Putting a semicolon after a statement", "Using double quotes around text", "Closing a class with a brace"], answer: 0, explanation: "Java is case-sensitive: System must have an uppercase S." },
];

function IntroQuiz({ onComplete, onBack }) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const score = introQuestions.reduce((sum, q, i) => sum + (answers[i] === q.answer ? 1 : 0), 0);
  const q = introQuestions[index];
  function submit() { setSubmitted(true); onComplete(); }
  return (
    <div className="java-quiz">
      <button className="back-button" onClick={onBack}>← Back to Introduction</button>
      <p className="lesson-number">JAVA INTRODUCTION · KNOWLEDGE CHECK</p>
      <h1>Introduction Quiz</h1>
      <p className="lesson-intro">Five beginner-friendly questions. Select one answer per question.</p>
      {submitted && <section className="lesson-card intro-section java-quiz-score"><h2>Your score: {score} / 5</h2><p>Review each answer below, or retake the quiz.</p></section>}
      <section className="lesson-card intro-section">
        <span className="subject-label">QUESTION {index + 1} OF {introQuestions.length}</span>
        <h2>{q.question}</h2>
        <div className="java-quiz-options">
          {q.options.map((option, i) => {
            const selected = answers[index] === i;
            const status = submitted ? (i === q.answer ? "correct" : selected ? "incorrect" : "") : selected ? "selected" : "";
            return <button key={i} className={`java-quiz-option ${status}`} disabled={submitted} onClick={() => setAnswers(prev => ({ ...prev, [index]: i }))}><span>{String.fromCharCode(65 + i)}.</span> {option}</button>;
          })}
        </div>
        {submitted && <div className="java-quiz-feedback"><strong>{answers[index] === q.answer ? "✓ Correct" : "✗ Incorrect"}</strong><p>{q.explanation}</p></div>}
        <div className="java-quiz-controls">
          <button className="back-button" disabled={index === 0} onClick={() => setIndex(i => i - 1)}>← Previous</button>
          {submitted ? <button className="primary-button" onClick={() => { setIndex(0); setAnswers({}); setSubmitted(false); }}>Retake Quiz ↻</button> : index === introQuestions.length - 1 ? <button className="primary-button" onClick={submit}>Submit Quiz →</button> : <button className="primary-button" onClick={() => setIndex(i => i + 1)}>Next Question →</button>}
          {submitted && index < introQuestions.length - 1 && <button className="back-button" onClick={() => setIndex(i => i + 1)}>Next Answer →</button>}
        </div>
      </section>
    </div>
  );
}

const javaDoubleDisplay = value => {
  const n = Number(value);
  return Number.isInteger(n) ? `${n}.0` : String(n);
};

const javaIOPrograms = [
  { title: 'Print Hello World', objective: 'Display a message.', code: ['public class Main {','    public static void main(String[] args) {','        System.out.println("Hello World");','    }','}'], build: () => [
    {line:1,title:'Enter main()',desc:'Java starts executing inside main().',phase:'start',out:''},
    {line:2,title:'Print the message',desc:'println displays Hello World and moves to a new line.',phase:'print',out:'Hello World\n'},
    {line:3,title:'Finish main()',desc:'The program has completed.',phase:'done',out:'Hello World\n'}]},
  { title: 'print() vs println()', objective: 'Watch the terminal cursor move.', code: ['public class Main {','    public static void main(String[] args) {','        System.out.print("Hello ");','        System.out.print("Java");','        System.out.println("!");','        System.out.println("Welcome");','    }','}'], build: () => [
    {line:1,title:'Enter main()',desc:'The console is empty.',phase:'start',out:''},
    {line:2,title:'print("Hello ")',desc:'Prints Hello and a space without a newline.',phase:'print',out:'Hello '},
    {line:3,title:'print("Java")',desc:'Appends Java on the same line.',phase:'print',out:'Hello Java'},
    {line:4,title:'println("!")',desc:'Appends ! and moves the cursor to the next line.',phase:'print',out:'Hello Java!\n'},
    {line:5,title:'println("Welcome")',desc:'Prints Welcome on the new line.',phase:'print',out:'Hello Java!\nWelcome\n'}]},
  { title: 'Read an Integer', objective: 'Move keyboard input into a variable and print it.', code: ['import java.util.Scanner;','','public class Main {','    public static void main(String[] args) {','        Scanner sc = new Scanner(System.in);','        int num = sc.nextInt();','        System.out.println(num);','        sc.close();','    }','}'], defaults:{num:'25'}, build: v => [
    {line:4,title:'Create Scanner',desc:'Scanner sc reads from the keyboard.',phase:'scanner',out:''},
    {line:5,title:'Read an integer',desc:`nextInt() reads ${v.num} and stores it in num.`,phase:'num',vars:{num:v.num},out:''},
    {line:6,title:'Print num',desc:`println reads num and displays ${v.num}.`,phase:'output',vars:{num:v.num},out:`${v.num}\n`},
    {line:7,title:'Close Scanner',desc:'The input resource is closed.',phase:'done',vars:{num:v.num},out:`${v.num}\n`}]},
  { title: 'Add Two Numbers', objective: 'See two inputs become a calculated sum.', code: ['import java.util.Scanner;','','public class Main {','    public static void main(String[] args) {','        Scanner sc = new Scanner(System.in);','        int a = sc.nextInt();','        int b = sc.nextInt();','        int sum = a + b;','        System.out.println("Sum = " + sum);','        sc.close();','    }','}'], defaults:{a:'10',b:'20'}, build: v => {
    const total = Number(v.a)+Number(v.b); return [
    {line:4,title:'Create Scanner',desc:'Prepare to read two integers.',phase:'scanner',out:''},
    {line:5,title:'Read a',desc:`Store the first input ${v.a} in a.`,phase:'a',vars:{a:v.a},out:''},
    {line:6,title:'Read b',desc:`Store the second input ${v.b} in b.`,phase:'b',vars:{a:v.a,b:v.b},out:''},
    {line:7,title:'Calculate sum',desc:`Java calculates ${v.a} + ${v.b} = ${total} and stores the result.`,phase:'sum',vars:{a:v.a,b:v.b,sum:String(total)},equation:`${v.a} + ${v.b} = ${total}`,out:''},
    {line:8,title:'Print result',desc:`The terminal displays Sum = ${total}.`,phase:'output',vars:{a:v.a,b:v.b,sum:String(total)},equation:`${v.a} + ${v.b} = ${total}`,out:`Sum = ${total}\n`},
    {line:9,title:'Close Scanner',desc:'Execution is complete.',phase:'done',vars:{a:v.a,b:v.b,sum:String(total)},equation:`${v.a} + ${v.b} = ${total}`,out:`Sum = ${total}\n`}];}},
  { title: 'Student Details', objective: 'Read text, an integer, and a decimal.', code: ['import java.util.Scanner;','','public class Main {','    public static void main(String[] args) {','        Scanner sc = new Scanner(System.in);','        String name = sc.nextLine();','        int age = sc.nextInt();','        double percentage = sc.nextDouble();','        System.out.println("Name: " + name);','        System.out.println("Age: " + age);','        System.out.println("Percentage: " + percentage);','        sc.close();','    }','}'], defaults:{name:'Rahul',age:'20',percentage:'87.5'}, build: v => [
    {line:4,title:'Create Scanner',desc:'Prepare to read student details.',phase:'scanner',out:''},
    {line:5,title:'Read name',desc:'nextLine reads the full name.',phase:'name',vars:{name:v.name},out:''},
    {line:6,title:'Read age',desc:'nextInt stores the age.',phase:'age',vars:{name:v.name,age:v.age},out:''},
    {line:7,title:'Read percentage',desc:'nextDouble stores the decimal percentage.',phase:'percentage',vars:{name:v.name,age:v.age,percentage:v.percentage},out:''},
    {line:8,title:'Print name',desc:'Display the stored name.',phase:'output',vars:v,out:`Name: ${v.name}\n`},
    {line:9,title:'Print age',desc:'Add the age on a new line.',phase:'output',vars:v,out:`Name: ${v.name}\nAge: ${v.age}\n`},
    {line:10,title:'Print percentage',desc:'Add the percentage on a new line.',phase:'output',vars:v,out:`Name: ${v.name}\nAge: ${v.age}\nPercentage: ${javaDoubleDisplay(v.percentage)}\n`},
    {line:11,title:'Close Scanner',desc:'All student details have been printed.',phase:'done',vars:v,out:`Name: ${v.name}\nAge: ${v.age}\nPercentage: ${javaDoubleDisplay(v.percentage)}\n`}]}
];

function validateJavaInputs(values) {
  const errors = {};
  for (const [key,value] of Object.entries(values)) {
    if (key === 'name') { if (!value.trim()) errors[key] = 'Enter a name.'; continue; }
    if (key === 'percentage') { if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(value.trim()) || !Number.isFinite(Number(value))) errors[key] = 'Enter a valid decimal.'; continue; }
    if (!/^[+-]?\d+$/.test(value.trim()) || BigInt(value) < -2147483648n || BigInt(value) > 2147483647n) errors[key] = 'Enter a Java int (-2147483648 to 2147483647).';
  }
  if ('a' in values && !errors.a && !errors.b) {
    const sum = BigInt(values.a) + BigInt(values.b);
    if (sum < -2147483648n || sum > 2147483647n) errors.b = 'Choose values whose sum fits in a Java int.';
  }
  return errors;
}

function JavaIOVisualizer({program,number}) {
  const [values,setValues] = useState(program.defaults || {});
  const [step,setStep] = useState(-1);
  const errors = validateJavaInputs(values);
  const valid = !Object.keys(errors).length;
  const stages = valid ? program.build(values) : [];
  const current = step >= 0 && valid ? stages[step] : null;
  const variableKeys = Object.keys(program.defaults || {});
  if (number === 3 && !variableKeys.includes('sum')) variableKeys.push('sum');
  return <div className="java-io-viz">
    <div className="java-io-viz-head"><span>INTERACTIVE CODE VISUALIZER</span><span>Step {Math.max(0,step+1)} / {stages.length}</span></div>
    <div className="java-io-progress"><span style={{width:`${stages.length ? (step+1)/stages.length*100 : 0}%`}} /></div>
    {Object.keys(values).length > 0 && <div className="java-io-inputs">
      {Object.entries(values).map(([key,value]) => <label key={key}>{key === 'num' ? 'Enter number' : key === 'a' || key === 'b' ? `Input ${key}` : key}<input value={value} onChange={e=>{setValues(old=>({...old,[key]:e.target.value}));setStep(-1);}} aria-invalid={!!errors[key]}/>{errors[key] && <small className="java-io-error">{errors[key]}</small>}</label>)}
    </div>}
    <div className="java-io-viz-grid">
      <div className="java-io-code"><div className="java-io-code-head"><span>Main.java</span><span>JAVA</span></div>
        {program.code.map((line,i)=><div key={i} className={`java-io-code-line ${current?.line===i?'active':''}`}><span className="java-io-line-number">{i+1}</span><code>{line || ' '}</code></div>)}
      </div>
      <div className="java-io-stage">
        <div className="java-io-current"><small>WHAT'S HAPPENING NOW?</small><h3>{current?.title || 'Ready to execute'}</h3><p>{current?.desc || 'Press Next Step to watch the program run.'}</p></div>
        <div className="java-io-flow" aria-label="Input to variables to output">
          <div className={`java-io-flow-box ${current && ['scanner','num','a','b','name','age','percentage'].includes(current.phase)?'lit':''}`}><small>INPUT</small><strong>{Object.keys(values).length ? Object.values(values).join(' · ') : 'Program'}</strong></div>
          <span className="java-io-arrow">→</span>
          <div className={`java-io-flow-box ${current?.vars?'lit':''}`}><small>VARIABLES</small><strong>{current?.vars ? Object.entries(current.vars).map(([k,v])=>`${k} = ${v}`).join(' · ') : 'Unassigned'}</strong></div>
          <span className="java-io-arrow">→</span>
          <div className={`java-io-flow-box ${current?.out?'lit':''}`}><small>OUTPUT</small><strong>{current?.out ? 'Printed' : 'Waiting'}</strong></div>
        </div>
        {variableKeys.length>0 && <div className="java-io-variables">{variableKeys.map(key=><div key={key} className={`java-io-variable ${current?.vars?.[key]!==undefined?'filled':''}`}><small>{key}</small><strong>{current?.vars?.[key] ?? '—'}</strong></div>)}</div>}
        {current?.equation && <div className="java-io-equation" key={current.equation}>{current.equation}</div>}
        <div className="java-io-terminal"><div>● CONSOLE OUTPUT</div><pre>{current?.out || 'Waiting for output…'}{current?.out && <span className="java-io-cursor">▌</span>}</pre></div>
      </div>
    </div>
    <div className="java-io-controls"><button className="back-button" disabled={step<0} onClick={()=>setStep(s=>s-1)}>← Previous</button><button className="back-button" onClick={()=>setStep(-1)}>↻ Restart</button><button className="primary-button" disabled={!valid || step>=stages.length-1} onClick={()=>setStep(s=>s+1)}>Next Step →</button></div>
    <small className="java-io-note">Step-by-step simulation, not a live Java compiler. Output changes only when a print statement executes.</small>
  </div>;
}

const javaIOQuestions = [
  {question:'What is output?',options:['Information produced by a program','Data entered by a user','A Java variable','A compiler warning'],answer:0,explanation:'Output is information a program produces.'},
  {question:'Which statement prints Hello World?',options:['System.in.println("Hello World");','System.out.println("Hello World");','Scanner.print("Hello World");','cout << "Hello World";'],answer:1,explanation:'System.out.println displays text in Java.'},
  {question:'How are print() and println() different?',options:['print() always adds a newline','println() reads input','println() ends the output line; print() does not','They behave identically'],answer:2,explanation:'println moves to a new line after printing.'},
  {question:'What is input?',options:['Text shown on screen','The final result','A Java method name','Data provided to a program'],answer:3,explanation:'Input is data given to the program for processing.'},
  {question:'Which Java class commonly reads keyboard input?',options:['Scanner','Printer','SystemOutput','ReaderConsole'],answer:0,explanation:'Scanner can read typed input from System.in.'},
  {question:'Which Scanner method reads an integer?',options:['nextLine()','nextInt()','nextDouble()','println()'],answer:1,explanation:'nextInt reads an integer token.'},
  {question:'Which Scanner method reads an entire line of text?',options:['next()','nextInt()','nextLine()','print()'],answer:2,explanation:'nextLine reads through the end of the current line.'},
  {question:'Assuming sc is a valid Scanner, what does int age = sc.nextInt(); do?',options:['Prints age','Reads a decimal into age','Creates a Scanner','Reads an integer into age'],answer:3,explanation:'nextInt reads an integer, and the assignment stores it in age.'},
  {question:'What is printed by int a=10; int b=20; System.out.println(a+b);?',options:['30','1020','a+b','20'],answer:0,explanation:'Integer addition produces 30.'},
  {question:'Select ALL correct statements about Java input and output.',multi:true,options:['System.out.print() displays output.','Scanner can read user input.','nextDouble() can read a decimal number.','println() reads keyboard input.'],answer:[0,1,2],explanation:'print outputs text, Scanner reads input, and nextDouble reads decimals. println does not read keyboard input.'}
];

function JavaIOQuiz({onBack,onComplete}) {
  const [index,setIndex]=useState(0);
  const [answers,setAnswers]=useState({});
  const [submitted,setSubmitted]=useState(false);
  const q=javaIOQuestions[index];
  const chosen=answers[index]||[];
  const isCorrect=(question,i)=>{const selected=answers[i]||[];const expected=Array.isArray(question.answer)?question.answer:[question.answer];return selected.length===expected.length && selected.every(x=>expected.includes(x));};
  const score=javaIOQuestions.filter(isCorrect).length;
  const expected=Array.isArray(q.answer)?q.answer:[q.answer];
  return <div className="java-quiz"><button className="back-button" onClick={onBack}>← Back to Input & Output</button><p className="lesson-number">JAVA INPUT & OUTPUT · KNOWLEDGE CHECK</p><h1>Input & Output Quiz</h1><p className="lesson-intro">Ten questions. The final question has multiple correct answers.</p>
    {submitted && <section className="lesson-card intro-section java-quiz-score"><h2>Your score: {score} / 10</h2><p>Review your answers, or retake the quiz.</p></section>}
    <section className="lesson-card intro-section"><span className="subject-label">QUESTION {index+1} OF 10 {q.multi?'· SELECT ALL THAT APPLY':''}</span><h2>{q.question}</h2>
      <div className="java-quiz-options">{q.options.map((option,i)=>{const selected=chosen.includes(i);const status=submitted?(expected.includes(i)?'correct':selected?'incorrect':''):selected?'selected':'';return <button key={i} className={`java-quiz-option ${status}`} disabled={submitted} onClick={()=>setAnswers(old=>({...old,[index]:q.multi?(selected?chosen.filter(x=>x!==i):[...chosen,i]):[i]}))}><span>{q.multi?(selected?'☑':'☐'):String.fromCharCode(65+i)+'.'}</span> {option}</button>;})}</div>
      {submitted && <div className="java-quiz-feedback"><strong>{isCorrect(q,index)?'✓ Correct':'✗ Incorrect'}</strong><p>{q.explanation}</p></div>}
      <div className="java-quiz-controls"><button className="back-button" disabled={index===0} onClick={()=>setIndex(i=>i-1)}>← Previous</button>{submitted?<button className="primary-button" onClick={()=>{setIndex(0);setAnswers({});setSubmitted(false);}}>Retake Quiz ↻</button>:index===9?<button className="primary-button" onClick={()=>{setSubmitted(true);onComplete();}}>Submit Quiz →</button>:<button className="primary-button" onClick={()=>setIndex(i=>i+1)}>Next Question →</button>}{submitted && index<9 && <button className="back-button" onClick={()=>setIndex(i=>i+1)}>Next Answer →</button>}</div>
    </section></div>;
}

function JavaIOMistake({title,wrong,fix,explanation}) {
  const [show,setShow]=useState(false);
  return <div className="java-io-mistake"><h3>{title}</h3><div className="java-io-wrong"><small>FIND THE MISTAKE</small><pre>{wrong}</pre></div><button className="back-button" onClick={()=>setShow(v=>!v)}>{show?'Hide Fix':'Show Fix →'}</button>{show && <div className="java-io-fix"><small>✓ CORRECTED CODE</small><pre>{fix}</pre><p>{explanation}</p></div>}</div>;
}

function JavaInputOutput({onStartQuiz}) {
  const [flow,setFlow]=useState(0);
  return <>
    <p className="lesson-number">LESSON 02 · JAVA FUNDAMENTALS</p><h1>Input & Output</h1><p className="lesson-intro">See how Java receives information, stores values, and prints results — one step at a time.</p>
    <section className="lesson-card intro-section"><span className="subject-label">01 · OUTPUT</span><h2>What is Output?</h2><p><strong>Definition:</strong> Output is information produced by a program and presented to the user or another system.</p><p>Simply put: output means showing the result.</p><div className="java-io-compare"><div><code>System.out.print("Hi ");</code><small>Stays on the same line</small></div><div><code>System.out.println("Java");</code><small>Moves to the next line</small></div></div><div className="java-io-terminal"><div>● OUTPUT PREVIEW</div><pre>Hi Java<span className="java-io-cursor">▌</span></pre></div></section>
    <section className="lesson-card intro-section"><span className="subject-label">02 · INPUT</span><h2>What is Input?</h2><p><strong>Definition:</strong> Input is data provided to a program for processing.</p><p>Simply put: input means giving information to a program — like entering your age or two numbers.</p><div className="java-io-flow"><div className="java-io-flow-box">USER INPUT</div><span className="java-io-arrow">→</span><div className="java-io-flow-box">JAVA VARIABLE</div><span className="java-io-arrow">→</span><div className="java-io-flow-box">OUTPUT</div></div></section>
    <section className="lesson-card intro-section"><span className="subject-label">03 · SCANNER</span><h2>Understanding Scanner</h2><p><code>Scanner</code> is a Java class commonly used to read keyboard input.</p><div className="java-io-snippets"><div><code>import java.util.Scanner;</code><p>Make Scanner available.</p></div><div><code>Scanner sc = new Scanner(System.in);</code><p>Create a Scanner connected to keyboard input.</p></div><div><code>int age = sc.nextInt();</code><p>Read an integer into age.</p></div></div><div className="java-io-methods"><div><strong>Method</strong><strong>Reads</strong></div>{[['nextInt()','An integer'],['nextDouble()','A decimal'],['next()','One word'],['nextLine()','An entire line']].map(([method,description])=><div key={method}><code>{method}</code><span>{description}</span></div>)}</div><p className="java-io-note">Tip: nextInt() leaves the line ending behind, which can affect a following nextLine() call.</p></section>
    <section className="lesson-card intro-section"><span className="subject-label">04 · DATA FLOW</span><h2>Input vs Output — Visual Data Flow</h2><p>Click through how a value travels through a Java program.</p><div className="java-io-flow">{['User enters 25','num = 25','Process value','Print 25'].map((name,i)=><div key={name} className={`java-io-flow-box ${i===flow?'lit':''}`}>{name}</div>)}</div><div className="java-io-controls"><button className="back-button" onClick={()=>setFlow(s=>(s+3)%4)}>← Previous</button><button className="back-button" onClick={()=>setFlow(0)}>Restart</button><button className="primary-button" onClick={()=>setFlow(s=>(s+1)%4)}>Next →</button></div></section>
    <section className="lesson-card intro-section"><span className="subject-label">05 · FIVE INTERACTIVE PROGRAMS</span><h2>Watch Java Execute</h2><p>Change the inputs and follow the highlighted code, variable boxes, calculation, and terminal.</p>{javaIOPrograms.map((program,i)=><div className="java-io-program" key={program.title}><span className="subject-label">PROGRAM {i+1} OF 5</span><h3>{program.title}</h3><p>{program.objective}</p><JavaIOVisualizer program={program} number={i}/></div>)}</section>
    <section className="lesson-card intro-section"><span className="subject-label">06 · COMMON MISTAKES</span><h2>Find the Mistake</h2><div className="java-io-mistakes"><JavaIOMistake title="Missing Scanner import" wrong={'Scanner sc = new Scanner(System.in);'} fix={'import java.util.Scanner;\nScanner sc = new Scanner(System.in);'} explanation="Import java.util.Scanner before using Scanner in a normal Java file."/><JavaIOMistake title="Incorrect capitalization" wrong={'system.out.println("Hello");'} fix={'System.out.println("Hello");'} explanation="Java is case-sensitive: System starts with an uppercase S."/><JavaIOMistake title="Scanner object not created" wrong={'int age = sc.nextInt();'} fix={'Scanner sc = new Scanner(System.in);\nint age = sc.nextInt();'} explanation="Create the Scanner object before calling sc.nextInt()."/></div></section>
    <section className="lesson-card intro-section"><span className="subject-label">07 · KNOWLEDGE CHECK</span><h2>Ready for the Quiz?</h2><p>Ten questions, including one select-all-that-apply question.</p><button className="primary-button" onClick={onStartQuiz}>Start Quiz →</button></section>
  </>;
}

function Introduction({ onStartQuiz }) {
  return (
    <>
      <p className="lesson-number">LESSON 01 · JAVA FUNDAMENTALS</p>
      <h1>Introduction to Programming</h1>
      <p className="lesson-intro">Understand the basics of programming, meet Java, and see how your first program works.</p>

      <section className="lesson-card intro-section">
        <span className="subject-label">01 · THE BASICS</span>
        <h2>What is Programming?</h2>
        <h3>Definition</h3>
        <p><strong>Programming</strong> is the process of writing instructions that tell a computer how to perform a task.</p>
        <h3>Let's Understand</h3>
        <p>Imagine your teacher gives you the marks of 1,000 students and asks you to calculate their total. Doing it manually takes time. Instead, you can write instructions for a computer to do the calculation.</p>
        <div className="intro-flow">
          <span>You write instructions</span><span>→</span><span>Computer follows them</span><span>→</span><span>You get the result</span>
        </div>
        <p><strong>Remember:</strong> The computer follows the instructions you give it. These instructions form a program.</p>
      </section>

      <section className="lesson-card intro-section">
        <span className="subject-label">02 · THE LANGUAGE</span>
        <h2>Meet Java</h2>
        <h3>What is Java?</h3>
        <p>Java is a general-purpose programming language used to build applications, backend services, and other software.</p>
        <p>Java source code is compiled into <strong>bytecode</strong>. A compatible Java Virtual Machine can execute that bytecode on different operating systems.</p>
        <h3>Why learn Java?</h3>
        <p>Java teaches the same core programming ideas as C++: variables, conditions, loops, methods, arrays, and problem solving. The syntax and some language rules are different.</p>
      </section>

      <section className="lesson-card intro-section">
        <span className="subject-label">03 · EXECUTION</span>
        <h2>How Java Code Becomes Output</h2>
        <p>First you write a <code>.java</code> source file. The Java compiler (<code>javac</code>) turns it into bytecode in a <code>.class</code> file. The JVM runs the bytecode.</p>
        <div className="intro-flow">
          <span>Java source</span><span>→</span><span>Compiler</span><span>→</span><span>Bytecode</span><span>→</span><span>JVM</span><span>→</span><span>Output</span>
        </div>
        <h3>JDK vs JVM</h3>
        <p><strong>JDK (Java Development Kit):</strong> tools for developing Java programs, including the compiler.</p>
        <p><strong>JVM (Java Virtual Machine):</strong> the runtime that executes Java bytecode.</p>
      </section>

      <section className="lesson-card intro-section">
        <span className="subject-label">04 · FIRST PROGRAM</span>
        <h2>Your First Java Program</h2>
        <p>Let's display a message using Java. Save this as <code>Main.java</code>.</p>
        <div className="intro-code"><pre><code>{program.join("\n")}</code></pre></div>
        <h3>Output</h3>
        <div className="intro-output"><pre>Hello, World!</pre></div>
        <h3>Understand Each Line</h3>
        <ol className="java-explanation-list">
          <li><code>public class Main</code> declares the class named Main.</li>
          <li><code>public static void main(String[] args)</code> is the program's entry point.</li>
          <li><code>System.out.println(...)</code> prints the message and adds a newline.</li>
          <li>The closing braces end the method and class.</li>
        </ol>
      </section>

      <ExecutionVisualizer />

      <section className="lesson-card intro-section">
        <span className="subject-label">05 · SYNTAX MISTAKES</span>
        <h2>Common Beginner Mistakes</h2>
        <h3>1. Missing semicolon</h3>
        <div className="intro-code"><pre><code>{'System.out.println("Hello")'}</code></pre></div>
        <p>Java print statements need a semicolon at the end: <code>;</code>.</p>
        <h3>2. Incorrect capitalization</h3>
        <div className="intro-code"><pre><code>{'system.out.println("Hello");'}</code></pre></div>
        <p>Java is case-sensitive. Use <code>System</code>, not <code>system</code>.</p>
        <h3>3. Missing closing brace</h3>
        <p>Every opening <code>{"{"}</code> must have a matching closing <code>{"}"}</code>.</p>
      </section>

      <section className="lesson-card intro-section intro-quiz-section">
        <span className="subject-label">06 · KNOWLEDGE CHECK</span>
        <h2>Ready to Test Your Understanding?</h2>
        <p>Answer five basic questions about what you've learned.</p>
        <button className="primary-button" onClick={onStartQuiz}>Start Quiz →</button>
      </section>
    </>
  );
}

export default function JavaFundamentals({ onBack }) {
  const [activeTopic, setActiveTopic] = useState("introduction");
  const [showIntroQuiz, setShowIntroQuiz] = useState(false);
  const [showIOQuiz, setShowIOQuiz] = useState(false);
  const [showVariablesQuiz, setShowVariablesQuiz] = useState(false);
  const [showOperatorsQuiz, setShowOperatorsQuiz] = useState(false);
  const [showConditionsQuiz, setShowConditionsQuiz] = useState(false);
  const [completed, setCompleted] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("codequest-java-reviewed") || "[]");
      return Array.isArray(stored) ? stored : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try { localStorage.setItem("codequest-java-reviewed", JSON.stringify(completed)); } catch { /* browser storage unavailable */ }
  }, [completed]);

  const chooseTopic = id => {
    setActiveTopic(id);
    setShowIntroQuiz(false);
    setShowIOQuiz(false);
    setShowVariablesQuiz(false);
    setShowOperatorsQuiz(false);
    setShowConditionsQuiz(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const nextTopic = topics.find(([id]) => !completed.includes(id))?.[0] || "introduction";
  const currentIndex = topics.findIndex(([id]) => id === activeTopic);

  return (
    <div className="course-screen java-fundamentals-screen">
      <header className="course-header">
        <div className="logo"><span>&lt;/&gt;</span> CODEQUEST</div>
        <button className="back-button" onClick={onBack}>← Back to Languages</button>
      </header>

      <div className="course-layout">
        <aside className="course-sidebar">
          <p className="course-label">JAVA FUNDAMENTALS</p>
          <h2>Programming Basics</h2>
          <div className="cq-progress-mini">
            <strong>{completed.length} / {topics.length} lessons reviewed</strong>
            <div className="cq-progress-track">
              <span style={{ width: `${100 * completed.length / topics.length}%` }} />
            </div>
            <small>Java progress saved on this browser</small>
            <button className="cq-continue" onClick={() => chooseTopic(nextTopic)}>Continue Learning →</button>
          </div>
          <div className="lesson-list">
            {topics.map(([id, name], i) => (
              <button key={id} className={`lesson-item ${activeTopic === id ? "active" : ""}`} onClick={() => chooseTopic(id)}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {name}
                {completed.includes(id) && <span className="cq-done" aria-label="Reviewed">✓</span>}
              </button>
            ))}
          </div>
        </aside>

        <main className="introduction-content cq-embedded-lesson">
          {activeTopic === "introduction" ? (
            showIntroQuiz ? (
              <IntroQuiz
                onBack={() => setShowIntroQuiz(false)}
                onComplete={() => setCompleted(old => old.includes("introduction") ? old : [...old, "introduction"])}
              />
            ) : (
              <Introduction onStartQuiz={() => setShowIntroQuiz(true)} />
            )
          ) : activeTopic === "io" ? (
            showIOQuiz ? (
              <JavaIOQuiz onBack={() => setShowIOQuiz(false)} onComplete={() => setCompleted(old => old.includes("io") ? old : [...old,"io"])} />
            ) : (
              <JavaInputOutput onStartQuiz={() => {setShowIOQuiz(true);window.scrollTo({top:0,behavior:'smooth'});}} />
            )
          ) : activeTopic === "variables" ? (
            showVariablesQuiz ? (
              <JavaVariablesQuiz onBack={() => setShowVariablesQuiz(false)} onComplete={() => setCompleted(old => old.includes("variables") ? old : [...old, "variables"])} />
            ) : (
              <JavaVariablesLesson onStartQuiz={() => {setShowVariablesQuiz(true);window.scrollTo({top:0,behavior:'smooth'});}} />
            )
          ) : activeTopic === "operators" ? (
            showOperatorsQuiz ? (
              <JavaOperatorsQuiz onBack={() => setShowOperatorsQuiz(false)} onComplete={() => setCompleted(old => old.includes("operators") ? old : [...old,"operators"])} />
            ) : (
              <JavaOperatorsLesson onStartQuiz={() => {setShowOperatorsQuiz(true);window.scrollTo({top:0,behavior:'smooth'});}} />
            )
          ) : activeTopic === "conditions" ? (
            showConditionsQuiz ? (
              <JCQuiz onBack={() => setShowConditionsQuiz(false)} onComplete={() => setCompleted(old => old.includes("conditions") ? old : [...old,"conditions"])} />
            ) : (
              <JavaConditionsLesson onStartQuiz={() => {setShowConditionsQuiz(true);window.scrollTo({top:0,behavior:'smooth'});}} />
            )
          ) : (
            <StudyLesson key={activeTopic} lesson={javaExtraLessons.find(l=>l.id===activeTopic)} language="java" courseTitle="Java Fundamentals" number={currentIndex+1} onComplete={()=>setCompleted(old=>old.includes(activeTopic)?old:[...old,activeTopic])} />
          )}
        </main>
      </div>
    </div>
  );
}
