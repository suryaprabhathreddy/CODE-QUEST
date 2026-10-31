import DSADashboard from "./DSAdashboard";
import JavaFundamentals from "./JavaFundamentals";
import "./CODEQUEST_Visualizer_Theme.css";
import "./CODEQUEST_Conditions_Syntax_Flow_Mistakes.css";
import { useState, useEffect, useRef, Fragment } from "react";


// Guided execution: these are simulated, predefined steps, not a C++ compiler.
const walkthroughs = {
 variables: {code:['int a = 10;','a = 20;','cout << a;'],steps:[['int a = 10;','a = 10','A memory box named a receives 10.'],['a = 20;','a = 20','Assignment replaces the previous value.'],['cout << a;','Output: 20','The current value of a is displayed.']]},
 datatypes: {code:['int count = 3;','double price = 2.5;','cout << count + price;'],steps:[['int count = 3;','count = 3','An integer stores a whole number.'],['double price = 2.5;','price = 2.5','A double can represent fractional values.'],['cout << count + price;','Output: 5.5','The sum has a fractional part.']]},
 operators: {code:['int a = 8;','int b = 3;','cout << a % b;'],steps:[['int a = 8;','a = 8','Store the first number.'],['int b = 3;','b = 3','Store the second number.'],['cout << a % b;','Output: 2','% finds the remainder when 8 is divided by 3.']]},
 conditions: {code:['int age = 18;','if (age >= 18)','    cout << "Eligible";','else','    cout << "Not eligible";'],steps:[['int age = 18;','age = 18','The program stores the age.'],['if (age >= 18)','18 >= 18 → true','The condition evaluates to true.'],['    cout << "Eligible";','Output: Eligible','Only the true branch runs.']]},
 loops: {code:['for (int i = 1; i <= 3; i++) {','    cout << i;','}'],steps:[['for (int i = 1; i <= 3; i++) {','i = 1','The first condition 1 <= 3 is true.'],['    cout << i;','Output: 1','Print 1, then increment i.'],['for (int i = 1; i <= 3; i++) {','i = 2','The condition 2 <= 3 is true.'],['    cout << i;','Output: 12','Print 2, then increment i.'],['for (int i = 1; i <= 3; i++) {','i = 3','The condition 3 <= 3 is true.'],['    cout << i;','Output: 123','Print 3, then increment i.'],['for (int i = 1; i <= 3; i++) {','i = 4','The condition 4 <= 3 is false. The loop ends.']]},
 functions: {code:['int twice(int n) {','    return n * 2;','}','cout << twice(7);'],steps:[['cout << twice(7);','Call twice(7)','The caller passes 7 as an argument.'],['int twice(int n) {','n = 7','The parameter n receives the argument.'],['    return n * 2;','Return 14','The function calculates 7 × 2.'],['cout << twice(7);','Output: 14','The caller displays the returned value.']]},
 arrays: {code:['int nums[] = {10, 20, 30};','cout << nums[0];','cout << nums[2];'],steps:[['int nums[] = {10, 20, 30};','[0]=10  [1]=20  [2]=30','Array positions begin at index 0.'],['cout << nums[0];','Output: 10','Index 0 selects the first element.'],['cout << nums[2];','Output: 1030','Index 2 selects the third element; no space was printed.']]},
 strings: {code:['string word = "cat";','cout << word[0];','cout << word[2];'],steps:[['string word = "cat";','word = cat','The string stores three characters.'],['cout << word[0];','Output: c','The first character is at index 0.'],['cout << word[2];','Output: ct','The third character is at index 2.']]},
 pointers: {code:['int x = 9;','int* p = &x;','*p = 12;','cout << x;'],steps:[['int x = 9;','x = 9','Create the integer x.'],['int* p = &x;','p → x (illustrative address)','p stores the address of x. This is a diagram, not a real address.'],['*p = 12;','x = 12','Dereferencing p changes the value stored in x.'],['cout << x;','Output: 12','The updated value is printed.']]},
 stl: {code:['vector<int> v = {2, 4};','v.push_back(6);','v.pop_back();','cout << v.size();'],steps:[['vector<int> v = {2, 4};','[2, 4]','Create a vector containing two elements.'],['v.push_back(6);','[2, 4, 6]','push_back appends 6 to the end.'],['v.pop_back();','[2, 4]','pop_back removes the last element.'],['cout << v.size();','Output: 2','size returns the number of elements.']]}
};
function ExecutionVisualizer({topic}) {
 const [step,setStep]=useState(0);
 const example=walkthroughs[topic];
 useEffect(()=>setStep(0),[topic]);
 if(!example)return null;
 const current=example.steps[step];
 return <section className="lesson-card cq-execution">
  <span className="subject-label">INTERACTIVE · EXECUTION VISUALIZER</span>
  <h2>Watch the Program Run</h2>
  <p>Use Next Step to follow the code. This is a guided simulation, not a live C++ compiler.</p>
  <div className="cq-viz-top"><span className="cq-viz-count">Execution progress</span><span className="cq-viz-count">Step {step+1} / {example.steps.length}</span></div>
  <div className="cq-viz-track"><span style={{width:`${(step+1)/example.steps.length*100}%`}} /></div>
  <div className="cq-execution-grid">
   <div className="cq-viz-editor"><div className="cq-viz-editor-head"><span>main.cpp</span><span>C++</span></div>
    <div className="cq-code-lines">{example.code.map((line,i)=><div key={i} className={line===current[0]?'cq-code-active':''}><span>{i+1}</span><code>{line}</code></div>)}</div>
   </div>
   <div className="cq-viz-right">
    <div className="cq-execution-state"><small>CURRENT OPERATION</small><strong>{current[1]}</strong><p>{current[2]}</p></div>
    <div className="cq-viz-terminal"><div className="cq-viz-terminal-head"><span className="cq-viz-dot"/>Program state</div><pre>{current[1]}</pre></div>
   </div>
  </div>
  <div className="cq-execution-controls"><button className="back-button" disabled={step===0} onClick={()=>setStep(n=>n-1)}>← Previous</button><button className="back-button" onClick={()=>setStep(0)}>Reset</button><button className="primary-button" disabled={step===example.steps.length-1} onClick={()=>setStep(n=>n+1)}>Next Step →</button></div>
 </section>;
}

// Guided simulation for the exact student-information C++ example (not a compiler).
const studentCode = ["#include <iostream>", "#include <string>", "using namespace std;", "", "int main() {", "    // Student information", "    string name = \"Rahul\";", "    int age = 20;", "    float percentage = 87.5f;", "    double fees = 125000.50;", "    char grade = 'A';", "    bool passed = true;", "", "    cout << \"Student Name: \" << name << endl;", "    cout << \"Age: \" << age << endl;", "    cout << \"Percentage: \" << percentage << endl;", "    cout << \"Fees: \" << fees << endl;", "    cout << \"Grade: \" << grade << endl;", "    cout << \"Passed: \" << boolalpha << passed << endl;", "", "    return 0;", "}"];
const studentSteps = [
  { line: 6, memory: {name:'"Rahul"'}, output:[], explanation:'string name stores the student name as text.' },
  { line: 7, memory: {name:'"Rahul"',age:'20'}, output:[], explanation:'int age stores a whole number.' },
  { line: 8, memory: {name:'"Rahul"',age:'20',percentage:'87.5f'}, output:[], explanation:'float percentage stores a floating-point value. The f suffix makes the literal a float.' },
  { line: 9, memory: {name:'"Rahul"',age:'20',percentage:'87.5f',fees:'125000.50'}, output:[], explanation:'double fees stores a floating-point value with typically greater precision than float.' },
  { line:10, memory: {name:'"Rahul"',age:'20',percentage:'87.5f',fees:'125000.50',grade:"'A'"}, output:[], explanation:'char grade stores a single character enclosed in single quotes.' },
  { line:11, memory: {name:'"Rahul"',age:'20',percentage:'87.5f',fees:'125000.50',grade:"'A'",passed:'true'}, output:[], explanation:'bool passed stores true or false.' },
  { line:13, output:['Student Name: Rahul'], explanation:'cout displays the name and endl starts a new line.' },
  { line:14, output:['Student Name: Rahul','Age: 20'], explanation:'cout displays the integer age.' },
  { line:15, output:['Student Name: Rahul','Age: 20','Percentage: 87.5'], explanation:'cout displays the float value.' },
  { line:16, output:['Student Name: Rahul','Age: 20','Percentage: 87.5','Fees: 125000'], explanation:'Default cout precision is 6 significant digits, so 125000.50 is displayed as 125000 (not 125000.50).' },
  { line:17, output:['Student Name: Rahul','Age: 20','Percentage: 87.5','Fees: 125000','Grade: A'], explanation:'cout displays the character.' },
  { line:18, output:['Student Name: Rahul','Age: 20','Percentage: 87.5','Fees: 125000','Grade: A','Passed: true'], explanation:'boolalpha displays true instead of 1.' }
];
function StudentVariablesVisualizer(){
  const [step,setStep]=useState(0);
  const current=studentSteps[step];
  const memory=current.memory || studentSteps[5].memory;
  const types={name:'string',age:'int',percentage:'float',fees:'double',grade:'char',passed:'bool'};
  return <section className="lesson-card cq-execution">
    <span className="subject-label">04 · INTERACTIVE VISUALIZER</span>
    <h2>Student Information · Memory & Output</h2>
    <p>Follow your student-information C++ program, one statement at a time. This is a guided simulation, not a live compiler.</p>
    <div className="cq-viz-top"><span className="cq-viz-count">Execution progress</span><span className="cq-viz-count">Step {step+1} / {studentSteps.length}</span></div>
    <div className="cq-viz-track"><span style={{width:`${(step+1)/studentSteps.length*100}%`}} /></div>
    <div className="cq-viz-layout">
      <div className="cq-viz-editor"><div className="cq-viz-editor-head"><span>main.cpp</span><span>C++</span></div><div className="cq-code-lines">{studentCode.map((line,i)=><div key={i} ref={el=>{if(el&&i===current.line)el.scrollIntoView({block:'nearest',behavior:'smooth'});}} className={i===current.line?'cq-code-active':''}><span>{i+1}</span><code>{line||' '}</code></div>)}</div></div>
      <div className="cq-viz-right">
        <div className="cq-execution-state"><small>CURRENT OPERATION</small><p>{current.explanation}</p></div>
        <div className="cq-viz-panel"><h3>Variables in memory</h3><div className="cq-viz-memory">{Object.entries(memory).map(([name,value])=><div key={name} className="cq-viz-memory-item"><small>{types[name]}</small><strong>{name}</strong><code>{value}</code></div>)}</div></div>
      </div>
    </div>
    <div className="cq-viz-terminal" style={{marginTop:14}}><div className="cq-viz-terminal-head"><span className="cq-viz-dot"/>Console output</div><pre>{current.output.join('\n')||'Waiting for cout...'}</pre></div>
    <div className="cq-execution-controls"><button className="back-button" disabled={step===0} onClick={()=>setStep(n=>n-1)}>← Previous</button><button className="back-button" onClick={()=>setStep(0)}>Reset</button><button className="primary-button" disabled={step===studentSteps.length-1} onClick={()=>setStep(n=>n+1)}>Next Step →</button></div>
  </section>;
}

const operatorGroups = [
  {title:"Arithmetic Operators",definition:"Perform mathematical calculations on numeric values.",operators:[{"symbol": "+", "meaning": "Adds two values: 10 + 3 gives 13."}, {"symbol": "-", "meaning": "Subtracts the right value from the left: 10 - 3 gives 7."}, {"symbol": "*", "meaning": "Multiplies two values: 10 * 3 gives 30."}, {"symbol": "/", "meaning": "Divides values. With two ints, 10 / 3 gives 3 because the fractional part is discarded."}, {"symbol": "%", "meaning": "Finds the remainder after integer division: 10 % 3 gives 1."}],code:"#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 10, b = 3;\n\n    cout << a + b << endl; // 13\n    cout << a - b << endl; // 7\n    cout << a * b << endl; // 30\n    cout << a / b << endl; // 3\n    cout << a % b << endl; // 1\n\n    return 0;\n}",output:"13\n7\n30\n3\n1",note:"Remember: / is division, while % gives the remainder. Division by zero is invalid."},
  {title:"Relational Operators",definition:"Compare two values and produce a Boolean result (true or false).",operators:[{"symbol": "==", "meaning": "Checks whether two values are equal."}, {"symbol": "!=", "meaning": "Checks whether two values are different."}, {"symbol": ">", "meaning": "Checks whether the left value is greater."}, {"symbol": "<", "meaning": "Checks whether the left value is smaller."}, {"symbol": ">=", "meaning": "Checks whether the left value is greater than or equal to the right."}, {"symbol": "<=", "meaning": "Checks whether the left value is less than or equal to the right."}],code:"#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 10, b = 5;\n\n    cout << (a == b) << endl; // 0\n    cout << (a != b) << endl; // 1\n    cout << (a > b) << endl;  // 1\n    cout << (a < b) << endl;  // 0\n    cout << (a >= b) << endl; // 1\n    cout << (a <= b) << endl; // 0\n\n    return 0;\n}",output:"0\n1\n1\n0\n1\n0",note:"By default, cout prints false as 0 and true as 1. Use boolalpha to print words instead."},
  {title:"Logical Operators",definition:"Combine or reverse Boolean conditions.",operators:[{"symbol": "&&", "meaning": "Logical AND: true only when both conditions are true."}, {"symbol": "||", "meaning": "Logical OR: true when at least one condition is true."}, {"symbol": "!", "meaning": "Logical NOT: reverses true to false and false to true."}],code:"#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 10, b = 5;\n\n    cout << (a > 5 && b < 10) << endl; // 1\n    cout << (a < 5 || b < 10) << endl; // 1\n    cout << !(a > 5) << endl;         // 0\n\n    return 0;\n}",output:"1\n1\n0",note:"&& and || short-circuit: C++ may skip the right condition when the left already determines the answer."},
  {title:"Assignment Operators",definition:"Store a value in a variable or update its existing value.",operators:[{"symbol": "=", "meaning": "Assigns a value: a = 10 stores 10."}, {"symbol": "+=", "meaning": "Adds and assigns: a += 5 means a = a + 5."}, {"symbol": "-=", "meaning": "Subtracts and assigns: a -= 3 means a = a - 3."}, {"symbol": "*=", "meaning": "Multiplies and assigns: a *= 2 means a = a * 2."}, {"symbol": "/=", "meaning": "Divides and assigns: a /= 4 means a = a / 4."}, {"symbol": "%=", "meaning": "Stores the remainder: a %= 4 means a = a % 4."}],code:"#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 10;\n\n    cout << a << endl; // 10\n\n    a += 5;\n    cout << a << endl; // 15\n\n    a -= 3;\n    cout << a << endl; // 12\n\n    a *= 2;\n    cout << a << endl; // 24\n\n    a /= 4;\n    cout << a << endl; // 6\n\n    a %= 4;\n    cout << a << endl; // 2\n\n    return 0;\n}",output:"10\n15\n12\n24\n6\n2",note:"= assigns a value; == compares values. Do not confuse them in if conditions."},
  {title:"Increment and Decrement Operators",definition:"Increase or decrease a variable by exactly one. Prefix and postfix forms differ when their value is used in an expression.",operators:[{"symbol": "a++", "meaning": "Post-increment: uses the old value, then adds 1."}, {"symbol": "++a", "meaning": "Pre-increment: adds 1 first, then uses the new value."}, {"symbol": "a--", "meaning": "Post-decrement: uses the old value, then subtracts 1."}, {"symbol": "--a", "meaning": "Pre-decrement: subtracts 1 first, then uses the new value."}],code:"#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 5;\n\n    cout << a++ << endl; // 5\n    cout << a << endl;   // 6\n\n    cout << ++a << endl; // 7\n\n    cout << a-- << endl; // 7\n    cout << a << endl;   // 6\n\n    cout << --a << endl; // 5\n\n    return 0;\n}",output:"5\n6\n7\n7\n6\n5",note:"a++ and ++a both increase a, but they return different values when used inside a larger expression."},
  {title:"Bitwise Operators",definition:"Operate on the individual binary digits (bits) of integer values.",operators:[{"symbol": "&", "meaning": "Bitwise AND: a bit is 1 only if both input bits are 1."}, {"symbol": "|", "meaning": "Bitwise OR: a bit is 1 if either input bit is 1."}, {"symbol": "^", "meaning": "Bitwise XOR: a bit is 1 if the input bits differ."}, {"symbol": "~", "meaning": "Bitwise NOT: flips every bit in the integer representation."}, {"symbol": "<<", "meaning": "Left shift: moves bits to the left by the specified positions."}, {"symbol": ">>", "meaning": "Right shift: moves bits to the right by the specified positions."}],code:"#include <iostream>\nusing namespace std;\n\nint main() {\n    unsigned int a = 5, b = 3;\n\n    cout << (a & b) << endl;  // 1\n    cout << (a | b) << endl;  // 7\n    cout << (a ^ b) << endl;  // 6\n    cout << (~a) << endl;     // Bitwise NOT\n    cout << (a << 1) << endl; // 10\n    cout << (a >> 1) << endl; // 2\n\n    return 0;\n}",output:"1\n7\n6\n4294967290 (on a 32-bit unsigned int)\n10\n2",note:"~a depends on the width of unsigned int. With 32 bits, ~5 is 4294967290; other widths give different values."},
];

function OperatorsLesson({onQuiz}) {
  return <>
    <p className="lesson-number">LESSON 04 · C / C++ FUNDAMENTALS</p>
    <h1>Operators</h1>
    <p className="lesson-intro">Understand what each operator does, see a complete C++ example, and check the actual output.</p>
    <section className="lesson-card intro-section cq-new-topic">
      <span className="subject-label">01 · DEFINITION</span>
      <h2>What are operators?</h2>
      <p>An operator is a symbol that instructs C++ to perform an operation on one or more values (operands). Operators can calculate, compare, combine conditions, update variables, or manipulate bits.</p>
      <p>For example, in <code>10 + 3</code>, <code>+</code> is the operator, and <code>10</code> and <code>3</code> are operands.</p>
    </section>
    <section className="lesson-card intro-section cq-new-topic">
      <span className="subject-label">02 · OPERATOR CATEGORIES</span>
      <h2>Six Types of Operators</h2>
      <p>Arithmetic, Relational, Logical, Assignment, Increment/Decrement, and Bitwise. Each section below explains the individual symbols and shows their output.</p>
    </section>
    {operatorGroups.map((group,i)=><section className="lesson-card intro-section cq-new-topic" key={group.title}>
      <span className="subject-label">{String(i+3).padStart(2,"0")} · OPERATOR TYPE</span>
      <h2>{i+1}. {group.title}</h2>
      <p>{group.definition}</p>
      <h3>What each operator does</h3>
      <div style={{display:"grid",gap:10,margin:"16px 0 22px"}}>
        {group.operators.map(op=><div key={op.symbol} style={{display:"flex",alignItems:"flex-start",gap:16,padding:"12px 14px",background:"#171b2d",border:"1px solid #30354d",borderRadius:10}}>
          <code style={{color:"#c4b5fd",minWidth:52,fontWeight:700}}>{op.symbol}</code>
          <span>{op.meaning}</span>
        </div>)}
      </div>
      <h3>Complete C++ code</h3>
      <pre className="cq-topic-code"><code>{group.code}</code></pre>
      <h3>Output</h3>
      <pre className="cq-topic-code" style={{color:"#9ae6b4",background:"#0b1320"}}><code>{group.output}</code></pre>
      <p className="cq-topic-note"><strong>Remember:</strong> {group.note}</p>
    </section>)}
    <section className="lesson-card intro-section intro-quiz-section cq-new-topic">
      <span className="subject-label">09 · KNOWLEDGE CHECK</span>
      <h2>Test Your Understanding</h2>
      <p>Answer the operators quiz and review explanations for your choices.</p>
      <button className="primary-button" onClick={onQuiz}>Start Quiz →</button>
    </section>
  </>;
}


const conditionExamples = [{"title": "If / Else — Voting Eligibility", "definition": "An if statement executes a block when its condition is true. An optional else block runs when that condition is false.", "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int age = 19;\n\n    if (age >= 18) {\n        cout << \"Eligible to vote\";\n    }\n    else {\n        cout << \"Not eligible to vote\";\n    }\n\n    return 0;\n}", "output": "Eligible to vote", "explanation": ["int age = 19; — Store 19 in the age variable.", "if (age >= 18) — Compare 19 with 18. The condition is true.", "The if block runs and prints Eligible to vote. The else block is skipped."], "visualCode": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int age;\n    cout << \"Enter your age: \";\n    cin >> age;\n\n    if (age >= 18) {\n        cout << \"Eligible to vote\";\n    }\n    else {\n        cout << \"Not eligible to vote\";\n    }\n\n    return 0;\n}"}, {"title": "Else If Ladder — Student Grades", "definition": "An else if ladder checks conditions from top to bottom. Only the first matching branch executes.", "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int marks = 85;\n\n    if (marks < 0 || marks > 100) {\n        cout << \"Invalid marks\";\n    }\n    else if (marks >= 90) {\n        cout << \"Grade A\";\n    }\n    else if (marks >= 75) {\n        cout << \"Grade B\";\n    }\n    else if (marks >= 60) {\n        cout << \"Grade C\";\n    }\n    else if (marks >= 40) {\n        cout << \"Grade D\";\n    }\n    else {\n        cout << \"Fail\";\n    }\n\n    return 0;\n}", "output": "Grade B", "explanation": ["int marks = 85; — Store 85 in marks.", "85 is valid, but it is less than 90, so the first two conditions do not match.", "85 >= 75 is true. Print Grade B and skip all later branches."], "visualCode": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int marks;\n    cout << \"Enter your marks: \";\n    cin >> marks;\n\n    if (marks < 0 || marks > 100) {\n        cout << \"Invalid marks\";\n    }\n    else if (marks >= 90) {\n        cout << \"Grade A\";\n    }\n    else if (marks >= 75) {\n        cout << \"Grade B\";\n    }\n    else if (marks >= 60) {\n        cout << \"Grade C\";\n    }\n    else if (marks >= 40) {\n        cout << \"Grade D\";\n    }\n    else {\n        cout << \"Fail\";\n    }\n\n    return 0;\n}"}, {"title": "Nested If / Else — Login", "definition": "A nested if statement is an if statement inside another if or else block. It checks a second condition only after reaching the outer branch.", "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string username = \"admin\";\n    int password = 1234;\n\n    if (username == \"admin\") {\n        if (password == 1234) {\n            cout << \"Login successful\";\n        }\n        else {\n            cout << \"Incorrect password\";\n        }\n    }\n    else {\n        cout << \"Username not found\";\n    }\n\n    return 0;\n}", "output": "Login successful", "explanation": ["The username is admin and the password is 1234.", "The outer if checks the username and is true.", "The inner if checks the password and is true, so Login successful is printed."], "visualCode": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string username;\n    int password;\n    cout << \"Enter username: \";\n    cin >> username;\n    cout << \"Enter password: \";\n    cin >> password;\n\n    if (username == \"admin\") {\n        if (password == 1234) {\n            cout << \"Login successful\";\n        }\n        else {\n            cout << \"Incorrect password\";\n        }\n    }\n    else {\n        cout << \"Username not found\";\n    }\n\n    return 0;\n}"}, {"title": "Switch Case — Calculator", "definition": "A switch statement chooses a matching case based on one expression. break exits the switch; default handles values with no matching case.", "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    double a = 10, b = 5;\n    char op = '+';\n\n    switch (op) {\n        case '+':\n            cout << a + b;\n            break;\n\n        case '-':\n            cout << a - b;\n            break;\n\n        case '*':\n            cout << a * b;\n            break;\n\n        case '/':\n            if (b != 0) {\n                cout << a / b;\n            }\n            else {\n                cout << \"Cannot divide by zero\";\n            }\n            break;\n\n        default:\n            cout << \"Invalid operator\";\n    }\n\n    return 0;\n}", "output": "15", "explanation": ["a is 10, b is 5, and op is +.", "switch (op) finds the + case.", "cout prints 10 + 5 = 15. break prevents execution from continuing into another case."], "visualCode": "#include <iostream>\nusing namespace std;\n\nint main() {\n    double a, b;\n    char op;\n    cout << \"Enter two numbers: \";\n    cin >> a >> b;\n    cout << \"Enter operator (+, -, *, /): \";\n    cin >> op;\n\n    switch (op) {\n        case '+':\n            cout << a + b;\n            break;\n        case '-':\n            cout << a - b;\n            break;\n        case '*':\n            cout << a * b;\n            break;\n        case '/':\n            if (b != 0) {\n                cout << a / b;\n            }\n            else {\n                cout << \"Cannot divide by zero\";\n            }\n            break;\n        default:\n            cout << \"Invalid operator\";\n    }\n    return 0;\n}"}, {"title": "Ternary Operator — Larger Number", "definition": "The ternary operator (?:) chooses one of two expressions depending on whether a condition is true or false.", "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 20, b = 15;\n\n    int largest = (a > b) ? a : b;\n\n    cout << \"Larger number: \" << largest;\n\n    return 0;\n}", "output": "Larger number: 20", "explanation": ["a is 20 and b is 15.", "The condition (a > b) is true.", "The ternary expression selects a, stores 20 in largest, and prints the result."], "visualCode": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cout << \"Enter two numbers: \";\n    cin >> a >> b;\n\n    int largest = (a > b) ? a : b;\n    cout << \"Larger number: \" << largest;\n    return 0;\n}"}];

function conditionTrace(index, inputs) {
  const example = conditionExamples[index];
  const lines = example.visualCode.split("\n");
  const find = (fragment) => lines.findIndex(line => line.includes(fragment)) + 1;
  const trace = [];
  const push = (fragment, title, detail, memory, output = "", kind = "check") => trace.push({line: find(fragment),title,detail,memory:{...memory},output,kind});
  if(index===0){
    const age=Number(inputs.age), memory={age};
    push("cin >> age", "Read age from input", `cin reads ${age} into the age variable.`,memory,`Enter your age: ${age}\n`,"input");
    const pass=age>=18;
    push("if (age >= 18)","Evaluate the condition",`${age} >= 18 is ${pass ? "TRUE" : "FALSE"}. ${pass ? "Enter the if block." : "Skip the if block and enter else."}`,memory,"","condition");
    const result=pass?"Eligible to vote":"Not eligible to vote";
    push(pass?'cout << "Eligible':'cout << "Not eligible',"Print the result",result,memory,result,"output");
  } else if(index===1){
    const marks=Number(inputs.marks),memory={marks};
    push("cin >> marks","Read marks from input",`cin reads ${marks} into marks.`,memory,`Enter your marks: ${marks}\n`,"input");
    const checks=[['if (marks < 0',marks<0||marks>100,'Invalid marks'],['else if (marks >= 90)',marks>=90,'Grade A'],['else if (marks >= 75)',marks>=75,'Grade B'],['else if (marks >= 60)',marks>=60,'Grade C'],['else if (marks >= 40)',marks>=40,'Grade D']];
    let result='Fail';
    for(const [fragment,passed,grade] of checks){
      push(fragment,'Check the next condition',`${fragment.trim().replace(/\{$/,"").trim()} is ${passed ? "TRUE" : "FALSE"}. ${passed ? "Use this branch and skip the rest." : "Continue to the next condition."}`,memory,"","condition");
      if(passed){result=grade;break;}
    }
    push('cout << "'+result,'Print the grade',result,memory,result,'output');
  } else if(index===2){
    const username=inputs.username,password=Number(inputs.password),memory={username,password};
    push('cin >> username','Read username',`cin reads username "${username}".`,{username},`Enter username: ${username}\n`,'input');
    push('cin >> password','Read password',`cin reads password ${password}.`,memory,`Enter username: ${username}\nEnter password: ${password}\n`,'input');
    const ok=username==='admin';
    push('if (username == "admin")','Check username',`"${username}" == "admin" is ${ok ? "TRUE" : "FALSE"}.`,memory,'','condition');
    if(ok)push('if (password == 1234)','Check password',`${password} == 1234 is ${password===1234 ? "TRUE" : "FALSE"}.`,memory,'','condition');
    const result=!ok?'Username not found':password===1234?'Login successful':'Incorrect password';
    push('cout << "'+result,'Print login result',result,memory,result,'output');
  } else if(index===3){
    const a=Number(inputs.a),b=Number(inputs.b),op=inputs.op,memory={a,b,op};
    push('cin >> a >> b','Read the numbers',`cin reads a = ${a}, b = ${b}.`,{a,b},`Enter two numbers: ${a} ${b}\n`,'input');
    push('cin >> op','Read the operator',`cin reads operator '${op}'.`,memory,`Enter two numbers: ${a} ${b}\nEnter operator (+, -, *, /): ${op}\n`,'input');
    push('switch (op)','Select the matching case',`switch chooses ${['+','-','*','/'].includes(op) ? "case '"+op+"'" : 'default'}.`,memory,'','condition');
    if(op==='/')push('if (b != 0)',"Check division by zero",`b != 0 is ${b!==0 ? "TRUE" : "FALSE"}.`,memory,'','condition');
    const result=op==='+'?String(a+b):op==='-'?String(a-b):op==='*'?String(a*b):op==='/'?(b===0?'Cannot divide by zero':String(a/b)):'Invalid operator';
    const fragment=op==='+'?'cout << a + b':op==='-'?'cout << a - b':op==='*'?'cout << a * b':op==='/'?(b===0?'cout << "Cannot divide':'cout << a / b'):'cout << "Invalid operator';
    push(fragment,'Print calculator result',result,memory,result,'output');
    if(op!== '%' && ['+','-','*','/'].includes(op))push('break;','Leave the switch','break prevents falling through to later cases.',memory,result,'check');
  } else {
    const a=Number(inputs.a),b=Number(inputs.b),memory={a,b};
    push('cin >> a >> b','Read the numbers',`cin reads a = ${a} and b = ${b}.`,memory,`Enter two numbers: ${a} ${b}\n`,'input');
    const largest=a>b?a:b;
    push('int largest =','Evaluate ternary condition',`${a} > ${b} is ${a>b ? "TRUE" : "FALSE"}, so largest = ${largest}.`,{...memory,largest},'','condition');
    push('cout << "Larger','Print the larger number',`The result is ${largest}.`,{...memory,largest},'Larger number: '+largest,'output');
  }
  return trace;
}

function ConditionsCodeVisualizer({example,index}) {
  const initial=[{age:'19'},{marks:'85'},{username:'admin',password:'1234'},{a:'10',b:'5',op:'+'},{a:'20',b:'15'}][index];
  const [inputs,setInputs]=useState(initial);
  const [step,setStep]=useState(0);
  const activeRef=useRef(null);
  const valid=Object.entries(inputs).every(([key,value])=>value!=='' && (key==='username'||key==='op'||Number.isFinite(Number(value))));
  const steps=valid?conditionTrace(index,inputs):[];
  const current=steps[Math.min(step,steps.length-1)];
  const completedIterations = valid ? steps.slice(0, step+1).filter(s => s.title === 'Print this iteration' || s.title === 'Add to the sum').length : 0;
  const promptText = index===0?`Enter your age: ${inputs.age}\n`:index===1?`Enter your marks: ${inputs.marks}\n`:index===2?`Enter username: ${inputs.username}\nEnter password: ${inputs.password}\n`:index===3?`Enter two numbers: ${inputs.a} ${inputs.b}\nEnter operator (+, -, *, /): ${inputs.op}\n`:`Enter two numbers: ${inputs.a} ${inputs.b}\n`;
  useEffect(()=>{setInputs(initial);setStep(0)},[index]);
  const editorScrollRef=useRef(null);
  useEffect(()=>{const container=editorScrollRef.current;const line=activeRef.current;if(container&&line){const target=line.offsetTop-container.offsetTop-container.clientHeight/2+line.clientHeight/2;container.scrollTop=Math.max(0,target);}},[step,index,inputs]);
  const update=(name,value)=>{setInputs(old=>({...old,[name]:value}));setStep(0)};
  const lines=example.visualCode.split('\n');
  const field=(name,label,type='number')=><label className="cq-cond-input" key={name}><span>{label}</span><input type={type} value={inputs[name]} onChange={e=>update(name,e.target.value)} step="any" /></label>;
  return <div className="cq-cond-visual">
    <div className="cq-cond-top"><div><span className="subject-label">GUIDED CODE VISUALIZER</span><h3>Watch the code execute</h3><p>Change the values below, then follow each highlighted line.</p></div><span className="cq-cond-live">Interactive example</span></div>
    <div className="cq-cond-inputs"><div className="cq-cond-input-heading"><span>✦</span><strong>ENTER INPUT</strong><small>Try your own values</small></div><div className="cq-cond-fields">
      {index===0&&field('age','Age')}{index===1&&field('marks','Marks')}
      {index===2&&<>{field('username','Username','text')}{field('password','Password')}</>}
      {index===3&&<>{field('a','Number A')}{field('b','Number B')}<label className="cq-cond-input"><span>Operator</span><select value={inputs.op} onChange={e=>update('op',e.target.value)}>{['+','-','*','/','%'].map(op=><option key={op}>{op}</option>)}</select></label></>}
      {index===4&&<>{field('a','Number A')}{field('b','Number B')}</>}
    </div></div>
    {!valid ? <p className="cq-cond-warning">Enter a valid value in every field to start the walkthrough.</p> : <>
      <div className="cq-cond-progress"><div><strong>Execution progress · {completedIterations} iteration{completedIterations===1?'':'s'} completed</strong><span>Step {step+1} of {steps.length}</span></div><div className="cq-cond-track"><div style={{width:`${100*(step+1)/steps.length}%`}}/></div></div>
      <div className="cq-cond-grid"><div className="cq-cond-editor"><div className="cq-cond-editor-head"><span className="cq-cond-editor-dot"/> main.cpp <small>C++</small></div><div className="cq-cond-lines" ref={editorScrollRef}>{lines.map((line,i)=><div key={i} ref={i+1===current.line?activeRef:null} className={'cq-cond-line '+(i+1===current.line?'cq-cond-line-active':'')}><span className="cq-cond-number">{i+1}</span><code>{line||' '}</code>{i+1===current.line&&<span className="cq-cond-pointer">← executing</span>}</div>)}</div></div>
      <div className="cq-cond-details"><div className={'cq-cond-operation cq-cond-'+current.kind}><span className="cq-cond-eyebrow">CURRENT STEP</span><h4>{current.title}</h4><p>{current.detail}</p><span className="cq-cond-status">{current.kind==='input'?'● Assigning value':current.kind==='condition'?'◆ Evaluating condition':current.kind==='output'?'↳ Printing output':'✓ Control flow'}</span></div><div className="cq-cond-memory"><span className="cq-cond-eyebrow">VARIABLES IN MEMORY</span><div className="cq-cond-memory-grid">{Object.entries(current.memory).map(([name,value])=><div className="cq-cond-memory-cell" key={name}><small>{name}</small><strong>{String(value)}</strong></div>)}</div></div><div className="cq-cond-console"><div className="cq-cond-console-title"><span>●</span> Console output</div><pre>{current.kind==='output' || (current.kind==='check' && current.output) ? promptText+current.output : current.kind==='input' ? current.output : promptText+'[Trace] '+current.detail}</pre></div></div></div>
      {index===0&&<VotingDecisionFlow age={inputs.age} stepKind={current.kind}/>}
    <div className="cq-cond-controls"><button type="button" disabled={step===0} onClick={()=>setStep(x=>x-1)}>← Previous</button><button type="button" onClick={()=>setStep(0)}>↻ Reset</button><button type="button" className="cq-cond-next" disabled={step===steps.length-1} onClick={()=>setStep(x=>x+1)}>Next step →</button></div>
    </>}
    <p className="cq-cond-disclaimer">This is a guided simulation, not a live C++ compiler. Input fields simulate the cin statements shown in the visualizer; the fixed-value teaching example above stays unchanged. The login credentials are only for teaching control flow, not real authentication.</p>
  </div>;
}



// Loops practice: the teaching code uses fixed values; the guided visualizer simulates cin input.
const forLoopExamples = [{"title": "Print Numbers from 1 to 6", "default": 6, "question": "Write a C++ program using a for loop to print numbers from 1 to 6.", "output": "1 2 3 4 5 6", "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int i = 1; i <= 6; i++) {\n        cout << i << \" \";\n    }\n\n    return 0;\n}", "visualCode": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int limit;\n    cout << \"Enter the ending number: \";\n    cin >> limit;\n    for (int i = 1; i <= limit; i++) {\n        cout << i << \" \";\n    }\n    return 0;\n}", "label": "Enter the ending number", "var": "limit", "explanation": "The loop starts at 1, prints each number, and increases i by 1 until it reaches 6."}, {"title": "Print Numbers from 6 to 1", "default": 6, "question": "Write a C++ program using a for loop to print numbers from 6 to 1 in reverse order.", "output": "6 5 4 3 2 1", "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int i = 6; i >= 1; i--) {\n        cout << i << \" \";\n    }\n\n    return 0;\n}", "visualCode": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int start;\n    cout << \"Enter the starting number: \";\n    cin >> start;\n    for (int i = start; i >= 1; i--) {\n        cout << i << \" \";\n    }\n    return 0;\n}", "label": "Enter the starting number", "var": "start", "explanation": "The loop starts at 6 and uses i-- to decrease the value by 1 after each repetition."}, {"title": "Print Odd Numbers from 1 to 15", "default": 15, "question": "Write a C++ program using a for loop to print all odd numbers between 1 and 15.", "output": "1 3 5 7 9 11 13 15", "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int i = 1; i <= 15; i += 2) {\n        cout << i << \" \";\n    }\n\n    return 0;\n}", "visualCode": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int limit;\n    cout << \"Enter the ending number: \";\n    cin >> limit;\n    for (int i = 1; i <= limit; i += 2) {\n        cout << i << \" \";\n    }\n    return 0;\n}", "label": "Enter the ending number", "var": "limit", "explanation": "The loop starts at 1 and increases by 2 each time, so it prints only odd numbers."}, {"title": "Sum of the First 10 Natural Numbers", "default": 10, "question": "Write a C++ program using a for loop to calculate the sum of the first 10 natural numbers.", "output": "Sum = 55", "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int sum = 0;\n\n    for (int i = 1; i <= 10; i++) {\n        sum = sum + i;\n    }\n\n    cout << \"Sum = \" << sum;\n\n    return 0;\n}", "visualCode": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int n;\n    cout << \"Enter how many natural numbers: \";\n    cin >> n;\n    int sum = 0;\n    for (int i = 1; i <= n; i++) {\n        sum = sum + i;\n    }\n    cout << \"Sum = \" << sum;\n    return 0;\n}", "label": "Enter how many natural numbers", "var": "n", "explanation": "The variable sum starts at 0. Each number from 1 to 10 is added to it. For example, 0 + 1 + 2 + 3 + ... + 10 = 55."}, {"title": "Multiplication Table of 4", "default": 4, "question": "Write a C++ program using a for loop to print the multiplication table of 4 from 1 to 10.", "output": "4 x 1 = 4\n4 x 2 = 8\n4 x 3 = 12\n4 x 4 = 16\n4 x 5 = 20\n4 x 6 = 24\n4 x 7 = 28\n4 x 8 = 32\n4 x 9 = 36\n4 x 10 = 40", "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int number = 4;\n\n    for (int i = 1; i <= 10; i++) {\n        cout << number << \" x \" << i\n             << \" = \" << number * i << endl;\n    }\n\n    return 0;\n}", "visualCode": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int number;\n    cout << \"Enter the table number: \";\n    cin >> number;\n    for (int i = 1; i <= 10; i++) {\n        cout << number << \" x \" << i << \" = \" << number * i << endl;\n    }\n    return 0;\n}", "label": "Enter the table number", "var": "number", "explanation": "The loop runs from 1 to 10. Each time, it multiplies 4 by the current value of i and prints the result."}];

function forLoopTrace(exampleIndex, value) {
  const example = forLoopExamples[exampleIndex];
  const lines = example.visualCode.split('\n');
  const lineOf = (fragment) => Math.max(1, lines.findIndex(line => line.includes(fragment)) + 1);
  const trace = [];
  const memory = {};
  let consoleText = '';
  const push = (fragment, title, detail, kind = 'check') => trace.push({line:lineOf(fragment),title,detail,kind,memory:{...memory},output:consoleText});
  memory[example.var] = value;
  push('cin >>', 'Read the entered value', `cin reads ${value} and stores it in ${example.var}.`, 'input');
  if (exampleIndex === 3) {memory.sum=0;push('int sum = 0;', 'Initialize sum', 'Set sum to 0 before adding the numbers.', 'check');}
  const max = exampleIndex===4?10:exampleIndex===2?Math.ceil(value/2):value;
  for (let iteration=0;iteration<max;iteration++) {
    const i=exampleIndex===1?value-iteration:exampleIndex===2?1+2*iteration:iteration+1;
    if (exampleIndex===2 && i>value) break;
    memory.i=i;
    const condition=exampleIndex===1?`${i} >= 1`:exampleIndex===4?`${i} <= 10`:`${i} <= ${value}`;
    push('for (int i', 'Check loop condition', `${condition} is TRUE. Execute the loop body.`, 'condition');
    if (exampleIndex===3) {
      const before=memory.sum;memory.sum+=i;
      push('sum = sum + i;', 'Add to the sum', `sum = ${before} + ${i} = ${memory.sum}.`, 'check');
    } else {
      const printed=exampleIndex===4?`${value} x ${i} = ${value*i}\n`:`${i} `;
      consoleText+=printed;
      push('cout <<', 'Print this iteration', `The loop prints ${exampleIndex===4?`${value} x ${i} = ${value*i}`:i}.`, 'output');
    }
    if(iteration<max-1 && !(exampleIndex===2 && i+2>value)) push('for (int i', 'Update the counter', exampleIndex===1?`i decreases from ${i} to ${i-1}.`:exampleIndex===2?`i increases from ${i} to ${i+2}.`:`i increases from ${i} to ${i+1}.`, 'check');
  }
  const next=exampleIndex===1?0:exampleIndex===2?1+2*Math.ceil(value/2):exampleIndex===4?11:value+1;
  memory.i=next;
  push('for (int i', 'Loop stops', `The loop condition is FALSE for i = ${next}. The loop ends.`, 'condition');
  if(exampleIndex===3){consoleText=`Sum = ${memory.sum}`;push('cout << "Sum = "', 'Print the final sum', `The sum of the first ${value} natural numbers is ${memory.sum}.`, 'output');}
  push('return 0;', 'Program finished', 'All iterations are complete.', 'check');
  return trace;
}

function ForLoopVisualizer({example,index}) {
  const [input,setInput]=useState(String(example.default));
  const [step,setStep]=useState(0);
  const editorScrollRef=useRef(null);
  const activeRef=useRef(null);
  useEffect(()=>{setInput(String(example.default));setStep(0)},[index]);
  const valid=/^\d+$/.test(input.trim()) && Number(input)>=1 && Number(input)<=30;
  const steps=valid?forLoopTrace(index,Number(input)):[];
  const current=steps[Math.min(step,steps.length-1)];
  const completedIterations = valid ? steps.slice(0, step+1).filter(s => s.title === 'Print this iteration' || s.title === 'Add to the sum').length : 0;
  useEffect(()=>{const container=editorScrollRef.current;const line=activeRef.current;if(container&&line){container.scrollTop=Math.max(0,line.offsetTop-container.offsetTop-container.clientHeight/2+line.clientHeight/2);}},[step,index,input]);
  const lines=example.visualCode.split('\n');
  return <div className="cq-cond-visual">
    <div className="cq-cond-top"><div><span className="subject-label">GUIDED CODE VISUALIZER</span><h3>Watch the for loop execute</h3><p>Enter your own value, then use Next step to watch each condition check, loop body, and counter update.</p></div><span className="cq-cond-live">Interactive example</span></div>
    <div className="cq-cond-inputs"><div className="cq-cond-input-heading"><span>✦</span><strong>ENTER INPUT</strong><small>Try your own values</small></div><div className="cq-cond-fields"><label className="cq-cond-input"><span>{example.label}</span><input type="number" min="1" max="30" step="1" value={input} onChange={e=>{setInput(e.target.value);setStep(0);}} /></label></div></div>
    {!valid?<p className="cq-cond-warning">Enter a whole number from 1 to 30 to start the walkthrough.</p>:<>
      <div className="cq-cond-progress"><div><strong>Execution progress · {completedIterations} iteration{completedIterations===1?'':'s'} completed</strong><span>Step {step+1} of {steps.length}</span></div><div className="cq-cond-track"><div style={{width:`${100*(step+1)/steps.length}%`}}/></div></div>
      <div className="cq-cond-grid"><div className="cq-cond-editor"><div className="cq-cond-editor-head"><span className="cq-cond-editor-dot"/> main.cpp <small>C++</small></div><div className="cq-cond-lines" ref={editorScrollRef}>{lines.map((line,i)=><div key={i} ref={i+1===current.line?activeRef:null} className={'cq-cond-line '+(i+1===current.line?'cq-cond-line-active':'')}><span className="cq-cond-number">{i+1}</span><code>{line||' '}</code>{i+1===current.line&&<span className="cq-cond-pointer">← executing</span>}</div>)}</div></div>
      <div className="cq-cond-details"><div className={'cq-cond-operation cq-cond-'+current.kind}><span className="cq-cond-eyebrow">CURRENT STEP</span><h4>{current.title}</h4><p>{current.detail}</p><span className="cq-cond-status">{current.kind==='input'?'● Reading input':current.kind==='condition'?'◆ Evaluating condition':current.kind==='output'?'↳ Printing output':'✓ Updating values'}</span></div><div className="cq-cond-memory"><span className="cq-cond-eyebrow">VARIABLES IN MEMORY</span><div className="cq-cond-memory-grid">{Object.entries(current.memory).map(([name,value])=><div className="cq-cond-memory-cell" key={name}><small>{name}</small><strong>{String(value)}</strong></div>)}</div></div><div className="cq-cond-console"><div className="cq-cond-console-title"><span>●</span> Console output</div><pre>{`Input (${example.var}): ${input}\n`+(current.output || '(No output yet)')+(current.kind==='output'?'':'\n[Trace] '+current.detail)}</pre></div></div></div>
      <div className="cq-cond-controls"><button type="button" disabled={step===0} onClick={()=>setStep(x=>x-1)}>← Previous</button><button type="button" onClick={()=>setStep(0)}>↻ Reset</button><button type="button" className="cq-cond-next" disabled={step===steps.length-1} onClick={()=>setStep(x=>x+1)}>Next step →</button></div>
    </>}
    <p className="cq-cond-disclaimer">This is a guided simulation, not a live C++ compiler. The code above uses fixed values for teaching; the visualizer uses cin and the input field simulates what the student types.</p>
  </div>;
}

function ForLoopQuestion({example,index}) {
  return <section className="lesson-card intro-section cq-new-topic cq-conditions-lesson">
    <span className="subject-label">PROGRAM {index+1} / {forLoopExamples.length} · FOR LOOP</span>
    <h2>{index+1}. {example.title}</h2>
    <p><strong>Question:</strong> {example.question}</p>
    <h3>Complete C++ Code</h3>
    <pre className="cq-topic-code"><code>{example.code}</code></pre>
    <h3>Expected Output</h3>
    <div className="cq-cond-static-output"><div>OUTPUT</div><pre>{example.output}</pre></div>
    <p><strong>Explanation:</strong> {example.explanation}</p>
    <h3>Guided Code Visualizer</h3>
    <p>Unlike the fixed example above, this version uses <code>cin &gt;&gt; {example.var};</code>. Enter a number, then follow the code one step at a time.</p>
    <ForLoopVisualizer example={example} index={index}/>
  </section>;
}

const loopExtraExamples = [
  {title:'Factorial Using a For Loop',intro:'Factorial means multiplying all whole numbers from 1 to n. For example, 5! = 1 × 2 × 3 × 4 × 5.',code:`#include <iostream>
using namespace std;
int main() {
    int factorial = 1;
    for (int i = 1; i <= 5; i++) {
        factorial = factorial * i;
    }
    cout << "Factorial = " << factorial;
    return 0;
}`,output:'Factorial = 120',explanation:'The result grows each time: 1 → 2 → 6 → 24 → 120.'},
  {title:'While Loop — Count from 1 to 5',intro:'Use while when the number of repetitions depends on a condition. The condition is checked before each repetition.',code:`#include <iostream>
using namespace std;
int main() {
    int i = 1;
    while (i <= 5) {
        cout << i << " ";
        i++;
    }
    return 0;
}`,output:'1 2 3 4 5',explanation:'First check i <= 5, then print i and increase it. When i becomes 6, the loop stops.'},
  {title:'While Loop — Countdown',intro:'A while loop can count backwards too.',code:`#include <iostream>
using namespace std;
int main() {
    int i = 5;
    while (i >= 1) {
        cout << i << " ";
        i--;
    }
    return 0;
}`,output:'5 4 3 2 1',explanation:'i-- decreases the value after each print.'},
  {title:'Do-While Loop — Runs at Least Once',intro:'A do-while loop runs its body first and checks the condition afterwards.',code:`#include <iostream>
using namespace std;
int main() {
    int i = 6;
    do {
        cout << i;
        i++;
    } while (i <= 5);
    return 0;
}`,output:'6',explanation:'Even though 6 <= 5 is false, the body runs once before the condition is checked.'},
  {title:'Do-While Loop — Simple Menu',intro:'A menu can be displayed at least once, even if the user chooses to exit immediately.',code:`#include <iostream>
using namespace std;
int main() {
    int choice;
    do {
        cout << "1. Say Hello\\n0. Exit\\n";
        cin >> choice;
        if (choice == 1) cout << "Hello!\\n";
    } while (choice != 0);
    return 0;
}`,output:'1. Say Hello\n0. Exit\n(Enter 1)\nHello!\n1. Say Hello\n0. Exit\n(Enter 0)',explanation:'The menu appears first. It repeats until the user enters 0.'},
  {title:'Nested Loops — Star Pattern',intro:'The outer loop controls the rows. The inner loop prints the stars in each row.',code:`#include <iostream>
using namespace std;
int main() {
    for (int row = 1; row <= 4; row++) {
        for (int col = 1; col <= 4; col++) {
            cout << "* ";
        }
        cout << endl;
    }
    return 0;
}`,output:'* * * *\n* * * *\n* * * *\n* * * *',explanation:'There are 4 rows. For each row, the inner loop prints 4 stars.'},
  {title:'Nested Loops — Number Pattern',intro:'Here the inner loop prints numbers from 1 up to the current row number.',code:`#include <iostream>
using namespace std;
int main() {
    for (int row = 1; row <= 4; row++) {
        for (int col = 1; col <= row; col++) {
            cout << col << " ";
        }
        cout << endl;
    }
    return 0;
}`,output:'1\n1 2\n1 2 3\n1 2 3 4',explanation:'The outer loop selects a row; the inner loop runs row times.'},
  {title:'Break — Stop a Loop Early',intro:'break immediately ends the nearest loop.',code:`#include <iostream>
using namespace std;
int main() {
    for (int i = 1; i <= 6; i++) {
        if (i == 4) break;
        cout << i << " ";
    }
    return 0;
}`,output:'1 2 3',explanation:'When i becomes 4, break exits the loop before 4 is printed.'},
  {title:'Continue — Skip One Iteration',intro:'continue skips the rest of the current iteration and moves to the next one.',code:`#include <iostream>
using namespace std;
int main() {
    for (int i = 1; i <= 6; i++) {
        if (i == 4) continue;
        cout << i << " ";
    }
    return 0;
}`,output:'1 2 3 5 6',explanation:'When i is 4, printing is skipped, but the loop continues with 5.'}
];

function ProgrammingLanguageLogo({language}) {
  if(language==='cpp') return <svg viewBox="0 0 80 80" width="68" height="68" role="img" aria-label="C++ logo"><path fill="#659ad2" d="M40 2 73 21v38L40 78 7 59V21Z"/><path fill="#fff" d="M43 22a22 22 0 1 0 0 36v-10a12 12 0 1 1 0-16V22Z"/><path fill="#fff" d="M49 37h8v-7h5v7h7v5h-7v7h-5v-7h-8Z"/></svg>;
  if(language==='python') return <svg viewBox="0 0 80 80" width="68" height="68" role="img" aria-label="Python logo"><path fill="#3776ab" d="M39 6C18 6 15 14 15 25v10h27v5H9C2 40 2 57 10 62c6 4 12 5 18 5V56c0-8 5-13 14-13h13c7 0 11-5 11-12V25C66 12 59 6 39 6Z"/><circle cx="29" cy="19" r="3" fill="#fff"/><path fill="#ffd43b" d="M41 74c21 0 24-8 24-19V45H38v-5h33c7 0 7-17-1-22-3-2-6-3-10-4v11c0 8-5 13-14 13H33c-7 0-11 5-11 12v6c0 13 7 18 19 18Z"/><circle cx="51" cy="61" r="3" fill="#fff"/></svg>;
  return <svg viewBox="0 0 80 80" width="68" height="68" role="img" aria-label="Java logo"><path d="M38 10c13 11-14 15 1 27M47 7c8 12-8 18-6 24" fill="none" stroke="#f89820" strokeWidth="4" strokeLinecap="round"/><path d="M22 40h33v10c0 10-7 16-16 16s-17-6-17-16V40ZM55 43h5c11 0 7 15-5 15M17 70c15 7 33 7 47 0" fill="none" stroke="#5382a1" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round"/></svg>;
}

function LoopCodeExample({example}) {
  return <section className="lesson-card intro-section cq-new-topic">
    <h3>{example.title}</h3><p>{example.intro}</p>
    <pre className="cq-topic-code"><code>{example.code}</code></pre>
    <h4>Output</h4><div className="cq-cond-static-output"><pre>{example.output}</pre></div>
    <p><strong>How it works:</strong> {example.explanation}</p>
  </section>;
}

// Step-by-step guided simulations for nested loops, break and continue.
function PatternAndControlVisualizer({exampleIndex}) {
  const example = loopExtraExamples[exampleIndex];
  const [step, setStep] = useState(0);
  const [rows, setRows] = useState(4);
  const [skipAt, setSkipAt] = useState(4);
  const nested = exampleIndex === 5 || exampleIndex === 6;
  const star = exampleIndex === 5;
  const isBreak = exampleIndex === 7;
  const code = nested ? (star
    ? `#include <iostream>\nusing namespace std;\nint main() {\n    int rows;\n    cin >> rows;\n    for (int row = 1; row <= rows; row++) {\n        for (int col = 1; col <= 4; col++) {\n            cout << "* ";\n        }\n        cout << endl;\n    }\n    return 0;\n}`
    : `#include <iostream>\nusing namespace std;\nint main() {\n    int rows;\n    cin >> rows;\n    for (int row = 1; row <= rows; row++) {\n        for (int col = 1; col <= row; col++) {\n            cout << col << " ";\n        }\n        cout << endl;\n    }\n    return 0;\n}`)
    : `#include <iostream>\nusing namespace std;\nint main() {\n    int stopAt;\n    cin >> stopAt;\n    for (int i = 1; i <= 6; i++) {\n        if (i == stopAt) ${isBreak ? 'break' : 'continue'};\n        cout << i << " ";\n    }\n    return 0;\n}`;
  const lines = code.split('\n');
  const findLine = (fragment) => lines.findIndex(line => line.includes(fragment)) + 1;
  const steps = [];
  const mem = {};
  let output = '';
  const push = (fragment, title, detail, kind='check') => steps.push({line:findLine(fragment), title, detail, kind, memory:{...mem}, output});
  if(nested) {
    mem.rows = rows;
    push('cin >> rows;', 'Read input', `Use ${rows} rows.`, 'input');
    for(let row=1; row<=rows; row++) {
      mem.row=row;
      push('for (int row', 'Check outer loop', `${row} <= ${rows} is true. Begin row ${row}.`, 'condition');
      const cols = star ? 4 : row;
      for(let col=1; col<=cols; col++) {
        mem.col=col;
        push('for (int col', 'Check inner loop', `${col} <= ${cols} is true.`, 'condition');
        output += star ? '* ' : `${col} `;
        push('cout <<', 'Print a value', `Print ${star ? '*' : col} in row ${row}, column ${col}.`, 'output');
      }
      mem.col=cols+1;
      push('for (int col', 'Inner loop ends', `${cols+1} <= ${cols} is false.`, 'condition');
      output += '\n';
      push('cout << endl;', 'Move to next row', 'Print a newline.', 'output');
    }
    mem.row=rows+1;
    push('for (int row', 'Outer loop ends', `${rows+1} <= ${rows} is false.`, 'condition');
  } else {
    mem.stopAt=skipAt;
    push('cin >> stopAt;', 'Read input', `Use ${skipAt} as the ${isBreak?'break':'skip'} value.`, 'input');
    for(let i=1;i<=6;i++) {
      mem.i=i;
      push('for (int i', 'Check loop', `${i} <= 6 is true.`, 'condition');
      push('if (i == stopAt)', 'Check control statement', `${i} == ${skipAt} is ${i===skipAt?'TRUE':'FALSE'}.`, 'condition');
      if(i===skipAt) {
        push('if (i == stopAt)', isBreak?'Break: exit loop':'Continue: skip printing', isBreak?'The loop ends immediately.':'Skip the rest of this iteration; proceed to the next value.', 'check');
        if(isBreak) break;
        continue;
      }
      output += `${i} `;
      push('cout << i', 'Print current number', `Print ${i}.`, 'output');
    }
    push('return 0;', 'Program complete', 'Execution is finished.');
  }
  if(nested) push('return 0;', 'Program complete', 'Both loops are finished.');
  const current=steps[Math.min(step,steps.length-1)];
  return <div className="cq-cond-visual">
    <div className="cq-cond-top"><div><span className="subject-label">GUIDED CODE VISUALIZER</span><h3>{nested?'Watch both loops execute':isBreak?'See how break stops the loop':'See how continue skips an iteration'}</h3><p>Use Next step to follow the highlighted code and variables.</p></div><span className="cq-cond-live">Interactive example</span></div>
    <div className="cq-cond-inputs"><div className="cq-cond-input-heading"><strong>ENTER INPUT</strong><small>Try your own values</small></div><div className="cq-cond-fields"><label className="cq-cond-input"><span>{nested?'Number of rows (1–8)':isBreak?'Break when i equals':'Skip when i equals'}</span><input type="number" min="1" max={nested?8:6} value={nested?rows:skipAt} onChange={e=>{const value=Math.max(1,Math.min(nested?8:6,Number(e.target.value)||1));if(nested)setRows(value);else setSkipAt(value);setStep(0);}}/></label></div></div>
    <div className="cq-cond-progress"><div><strong>Execution progress</strong><span>Step {step+1} of {steps.length}</span></div><div className="cq-cond-track"><div style={{width:`${100*(step+1)/steps.length}%`}}/></div></div>
    <div className="cq-cond-grid"><div className="cq-cond-editor"><div className="cq-cond-editor-head"><span className="cq-cond-editor-dot"/> main.cpp <small>C++</small></div><div className="cq-cond-lines">{lines.map((line,i)=><div key={i} className={'cq-cond-line '+(i+1===current.line?'cq-cond-line-active':'')}><span className="cq-cond-number">{i+1}</span><code>{line||' '}</code>{i+1===current.line&&<span className="cq-cond-pointer">← executing</span>}</div>)}</div></div><div className="cq-cond-details"><div className={'cq-cond-operation cq-cond-'+current.kind}><span className="cq-cond-eyebrow">CURRENT STEP</span><h4>{current.title}</h4><p>{current.detail}</p></div><div className="cq-cond-memory"><span className="cq-cond-eyebrow">VARIABLES IN MEMORY</span><div className="cq-cond-memory-grid">{Object.entries(current.memory).map(([name,value])=><div className="cq-cond-memory-cell" key={name}><small>{name}</small><strong>{String(value)}</strong></div>)}</div></div><div className="cq-cond-console"><div className="cq-cond-console-title">● Console output</div><pre>{current.output||'(No output yet)'}</pre></div></div></div>
    <div className="cq-cond-controls"><button type="button" disabled={step===0} onClick={()=>setStep(x=>x-1)}>← Previous</button><button type="button" onClick={()=>setStep(0)}>↻ Reset</button><button type="button" className="cq-cond-next" disabled={step===steps.length-1} onClick={()=>setStep(x=>x+1)}>Next step →</button></div>
    <p className="cq-cond-disclaimer">Guided simulation, not a live C++ compiler. The interactive code uses cin; the teaching example above uses fixed values.</p>
  </div>;
}
function LoopExampleWithVisualizer({example,index}) {
  return <section className="lesson-card intro-section cq-new-topic"><span className="subject-label">{index < 7 ? "NESTED LOOP PROGRAM" : "BREAK / CONTINUE PROGRAM"}</span><h2>{example.title}</h2><p>{example.intro}</p><h3>Complete C++ Code</h3><pre className="cq-topic-code"><code>{example.code}</code></pre><h3>Expected Output</h3><div className="cq-cond-static-output"><div>OUTPUT</div><pre>{example.output}</pre></div><p><strong>How it works:</strong> {example.explanation}</p><PatternAndControlVisualizer exampleIndex={index}/></section>;
}

const loopMistakes = [
  {title:'Infinite loop — forgetting the update',wrong:'int i = 1;\nwhile (i <= 5) {\n    cout << i;\n}',right:'int i = 1;\nwhile (i <= 5) {\n    cout << i;\n    i++;\n}',why:'Without i++, i stays 1 and the condition never becomes false.'},
  {title:'Wrong condition',wrong:'for (int i = 1; i >= 5; i++) {\n    cout << i;\n}',right:'for (int i = 1; i <= 5; i++) {\n    cout << i;\n}',why:'The original condition is false at i = 1, so the loop never starts.'},
  {title:'Semicolon after for',wrong:'for (int i = 1; i <= 5; i++);\n{ cout << "Hello"; }',right:'for (int i = 1; i <= 5; i++) {\n    cout << "Hello";\n}',why:'The semicolon makes the loop body empty. The block below is separate.'},
  {title:'Updating in the wrong direction',wrong:'for (int i = 5; i >= 1; i++) {\n    cout << i;\n}',right:'for (int i = 5; i >= 1; i--) {\n    cout << i;\n}',why:'To count down, decrease i with i-- instead of increasing it.'}
];
const loopQuiz = [
  {q:'Which part of a for loop runs only once at the beginning?',options:['Condition','Initialization','Update','Loop body'],answer:1,why:'Initialization sets the starting value once.'},
  {q:'What does i++ do?',options:['Subtracts 1','Adds 2','Adds 1','Stops the loop'],answer:2,why:'i++ increases i by one.'},
  {q:'Which loop always runs its body at least once?',options:['for','while','do-while','None'],answer:2,why:'do-while checks the condition after executing the body.'},
  {q:'What does break do?',options:['Skips one print','Exits the nearest loop','Restarts the loop','Increases i'],answer:1,why:'break stops the nearest enclosing loop immediately.'},
  {q:'In nested loops, what usually controls the rows?',options:['Inner loop','Outer loop','cout','return'],answer:1,why:'The outer loop selects each row; the inner loop handles columns.'}
];
function LoopsQuickQuiz() {
  const [answers,setAnswers]=useState({});
  const [submitted,setSubmitted]=useState(false);
  const score=loopQuiz.filter((q,i)=>answers[i]===q.answer).length;
  return <section className="lesson-card intro-section cq-new-topic">
    <span className="subject-label">CHECK YOUR UNDERSTANDING</span><h2>Loops — Quick Quiz</h2>
    <p>Five simple questions. Select one answer for each and submit to see explanations.</p>
    {loopQuiz.map((q,i)=><div key={i} style={{marginBottom:24}}><h3>{i+1}. {q.q}</h3>
      {q.options.map((option,j)=><label key={j} style={{display:'block',margin:'8px 0',cursor:'pointer'}}><input type="radio" name={'loopQuiz'+i} checked={answers[i]===j} disabled={submitted} onChange={()=>setAnswers(a=>({...a,[i]:j}))}/> {String.fromCharCode(65+j)}. {option}</label>)}
      {submitted&&<p><strong>{answers[i]===q.answer?'Correct!':'Correct answer: '+String.fromCharCode(65+q.answer)}</strong> — {q.why}</p>}
    </div>)}
    {submitted?<><p><strong>Your score: {score} / {loopQuiz.length}</strong></p><button type="button" className="cq-cond-next" onClick={()=>{setAnswers({});setSubmitted(false)}}>Try Again</button></>:<button type="button" className="cq-cond-next" disabled={Object.keys(answers).length!==loopQuiz.length} onClick={()=>setSubmitted(true)}>Submit Quiz</button>}
  </section>;
}
const whileLearningExamples = [
  {title:'Print Numbers from 1 to 5',question:'Write a C++ program using a while loop to print numbers from 1 to 5.',default:5,label:'Ending number',var:'limit',mode:'up',code:`#include <iostream>
using namespace std;
int main() {
    int i = 1;
    while (i <= 5) {
        cout << i << " ";
        i++;
    }
    return 0;
}`,output:'1 2 3 4 5',explanation:'Start at 1. Check i <= 5, print i, then increase i. Stop when i becomes 6.',visualCode:`#include <iostream>
using namespace std;
int main() {
    int limit;
    cout << "Enter ending number: ";
    cin >> limit;
    int i = 1;
    while (i <= limit) {
        cout << i << " ";
        i++;
    }
    return 0;
}`},
  {title:'Print Numbers from 5 to 1',question:'Write a C++ program using a while loop to print numbers from 5 to 1.',default:5,label:'Starting number',var:'start',mode:'down',code:`#include <iostream>
using namespace std;
int main() {
    int i = 5;
    while (i >= 1) {
        cout << i << " ";
        i--;
    }
    return 0;
}`,output:'5 4 3 2 1',explanation:'Start at 5, print i, decrease it by one, and stop after printing 1.',visualCode:`#include <iostream>
using namespace std;
int main() {
    int start;
    cout << "Enter starting number: ";
    cin >> start;
    int i = start;
    while (i >= 1) {
        cout << i << " ";
        i--;
    }
    return 0;
}`},
  {title:'Count the Number of Digits',question:'Write a C++ program using a while loop to count the digits in a number.',default:12345,label:'Number',var:'number',mode:'digits',code:`#include <iostream>
using namespace std;
int main() {
    int number = 12345;
    int count = 0;
    if (number == 0) count = 1;
    while (number != 0) {
        number = number / 10;
        count++;
    }
    cout << "Digits = " << count;
    return 0;
}`,output:'Digits = 5',explanation:'Dividing an integer by 10 removes its last digit. Count how many divisions are needed to reach zero. Zero itself has one digit.',visualCode:`#include <iostream>
using namespace std;
int main() {
    int number;
    cout << "Enter a number: ";
    cin >> number;
    int count = 0;
    if (number == 0) count = 1;
    while (number != 0) {
        number = number / 10;
        count++;
    }
    cout << "Digits = " << count;
    return 0;
}`}
];
const doWhileLearningExamples = [
  {title:'Print Numbers from 1 to 6',question:'Write a C++ program using a do-while loop to print numbers from 1 to 6.',default:6,label:'Ending number',var:'limit',mode:'up',code:`#include <iostream>
using namespace std;

int main() {
    int i = 1;

    do {
        cout << i << " ";
        i++;
    } while (i <= 6);

    return 0;
}`,output:'1 2 3 4 5 6',explanation:'The loop starts with i = 1. It prints the number, increases i by 1, and then checks the condition. This continues until i becomes 7.',visualCode:`#include <iostream>
using namespace std;
int main() {
    int limit;
    cout << "Enter ending number: ";
    cin >> limit;
    int i = 1;
    do {
        cout << i << " ";
        i++;
    } while (i <= limit);
    return 0;
}`},
  {title:'Print Numbers from 6 to 1',question:'Write a C++ program using a do-while loop to print numbers from 6 to 1 in reverse order.',default:6,label:'Starting number',var:'start',mode:'down',code:`#include <iostream>
using namespace std;

int main() {
    int i = 6;

    do {
        cout << i << " ";
        i--;
    } while (i >= 1);

    return 0;
}`,output:'6 5 4 3 2 1',explanation:'The loop starts with i = 6. It prints the number and decreases i by 1. The loop stops when i becomes 0.',visualCode:`#include <iostream>
using namespace std;
int main() {
    int start;
    cout << "Enter starting number: ";
    cin >> start;
    int i = start;
    do {
        cout << i << " ";
        i--;
    } while (i >= 1);
    return 0;
}`}
];
function guidedLoopSteps(example,value,isDoWhile){
  const lines=example.visualCode.split('\n');
  const find=(fragment)=>Math.max(1,lines.findIndex(x=>x.includes(fragment))+1);
  const steps=[];const memory={[example.var]:value};let output='';
  const push=(fragment,title,detail,kind='check')=>steps.push({line:find(fragment),title,detail,kind,memory:{...memory},output});
  push('cin >>','Read input',`Store ${value} in ${example.var}.`,'input');
  let i=example.mode==='down'?value:example.mode==='digits'?value:1;
  memory[example.mode==='digits'?'number':'i']=i;
  if(example.mode==='digits'){memory.count=value===0?1:0;push('int count = 0','Initialize counter',`Count starts at ${memory.count}.`);}
  else push('int i =','Initialize i',`Set i to ${i}.`);
  const conditionFragment=example.mode==='digits'?'while (number != 0)':example.mode==='down'?'while (i >= 1)':isDoWhile?'while (i <= limit)':'while (i <= limit)';
  const valid=()=>example.mode==='digits'?i!==0:example.mode==='down'?i>=1:i<=value;
  for(let n=0;n<35;n++){
    if(!isDoWhile){push(conditionFragment,'Check condition',`${example.mode==='digits'?`${i} != 0`:example.mode==='down'?`${i} >= 1`:`${i} <= ${value}`} is ${valid()?'TRUE':'FALSE'}.`,'condition');if(!valid())break;}
    if(example.mode==='digits'){
      const old=i;i=Math.trunc(i/10);memory.number=i;
      push('number = number / 10','Remove last digit',`${old} / 10 becomes ${i} (integer division).`);
      memory.count++;push('count++','Increase digit count',`count is now ${memory.count}.`);
    }else{
      output+=`${i} `;push('cout << i','Print number',`Print ${i}.`,'output');
      const old=i;i+=example.mode==='down'?-1:1;memory.i=i;
      push(example.mode==='down'?'i--;':'i++;','Update i',`Change i from ${old} to ${i}.`);
    }
    if(isDoWhile){push(conditionFragment,'Check condition after body',`${example.mode==='down'?`${i} >= 1`:`${i} <= ${value}`} is ${valid()?'TRUE':'FALSE'}.`,'condition');if(!valid())break;}
  }
  if(example.mode==='digits'){output=`Digits = ${memory.count}`;push('cout << "Digits','Print digit count',output,'output');}
  push('return 0;','Finished','The program has finished.');return steps;
}
function GuidedLoopVisualizer({example,isDoWhile=false}){
  const [input,setInput]=useState(String(example.default));const [step,setStep]=useState(0);
  const isDigits=example.mode==='digits';
  const valid=/^-?\d+$/.test(input.trim()) && (isDigits?Math.abs(Number(input))<=999999999:Number(input)>=1&&Number(input)<=30);
  const steps=valid?guidedLoopSteps(example,Number(input),isDoWhile):[];
  const current=steps[Math.min(step,steps.length-1)];const lines=example.visualCode.split('\n');
  const completed=steps.slice(0,step+1).filter(x=>x.title==='Print number'||x.title==='Increase digit count').length;
  return <div className="cq-cond-visual">
    <div className="cq-cond-top"><div><span className="subject-label">GUIDED CODE VISUALIZER</span><h3>Watch the {isDoWhile?'do-while':'while'} loop execute</h3><p>Enter a value, then follow each highlighted statement.</p></div><span className="cq-cond-live">Interactive example</span></div>
    <div className="cq-cond-inputs"><div className="cq-cond-input-heading"><span>✦</span><strong>ENTER INPUT</strong></div><div className="cq-cond-fields"><label className="cq-cond-input"><span>{example.label}</span><input type="number" value={input} onChange={e=>{setInput(e.target.value);setStep(0)}}/></label></div></div>
    {!valid?<p className="cq-cond-warning">{isDigits?'Enter an integer up to 9 digits.':'Enter a whole number from 1 to 30.'}</p>:<>
      <div className="cq-cond-progress"><div><strong>Execution progress · {completed} iteration{completed===1?'':'s'} completed</strong><span>Step {step+1} of {steps.length}</span></div><div className="cq-cond-track"><div style={{width:`${100*(step+1)/steps.length}%`}}/></div></div>
      <div className="cq-cond-grid"><div className="cq-cond-editor"><div className="cq-cond-editor-head"><span className="cq-cond-editor-dot"/> main.cpp <small>C++</small></div><div className="cq-cond-lines">{lines.map((line,i)=><div key={i} className={'cq-cond-line '+(i+1===current.line?'cq-cond-line-active':'')}><span className="cq-cond-number">{i+1}</span><code>{line||' '}</code>{i+1===current.line&&<span className="cq-cond-pointer">← executing</span>}</div>)}</div></div>
      <div className="cq-cond-details"><div className={'cq-cond-operation cq-cond-'+current.kind}><span className="cq-cond-eyebrow">CURRENT STEP</span><h4>{current.title}</h4><p>{current.detail}</p></div><div className="cq-cond-memory"><span className="cq-cond-eyebrow">VARIABLES IN MEMORY</span><div className="cq-cond-memory-grid">{Object.entries(current.memory).map(([name,value])=><div className="cq-cond-memory-cell" key={name}><small>{name}</small><strong>{String(value)}</strong></div>)}</div></div><div className="cq-cond-console"><div className="cq-cond-console-title"><span>●</span> Console output</div><pre>{`Input (${example.var}): ${input}\n`+(current.output||'(No output yet)')+(current.kind==='output'?'':'\n[Trace] '+current.detail)}</pre></div></div></div>
      <div className="cq-cond-controls"><button type="button" disabled={step===0} onClick={()=>setStep(x=>x-1)}>← Previous</button><button type="button" onClick={()=>setStep(0)}>↻ Reset</button><button type="button" className="cq-cond-next" disabled={step===steps.length-1} onClick={()=>setStep(x=>x+1)}>Next step →</button></div>
    </>}
    <p className="cq-cond-disclaimer">Guided simulation, not a live C++ compiler. The teaching example uses fixed values; this visualizer simulates cin.</p>
  </div>;
}
function LoopLearningCard({example,isDoWhile=false}){
 return <section className="lesson-card intro-section cq-new-topic"><span className="subject-label">{isDoWhile ? "DO-WHILE LOOP PROGRAM" : "WHILE LOOP PROGRAM"}</span><h2>{example.title}</h2><p><strong>Question:</strong> {example.question}</p><h3>Complete C++ Code</h3><pre className="cq-topic-code"><code>{example.code}</code></pre><h3>Expected Output</h3><div className="cq-cond-static-output"><div>OUTPUT</div><pre>{example.output}</pre></div><p><strong>Explanation:</strong> {example.explanation}</p><GuidedLoopVisualizer example={example} isDoWhile={isDoWhile}/></section>;
}

const upgradedLoopSpecs = [
  {kind:'for',title:'Print Numbers from 1 to 6',mode:'up',start:1,end:6},
  {kind:'for',title:'Print Numbers from 6 to 1',mode:'down',start:6,end:1},
  {kind:'for',title:'Print Odd Numbers from 1 to 15',mode:'odd',start:1,end:15},
  {kind:'for',title:'Sum of the First 10 Natural Numbers',mode:'sum',start:1,end:10},
  {kind:'for',title:'Multiplication Table of 4',mode:'table',start:1,end:10},
  {kind:'for',title:'Factorial Using a For Loop',mode:'fact',start:1,end:5},
  {kind:'while',title:'Print Numbers from 1 to 5',mode:'up',start:1,end:5},
  {kind:'while',title:'Print Numbers from 5 to 1',mode:'down',start:5,end:1},
  {kind:'while',title:'Count the Number of Digits',mode:'digits',start:12345},
  {kind:'do',title:'Print Numbers from 1 to 6',mode:'up',start:1,end:6},
  {kind:'do',title:'Print Numbers from 6 to 1',mode:'down',start:6,end:1},
  {kind:'do',title:'Runs at Least Once',mode:'once',start:10,end:5},
  {kind:'do',title:'Simple Menu',mode:'menu'},
  {kind:'nested',title:'Star Pattern',mode:'stars'},
  {kind:'nested',title:'Number Pattern',mode:'numbers'},
  {kind:'control',title:'Break: Stop a Loop Early',mode:'break'},
  {kind:'control',title:'Continue: Skip One Iteration',mode:'continue'}
];
function loopProgramCode(p){
  const wrap=(body)=>`#include <iostream>\nusing namespace std;\n\nint main() {\n${body}\n    return 0;\n}`.replaceAll('\\n','\n');
  if(p.mode==='digits')return wrap('    int number = 12345;\n    int count = 0;\n    while (number != 0) {\n        number = number / 10;\n        count++;\n    }\n    cout << "Digits = " << count;');
  if(p.mode==='menu')return wrap('    int choice;\n    do {\n        cout << "1. Say Hello\\n2. Show a Message\\n3. Exit\\n";\n        cin >> choice;\n        if (choice == 1) cout << "Hello!\\n";\n        else if (choice == 2) cout << "Keep learning!\\n";\n    } while (choice != 3);');
  if(p.mode==='stars'||p.mode==='numbers')return wrap(`    for (int i = 1; i <= 5; i++) {\n        for (int j = 1; j <= i; j++) {\n            cout << ${p.mode==='stars'?'"*"':'j'};\n        }\n        cout << endl;\n    }`);
  if(p.mode==='break'||p.mode==='continue')return wrap(`    for (int i = 1; i <= ${p.mode==='break'?10:6}; i++) {\n        if (i == ${p.mode==='break'?5:3}) ${p.mode};\n        cout << i << " ";\n    }`);
  const down=p.mode==='down',cond=down?'i >= 1':`i <= ${p.end}`,update=down?'i--':p.mode==='odd'?'i += 2':'i++';
  if(p.mode==='fact')return wrap('    int fact = 1;\n    for (int i = 1; i <= 5; i++) {\n        fact = fact * i;\n    }\n    cout << "Factorial = " << fact;');
  if(p.mode==='sum')return wrap('    int sum = 0;\n    for (int i = 1; i <= 10; i++) {\n        sum = sum + i;\n    }\n    cout << "Sum = " << sum;');
  if(p.mode==='table')return wrap('    int number = 4;\n    for (int i = 1; i <= 10; i++) {\n        cout << number << " x " << i << " = " << number * i << endl;\n    }');
  if(p.kind==='for')return wrap(`    for (int i = ${p.start}; ${cond}; ${update}) {\n        cout << i << " ";\n    }`);
  if(p.kind==='while')return wrap(`    int i = ${p.start};\n    while (${cond}) {\n        cout << i << " ";\n        ${update};\n    }`);
  return wrap(`    int i = ${p.start};\n    do {\n        cout << i << " ";\n        ${update};\n    } while (${cond});`);
}
function loopExecutionTrace(p,choices=[1,2,3]){
  const code=loopProgramCode(p),lines=code.split('\n'),steps=[],m={};let output='';
  const add=(match,title,detail,phase='body',condition=null,active='')=>{const line=lines.findIndex(x=>x.includes(match));steps.push({line:Math.max(0,line),title,detail,phase,condition,active,memory:{...m},output});};
  const check=(text,truth,match)=>add(match,'Check the condition',`${text} is ${truth?'TRUE, so execution continues.':'FALSE, so the loop stops.'}`,'condition',{text,truth});
  if(p.mode==='menu'){
    m.choice='—';add('int choice','Declare choice','choice will store the menu selection.','initialize');
    for(const choice of choices.slice(0,8)){
      output+='1. Say Hello\n2. Show a Message\n3. Exit\n';add('cout << "1.','Show the menu','The do-while body runs and prints the menu.','output');
      m.choice=choice;add('cin >> choice','Read the choice',`The student selects ${choice}.`,'input');
      if(choice===1){check('choice == 1',true,'if (choice == 1)');output+='Hello!\n';add('cout << "Hello!','Say Hello','Option 1 prints Hello!','output');}
      else if(choice===2){check('choice == 1',false,'if (choice == 1)');check('choice == 2',true,'else if (choice == 2)');output+='Keep learning!\n';add('cout << "Keep learning!','Show message','Option 2 prints the learning message.','output');}
      else{check('choice == 1',false,'if (choice == 1)');check('choice == 2',false,'else if (choice == 2)');}
      check(`${choice} != 3`,choice!==3,'while (choice != 3)');if(choice===3)break;
    }
    add('return 0','Finished','The menu stops when Exit (3) is selected.','finish');return steps;
  }
  if(p.mode==='digits'){
    m.number=12345;add('int number','Initialize number','Start with the number 12345.','initialize');m.count=0;add('int count','Initialize count','No digits have been removed yet.','initialize');
    while(true){check(`${m.number} != 0`,m.number!==0,'while (number != 0)');if(m.number===0)break;const old=m.number;m.number=Math.trunc(m.number/10);add('number = number / 10','Remove the last digit',`${old} / 10 = ${m.number} using integer division.`);m.count++;add('count++','Increase the count',`We removed one digit, so count becomes ${m.count}.`);}
    output=`Digits = ${m.count}`;add('cout << "Digits','Print the result','Five digits were counted.','output');return steps;
  }
  if(p.mode==='stars'||p.mode==='numbers'){
    m.i=1;add('for (int i','Initialize outer loop','Start at row i = 1.','initialize');
    for(let i=1;i<=5;i++){m.i=i;check(`${i} <= 5`,true,'for (int i');m.j=1;add('for (int j','Initialize inner loop',`Start column j = 1 for row ${i}.`,'initialize');
      for(let j=1;j<=i;j++){m.j=j;check(`${j} <= ${i}`,true,'for (int j');output+=p.mode==='stars'?'*':String(j);add('cout <<','Print one symbol',`Print ${p.mode==='stars'?'*':j} in row ${i}, column ${j}.`,'output');m.j=j+1;add('for (int j','Update inner counter',`j increases to ${j+1}.`,'update');}
      check(`${i+1} <= ${i}`,false,'for (int j');output+='\n';add('cout << endl','Move to next row',`Row ${i} is complete; print a newline.`,'output');m.i=i+1;add('for (int i','Update outer counter',`Move to row ${i+1}.`,'update');}
    check('6 <= 5',false,'for (int i');return steps;
  }
  const mode=p.mode,down=mode==='down',delta=down?-1:mode==='odd'?2:1;
  m.i=p.start;add(p.kind==='for'?'for (int i':'int i =','Initialize the loop variable',`Set i = ${p.start}. This happens once.`,'initialize');
  if(mode==='sum'){m.sum=0;add('int sum','Initialize sum','Set sum to 0 before adding.','initialize');}
  if(mode==='fact'){m.fact=1;add('int fact','Initialize factorial','Start fact at 1 because multiplication begins with 1.','initialize');}
  if(mode==='table'){m.number=4;add('int number','Initialize number','The multiplication table uses number = 4.','initialize');}
  const condMatch=p.kind==='for'?'for (int i':p.kind==='while'?'while (':'while (';
  for(let n=0;n<25;n++){
    const i=m.i,ok=down?i>=1:i<=p.end,condition=`${i} ${down?'>=':'<='} ${down?1:p.end}`;
    if(p.kind!=='do'){check(condition,ok,condMatch);if(!ok)break;}
    if(mode==='break'||mode==='continue'){
      const target=mode==='break'?5:3,matched=i===target;check(`${i} == ${target}`,matched,'if (i ==');
      if(matched){add(mode+';',mode==='break'?'Break exits the loop':'Continue skips printing',mode==='break'?'The nearest loop ends immediately; 5 is not printed.':'Printing 3 is skipped; the for-loop still performs its update.','body');if(mode==='break')break;}
      else{output+=`${i} `;add('cout << i','Print current number',`The if condition is false, so print ${i}.`,'output');}
    }else if(mode==='sum'){const before=m.sum;m.sum+=i;add('sum = sum + i',`Add ${i}`,`sum = ${before} + ${i} = ${m.sum}.`);}
    else if(mode==='fact'){const before=m.fact;m.fact*=i;add('fact = fact * i',`Multiply by ${i}`,`fact = ${before} × ${i} = ${m.fact}.`);}
    else if(mode==='table'){output+=`4 x ${i} = ${4*i}\n`;add('cout << number','Print multiplication row',`4 × ${i} = ${4*i}.`,'output');}
    else{output+=`${i} `;add('cout << i','Print current value',`cout prints ${i} and a space.`,'output');}
    m.i=i+delta;add(p.kind==='for'?'for (int i':down?'i--':mode==='odd'?'i += 2':'i++','Update counter',`i changes from ${i} to ${m.i}.`,'update');
    if(p.kind==='do'){const good=down?m.i>=1:m.i<=p.end;check(`${m.i} ${down?'>=':'<='} ${down?1:p.end}`,good,'while (');if(!good)break;}
  }
  if(mode==='sum'){output=`Sum = ${m.sum}`;add('cout << "Sum','Print the final sum',`The final sum is ${m.sum}.`,'output');}
  if(mode==='fact'){output=`Factorial = ${m.fact}`;add('cout << "Factorial','Print the factorial',`5! = ${m.fact}.`,'output');}
  add('return 0','Loop completed','The program has finished executing.','finish');return steps;
}
function UpgradedLoopVisualizer({spec}){
  const [step,setStep]=useState(0),[menu,setMenu]=useState([1,2,3]);
  const steps=loopExecutionTrace(spec,menu),cur=steps[Math.min(step,steps.length-1)],code=loopProgramCode(spec);
  const selectMenu=(choice)=>{setMenu(prev=>[...prev.filter(x=>x!==3),choice]);setStep(0);};
  return <div className="cq-cond-visual">
    <div className="cq-cond-top"><div><span className="subject-label">ARRAYS-STYLE STEP-BY-STEP VISUALIZER</span><h3>Watch each line execute</h3><p>Initialization → condition → body → update → repeat or stop</p></div></div>
    {spec.mode==='menu'&&<div className="cq-cond-inputs"><strong>Simulate menu choices:</strong> {[1,2,3].map(n=><button type="button" key={n} onClick={()=>selectMenu(n)} style={{margin:5,padding:9,borderRadius:9}}>{n===1?'1 · Hello':n===2?'2 · Message':'3 · Exit'}</button>)}<p>Choices: {menu.join(' → ')}. Select an option to replay the simulated input sequence.</p></div>}
    <div className="cq-cond-progress"><div><strong>Execution progress</strong><span>Step {step+1} of {steps.length}</span></div><div className="cq-cond-track"><div style={{width:`${100*(step+1)/steps.length}%`}}/></div></div>
    <div className="cq-cond-grid"><div className="cq-cond-editor"><div className="cq-cond-editor-head">main.cpp <small>C++</small></div><div className="cq-cond-lines">{code.split('\n').map((line,i)=><div key={i} className={'cq-cond-line '+(cur.line===i?'cq-cond-line-active':'')}><span className="cq-cond-number">{i+1}</span><code>{line||' '}</code></div>)}</div></div>
      <div className="cq-cond-details"><div className={'cq-cond-operation cq-cond-'+(cur.condition?(cur.condition.truth?'check':'output'):'check')}><span className="cq-cond-eyebrow">WHAT'S HAPPENING NOW?</span><h4>{cur.title}</h4><p>{cur.detail}</p>{cur.condition&&<strong style={{color:cur.condition.truth?'#4ade80':'#fb7185'}}>{cur.condition.text} → {cur.condition.truth?'TRUE':'FALSE'}</strong>}</div>
      <div className="cq-cond-memory"><span className="cq-cond-eyebrow">CURRENT VARIABLES</span><div style={{display:'flex',gap:10,flexWrap:'wrap',marginTop:12}}>{Object.entries(cur.memory).map(([name,value])=><div key={name} style={{padding:12,border:'1px solid #7c69b3',borderRadius:12,minWidth:75}}><small>{name}</small><h3>{value}</h3></div>)}</div></div>
      <div className="cq-cond-console"><div className="cq-cond-console-title">LIVE OUTPUT</div><pre style={{whiteSpace:'pre-wrap'}}>{cur.output||'(Nothing printed yet)'}</pre></div></div></div>
    <div className="cq-cond-controls"><button type="button" disabled={step===0} onClick={()=>setStep(x=>x-1)}>← Previous Step</button><button type="button" onClick={()=>setStep(0)}>↻ Restart</button><button type="button" className="cq-cond-next" disabled={step===steps.length-1} onClick={()=>setStep(x=>x+1)}>Next Step →</button></div>
    <p className="cq-cond-disclaimer">Accurate guided simulation of the example, not a live C++ compiler.</p>
  </div>;
}
function UpgradedLoopProgram({spec,index}){
 const code=loopProgramCode(spec),steps=loopExecutionTrace(spec),output=steps[steps.length-1].output;
 return <section className="lesson-card intro-section cq-new-topic" key={index}><span className="subject-label">PROGRAM {index+1} / 17 · {spec.kind.toUpperCase()} LOOP</span><h2>{spec.title}</h2><p><strong>Question:</strong> Write a C++ program to {spec.title.toLowerCase()}.</p><h3>Complete C++ Code</h3><pre className="cq-topic-code"><code>{code}</code></pre><h3>Expected Output</h3><div className="cq-cond-static-output"><div>OUTPUT</div><pre>{output}</pre></div><p><strong>Easy explanation:</strong> {spec.mode==='sum'?'We keep adding the current number to sum.':spec.mode==='fact'?'We multiply each number into fact.':spec.mode==='digits'?'Dividing by 10 removes one digit; we count each division.':spec.mode==='menu'?'The menu runs first and repeats until choice is 3.':spec.kind==='nested'?'The inner loop runs for every row of the outer loop.':spec.mode==='break'?'Break stops the entire loop as soon as i reaches 5.':spec.mode==='continue'?'Continue skips printing 3 but does not end the loop.':spec.kind==='do'?'The loop body runs before its condition is checked.':'The loop checks its condition, performs the body, updates the counter, and checks again.'}</p><UpgradedLoopVisualizer spec={spec}/></section>;
}
function ForLoopPractice({onQuiz}){
 const sections=[['for','FOR LOOPS','A for loop repeats code while its condition remains true. Initialization happens once, then the condition, body and update repeat.'],['while','WHILE LOOPS','A while loop checks its condition before running the body.'],['do','DO-WHILE LOOPS','A do-while loop runs its body at least once before checking its condition.'],['nested','NESTED LOOPS','A nested loop is a loop inside another loop. Each outer row has its own inner repetitions.'],['control','BREAK & CONTINUE','break stops the loop; continue skips the remaining body statements of one iteration.']];
 return <><p className="lesson-number">C / C++ PROGRAMMING FUNDAMENTALS</p><h1>Loops — Learn by Watching Code Run</h1><p className="lesson-intro">Imagine writing the numbers 1 to 6. Instead of six print statements, a loop repeats the printing for you. Every example below shows exactly how execution works.</p>
 <section className="lesson-card intro-section cq-new-topic"><span className="subject-label">01 · UNDERSTAND THE BASICS</span><h2>What is a loop?</h2><p><strong>Formal definition:</strong> A loop is a control structure that repeats statements while a condition permits execution.</p><p><strong>Simple explanation:</strong> A loop is like repeating a task until you're finished.</p><p><strong>Initialization</strong> is where we start. <strong>Condition</strong> asks whether to continue. <strong>Body</strong> is what happens each time. <strong>Update</strong> changes the counter. <strong>Iteration</strong> means one execution of the loop body.</p><pre className="cq-topic-code"><code>{'for (int i = 1; i <= 6; i++) {\n    cout << i << " ";\n}'}</code></pre><p>Read this as: start at 1 → check whether i ≤ 6 → print i → increase i → check again.</p></section>
 {sections.map(([kind,title,description])=><Fragment key={kind}><section className="lesson-card intro-section cq-new-topic"><span className="subject-label">{title}</span><h2>{title}</h2><p>{description}</p>{kind==='do'&&<p><strong>While:</strong> check → body. <strong>Do-while:</strong> body → check.</p>}</section>{upgradedLoopSpecs.map((p,i)=>p.kind===kind?<UpgradedLoopProgram key={i} spec={p} index={i}/>:null)}</Fragment>)}
 <section className="lesson-card intro-section intro-quiz-section cq-new-topic"><span className="subject-label">KNOWLEDGE CHECK</span><h2>Loops Quiz</h2><p>Practice the concepts with the existing CODEQUEST quiz.</p><button type="button" className="primary-button" onClick={onQuiz}>Start Quiz →</button></section></>;
}

function VotingDecisionFlow({age,stepKind}) {
  const eligible = Number(age) >= 18;
  const active = stepKind === "condition" || stepKind === "output";
  return <div className="cq-vote-flow" aria-label="Voting eligibility decision flowchart">
    <div className="cq-vote-flow-heading"><span className="subject-label">DECISION FLOWCHART</span><h4>Which path does the program take?</h4><p>The highlighted branch follows the age you entered above.</p></div>
    <div className="cq-flow-value">age = {age}</div>
    <div className="cq-flow-arrow">↓</div>
    <div className={'cq-flow-decision'+(active?' is-active':'')}>Is age &gt;= 18?</div>
    <div className="cq-flow-branches">
      <div className={'cq-flow-branch'+(active&&eligible?' is-chosen':'')+(active&&!eligible?' is-muted':'')}>
        <span className="cq-flow-branch-label">TRUE</span><span className="cq-flow-arrow">↓</span><strong>Eligible to vote</strong>
      </div>
      <div className={'cq-flow-branch'+(active&&!eligible?' is-chosen':'')+(active&&eligible?' is-muted':'')}>
        <span className="cq-flow-branch-label">FALSE</span><span className="cq-flow-arrow">↓</span><strong>Not eligible to vote</strong>
      </div>
    </div>
    <p className="cq-flow-caption">{!active?'Click Next step to reach the if condition and see the selected path.':eligible?`${age} is at least 18, so the TRUE branch executes.`:`${age} is below 18, so the FALSE branch executes.`}</p>
  </div>;
}

function ConditionsSyntaxGuide() {
  return <section className="lesson-card intro-section cq-new-topic cq-cond-syntax">
    <span className="subject-label">02 · UNDERSTAND THE SYNTAX</span>
    <h2>How does if / else work?</h2>
    <p>Before reading a complete program, understand the symbols in a basic decision.</p>
    <pre className="cq-topic-code"><code>{`if (condition) {
    // Runs if true
} else {
    // Runs if false
}`}</code></pre>
    <div className="cq-cond-syntax-grid">
      <div><code>if</code><p>Checks whether a condition is true.</p></div>
      <div><code>( )</code><p>Contain the condition that C++ evaluates.</p></div>
      <div><code>{'{ }'}</code><p>Group statements into a block of code.</p></div>
      <div><code>else</code><p>Runs its block when the if condition is false.</p></div>
    </div>
    <p><strong>Remember:</strong> Only the matching branch runs. An <code>else</code> is optional.</p>
  </section>;
}

const conditionMistakes = [
  {title:"Assignment instead of comparison",wrong:`int age = 15;
if (age = 18) {
    cout << "Adult";
}`,right:`int age = 15;
if (age == 18) {
    cout << "Adult";
}`,why:"= changes the value of age to 18, and the condition becomes true. == compares the two values without changing age."},
  {title:"Semicolon after if",wrong:`int age = 15;
if (age >= 18);
{
    cout << "Adult";
}`,right:`int age = 15;
if (age >= 18) {
    cout << "Adult";
}`,why:"The semicolon ends the if statement with an empty body. The following block executes independently, even when the condition is false."},
  {title:"Missing break in switch",wrong:`int choice = 1;
switch (choice) {
    case 1: cout << "One";
    case 2: cout << "Two";
}`,right:`int choice = 1;
switch (choice) {
    case 1: cout << "One"; break;
    case 2: cout << "Two"; break;
}`,why:"Without break, execution falls through into the next case. Here the incorrect code prints OneTwo rather than One."},
  {title:"Separate if statements instead of else if",wrong:`int marks = 85;
if (marks >= 60) cout << "C";
if (marks >= 75) cout << "B";
if (marks >= 90) cout << "A";`,right:`int marks = 85;
if (marks >= 90) cout << "A";
else if (marks >= 75) cout << "B";
else if (marks >= 60) cout << "C";`,why:"Independent if statements may run more than one branch. For a single grade, use an else if ladder ordered from highest threshold to lowest."}
];
function ConditionsCommonMistakes() {
  return <section className="lesson-card intro-section cq-new-topic cq-cond-mistakes">
    <span className="subject-label">08 · DEBUGGING BASICS</span>
    <h2>Common Beginner Mistakes</h2>
    <p>These four mistakes can make a conditional program behave differently from what you expect.</p>
    {conditionMistakes.map((item,i)=><div className="cq-cond-mistake" key={item.title}>
      <h3>{i+1}. {item.title}</h3>
      <div className="cq-cond-mistake-grid"><div><span className="cq-mistake-bad">✕ Incorrect code</span><pre><code>{item.wrong}</code></pre></div><div><span className="cq-mistake-good">✓ Correct code</span><pre><code>{item.right}</code></pre></div></div>
      <p><strong>Why it matters:</strong> {item.why}</p>
    </div>)}
  </section>;
}

function ConditionsLesson({onQuiz}) {
  return <div className="cq-conditions-lesson">
    <p className="lesson-number">LESSON 05 · C / C++ FUNDAMENTALS</p><h1>Conditional Statements</h1><p className="lesson-intro">Learn how a C++ program chooses what to do based on conditions.</p>
    <section className="lesson-card intro-section cq-new-topic"><span className="subject-label">01 · DEFINITION</span><h2>What are Conditional Statements?</h2><p><strong>Conditional statements in C++ are used to make decisions by executing different blocks of code based on whether a condition is true or false.</strong></p><p>Think of a decision in daily life: <em>If it rains, take an umbrella; otherwise, go without one.</em> A program makes decisions in the same way. A condition such as <code>age &gt;= 18</code> is checked, and only the matching block runs.</p><p>C++ provides <code>if</code>, <code>if / else</code>, <code>else if</code>, nested <code>if</code>, and <code>switch</code>. The <code>?:</code> operator is a compact way to choose between two expressions.</p></section>
    <ConditionsSyntaxGuide/>
    {conditionExamples.map((example,index)=><section key={index} className="lesson-card intro-section cq-new-topic cq-cond-example"><span className="subject-label">{String(index+2).padStart(2,'0')} · CONDITIONAL STATEMENTS</span><h2>{example.title}</h2><p>{example.definition}</p>{index===2&&<p><strong>Simple idea:</strong> First check the username. Only if it is correct do we check the password.</p>}{index===3&&<p><strong>Remember:</strong> <code>break</code> exits a case, <code>default</code> handles unmatched operators, and division by zero must be checked.</p>}{index===4&&<p><strong>Syntax:</strong> <code>condition ? valueIfTrue : valueIfFalse</code>.</p>}
      <h3>1. C++ code — fixed example values</h3><p>The variables already contain values, so you can understand the example without typing input.</p><pre className="cq-topic-code"><code>{example.code}</code></pre>
      <h3>2. Output</h3><div className="cq-cond-static-output"><div>● <span>Program output</span></div><pre>{example.output}</pre></div>
      <h3>3. Step-by-step explanation</h3><ol className="cq-cond-explain">{example.explanation.map((line,i)=><li key={i}>{line}</li>)}</ol>
      <h3>4. Interactive code visualizer</h3><ConditionsCodeVisualizer example={example} index={index}/>
    </section>)}
    <ConditionsCommonMistakes/>
    <section className="lesson-card intro-section intro-quiz-section cq-new-topic"><span className="subject-label">09 · KNOWLEDGE CHECK</span><h2>Test Your Understanding</h2><p>Apply what you learned about decisions and branching.</p><button className="primary-button" onClick={onQuiz}>Start Quiz →</button></section>
  </div>;
}

const debuggingExamples={
 variables:{code:'int 2score = 10;',question:'Why will this variable declaration fail?',options:['Names cannot start with a digit','Integers cannot hold 10','Variables need cout'],answer:0,fix:'int score2 = 10;',why:'A C++ identifier cannot begin with a number.'},
 datatypes:{code:'int price = 2.5;\ncout << price;',question:'Why does this print 2 instead of 2.5?',options:['cout always rounds','int discards the fractional part','2.5 is not a number'],answer:1,fix:'double price = 2.5;\ncout << price;',why:'An int stores whole numbers; converting 2.5 to int truncates the fractional part.'},
 operators:{code:'int x = 5;\nif (x = 10) cout << "Yes";',question:'Which bug makes this condition behave unexpectedly?',options:['Using assignment instead of comparison','Missing cin','Using an integer'],answer:0,fix:'if (x == 10) cout << "Yes";',why:'= assigns 10 to x; == checks whether x equals 10.'},
 conditions:{code:'int age = 15;\nif (age >= 18);\n    cout << "Adult";',question:'Why does Adult print even though age is 15?',options:['The extra semicolon ends the if statement','The comparison is reversed','cout cannot print text'],answer:0,fix:'if (age >= 18) {\n    cout << "Adult";\n}',why:'The semicolon creates an empty if body. The cout statement runs independently.'},
 loops:{code:'for (int i = 0; i <= 5; i++) cout << i;',question:'If you want exactly five values (0 through 4), what is wrong?',options:['The loop must start at 1','The condition includes i = 5','i++ is invalid'],answer:1,fix:'for (int i = 0; i < 5; i++) cout << i;',why:'Using <= 5 includes six iterations: 0,1,2,3,4,5.'},
 functions:{code:'int add(int a, int b) {\n    int sum = a + b;\n}',question:'What is missing for a function declared to return int?',options:['A return statement','A loop','A global variable'],answer:0,fix:'int add(int a, int b) {\n    return a + b;\n}',why:'A function returning int must return a value on this execution path.'},
 arrays:{code:'int a[3] = {1,2,3};\ncout << a[3];',question:'Why is the array access invalid?',options:['Index 3 is out of bounds','Arrays start at 1','cout cannot display array elements'],answer:0,fix:'cout << a[2];',why:'The valid indices are 0, 1 and 2. Out-of-bounds access causes undefined behavior.'},
 strings:{code:'string word = "cat";\ncout << word[3];',question:'Which problem exists in this code?',options:['Strings cannot use double quotes','Index 3 is out of range','word must be an int'],answer:1,fix:'cout << word[2];',why:'For a three-character string, valid character indices are 0,1,2.'},
 pointers:{code:'int* p = nullptr;\ncout << *p;',question:'Why is this dangerous?',options:['The pointer is null and must not be dereferenced','nullptr is a number','cout needs scanf'],answer:0,fix:'int x = 5;\nint* p = &x;\ncout << *p;',why:'Dereferencing a null pointer has undefined behavior.'},
 stl:{code:'vector<int> v = {1,2};\nv.pop_back();\nv.pop_back();\nv.pop_back();',question:'What is wrong with the final pop_back call?',options:['Vectors cannot remove elements','The vector is empty before the last removal','pop_back removes the first element'],answer:1,fix:'if (!v.empty()) v.pop_back();',why:'Calling pop_back on an empty vector violates its precondition.'}
};
function DebuggingPractice({topic}){
 const [choice,setChoice]=useState(null),[checked,setChecked]=useState(false);
 useEffect(()=>{setChoice(null);setChecked(false)},[topic]);
 const task=debuggingExamples[topic];if(!task)return null;
 return <section className="lesson-card cq-debug"><span className="subject-label">PRACTICE · FIND THE BUG</span><h2>Can You Spot the Mistake?</h2><pre className="cq-topic-code"><code>{task.code}</code></pre><p>{task.question}</p><div className="cq-debug-options">{task.options.map((opt,i)=><label key={i} className={'cq-debug-option '+(choice===i?'selected':'')}><input type="radio" name={'debug-'+topic} disabled={checked} checked={choice===i} onChange={()=>setChoice(i)}/>{opt}</label>)}</div>{checked?<div className="cq-debug-feedback"><strong>{choice===task.answer?'✓ You found it!':'Review the fix below'}</strong><p>{task.why}</p><pre className="cq-topic-code"><code>{task.fix}</code></pre><button className="back-button" onClick={()=>{setChoice(null);setChecked(false)}}>Try Again</button></div>:<button className="primary-button" disabled={choice===null} onClick={()=>setChecked(true)}>Check Answer</button>}</section>
}
const courseTopics=['introduction','io','variables','operators','conditions','loops','functions','arrays','strings','pointers','stl'];
const blankProgress=()=>({attempts:{},completed:[],incorrect:{}});
function readProgress(){try{const p=JSON.parse(localStorage.getItem('codequest-cpp-progress-v1')||'null');if(!p||typeof p!=='object'||Array.isArray(p))return blankProgress();return {attempts:typeof p.attempts==='object'&&p.attempts&&!Array.isArray(p.attempts)?p.attempts:{},completed:Array.isArray(p.completed)?[...new Set(p.completed.map(x=>x==='datatypes'?'variables':x).filter(x=>courseTopics.includes(x)))]:[],incorrect:typeof p.incorrect==='object'&&p.incorrect?p.incorrect:{}}}catch{return blankProgress()}}

function App() {
  const [progress, setProgress] = useState(readProgress);
  useEffect(()=>{try{localStorage.setItem("codequest-cpp-progress-v1",JSON.stringify(progress))}catch{}},[progress]);
  const recordQuiz=()=>{const correct=quizQuestions.filter(isQuizAnswerCorrect).length;const misses=quizQuestions.filter(q=>!isQuizAnswerCorrect(q)).map(q=>q.id);setProgress(prev=>({...prev,completed:[...new Set([...prev.completed,activeCppLesson])],attempts:{...prev.attempts,[activeCppLesson]:[...(prev.attempts[activeCppLesson]||[]),{score:correct,total:quizQuestions.length,date:new Date().toISOString()}].slice(-20)},incorrect:{...prev.incorrect,[activeCppLesson]:misses}}));setQuizSubmitted(true);setReviewAnswers(false)};
  const [showLearning, setShowLearning] = useState(false);
  const [showDSA, setShowDSA] = useState(false);
  const [showProgramming, setShowProgramming] = useState(false);
  const [showCPlusPlus, setShowCPlusPlus] = useState(false);
  const [showJava, setShowJava] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [activeCppLesson, setActiveCppLesson] = useState("introduction");
  useEffect(() => {
    window.scrollTo({top:0,left:0,behavior:"instant"});
    document.querySelectorAll(".dashboard, .learning-page, .main-content, .lesson-content, .content-area").forEach(el => {if(el.scrollHeight>el.clientHeight)el.scrollTop=0;});
  }, [activeCppLesson]);
  const [firstNumber, setFirstNumber] = useState("10");
  const [secondNumber, setSecondNumber] = useState("20");
  const [demoResult, setDemoResult] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [reviewAnswers, setReviewAnswers] = useState(false);

const functionsLessonExamples = [
  {
    "title": "Print Hello using a function",
    "concept": "Function without parameters and without a return value",
    "code": "#include <iostream>\nusing namespace std;\n\nvoid greet() {\n    cout << \"Hello, Welcome to CODEQUEST!\";\n}\n\nint main() {\n    greet();\n    return 0;\n}",
    "output": "Hello, Welcome to CODEQUEST!",
    "explanation": "We create a function called greet(). When main() calls greet(), the code inside the function executes."
  },
  {
    "title": "Add two numbers using a function",
    "concept": "Function with parameters and without a return value",
    "code": "#include <iostream>\nusing namespace std;\n\nvoid add(int a, int b) {\n    cout << a + b;\n}\n\nint main() {\n    add(5, 3);\n    return 0;\n}",
    "output": "8",
    "explanation": "The function receives two numbers, 5 and 3, adds them, and prints the result."
  },
  {
    "title": "Find the square of a number",
    "concept": "Function with a return value",
    "code": "#include <iostream>\nusing namespace std;\n\nint square(int n) {\n    return n * n;\n}\n\nint main() {\n    cout << square(4);\n    return 0;\n}",
    "output": "16",
    "explanation": "The function receives 4, multiplies it by itself, and returns 16 to main()."
  },
  {
    "title": "Check whether a number is even or odd",
    "concept": "Using conditional statements inside a function",
    "code": "#include <iostream>\nusing namespace std;\n\nvoid checkEvenOdd(int n) {\n    if (n % 2 == 0) {\n        cout << \"Even\";\n    } else {\n        cout << \"Odd\";\n    }\n}\n\nint main() {\n    checkEvenOdd(7);\n    return 0;\n}",
    "output": "Odd",
    "explanation": "The function checks the remainder when the number is divided by 2. If the remainder is 0, it prints Even; otherwise, it prints Odd."
  },
  {
    "title": "Find the largest of two numbers",
    "concept": "Function with parameters, conditions, and a return value",
    "code": "#include <iostream>\nusing namespace std;\n\nint findLargest(int a, int b) {\n    if (a > b) {\n        return a;\n    }\n    return b;\n}\n\nint main() {\n    cout << findLargest(10, 20);\n    return 0;\n}",
    "output": "20",
    "explanation": "The function compares two numbers and returns the larger one."
  }
];
const functionsQuizQuestions = [
  {
    "id": 1,
    "type": "single",
    "question": "What is a function in C++?",
    "options": [
      "A variable that stores multiple values",
      "A block of code that performs a specific task",
      "A statement that repeats code",
      "A condition that compares values"
    ],
    "correct": [
      1
    ],
    "explanation": "A function is a reusable block of code designed to perform a specific task."
  },
  {
    "id": 2,
    "type": "multiple",
    "question": "Why do we use functions in C++?",
    "options": [
      "To avoid writing the same code repeatedly",
      "To divide a large program into smaller parts",
      "To make code easier to understand and maintain",
      "To guarantee that a program uses no memory"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "explanation": "Functions improve code reusability, organization, and readability."
  },
  {
    "id": 3,
    "type": "single",
    "question": "Which function is the starting point of a normal C++ program?",
    "options": [
      "start()",
      "run()",
      "main()",
      "execute()"
    ],
    "correct": [
      2
    ],
    "explanation": "Program execution begins at the main() function in a standard C++ program."
  },
  {
    "id": 4,
    "type": "single",
    "question": "What does void mean when used as a function's return type?",
    "options": [
      "The function returns an integer",
      "The function returns a character",
      "The function does not return a value",
      "The function cannot accept parameters"
    ],
    "correct": [
      2
    ],
    "explanation": "The void return type indicates that a function does not return a value."
  },
  {
    "id": 5,
    "type": "single",
    "question": "What is the output of the following C++ code?",
    "options": [
      "Hello",
      "Hello Hello",
      "Compilation error",
      "Nothing is printed"
    ],
    "correct": [1],
    "explanation": "The greet() function is called twice. Each call prints Hello followed by a space, so the final output is Hello Hello.",
    "code": "void greet() {\n    cout << \"Hello \";\n}\n\nint main() {\n    greet();\n    greet();\n    return 0;\n}"
  },
  {
    "id": 6,
    "type": "single",
    "question": "What is the output of the following C++ code?",
    "options": [
      "greet",
      "Hello",
      "0",
      "Nothing is printed"
    ],
    "correct": [
      1
    ],
    "explanation": "Calling greet() executes the code inside the function, which prints Hello.",
    "code": "void greet() {\n    cout << \"Hello\";\n}\n\nint main() {\n    greet();\n    return 0;\n}"
  },
  {
    "id": 7,
    "type": "single",
    "question": "What is the purpose of the return statement in a function?",
    "options": [
      "To repeat the function automatically",
      "To create a new function",
      "To end the function and optionally send a value back",
      "To print a value on the screen"
    ],
    "correct": [
      2
    ],
    "explanation": "The return statement ends function execution and can return a result to the calling code."
  },
  {
    "id": 8,
    "type": "single",
    "question": "What is the output of the following code?",
    "options": [
      "5",
      "10",
      "25",
      "0"
    ],
    "correct": [
      2
    ],
    "explanation": "The function receives 5 and returns 5 × 5 = 25.",
    "code": "int square(int n) {\n    return n * n;\n}\n\nint main() {\n    cout << square(5);\n    return 0;\n}"
  },
  {
    "id": 9,
    "type": "multiple",
    "question": "Which statements about functions in C++ are correct?",
    "options": [
      "A function can be called multiple times",
      "A function can contain conditional statements",
      "A function can contain loops",
      "A function can only be called once"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "explanation": "Functions can be reused many times and can contain loops, conditional statements, and other valid C++ instructions."
  },
  {
    "id": 10,
    "type": "single",
    "question": "What is the output of the following code?",
    "options": [
      "4",
      "6",
      "10",
      "46"
    ],
    "correct": [
      2
    ],
    "explanation": "The function receives 4 and 6, adds them, and returns 10. The returned value is stored in result and printed.",
    "code": "int add(int a, int b) {\n    return a + b;\n}\n\nint main() {\n    int result = add(4, 6);\n    cout << result;\n    return 0;\n}"
  }
];
// Function walkthroughs are guided simulations, not a live C++ compiler.
function buildFunctionSteps(index, raw) {
  const code = functionTeachingCode(index).replace(index===1?'add(5, 3)':index===2?'square(4)':index===3?'checkEvenOdd(7)':index===4?'findLargest(10, 20)':'__unchanged__',index===1?`add(${raw.a}, ${raw.b})`:index===2?`square(${raw.n})`:index===3?`checkEvenOdd(${raw.n})`:index===4?`findLargest(${raw.a}, ${raw.b})`:'__unchanged__');
  const lines = code.split('\n');
  const find = (text) => Math.max(1, lines.findIndex(line => line.includes(text)) + 1);
  const steps=[];
  const memory={};
  let output='';
  const add=(fragment,title,detail,kind='check')=>steps.push({line:find(fragment),title,detail,kind,memory:{...memory},output});
  if(index===0){
    add('greet();','Call greet()','main() calls greet(). Program control moves to the greet function.','call');
    output='Hello, Welcome to CODEQUEST!';
    add('cout << "Hello','Execute greet()','The greet function prints its message.','output');
    add('return 0;','Return to main()','greet() finishes and execution returns to main().','return');
  } else if(index===1){
    const a=Number(raw.a),b=Number(raw.b);
    add('cout << add(','Call add()','main() passes '+a+' and '+b+' as arguments.','call');
    memory.a=a;memory.b=b;
    add('void add(int a, int b)','Receive parameters','The parameters a and b receive '+a+' and '+b+'.','input');
    output=String(a+b);
    add('cout << a + b','Add and print',a+' + '+b+' = '+(a+b)+'. The function prints this result.','output');
    add('return 0;','Back to main()','The void function finishes without returning a value.','return');
  } else if(index===2){
    const n=Number(raw.n);
    add('cout << square(','Call square()','main() passes '+n+' to square().','call');
    memory.n=n;
    add('int square(int n)','Receive parameter','The parameter n receives '+n+'.','input');
    memory.result=n*n;
    add('return n * n','Return the square',n+' × '+n+' = '+(n*n)+'. The return statement sends this value back.','return');
    output=String(n*n);
    add('cout << square','Print returned value','main() prints the value returned by square().','output');
  } else if(index===3){
    const n=Number(raw.n);
    add('checkEvenOdd(','Call checkEvenOdd()','main() passes '+n+' as an argument.','call');
    memory.n=n;
    add('void checkEvenOdd(int n)','Receive parameter','The function stores '+n+' in n.','input');
    const even=n%2===0;
    add('if (n % 2 == 0)', 'Check the condition',n+' % 2 = '+(n%2)+'. The condition is '+(even?'TRUE':'FALSE')+'.','condition');
    output=even?'Even':'Odd';
    add(even?'cout << "Even"':'cout << "Odd"','Print the answer','The function prints '+output+'.','output');
    add('return 0;','Return to main()','The function finishes and main() continues.','return');
  } else {
    const a=Number(raw.a),b=Number(raw.b);
    add('cout << findLargest(','Call findLargest()','main() passes '+a+' and '+b+'.','call');
    memory.a=a;memory.b=b;
    add('int findLargest(int a, int b)','Receive parameters','a = '+a+', b = '+b+'.','input');
    const first=a>b;
    add('if (a > b)', 'Compare the values',a+' > '+b+' is '+(first?'TRUE':'FALSE')+'.','condition');
    memory.result=first?a:b;
    add(first?'return a;':'return b;','Return the larger value','The function returns '+memory.result+' to main().','return');
    output=String(memory.result);
    add('cout << findLargest','Print returned value','main() prints '+output+'.','output');
  }
  return steps;
}

function functionTeachingCode(index){
  return functionsLessonExamples[index].code;
}

function FunctionCodeVisualizer({index}) {
  const defaults=[{}, {a:'5',b:'3'}, {n:'4'}, {n:'7'}, {a:'10',b:'20'}];
  const [inputs,setInputs]=useState(defaults[index]);
  const [step,setStep]=useState(0);
  const editorRef=useRef(null);
  const activeRef=useRef(null);
  useEffect(()=>{setInputs(defaults[index]);setStep(0)},[index]);
  const valid=Object.values(inputs).every(value=>value!==''&&Number.isFinite(Number(value))&&Number.isInteger(Number(value))&&Math.abs(Number(value))<=100);
  const steps=valid?buildFunctionSteps(index,inputs):[];
  const current=steps[Math.min(step,steps.length-1)];
  const lines=functionTeachingCode(index).replace(index===1?'add(5, 3)':index===2?'square(4)':index===3?'checkEvenOdd(7)':index===4?'findLargest(10, 20)':'__unchanged__',index===1?`add(${inputs.a}, ${inputs.b})`:index===2?`square(${inputs.n})`:index===3?`checkEvenOdd(${inputs.n})`:index===4?`findLargest(${inputs.a}, ${inputs.b})`:'__unchanged__').split('\n');
  useEffect(()=>{const box=editorRef.current,line=activeRef.current;if(box&&line){box.scrollTop=Math.max(0,line.offsetTop-box.offsetTop-box.clientHeight/2+line.clientHeight/2);}},[step,index,inputs]);
  const update=(key,value)=>{setInputs(old=>({...old,[key]:value}));setStep(0)};
  return <div className="cq-cond-visual">
    <div className="cq-cond-top"><div><span className="subject-label">GUIDED CODE VISUALIZER</span><h3>Watch the function execute</h3><p>Follow the function call, parameters, code execution and return to main().</p></div><span className="cq-cond-live">Interactive example</span></div>
    {index!==0&&<div className="cq-cond-inputs"><div className="cq-cond-input-heading"><span>✦</span><strong>TRY YOUR OWN VALUES</strong><small>Change the arguments</small></div><div className="cq-cond-fields">{Object.entries(inputs).map(([key,value])=><label className="cq-cond-input" key={key}><span>{key==='n'?'Number n':`Number ${key}`}</span><input type="number" step="1" min="-100" max="100" value={value} onChange={e=>update(key,e.target.value)}/></label>)}</div></div>}
    {!valid?<p className="cq-cond-warning">Enter whole numbers between -100 and 100.</p>:<>
      <div className="cq-cond-progress"><div><strong>Function execution</strong><span>Step {step+1} of {steps.length}</span></div><div className="cq-cond-track"><div style={{width:`${100*(step+1)/steps.length}%`}}/></div></div>
      <div className="cq-cond-grid"><div className="cq-cond-editor"><div className="cq-cond-editor-head"><span className="cq-cond-editor-dot"/> main.cpp <small>C++</small></div><div className="cq-cond-lines" ref={editorRef}>{lines.map((line,i)=><div key={i} ref={i+1===current.line?activeRef:null} className={'cq-cond-line '+(i+1===current.line?'cq-cond-line-active':'')}><span className="cq-cond-number">{i+1}</span><code>{line||' '}</code>{i+1===current.line&&<span className="cq-cond-pointer">← executing</span>}</div>)}</div></div>
      <div className="cq-cond-details"><div className={'cq-cond-operation cq-cond-'+current.kind}><span className="cq-cond-eyebrow">CURRENT STEP</span><h4>{current.title}</h4><p>{current.detail}</p></div><div className="cq-cond-memory"><span className="cq-cond-eyebrow">FUNCTION VARIABLES</span><div className="cq-cond-memory-grid">{Object.entries(current.memory).length?Object.entries(current.memory).map(([key,value])=><div className="cq-cond-memory-cell" key={key}><small>{key}</small><strong>{String(value)}</strong></div>):<p>No parameters yet</p>}</div></div><div className="cq-cond-console"><div className="cq-cond-console-title"><span>●</span> Console output</div><pre>{current.output||'(Waiting for output...)'}</pre></div></div></div>
      <div className="cq-cond-controls"><button type="button" disabled={step===0} onClick={()=>setStep(x=>x-1)}>← Previous</button><button type="button" onClick={()=>setStep(0)}>↻ Reset</button><button type="button" className="cq-cond-next" disabled={step===steps.length-1} onClick={()=>setStep(x=>x+1)}>Next step →</button></div>
    </>}
    <p className="cq-cond-disclaimer">This is a guided simulation, not a live C++ compiler. Changing the values simulates passing different arguments to the function.</p>
  </div>;
}

function FunctionsLesson({onQuiz}) {
  const concepts = [
    {name:'Return type',part:'int',meaning:'int means this function will return a whole number.'},
    {name:'Function name',part:'add',meaning:'add is the name used to call the function.'},
    {name:'Parameters',part:'int a, int b',meaning:'a and b are variables that receive the numbers.'},
    {name:'Function definition',part:'{ return a + b; }',meaning:'The code inside { } explains what the function does.'},
    {name:'Return value',part:'return a + b;',meaning:'return sends the calculated result back to the caller.'},
    {name:'Function call',part:'add(5, 3)',meaning:'This runs the function from main().' },
    {name:'Arguments',part:'5, 3',meaning:'5 and 3 are the actual values passed into a and b.'},
    {name:'Function declaration',part:'int add(int a, int b);',meaning:'A declaration tells the compiler the name, return type and parameters before the definition.'}
  ];
  return <>
    <p className="lesson-number">LESSON 07 · C / C++ FUNDAMENTALS</p>
    <h1>Functions</h1>
    <p className="lesson-intro">Learn how to create, call, and reuse functions in C++ through five simple programs.</p>
    <section className="lesson-card intro-section cq-new-topic">
      <span className="subject-label">01 · INTRODUCTION</span><h2>What is a function?</h2>
      <p><strong>Simple Definition:</strong> A function is a block of code that performs a specific task. We can use it whenever we need it without writing the same code again.</p>
      <p><strong>Real-life example:</strong> Think of a calculator. When you press the addition button, it performs a specific task and gives you the result. A function works similarly.</p>
      <h3>Basic syntax</h3><pre className="cq-topic-code"><code>{'returnType functionName(parameters) {\n    // Code to perform a task\n}'.replaceAll('\\n','\n')}</code></pre>
    </section>
    <section className="lesson-card intro-section cq-new-topic">
      <span className="subject-label">02 · IMPORTANT CONCEPTS</span><h2>Understand Functions Using Real Code</h2>
      <p>Look at this small example first. We will identify each part of the function using the actual C++ syntax.</p>
      <pre className="cq-topic-code"><code>{'int add(int a, int b) {\n    return a + b;\n}\n\nint main() {\n    cout << add(5, 3);\n    return 0;\n}'}</code></pre>
      <div style={{display:'grid',gap:12,marginTop:18}}>{concepts.map((item,i)=><div key={item.name} style={{background:'#171b2d',border:'1px solid #30354d',borderRadius:12,padding:'14px 16px'}}>
        <div style={{display:'flex',flexWrap:'wrap',alignItems:'center',gap:12,marginBottom:7}}><strong style={{color:'#f4f1ff'}}>{i+1}. {item.name}</strong><code style={{color:'#c4b5fd',background:'#25203e',padding:'5px 9px',borderRadius:6}}>{item.part}</code></div>
        <p style={{margin:0}}>{item.meaning}</p>
      </div>)}</div>
      <p style={{marginTop:16}}><strong>Remember:</strong> A declaration ends with <code>;</code>. A definition has a function body in <code>{'{ }'}</code>. Calling a function runs its code.</p>
    </section>
    <section className="lesson-card intro-section cq-new-topic">
      <span className="subject-label">03 · UNDERSTANDING VOID</span>
      <h2>What is <code>void</code> in C++?</h2>
      <p><code>void</code> in C++ means that a function does not return any value.</p>
      <p><strong>In simple words:</strong> A <code>void</code> function performs a task but does not send a result back to the place where it was called.</p>
      <h3>Example</h3>
      <pre className="cq-topic-code"><code>{`#include <iostream>
using namespace std;

void greet() {
    cout << "Hello!";
}

int main() {
    greet();
    return 0;
}`}</code></pre>
      <h3>Output</h3>
      <div className="cq-cond-static-output"><div>OUTPUT</div><pre>Hello!</pre></div>
      <h3>Explanation</h3>
      <ul>
        <li><code>void greet()</code> creates a function that does not return a value.</li>
        <li><code>cout</code> prints <code>"Hello!"</code> on the screen.</li>
        <li><code>greet()</code> calls the function.</li>
      </ul>
      <p><strong>Remember:</strong> <code>void</code> means no return value, not no output. A <code>void</code> function can still print something on the screen.</p>
    </section>
    {functionsLessonExamples.map((ex,index)=><section key={ex.title} className="lesson-card intro-section cq-new-topic">
      <span className="subject-label">EXAMPLE {index+1} / 5</span><h2>{index+1}. {ex.title}</h2>
      <p><strong>Concept:</strong> {ex.concept}</p><h3>Complete C++ Code</h3>
      <pre className="cq-topic-code"><code>{ex.code}</code></pre><h3>Output</h3>
      <div className="cq-cond-static-output"><div>OUTPUT</div><pre>{ex.output}</pre></div>
      <p><strong>Explanation:</strong> {ex.explanation}</p><h3>Interactive Code Visualizer</h3>
      <FunctionCodeVisualizer index={index}/>
    </section>)}
    <section className="lesson-card intro-section intro-quiz-section cq-new-topic"><span className="subject-label">KNOWLEDGE CHECK</span><h2>Functions Quiz</h2><p>Test what you learned with 10 questions. Select one or multiple answers as instructed, then review explanations.</p><button className="primary-button" onClick={onQuiz}>Start Quiz →</button></section>
  </>;
}

  const extraLessons = {
  "variables": {
  "title": "Variables and Data Types",
  "definition": "A variable is a named storage location used to hold a value. A data type specifies the kind of value the variable stores and which operations are valid. In C++, every variable has a type, such as int, float, double, char, bool or string.",
  "analogy": "Think of a student registration form. Each field has a label (variable name) and a rule for the kind of information it accepts (data type): age stores a whole number, grade stores one character, and name stores text.",
  "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    // Student information\n    string name = \"Rahul\";\n    int age = 20;\n    float percentage = 87.5f;\n    double fees = 125000.50;\n    char grade = 'A';\n    bool passed = true;\n\n    cout << \"Student Name: \" << name << endl;\n    cout << \"Age: \" << age << endl;\n    cout << \"Percentage: \" << percentage << endl;\n    cout << \"Fees: \" << fees << endl;\n    cout << \"Grade: \" << grade << endl;\n    cout << \"Passed: \" << boolalpha << passed << endl;\n\n    return 0;\n}",
  "walkthrough": "The program creates six variables for one student. string stores the name, int the age, float and double decimal numbers, char one letter, and bool a true/false value. cout prints each value; boolalpha makes the boolean display as true instead of 1.",
  "mini": "int age = 20; // type + name + initial value",
  "practice": "int age = 20;\nage = 21;\ncout << age;",
  "challenge": "What prints after age changes from 20 to 21?",
  "mistake": "Common mistakes: starting a variable name with a digit (int 2age), using double quotes for a char (char grade = \"A\"), writing true as \"true\" for a bool, forgetting a semicolon, confusing = with ==, and assuming an int preserves decimals. Use char grade = 'A'; bool passed = true; and double price = 2.5; instead.",
  "quiz": [
    {
      "id": 1,
      "type": "single",
      "question": "Which declaration correctly stores the student grade as one character?",
      "options": [
        "char grade = \"A\";",
        "char grade = 'A';",
        "string grade = 'A';",
        "bool grade = 'A';"
      ],
      "correct": [
        1
      ],
      "explanation": "A char literal uses single quotes; a string literal uses double quotes."
    },
    {
      "id": 2,
      "type": "single",
      "question": "What does cout << boolalpha << passed; print when passed is true?",
      "options": [
        "1",
        "passed",
        "true",
        "True"
      ],
      "correct": [
        2
      ],
      "explanation": "boolalpha displays a boolean as lowercase true or false."
    },
    {
      "id": 3,
      "type": "single",
      "question": "Which line is invalid C++ syntax?",
      "options": [
        "double fees = 125000.50;",
        "float percentage = 87.5f;",
        "int 2age = 20;",
        "string name = \"Rahul\";"
      ],
      "correct": [
        2
      ],
      "explanation": "An identifier cannot begin with a digit; age2 would be valid."
    },
    {
      "id": 4,
      "type": "single",
      "question": "What is printed by int age = 20; age = 21; cout << age;?",
      "options": [
        "20",
        "21",
        "2021",
        "Compilation error"
      ],
      "correct": [
        1
      ],
      "explanation": "Assignment updates the existing variable, so the latest value is 21."
    },
    {
      "id": 5,
      "type": "multiple",
      "question": "Which statements are correct? (Select all that apply.)",
      "options": [
        "int is commonly used for whole numbers.",
        "double can represent fractional values.",
        "bool can store true or false.",
        "char grade = \"A\"; stores a valid char literal."
      ],
      "correct": [
        0,
        1,
        2
      ],
      "explanation": "int stores integers, double represents floating-point numbers, and bool stores truth values. A char literal uses single quotes."
    }
  ]
},
  "operators": {
    "title": "Operators",
    "definition": "An operator is a symbol that tells a program to perform an operation on one or more values.",
    "analogy": "Think of a calculator: + adds, - subtracts, * multiplies and / divides. Programs use these symbols to calculate and compare values.",
    "code": "int a = 10, b = 3;\ncout << a + b << \"\\n\";\ncout << a / b << \"\\n\";\ncout << a % b;",
    "walkthrough": "Addition produces 13. Since both a and b are integers, a / b produces 3 (integer division). The remainder operator % produces 1.",
    "mini": "int x = 5;\nx += 2;",
    "practice": "int x = 8;\ncout << (x > 5);",
    "challenge": "Predict whether the comparison is true (1) or false (0).",
    "mistake": "Remember = assigns, == compares, && means AND, || means OR. Integer division discards the fractional part.",
    "quiz": [
      {
            "id": 1,
            "type": "single",
            "question": "What is the main purpose of an operator in C++?",
            "options": [
                  "To declare a variable",
                  "To perform operations on values or variables",
                  "To define a function",
                  "To include libraries"
            ],
            "correct": [
                  1
            ],
            "explanation": "Operators perform actions such as arithmetic, comparisons, and assignments on operands."
      },
      {
            "id": 2,
            "type": "single",
            "question": "Which operator is used to find the remainder after division?",
            "options": [
                  "/",
                  "*",
                  "%",
                  "//"
            ],
            "correct": [
                  2
            ],
            "explanation": "The % operator gives the remainder of integer division."
      },
      {
            "id": 3,
            "type": "single",
            "question": "What is the difference between = and == in C++?",
            "options": [
                  "Both perform assignment",
                  "= compares, == assigns",
                  "= assigns, == compares",
                  "Both perform comparison"
            ],
            "correct": [
                  2
            ],
            "explanation": "= assigns a value, whereas == checks equality."
      },
      {
            "id": 4,
            "type": "single",
            "question": "Which logical operator requires both conditions to be true?",
            "options": [
                  "||",
                  "!",
                  "&&",
                  "&"
            ],
            "correct": [
                  2
            ],
            "explanation": "&& evaluates to true only if both operands are true."
      },
      {
            "id": 5,
            "type": "single",
            "question": "What is the purpose of the += operator?",
            "options": [
                  "To compare two values",
                  "To add a value to a variable and store the result",
                  "To increment by exactly 1",
                  "To declare an integer"
            ],
            "correct": [
                  1
            ],
            "explanation": "x += y updates x to x + y."
      },
      {
            "id": 6,
            "type": "single",
            "question": "What is the difference between ++x and x++ when their resulting values are used?",
            "options": [
                  "They always produce different final values",
                  "++x increments before yielding its value; x++ yields the old value",
                  "x++ increases by 2",
                  "++x only works inside loops"
            ],
            "correct": [
                  1
            ],
            "explanation": "Prefix increment yields the updated value; postfix increment yields the previous value."
      },
      {
            "id": 7,
            "type": "single",
            "question": "What is the purpose of the ternary operator (?:)?",
            "options": [
                  "To allocate memory",
                  "To repeat a loop",
                  "To select one of two expressions based on a condition",
                  "To compare three variables"
            ],
            "correct": [
                  2
            ],
            "explanation": "condition ? first : second evaluates one of two expressions depending on the condition."
      },
      {
            "id": 8,
            "type": "single",
            "question": "Which operator is used to obtain the address of an ordinary variable?",
            "options": [
                  "*",
                  "&",
                  "->",
                  "::"
            ],
            "correct": [
                  1
            ],
            "explanation": "Unary & obtains the address of an object, such as &age."
      },
      {
            "id": 9,
            "type": "single",
            "question": "Which statement correctly describes bitwise and logical operators?",
            "options": [
                  "They are always interchangeable",
                  "Bitwise operators work on individual bits; logical operators evaluate truth values",
                  "Logical operators only work with integers",
                  "Bitwise operators only work with strings"
            ],
            "correct": [
                  1
            ],
            "explanation": "Bitwise operators manipulate bit patterns; logical operators evaluate truth conditions."
      },
      {
            "id": 10,
            "type": "single",
            "question": "What does the sizeof operator return?",
            "options": [
                  "The value stored in a variable",
                  "The number of digits in a value",
                  "The size in bytes of a type or object",
                  "The memory address of a variable"
            ],
            "correct": [
                  2
            ],
            "explanation": "sizeof returns the size of a type or object in bytes (char-sized units)."
      }
]
  },
  "conditions": {
    "title": "Conditional Statements",
    "definition": "A conditional statement executes different code depending on whether a Boolean condition is true or false.",
    "analogy": "A traffic signal gives you a choice: if the light is green, go; otherwise, stop. An if statement lets a program make the same kind of decision.",
    "code": "int age = 17;\nif (age >= 18) {\n    cout << \"Adult\";\n} else {\n    cout << \"Minor\";\n}",
    "walkthrough": "C++ checks age >= 18. For 17, the condition is false, so the else branch runs and displays Minor. Only one branch runs.",
    "mini": "if (score >= 50) { cout << \"Pass\"; }",
    "practice": "int score = 75;\nif (score >= 90) cout << \"A\";\nelse if (score >= 60) cout << \"B\";\nelse cout << \"C\";",
    "challenge": "Which grade appears? Follow the conditions from top to bottom.",
    "mistake": "Use == for equality checks, not =. Conditions belong in parentheses; braces make multi-line branches clearer.",
    "quiz": [
      {
            "id": 1,
            "type": "single",
            "question": "What is the main purpose of conditional statements in C++?",
            "options": [
                  "To repeat instructions multiple times",
                  "To make decisions based on conditions",
                  "To store multiple values",
                  "To define functions"
            ],
            "correct": [
                  1
            ],
            "explanation": "Conditional statements allow a program to make decisions and execute code depending on whether a condition is true or false."
      },
      {
            "id": 2,
            "type": "multiple",
            "question": "Which of the following are conditional statements in C++? (Select all that apply.)",
            "options": [
                  "if-else",
                  "else-if ladder",
                  "switch",
                  "for loop"
            ],
            "correct": [
                  0,
                  1,
                  2
            ],
            "explanation": "if-else, else-if, and switch are used for decision-making. A for loop is used for repetition."
      },
      {
            "id": 3,
            "type": "single",
            "question": "What happens when multiple conditions are true in an else-if ladder?",
            "options": [
                  "All true conditions execute",
                  "Only the last true condition executes",
                  "Only the first true condition executes",
                  "The program shows an error"
            ],
            "correct": [
                  2
            ],
            "explanation": "An else-if ladder checks conditions from top to bottom. Once a condition is true, its block executes and the remaining branches are skipped."
      },
      {
            "id": 4,
            "type": "multiple",
            "question": "Which statements about if-else are correct? (Select all that apply.)",
            "options": [
                  "An if statement can exist without else",
                  "An else statement can exist without if",
                  "The else block executes when the if condition is false",
                  "Both the if and else blocks execute in the same if-else statement"
            ],
            "correct": [
                  0,
                  2
            ],
            "explanation": "The else block is optional, but it cannot exist without an associated if. Only one branch of a normal if-else statement executes."
      },
      {
            "id": 5,
            "type": "single",
            "question": "What is the purpose of the break statement inside a switch?",
            "options": [
                  "To terminate the entire program",
                  "To skip the current condition and check the next one",
                  "To exit the switch statement",
                  "To restart the switch statement"
            ],
            "correct": [
                  2
            ],
            "explanation": "break exits the switch statement and prevents execution from falling through into the following cases."
      },
      {
            "id": 6,
            "type": "multiple",
            "question": "Which statements about switch are correct? (Select all that apply.)",
            "options": [
                  "switch can be used to implement menu-driven programs",
                  "default executes when no case matches",
                  "Every case must contain a break statement",
                  "switch can directly compare integer values against fixed case labels"
            ],
            "correct": [
                  0,
                  1,
                  3
            ],
            "explanation": "switch is useful for fixed choices such as menu options. default handles unmatched values. break is optional, although it is commonly used to prevent fall-through."
      },
      {
            "id": 7,
            "type": "single",
            "question": "What is a nested if statement?",
            "options": [
                  "Multiple independent if statements",
                  "An if statement inside another conditional block",
                  "An if statement without a condition",
                  "A switch statement with multiple cases"
            ],
            "correct": [
                  1
            ],
            "explanation": "A nested if allows one condition to be checked inside another conditional block."
      },
      {
            "id": 8,
            "type": "multiple",
            "question": "Which of the following are valid conditions in C++? (Select all that apply.)",
            "options": [
                  "age >= 18",
                  "marks > 50 && attendance >= 75",
                  "isLoggedIn (where isLoggedIn is a boolean variable)",
                  "marks >"
            ],
            "correct": [
                  0,
                  1,
                  2
            ],
            "explanation": "Conditions must be valid expressions that can be converted to true or false. Option D is incomplete because the > operator requires another operand."
      },
      {
            "id": 9,
            "type": "single",
            "question": "What happens if a semicolon is placed immediately after an if condition?\n\nif (age >= 18);\n{\n    cout << \"Eligible\";\n}",
            "options": [
                  "The program always produces a compilation error",
                  "The condition is checked twice",
                  "The if statement has an empty body, and the following block executes independently",
                  "The else block executes automatically"
            ],
            "correct": [
                  2
            ],
            "explanation": "The semicolon creates an empty if body. The block that follows is separate, so it executes regardless of whether the condition is true or false."
      },
      {
            "id": 10,
            "type": "single",
            "question": "When is an else-if ladder generally more suitable than a switch statement?",
            "options": [
                  "When checking ranges such as marks greater than or equal to 90",
                  "When selecting fixed numeric menu options",
                  "When comparing one character against fixed character values",
                  "When selecting among fixed integer case labels"
            ],
            "correct": [
                  0
            ],
            "explanation": "An else-if ladder supports ranges and complex logical conditions, whereas switch is designed to match specific constant values."
      }
]
  },
  "loops": {
    "title": "Loops",
    "definition": "A loop is a control structure that repeats a block of code while a specified condition or iteration rule applies.",
    "analogy": "Imagine saying “write Hello five times.” Instead of writing five separate cout statements, a loop repeats one instruction five times.",
    "code": "for (int i = 1; i <= 5; i++) {\n    cout << i << \" \";\n}",
    "walkthrough": "The loop starts with i = 1, checks i <= 5, prints i, then increases i by one. It prints 1 2 3 4 5 and stops when i becomes 6.",
    "mini": "int i = 1;\nwhile (i <= 3) { cout << i; i++; }",
    "practice": "for (int i = 0; i < 4; i++) {\n    cout << \"Hi \";\n}",
    "challenge": "How many times does Hi appear? Count the values i = 0, 1, 2, 3.",
    "mistake": "Make sure a while loop changes something that can end the loop. Watch < versus <= to avoid off-by-one errors.",
    "quiz": [
      {
        "id": 1,
        "type": "single",
        "question": "What is a loop for?",
        "options": [
          "Store text",
          "Repeat instructions",
          "Declare a type",
          "Compile code"
        ],
        "correct": [
          1
        ],
        "explanation": "Loops repeat work."
      },
      {
        "id": 2,
        "type": "single",
        "question": "How many iterations? for(int i=0;i<3;i++)",
        "options": [
          "2",
          "3",
          "4",
          "0"
        ],
        "correct": [
          1
        ],
        "explanation": "i takes values 0, 1, 2."
      },
      {
        "id": 3,
        "type": "single",
        "question": "What does i++ do?",
        "options": [
          "Decrease i",
          "Increase i",
          "Print i",
          "Stop program"
        ],
        "correct": [
          1
        ],
        "explanation": "i++ increments i."
      },
      {
        "id": 4,
        "type": "single",
        "question": "Which loop checks its condition before the body?",
        "options": [
          "while",
          "do while only",
          "Neither",
          "switch"
        ],
        "correct": [
          0
        ],
        "explanation": "while checks before each iteration."
      },
      {
        "id": 5,
        "type": "single",
        "question": "Which loop runs its body at least once?",
        "options": [
          "for",
          "while",
          "do while",
          "None"
        ],
        "correct": [
          2
        ],
        "explanation": "do while checks after the body."
      },
      {
        "id": 99,
        "type": "multiple",
        "question": "Which statements about loops are true? (Select all that apply.)",
        "options": [
          "for can repeat code",
          "while checks a condition",
          "break exits a loop",
          "continue exits the entire program"
        ],
        "correct": [
          0,
          1,
          2
        ],
        "explanation": "for and while repeat; break exits a loop, while continue advances to the next iteration."
      },
      {
        "id": 6,
        "type": "single",
        "question": "What prints? for(int i=1;i<=3;i++) cout<<i;",
        "options": [
          "012",
          "123",
          "1234",
          "3"
        ],
        "correct": [
          1
        ],
        "explanation": "i goes from 1 through 3."
      },
      {
        "id": 7,
        "type": "single",
        "question": "What does break do inside a loop?",
        "options": [
          "Skip one iteration",
          "Exit the loop",
          "Restart program",
          "Add an iteration"
        ],
        "correct": [
          1
        ],
        "explanation": "break exits the nearest loop."
      },
      {
        "id": 8,
        "type": "single",
        "question": "What does continue do?",
        "options": [
          "Exit loop",
          "Skip to next iteration",
          "End main",
          "Create variable"
        ],
        "correct": [
          1
        ],
        "explanation": "continue skips the remainder of the current iteration."
      },
      {
        "id": 9,
        "type": "single",
        "question": "Which may cause an infinite loop?",
        "options": [
          "A condition that never becomes false",
          "An array",
          "A comment",
          "A return type"
        ],
        "correct": [
          0
        ],
        "explanation": "A loop without a reachable stop condition may repeat forever."
      },
      {
        "id": 10,
        "type": "single",
        "question": "How many times does while(false) execute?",
        "options": [
          "1",
          "2",
          "0",
          "Forever"
        ],
        "correct": [
          2
        ],
        "explanation": "The initial condition is false."
      }
    ]
  },
  "functions": {
    "title": "Functions",
    "definition": "A function is a reusable block of code that performs a specific task and can return a result.",
    "analogy": "Think of a vending machine: you provide an input, the machine does its job, and you receive an output. A function groups instructions so you can reuse them.",
    "code": "int add(int a, int b) {\n    return a + b;\n}\n\nint main() {\n    cout << add(4, 6);\n    return 0;\n}",
    "walkthrough": "The function add receives 4 and 6 as parameters a and b. It returns 10. main calls add and prints the returned value.",
    "mini": "int square(int n) { return n * n; }",
    "practice": "int doubleIt(int n) { return n * 2; }\ncout << doubleIt(7);",
    "challenge": "Predict the returned value before checking the output.",
    "mistake": "Parameters are names in the function definition; arguments are values supplied in a call. A non-void function must return an appropriate value.",
    "quiz": [
      {
        "id": 1,
        "type": "single",
        "question": "What is a function?",
        "options": [
          "A reusable task block",
          "A file extension",
          "A compiler error",
          "A data type only"
        ],
        "correct": [
          0
        ],
        "explanation": "Functions group reusable operations."
      },
      {
        "id": 2,
        "type": "single",
        "question": "What does return do in a non-void function?",
        "options": [
          "Read input",
          "Send a value back",
          "Start a loop",
          "Print automatically"
        ],
        "correct": [
          1
        ],
        "explanation": "return sends a result to the caller."
      },
      {
        "id": 3,
        "type": "single",
        "question": "What is an argument?",
        "options": [
          "A value supplied to a function",
          "A header file",
          "A syntax error",
          "A data type"
        ],
        "correct": [
          0
        ],
        "explanation": "Arguments are passed during calls."
      },
      {
        "id": 4,
        "type": "single",
        "question": "What is a parameter?",
        "options": [
          "A variable in a function definition",
          "A console",
          "An operator",
          "An array index"
        ],
        "correct": [
          0
        ],
        "explanation": "Parameters receive argument values."
      },
      {
        "id": 5,
        "type": "single",
        "question": "What does add(2,3) return if add returns a+b?",
        "options": [
          "2",
          "3",
          "5",
          "23"
        ],
        "correct": [
          2
        ],
        "explanation": "2 + 3 = 5."
      },
      {
        "id": 99,
        "type": "multiple",
        "question": "Which statements about functions are true? (Select all that apply.)",
        "options": [
          "Functions can take parameters",
          "Functions can return results",
          "Functions can be called repeatedly",
          "Every function must return int"
        ],
        "correct": [
          0,
          1,
          2
        ],
        "explanation": "Functions can accept inputs, return results and be reused. void and other return types are allowed."
      },
      {
        "id": 6,
        "type": "single",
        "question": "What does void indicate?",
        "options": [
          "Function returns no value",
          "Function is invalid",
          "Function returns 0",
          "Function is a loop"
        ],
        "correct": [
          0
        ],
        "explanation": "void functions do not return a value."
      },
      {
        "id": 7,
        "type": "single",
        "question": "Which syntax calls a function named greet?",
        "options": [
          "greet;",
          "greet()",
          "function greet",
          "call greet"
        ],
        "correct": [
          1
        ],
        "explanation": "Parentheses invoke a function."
      },
      {
        "id": 8,
        "type": "single",
        "question": "Where does a typical C++ program start?",
        "options": [
          "cout",
          "main()",
          "include",
          "return"
        ],
        "correct": [
          1
        ],
        "explanation": "main is the entry point."
      },
      {
        "id": 9,
        "type": "single",
        "question": "Can a function be called more than once?",
        "options": [
          "No",
          "Only in a loop",
          "Yes",
          "Only in main"
        ],
        "correct": [
          2
        ],
        "explanation": "Reusable functions can be called repeatedly."
      },
      {
        "id": 10,
        "type": "single",
        "question": "What is the output of int square(int x){return x*x;} cout<<square(3);?",
        "options": [
          "3",
          "6",
          "9",
          "12"
        ],
        "correct": [
          2
        ],
        "explanation": "3 multiplied by 3 is 9."
      }
    ]
  },
  "arrays": {
    "title": "Arrays",
    "definition": "An array is a fixed-size sequence of elements of the same type stored in consecutive memory locations.",
    "analogy": "Picture five numbered lockers. Instead of making five separate variables for marks, one array keeps the marks together, and each locker has an index.",
    "code": "int marks[4] = {80, 75, 90, 60};\ncout << marks[0] << \"\\n\";\ncout << marks[2];",
    "walkthrough": "The first element is at index 0, not 1. marks[0] is 80 and marks[2] is 90. An array with four elements has valid indexes 0 through 3.",
    "mini": "int nums[3] = {2, 4, 6};",
    "practice": "int nums[3] = {2, 4, 6};\ncout << nums[1];",
    "challenge": "Which value lives in the second locker (index 1)?",
    "mistake": "Never access an index outside 0 to size - 1. Ordinary built-in arrays have a fixed size; std::vector is a resizable alternative covered later.",
    "quiz": [
      {
        "id": 1,
        "type": "single",
        "question": "What is the first index of a C++ array?",
        "options": [
          "1",
          "0",
          "-1",
          "Depends on values"
        ],
        "correct": [
          1
        ],
        "explanation": "C++ arrays are zero-indexed."
      },
      {
        "id": 2,
        "type": "single",
        "question": "What is arr[1] if int arr[3]={4,7,9};?",
        "options": [
          "4",
          "7",
          "9",
          "3"
        ],
        "correct": [
          1
        ],
        "explanation": "Index 1 is the second element."
      },
      {
        "id": 3,
        "type": "single",
        "question": "How many elements in int a[5];?",
        "options": [
          "4",
          "5",
          "6",
          "Unknown"
        ],
        "correct": [
          1
        ],
        "explanation": "The array has five elements."
      },
      {
        "id": 4,
        "type": "single",
        "question": "Which index is last for an array of size 4?",
        "options": [
          "4",
          "3",
          "0",
          "5"
        ],
        "correct": [
          1
        ],
        "explanation": "Indexes run from 0 to 3."
      },
      {
        "id": 5,
        "type": "single",
        "question": "What does a[0] refer to?",
        "options": [
          "First element",
          "Second element",
          "Size",
          "Address only"
        ],
        "correct": [
          0
        ],
        "explanation": "Index 0 selects the first element."
      },
      {
        "id": 99,
        "type": "multiple",
        "question": "Which statements about built-in C++ arrays are correct? (Select all that apply.)",
        "options": [
          "Elements share one type",
          "Indexes begin at 0",
          "Array size is fixed",
          "Access outside the array is always safe"
        ],
        "correct": [
          0,
          1,
          2
        ],
        "explanation": "Built-in arrays have same-type elements, zero-based indexes and fixed size. Out-of-range access is unsafe."
      },
      {
        "id": 6,
        "type": "single",
        "question": "Can built-in arrays store multiple elements?",
        "options": [
          "No",
          "Yes",
          "Only strings",
          "Only two"
        ],
        "correct": [
          1
        ],
        "explanation": "An array stores a sequence."
      },
      {
        "id": 7,
        "type": "single",
        "question": "What does int a[2]={5,6}; cout<<a[1]; print?",
        "options": [
          "5",
          "6",
          "2",
          "1"
        ],
        "correct": [
          1
        ],
        "explanation": "The second element is 6."
      },
      {
        "id": 8,
        "type": "single",
        "question": "What can happen with an out-of-bounds array access?",
        "options": [
          "Always prints zero",
          "Undefined behavior",
          "Automatically resizes",
          "Always wraps around"
        ],
        "correct": [
          1
        ],
        "explanation": "Built-in array bounds are not automatically checked."
      },
      {
        "id": 9,
        "type": "single",
        "question": "Which loop can visit all array elements?",
        "options": [
          "for",
          "if alone",
          "return",
          "include"
        ],
        "correct": [
          0
        ],
        "explanation": "A for loop can iterate through indexes."
      },
      {
        "id": 10,
        "type": "single",
        "question": "What do all elements of int nums[3] have in common?",
        "options": [
          "Same type",
          "Same value",
          "Same index",
          "Same name as a variable"
        ],
        "correct": [
          0
        ],
        "explanation": "Built-in array elements share a type."
      }
    ]
  },
  "strings": {
    "title": "Strings",
    "definition": "A string is a sequence of characters used to represent text.",
    "analogy": "A name is made of letters placed one after another. A string stores that entire sequence, so you can display it, count its length or read characters by position.",
    "code": "string name = \"Code\";\ncout << name << \"\\n\";\ncout << name[0] << \"\\n\";\ncout << name.size();",
    "walkthrough": "The first cout prints Code. name[0] is C because indexes start at 0. The string has four characters, so size() returns 4.",
    "mini": "string city = \"Delhi\";",
    "practice": "string word = \"cat\";\ncout << word[1];",
    "challenge": "Which character appears? Remember the first character has index 0.",
    "mistake": "Include <string> for std::string. cin >> name reads one word; getline(cin, name) can read a line containing spaces.",
    "quiz": [
      {
        "id": 1,
        "type": "single",
        "question": "What is a string used for?",
        "options": [
          "Text",
          "Only decimals",
          "Only addresses",
          "Only booleans"
        ],
        "correct": [
          0
        ],
        "explanation": "Strings store sequences of characters."
      },
      {
        "id": 2,
        "type": "single",
        "question": "What is the first index in a string?",
        "options": [
          "1",
          "0",
          "-1",
          "Length"
        ],
        "correct": [
          1
        ],
        "explanation": "String indexes start at zero."
      },
      {
        "id": 3,
        "type": "single",
        "question": "What does string s=\"cat\"; cout<<s[0]; print?",
        "options": [
          "a",
          "c",
          "t",
          "cat"
        ],
        "correct": [
          1
        ],
        "explanation": "s[0] is c."
      },
      {
        "id": 4,
        "type": "single",
        "question": "What does s.length() return when string s = \"dog\";?",
        "options": [
          "2",
          "3",
          "4",
          "0"
        ],
        "correct": [
          1
        ],
        "explanation": "dog contains three characters."
      },
      {
        "id": 5,
        "type": "single",
        "question": "Which header provides std::string?",
        "options": [
          "<vector>",
          "<string>",
          "<cmath>",
          "<map>"
        ],
        "correct": [
          1
        ],
        "explanation": "The string type is declared in <string>."
      },
      {
        "id": 99,
        "type": "multiple",
        "question": "Which statements about std::string are correct? (Select all that apply.)",
        "options": [
          "It stores text",
          "It has size()",
          "It supports indexed character access",
          "Its indexes start at 1"
        ],
        "correct": [
          0,
          1,
          2
        ],
        "explanation": "Strings store text and support size and zero-based indexing."
      },
      {
        "id": 6,
        "type": "single",
        "question": "What reads a full line with spaces?",
        "options": [
          "getline(cin, s)",
          "cin >> s",
          "cout << s",
          "return s"
        ],
        "correct": [
          0
        ],
        "explanation": "getline reads up to a newline."
      },
      {
        "id": 7,
        "type": "single",
        "question": "What does cin >> name usually stop reading at?",
        "options": [
          "Whitespace",
          "A period only",
          "A digit",
          "Nothing"
        ],
        "correct": [
          0
        ],
        "explanation": "Formatted extraction stops at whitespace."
      },
      {
        "id": 8,
        "type": "single",
        "question": "What does s += \"!\" do?",
        "options": [
          "Clear s",
          "Append !",
          "Compare s",
          "Remove last character"
        ],
        "correct": [
          1
        ],
        "explanation": "+= concatenates text."
      },
      {
        "id": 9,
        "type": "single",
        "question": "What is s.size() for s=\"Hi\"?",
        "options": [
          "1",
          "2",
          "3",
          "0"
        ],
        "correct": [
          1
        ],
        "explanation": "Hi has two characters."
      },
      {
        "id": 10,
        "type": "single",
        "question": "Which is a valid C++ string literal?",
        "options": [
          "'hello'",
          "\"hello\"",
          "hello",
          "{hello}"
        ],
        "correct": [
          1
        ],
        "explanation": "Text literals use double quotes."
      }
    ]
  },
  "pointers": {
    "title": "Pointers",
    "definition": "A pointer is a variable that stores the memory address of another object.",
    "analogy": "Imagine a house and its address. A normal variable holds the item inside the house; a pointer holds the address so the program can locate that item.",
    "code": "int age = 20;\nint* ptr = &age;\ncout << *ptr;\n*ptr = 21;\ncout << age;",
    "walkthrough": "&age obtains the address of age. ptr stores that address. *ptr accesses the value at that address: first 20, then assignment through *ptr changes age to 21.",
    "mini": "int x = 7;\nint* p = &x;",
    "practice": "int x = 9;\nint* p = &x;\ncout << *p;",
    "challenge": "What value appears when you follow the pointer to x?",
    "mistake": "Do not dereference uninitialized or null pointers. & means “address of” in this context; * in a pointer expression means “value at the address.”",
    "quiz": [
      {
        "id": 1,
        "type": "single",
        "question": "What does a pointer store?",
        "options": [
          "A memory address",
          "Only text",
          "A compiler",
          "An index always"
        ],
        "correct": [
          0
        ],
        "explanation": "Pointers hold addresses."
      },
      {
        "id": 2,
        "type": "single",
        "question": "What does &x mean in int* p=&x;?",
        "options": [
          "Value of x",
          "Address of x",
          "Multiply x",
          "Delete x"
        ],
        "correct": [
          1
        ],
        "explanation": "&x obtains the address."
      },
      {
        "id": 3,
        "type": "single",
        "question": "What does *p mean when p is a valid int pointer?",
        "options": [
          "Address of p",
          "Value at address p",
          "Multiply p",
          "Size of p"
        ],
        "correct": [
          1
        ],
        "explanation": "Dereferencing reads the pointed-to value."
      },
      {
        "id": 4,
        "type": "single",
        "question": "What does nullptr represent?",
        "options": [
          "No valid object address",
          "Integer 1",
          "A string",
          "The first array element"
        ],
        "correct": [
          0
        ],
        "explanation": "nullptr is the null pointer literal."
      },
      {
        "id": 5,
        "type": "single",
        "question": "If int x=4; int* p=&x; what is *p?",
        "options": [
          "0",
          "4",
          "Address text",
          "1"
        ],
        "correct": [
          1
        ],
        "explanation": "p points to x, whose value is 4."
      },
      {
        "id": 99,
        "type": "multiple",
        "question": "Which statements about pointers are correct? (Select all that apply.)",
        "options": [
          "They can store addresses",
          "&x obtains the address of x",
          "*p can access the pointed-to value",
          "Dereferencing nullptr is safe"
        ],
        "correct": [
          0,
          1,
          2
        ],
        "explanation": "Pointers hold addresses; & obtains an address and * dereferences. A null pointer must not be dereferenced."
      },
      {
        "id": 6,
        "type": "single",
        "question": "If *p=9 and p points to x, what happens?",
        "options": [
          "x becomes 9",
          "p becomes null",
          "x is deleted",
          "Nothing"
        ],
        "correct": [
          0
        ],
        "explanation": "Writing through p changes x."
      },
      {
        "id": 7,
        "type": "single",
        "question": "Why avoid dereferencing nullptr?",
        "options": [
          "It is undefined behavior",
          "It always prints 0",
          "It makes a copy",
          "It increases memory"
        ],
        "correct": [
          0
        ],
        "explanation": "Dereferencing a null pointer is invalid."
      },
      {
        "id": 8,
        "type": "single",
        "question": "What is int* p; without initialization?",
        "options": [
          "Safe null pointer",
          "An uninitialized pointer",
          "Always points to x",
          "Always zero"
        ],
        "correct": [
          1
        ],
        "explanation": "A local pointer without initialization has an indeterminate value."
      },
      {
        "id": 9,
        "type": "single",
        "question": "Which is a safe initialization?",
        "options": [
          "int* p = nullptr;",
          "int* p = 5;",
          "int* p = \"abc\";",
          "int* p = true;"
        ],
        "correct": [
          0
        ],
        "explanation": "nullptr explicitly indicates no target."
      },
      {
        "id": 10,
        "type": "single",
        "question": "Which expression accesses x through int* p=&x?",
        "options": [
          "&p",
          "*p",
          "p++",
          "sizeof(p)"
        ],
        "correct": [
          1
        ],
        "explanation": "*p dereferences p."
      }
    ]
  },
  "stl": {
    "title": "STL Basics",
    "definition": "The Standard Template Library (STL) provides reusable generic containers and algorithms, including vector, map, set and sort.",
    "analogy": "Imagine a toolbox. Instead of building a new box or sorting method every time, C++ provides ready-made tools you can combine to solve problems.",
    "code": "vector<int> nums = {3, 1, 2};\nsort(nums.begin(), nums.end());\nfor (int x : nums) {\n    cout << x << \" \";\n}",
    "walkthrough": "vector stores a resizable sequence. sort rearranges the values into ascending order. The range-based for loop prints 1 2 3.",
    "mini": "vector<int> nums;\nnums.push_back(5);",
    "practice": "vector<int> nums = {4, 7};\nnums.push_back(9);\ncout << nums.size();",
    "challenge": "Predict the number of elements after push_back adds one item.",
    "mistake": "Include <vector> and <algorithm> when using vector and sort. std::map keeps unique keys ordered; std::unordered_map is hash-based and does not preserve order.",
    "quiz": [
      {
        "id": 1,
        "type": "single",
        "question": "Which STL container is a resizable sequence?",
        "options": [
          "vector",
          "int[]",
          "if",
          "cout"
        ],
        "correct": [
          0
        ],
        "explanation": "vector dynamically manages a sequence."
      },
      {
        "id": 2,
        "type": "single",
        "question": "What does push_back do to a vector?",
        "options": [
          "Add at end",
          "Remove first",
          "Sort",
          "Clear"
        ],
        "correct": [
          0
        ],
        "explanation": "push_back appends an element."
      },
      {
        "id": 3,
        "type": "single",
        "question": "What does v.size() return?",
        "options": [
          "Number of elements",
          "First element",
          "Capacity in bytes",
          "Last index always"
        ],
        "correct": [
          0
        ],
        "explanation": "size reports the element count."
      },
      {
        "id": 4,
        "type": "single",
        "question": "Which header is needed for vector?",
        "options": [
          "<vector>",
          "<string>",
          "<cstdio>",
          "<iostream> only"
        ],
        "correct": [
          0
        ],
        "explanation": "std::vector is in <vector>."
      },
      {
        "id": 5,
        "type": "single",
        "question": "Which header provides std::sort?",
        "options": [
          "<algorithm>",
          "<map>",
          "<iostream>",
          "<vector> only"
        ],
        "correct": [
          0
        ],
        "explanation": "std::sort is declared in <algorithm>."
      },
      {
        "id": 99,
        "type": "multiple",
        "question": "Which are STL containers? (Select all that apply.)",
        "options": [
          "vector",
          "map",
          "set",
          "cout"
        ],
        "correct": [
          0,
          1,
          2
        ],
        "explanation": "vector, map and set are containers; cout is an output stream."
      },
      {
        "id": 6,
        "type": "single",
        "question": "What does sort(v.begin(),v.end()) normally do?",
        "options": [
          "Ascending sort",
          "Descending sort",
          "Reverse only",
          "Delete duplicates"
        ],
        "correct": [
          0
        ],
        "explanation": "Default sort orders values ascending."
      },
      {
        "id": 7,
        "type": "single",
        "question": "Which container stores unique sorted keys?",
        "options": [
          "map",
          "vector",
          "queue",
          "stack"
        ],
        "correct": [
          0
        ],
        "explanation": "std::map stores unique keys in key order."
      },
      {
        "id": 8,
        "type": "single",
        "question": "Which container stores unique elements in sorted order?",
        "options": [
          "set",
          "vector",
          "queue",
          "string"
        ],
        "correct": [
          0
        ],
        "explanation": "std::set holds unique ordered values."
      },
      {
        "id": 9,
        "type": "single",
        "question": "What does v[0] access?",
        "options": [
          "First element",
          "Last element",
          "Size",
          "Capacity"
        ],
        "correct": [
          0
        ],
        "explanation": "Index zero is first."
      },
      {
        "id": 10,
        "type": "single",
        "question": "Which container is hash-based?",
        "options": [
          "unordered_map",
          "map",
          "set",
          "vector"
        ],
        "correct": [
          0
        ],
        "explanation": "unordered_map uses hashing and does not guarantee iteration order."
      }
    ]
  }
};
  const cppQuizQuestions = [
  {
    id: 1,
    question: "What is the main purpose of writing a computer program?",
    type: "single",
    options: [
      "To increase the computer's processing speed",
      "To give the computer instructions to perform tasks",
      "To increase the computer's storage capacity",
      "To convert the computer into a compiler",
    ],
    correct: [1],
    explanation:
      "A program is a set of instructions that tells a computer what tasks to perform.",
  },
  {
    id: 2,
    question: "What is the main job of a compiler in C or C++?",
    type: "single",
    options: [
      "To display the final output",
      "To automatically fix every programming mistake",
      "To translate source code into machine-level code",
      "To convert source code into a text document",
    ],
    correct: [2],
    explanation:
      "A compiler translates source code into lower-level code that can be used to build an executable program.",
  },
  {
    id: 3,
    question: "Which statements about C and C++ are correct?",
    type: "multiple",
    options: [
      "C and C++ are exactly the same language.",
      "C++ supports object-oriented programming.",
      "C and C++ share many basic programming concepts.",
      "C++ was developed from C.",
    ],
    correct: [1, 2, 3],
    explanation:
      "C and C++ are different languages, but they share many fundamentals. C++ developed from C and supports additional features such as object-oriented programming.",
  },
  {
    id: 4,
    question: "Which of the following can cause a C++ program to fail during compilation?",
    type: "multiple",
    options: [
      "Missing a required semicolon",
      "Incorrect capitalization of a C++ keyword",
      "Writing a valid comment",
      "Missing a closing curly brace",
    ],
    correct: [0, 1, 3],
    explanation:
      "C++ has strict syntax rules. Missing semicolons, incorrect keyword capitalization, and unmatched braces can cause compilation errors. Valid comments do not.",
  },
  {
    id: 5,
    question: "In a typical C++ program, where does the main part of program execution begin?",
    type: "single",
    options: [
      "#include",
      "cout",
      "main()",
      "return 0",
    ],
    correct: [2],
    explanation:
      "The main() function is the entry point of a typical C++ program.",
  },
];

const ioQuizQuestions = [
  { id: 1, type: "single", question: "What is the main purpose of input in a computer program?", options: ["To display results on the screen", "To provide data to the program", "To translate code into machine language", "To stop program execution"], correct: [1], explanation: "Input allows a program to receive data that it can use for processing." },
  { id: 2, type: "multiple", question: "Which statements about C++ input and output are correct? (Select all that apply.)", options: ["cin is used to read input.", "cout is used to display output.", "cin << is the standard syntax for reading input.", "cout << is used to display information."], correct: [0, 1, 3], explanation: "cin reads input using >>, while cout displays output using <<." },
  { id: 3, type: "single", question: "What will this C++ code display?", code: `int a = 10;\nint b = 20;\ncout << a + b;`, options: ["1020", "30", "a + b", "Compilation error"], correct: [1], explanation: "Both variables contain integer values, so the program adds them and displays 30." },
  { id: 4, type: "multiple", question: "Which functions are commonly used for console input and output in C? (Select all that apply.)", options: ["printf()", "scanf()", "cout", "cin"], correct: [0, 1], explanation: "C commonly uses printf() for output and scanf() for input. cout and cin belong to C++." },
  { id: 5, type: "single", question: "Consider this C++ code. If the user enters 18, what will the program display?", code: `int age;\ncin >> age;\ncout << age;`, options: ["age", "0", "18", "Compilation error"], correct: [2], explanation: "cin stores the entered value in age, and cout displays that value." },
];

const loopsQuizQuestions = [
  {
    "id": 1,
    "type": "single",
    "question": "What is the main purpose of loops in C++?",
    "options": [
      "To store multiple values",
      "To repeat a block of code",
      "To create new variables",
      "To compare two strings"
    ],
    "correct": [
      1
    ],
    "explanation": "Loops allow us to execute the same block of code multiple times without writing it repeatedly."
  },
  {
    "id": 2,
    "type": "multiple",
    "question": "Which of the following are types of loops in C++?",
    "options": [
      "for loop",
      "while loop",
      "do-while loop",
      "switch statement"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "explanation": "C++ has three main loop types: for, while, and do-while. A switch statement is used for decision-making."
  },
  {
    "id": 3,
    "type": "single",
    "question": "Which loop is commonly used when we know the number of repetitions in advance?",
    "options": [
      "while loop",
      "do-while loop",
      "for loop",
      "switch statement"
    ],
    "correct": [
      2
    ],
    "explanation": "A for loop is commonly used when we know how many times the code needs to repeat."
  },
  {
    "id": 4,
    "type": "single",
    "question": "What does i++ do inside a loop?",
    "options": [
      "Decreases i by 1",
      "Increases i by 1",
      "Multiplies i by 2",
      "Resets i to 0"
    ],
    "correct": [
      1
    ],
    "explanation": "i++ increases the value of i by 1."
  },
  {
    "id": 5,
    "type": "multiple",
    "question": "Which statements about a while loop are correct?",
    "options": [
      "It checks the condition before executing the loop body",
      "It may execute zero times",
      "It always executes at least once",
      "It repeats while its condition is true"
    ],
    "correct": [
      0,
      1,
      3
    ],
    "explanation": "A while loop checks its condition before every iteration. If the condition is initially false, the loop does not execute."
  },
  {
    "id": 6,
    "type": "single",
    "question": "What is the main difference between while and do-while loops?",
    "options": [
      "A while loop executes only once",
      "A do-while loop checks the condition before execution",
      "A do-while loop executes at least once",
      "A while loop cannot use conditions"
    ],
    "correct": [
      2
    ],
    "explanation": "A do-while loop executes its body first and checks the condition afterward, so it always executes at least once."
  },
  {
    "id": 7,
    "type": "single",
    "question": "What is the output of the following code?",
    "options": [
      "1 2 3",
      "1 2",
      "2 3 4",
      "1 2 3 4"
    ],
    "correct": [
      0
    ],
    "explanation": "The loop prints 1, 2, and 3. When i becomes 4, the condition becomes false.",
    "code": "int i = 1;\n\nwhile (i <= 3) {\n    cout << i << \" \";\n    i++;\n}"
  },
  {
    "id": 8,
    "type": "multiple",
    "question": "Which statements about break and continue are correct?",
    "options": [
      "break immediately exits the loop",
      "continue skips the remaining statements in the current iteration",
      "break restarts the loop",
      "continue allows the loop to proceed to its next iteration"
    ],
    "correct": [
      0,
      1,
      3
    ],
    "explanation": "break stops the loop, whereas continue skips the remaining code in the current iteration and proceeds with the loop."
  },
  {
    "id": 9,
    "type": "single",
    "question": "What happens if a loop's condition never becomes false and no other statement stops it?",
    "options": [
      "The loop executes only once",
      "The loop automatically stops after 10 repetitions",
      "The loop continues indefinitely",
      "The loop becomes an if statement"
    ],
    "correct": [
      2
    ],
    "explanation": "An infinite loop occurs when its stopping condition is never reached and nothing else terminates it."
  },
  {
    "id": 10,
    "type": "single",
    "question": "What is the output of the following code?",
    "options": [
      "1 2 3 4 5",
      "5 4 3 2 1",
      "5 4 3 2 1 0",
      "4 3 2 1"
    ],
    "correct": [
      1
    ],
    "explanation": "The loop starts at 5 and decreases i by 1 after every iteration until the condition becomes false.",
    "code": "for (int i = 5; i >= 1; i--) {\n    cout << i << \" \";\n}"
  }
];

const stlQuizQuestions = [
  {
    "id": 1,
    "type": "single",
    "question": "What is STL in C++?",
    "options": [
      "A collection of ready-made programming tools",
      "A special type of loop",
      "A C++ compiler",
      "A programming language"
    ],
    "correct": [
      0
    ],
    "explanation": "STL provides reusable tools such as containers and algorithms."
  },
  {
    "id": 2,
    "type": "single",
    "question": "What is the main advantage of a vector over a built-in array?",
    "options": [
      "A vector can grow or shrink",
      "A vector can only store one value",
      "A vector cannot use indices",
      "A vector always sorts its elements"
    ],
    "correct": [
      0
    ],
    "explanation": "A vector changes its size as elements are added or removed."
  },
  {
    "id": 3,
    "type": "single",
    "question": "Which operation adds an element to the end of a vector?",
    "options": [
      "pop_back()",
      "push_back()",
      "size()",
      "empty()"
    ],
    "correct": [
      1
    ],
    "explanation": "push_back() appends an element to a vector."
  },
  {
    "id": 4,
    "type": "multiple",
    "question": "Which statements about vectors are correct?",
    "options": [
      "Vectors can store multiple elements",
      "Vector indexing starts from 0",
      "size() returns the number of elements",
      "pop_back() removes the first element"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "explanation": "Vectors support indexed access; pop_back removes the last element."
  },
  {
    "id": 5,
    "type": "single",
    "question": "What does LIFO mean?",
    "options": [
      "Last In, First Out",
      "Last In, Final Order",
      "First In, Last Order",
      "First In, First Out"
    ],
    "correct": [
      0
    ],
    "explanation": "In a stack, the most recently added element is removed first."
  },
  {
    "id": 6,
    "type": "single",
    "question": "Which operation accesses the top element of a nonempty stack?",
    "options": [
      "front()",
      "back()",
      "top()",
      "size()"
    ],
    "correct": [
      2
    ],
    "explanation": "top() accesses the top stack element."
  },
  {
    "id": 7,
    "type": "single",
    "question": "What does FIFO mean?",
    "options": [
      "First In, First Out",
      "First In, Final Order",
      "Final In, First Out",
      "First In, Fixed Order"
    ],
    "correct": [
      0
    ],
    "explanation": "In a queue, the earliest added element is removed first."
  },
  {
    "id": 8,
    "type": "multiple",
    "question": "Which statements about a queue are correct?",
    "options": [
      "push() adds an element at the back",
      "pop() removes the front element",
      "front() accesses the first element",
      "pop() removes the last element"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "explanation": "A queue adds at the back and removes from the front."
  },
  {
    "id": 9,
    "type": "single",
    "question": "What is the purpose of sort()?",
    "options": [
      "Arrange elements in order",
      "Remove the last element",
      "Find the vector size",
      "Create a pointer"
    ],
    "correct": [
      0
    ],
    "explanation": "sort() arranges elements according to an ordering rule."
  },
  {
    "id": 10,
    "type": "single",
    "question": "What is the output of pair<int, int> p = {10, 20}; cout << p.second;?",
    "options": [
      "10",
      "20",
      "30",
      "0"
    ],
    "correct": [
      1
    ],
    "explanation": ".second accesses the second value in a pair."
  }
];
const stlVectorPrograms = [
  {
    "title": "Create and Print a Vector",
    "code": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {10, 20, 30};\n    for (int i = 0; i < nums.size(); i++) {\n        cout << nums[i] << \" \";\n    }\n    return 0;\n}",
    "output": "10 20 30 ",
    "explanation": "A loop starts at index 0, prints each element, increases i and stops when i equals the size."
  },
  {
    "title": "Add and Remove Elements",
    "code": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {10, 20, 30};\n    nums.push_back(40);\n    cout << nums.size() << endl;\n    nums.pop_back();\n    cout << nums.size();\n    return 0;\n}",
    "output": "4\n3",
    "explanation": "push_back adds 40, so the size becomes 4. pop_back removes the last element, so the size returns to 3."
  },
  {
    "title": "Access an Element and Find the Size",
    "code": "#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {10, 20, 30};\n    cout << nums[1] << endl;\n    cout << nums.size();\n    return 0;\n}",
    "output": "20\n3",
    "explanation": "Index 1 is the second element (20). size() returns the number of elements (3)."
  }
];
const stlOtherPrograms = {
  "stack": {
    "code": "#include <iostream>\n#include <stack>\nusing namespace std;\n\nint main() {\n    stack<int> plates;\n    plates.push(10);\n    plates.push(20);\n    cout << plates.top() << endl;\n    plates.pop();\n    cout << plates.top();\n    return 0;\n}",
    "output": "20\n10"
  },
  "queue": {
    "code": "#include <iostream>\n#include <queue>\nusing namespace std;\n\nint main() {\n    queue<int> line;\n    line.push(10);\n    line.push(20);\n    cout << line.front() << endl;\n    line.pop();\n    cout << line.front();\n    return 0;\n}",
    "output": "10\n20"
  },
  "sort": {
    "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    vector<int> nums = {30, 10, 50, 20, 40};\n    sort(nums.begin(), nums.end());\n    for (int x : nums) cout << x << \" \";\n    return 0;\n}",
    "output": "10 20 30 40 50 "
  },
  "pair": {
    "code": "#include <iostream>\n#include <utility>\nusing namespace std;\n\nint main() {\n    pair<int, int> student = {101, 95};\n    cout << student.first << \" \" << student.second;\n    return 0;\n}",
    "output": "101 95"
  }
};
const pointerPrograms = [
  {
    "title": "Print a Value Using a Pointer",
    "question": "Write a C++ program to print the value of a variable using a pointer.",
    "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int num = 10;\n    int* ptr = &num;\n    cout << *ptr;\n    return 0;\n}",
    "output": "10",
    "explanation": "ptr stores num's address; *ptr reads the value 10."
  },
  {
    "title": "Print a Variable's Address",
    "question": "Write a C++ program to print a variable's memory address.",
    "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int num = 25;\n    int* ptr = &num;\n    cout << \"Address: \" << ptr;\n    return 0;\n}",
    "output": "Address: 0x100",
    "explanation": "ptr holds the address, not the number 25. The displayed address is illustrative."
  },
  {
    "title": "Change a Value Using a Pointer",
    "question": "Write a C++ program to change a variable through a pointer.",
    "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int num = 10;\n    int* ptr = &num;\n    *ptr = 50;\n    cout << num;\n    return 0;\n}",
    "output": "50",
    "explanation": "*ptr = 50 changes the original num variable, not a copy."
  },
  {
    "title": "Access an Array Element Using a Pointer",
    "question": "Write a C++ program to access the first array element using a pointer.",
    "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int arr[3] = {10, 20, 30};\n    int* ptr = arr;\n    cout << *ptr;\n    return 0;\n}",
    "output": "10",
    "explanation": "arr provides the address of arr[0]; *ptr reads its value."
  },
  {
    "title": "Swap Two Numbers Using Pointers",
    "question": "Write a C++ program to swap two numbers using pointers.",
    "code": "#include <iostream>\nusing namespace std;\n\nvoid swapNumbers(int* a, int* b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\n\nint main() {\n    int x = 5;\n    int y = 10;\n    swapNumbers(&x, &y);\n    cout << \"x = \" << x << endl;\n    cout << \"y = \" << y;\n    return 0;\n}",
    "output": "x = 10\ny = 5",
    "explanation": "a and b receive the addresses of x and y, so swapping through them updates the original variables."
  }
];
const pointersQuizQuestions = [
  {
    "id": 1,
    "type": "single",
    "question": "What is a pointer in C++?",
    "options": [
      "A variable that stores a memory address",
      "A variable that stores multiple integers",
      "A loop that repeats instructions",
      "A function that prints memory values"
    ],
    "correct": [
      0
    ],
    "explanation": "A pointer stores an address."
  },
  {
    "id": 2,
    "type": "single",
    "question": "Which operator obtains the address of a variable?",
    "options": [
      "*",
      "&",
      "%",
      "!"
    ],
    "correct": [
      1
    ],
    "explanation": "& is the address-of operator."
  },
  {
    "id": 3,
    "type": "multiple",
    "question": "Which statements about pointers are correct?",
    "options": [
      "A pointer can store a memory address",
      "A pointer can access a variable indirectly",
      "A pointer must always store an integer value rather than an address",
      "A pointer can modify another variable"
    ],
    "correct": [
      0,
      1,
      3
    ],
    "explanation": "Pointers store addresses and can access or modify values indirectly."
  },
  {
    "id": 4,
    "type": "single",
    "question": "What is the output of int num=10; int* ptr=&num; cout << *ptr;?",
    "options": [
      "10",
      "0",
      "The memory address",
      "A compilation error"
    ],
    "correct": [
      0
    ],
    "explanation": "*ptr reads num, which is 10."
  },
  {
    "id": 5,
    "type": "single",
    "question": "What does int* ptr = &num; mean?",
    "options": [
      "Store num's value inside ptr",
      "Create an integer pointer storing num's address",
      "Multiply num by a pointer",
      "Set num to zero"
    ],
    "correct": [
      1
    ],
    "explanation": "This declares an int pointer and initializes it with num's address."
  },
  {
    "id": 6,
    "type": "single",
    "question": "What is printed after int num=5; int* ptr=&num; *ptr=20; cout << num;?",
    "options": [
      "5",
      "10",
      "20",
      "The memory address"
    ],
    "correct": [
      2
    ],
    "explanation": "Writing through *ptr changes num to 20."
  },
  {
    "id": 7,
    "type": "multiple",
    "question": "Assume int num=10; int* ptr=&num;. Which statements are correct?",
    "options": [
      "ptr contains num's address",
      "*ptr evaluates to 10",
      "ptr and *ptr always have the same value",
      "Changing *ptr changes num"
    ],
    "correct": [
      0,
      1,
      3
    ],
    "explanation": "ptr holds an address; *ptr reads or changes the referenced value."
  },
  {
    "id": 8,
    "type": "single",
    "question": "What is the output of int arr[3]={10,20,30}; int* ptr=arr; cout << *ptr;?",
    "options": [
      "10",
      "20",
      "30",
      "3"
    ],
    "correct": [
      0
    ],
    "explanation": "arr points to its first element in this expression."
  },
  {
    "id": 9,
    "type": "multiple",
    "question": "Which statements about pointer safety are correct?",
    "options": [
      "nullptr does not point to an object",
      "Dereferencing nullptr is unsafe",
      "Any uninitialized pointer is safe to dereference",
      "A pointer must point to a valid object before dereferencing"
    ],
    "correct": [
      0,
      1,
      3
    ],
    "explanation": "Only valid pointers should be dereferenced; nullptr is not valid to dereference."
  },
  {
    "id": 10,
    "type": "single",
    "question": "What is printed after int a=5,b=10; int* p=&a; int* q=&b; *p=*q; cout << a;?",
    "options": [
      "5",
      "10",
      "15",
      "0"
    ],
    "correct": [
      1
    ],
    "explanation": "*q reads 10 from b, and *p assigns it to a."
  }
];
const stringsQuizQuestions = [
  {
    "id": 1,
    "type": "single",
    "question": "What is a string in C++?",
    "options": [
      "A sequence of characters used to store text",
      "A variable that stores only integers",
      "A loop that repeats instructions",
      "A condition that compares two values"
    ],
    "correct": [
      0
    ],
    "explanation": "A string stores a sequence of characters, such as a name, word, or sentence."
  },
  {
    "id": 2,
    "type": "single",
    "question": "Which correctly declares a string in C++?",
    "options": [
      "string name = 'Hello';",
      "string name = \"Hello\";",
      "char name = \"Hello\";",
      "int name = \"Hello\";"
    ],
    "correct": [
      1
    ],
    "explanation": "A string can be declared using the string type and double quotes."
  },
  {
    "id": 3,
    "type": "multiple",
    "question": "Which statements about strings are correct?",
    "options": [
      "A string can store words",
      "A string can store sentences",
      "A string can be accessed using character indices",
      "A string can only store numbers"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "explanation": "Strings store text and allow individual characters to be accessed using indices."
  },
  {
    "id": 4,
    "type": "single",
    "question": "What is the index of the first character in a C++ string?",
    "options": [
      "1",
      "0",
      "-1",
      "2"
    ],
    "correct": [
      1
    ],
    "explanation": "String indexing begins at 0."
  },
  {
    "id": 5,
    "type": "single",
    "question": "What is the output?",
    "options": [
      "H",
      "l",
      "e",
      "o"
    ],
    "correct": [
      2
    ],
    "explanation": "Index 1 refers to the second character, which is e.",
    "code": "string word = \"Hello\";\ncout << word[1];"
  },
  {
    "id": 6,
    "type": "single",
    "question": "What does .length() return for a string?",
    "options": [
      "The number of characters",
      "The first character",
      "The last character",
      "The number of words"
    ],
    "correct": [
      0
    ],
    "explanation": ".length() returns the number of characters in the string."
  },
  {
    "id": 7,
    "type": "multiple",
    "question": "Which statements about string input are correct?",
    "options": [
      "cin >> name can read a word",
      "getline(cin, name) can read a full line containing spaces",
      "cin >> name always reads the entire sentence including spaces",
      "Both cin and getline() can store input in a string"
    ],
    "correct": [
      0,
      1,
      3
    ],
    "explanation": "cin >> reads up to whitespace, while getline() reads a full line."
  },
  {
    "id": 8,
    "type": "single",
    "question": "What is the output?",
    "options": [
      "Cat",
      "Bat",
      "CBat",
      "BCat"
    ],
    "correct": [
      1
    ],
    "explanation": "The first character changes from C to B.",
    "code": "string word = \"Cat\";\nword[0] = 'B';\ncout << word;"
  },
  {
    "id": 9,
    "type": "multiple",
    "question": "Which statements about char and string are correct?",
    "options": [
      "char can store a single character",
      "string can store multiple characters",
      "A character literal such as 'A' uses single quotes",
      "A string literal such as \"Hello\" uses single quotes"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "explanation": "char stores one character, while string stores a sequence. Character literals use single quotes; string literals use double quotes."
  },
  {
    "id": 10,
    "type": "single",
    "question": "What is the output?",
    "options": [
      "CODE",
      "EDOC",
      "COD",
      "C O D E"
    ],
    "correct": [
      0
    ],
    "explanation": "The loop prints each character in order without adding spaces.",
    "code": "string word = \"CODE\";\nfor (int i = 0; i < word.length(); i++) {\n    cout << word[i];\n}"
  }
];
const stringPrograms = [
  {
    "title": "Print a String",
    "question": "Write a C++ program to store and print a string.",
    "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string name = \"CODEQUEST\";\n    cout << name;\n\n    return 0;\n}",
    "output": "CODEQUEST",
    "explanation": "The variable name stores CODEQUEST, and cout prints it."
  },
  {
    "title": "Take String Input",
    "question": "Write a C++ program to read a name and print a greeting.",
    "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string name;\n    cin >> name;\n    cout << \"Hello \" << name;\n\n    return 0;\n}",
    "output": "Hello Surya",
    "explanation": "cin reads a single word and stores it in name. cout then prints a greeting."
  },
  {
    "title": "Find the Length of a String",
    "question": "Write a C++ program to find the length of a string.",
    "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string word = \"Hello\";\n    cout << word.length();\n\n    return 0;\n}",
    "output": "5",
    "explanation": ".length() returns the number of characters in the string."
  },
  {
    "title": "Print Characters Using a Loop",
    "question": "Write a C++ program to print each character of a string using a loop.",
    "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string word = \"CODE\";\n    for (int i = 0; i < word.length(); i++) {\n        cout << word[i] << \" \";\n    }\n\n    return 0;\n}",
    "output": "C O D E",
    "explanation": "The loop visits each index from 0 to 3 and prints the character stored there."
  },
  {
    "title": "Change a Character in a String",
    "question": "Write a C++ program to change the first character of a string.",
    "code": "#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string word = \"Cat\";\n    word[0] = 'B';\n    cout << word;\n\n    return 0;\n}",
    "output": "Bat",
    "explanation": "word[0] = 'B' replaces C with B, changing Cat into Bat."
  }
];
const arraysQuizQuestions = [
  {
    "id": 1,
    "type": "single",
    "question": "What is an array in C++?",
    "options": [
      "A collection of elements of the same data type",
      "A function used to repeat instructions",
      "A statement used to compare two numbers",
      "A variable that can store only one value"
    ],
    "correct": [
      0
    ],
    "explanation": "An array stores multiple elements of the same data type under one name."
  },
  {
    "id": 2,
    "type": "single",
    "question": "What is the index of the first element in a C++ array?",
    "options": [
      "1",
      "-1",
      "0",
      "2"
    ],
    "correct": [
      2
    ],
    "explanation": "C++ arrays use zero-based indexing."
  },
  {
    "id": 3,
    "type": "single",
    "question": "Which correctly declares an integer array of size 5?",
    "options": [
      "int arr(5);",
      "int arr[5];",
      "array arr = 5;",
      "int[5] arr;"
    ],
    "correct": [
      1
    ],
    "explanation": "The correct built-in array declaration is dataType arrayName[size];"
  },
  {
    "id": 4,
    "type": "single",
    "question": "What is the value of arr[2]?",
    "options": [
      "10",
      "20",
      "30",
      "40"
    ],
    "correct": [
      2
    ],
    "explanation": "Index 2 refers to the third element, which is 30.",
    "code": "int arr[5] = {10, 20, 30, 40, 50};"
  },
  {
    "id": 5,
    "type": "multiple",
    "question": "Which statements about C++ arrays are correct?",
    "options": [
      "Array elements can be accessed using an index",
      "Built-in array elements are stored in contiguous memory locations",
      "An array of size 5 has valid indices from 1 to 5",
      "A loop can be used to print all array elements"
    ],
    "correct": [
      0,
      1,
      3
    ],
    "explanation": "Arrays support indexed access, contiguous storage, and loop-based traversal. A size-5 array has indices 0 to 4."
  },
  {
    "id": 6,
    "type": "single",
    "question": "What is the output?",
    "options": [
      "15",
      "20",
      "25",
      "30"
    ],
    "correct": [
      1
    ],
    "explanation": "5 + 15 = 20.",
    "code": "int arr[3] = {5, 10, 15};\ncout << arr[0] + arr[2];"
  },
  {
    "id": 7,
    "type": "single",
    "question": "What happens after arr[1] = 100?",
    "options": [
      "The first element becomes 100",
      "The second element becomes 100",
      "The third element becomes 100",
      "The array size becomes 100"
    ],
    "correct": [
      1
    ],
    "explanation": "Index 1 refers to the second element.",
    "code": "int arr[3] = {10, 20, 30};\narr[1] = 100;"
  },
  {
    "id": 8,
    "type": "single",
    "question": "Which loop correctly prints every element of this array?",
    "options": [
      "for (int i = 1; i <= 4; i++) cout << arr[i];",
      "for (int i = 0; i <= 4; i++) cout << arr[i];",
      "for (int i = 0; i < 4; i++) cout << arr[i];",
      "for (int i = 0; i < 3; i++) cout << arr[i];"
    ],
    "correct": [
      2
    ],
    "explanation": "The valid indices are 0 through 3.",
    "code": "int arr[4] = {1, 2, 3, 4};"
  },
  {
    "id": 9,
    "type": "multiple",
    "question": "Which statements about built-in arrays are correct?",
    "options": [
      "We can modify an element using its index",
      "We can store multiple integers in an integer array",
      "We can access the fifth element using index 4",
      "We can safely access index 5 in every array of size 5"
    ],
    "correct": [
      0,
      1,
      2
    ],
    "explanation": "Arrays support indexed access and modification. Accessing index 5 in a size-5 array causes undefined behavior."
  },
  {
    "id": 10,
    "type": "single",
    "question": "What is the output?",
    "options": [
      "12",
      "16",
      "18",
      "20"
    ],
    "correct": [
      3
    ],
    "explanation": "2 + 4 + 6 + 8 = 20.",
    "code": "int arr[4] = {2, 4, 6, 8};\nint sum = 0;\nfor (int i = 0; i < 4; i++) {\n    sum += arr[i];\n}\ncout << sum;"
  }
];
const arrayPrograms = [
  {
    "title": "Print Array Elements Using Indices",
    "question": "Write a C++ program to print the first and third elements of an array.",
    "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int arr[5] = {10, 20, 30, 40, 50};\n\n    cout << arr[0] << endl;\n    cout << arr[2];\n\n    return 0;\n}",
    "output": "10\n30",
    "explanation": "arr[0] accesses the first element, and arr[2] accesses the third element.",
    "values": [
      10,
      20,
      30,
      40,
      50
    ]
  },
  {
    "title": "Print All Array Elements",
    "question": "Write a C++ program to print all elements of an array using a loop.",
    "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int arr[5] = {10, 20, 30, 40, 50};\n\n    for (int i = 0; i < 5; i++) {\n        cout << arr[i] << \" \";\n    }\n\n    return 0;\n}",
    "output": "10 20 30 40 50",
    "explanation": "The loop starts at index 0 and prints each element until index 4.",
    "values": [
      10,
      20,
      30,
      40,
      50
    ]
  },
  {
    "title": "Take Array Input from the User",
    "question": "Write a C++ program to read five integers into an array and print them.",
    "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int arr[5];\n\n    for (int i = 0; i < 5; i++) {\n        cin >> arr[i];\n    }\n\n    for (int i = 0; i < 5; i++) {\n        cout << arr[i] << \" \";\n    }\n\n    return 0;\n}",
    "output": "5 10 15 20 25",
    "explanation": "The first loop stores five numbers in the array. The second loop prints them.",
    "values": [
      5,
      10,
      15,
      20,
      25
    ]
  },
  {
    "title": "Change an Array Element",
    "question": "Write a C++ program to change the second element of an array and print the updated array.",
    "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int arr[3] = {10, 20, 30};\n\n    arr[1] = 50;\n\n    for (int i = 0; i < 3; i++) {\n        cout << arr[i] << \" \";\n    }\n\n    return 0;\n}",
    "output": "10 50 30",
    "explanation": "arr[1] = 50 replaces the second element, which was 20, with 50.",
    "values": [
      10,
      20,
      30
    ]
  },
  {
    "title": "Sum of Array Elements",
    "question": "Write a C++ program to calculate the sum of all array elements.",
    "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int arr[5] = {1, 2, 3, 4, 5};\n    int sum = 0;\n\n    for (int i = 0; i < 5; i++) {\n        sum += arr[i];\n    }\n\n    cout << \"Sum = \" << sum;\n\n    return 0;\n}",
    "output": "Sum = 15",
    "explanation": "The loop adds each array element to sum, producing 15.",
    "values": [
      1,
      2,
      3,
      4,
      5
    ]
  },
  {
    "title": "Find the Largest Number in an Array",
    "question": "Write a C++ program to find the largest element in an array.",
    "code": "#include <iostream>\nusing namespace std;\n\nint main() {\n    int arr[5] = {12, 45, 7, 89, 23};\n    int largest = arr[0];\n\n    for (int i = 1; i < 5; i++) {\n        if (arr[i] > largest) {\n            largest = arr[i];\n        }\n    }\n\n    cout << \"Largest = \" << largest;\n    return 0;\n}",
    "output": "Largest = 89",
    "explanation": "Start by assuming the first element is largest. Compare the remaining elements one by one, updating largest whenever a bigger value is found.",
    "values": [
      12,
      45,
      7,
      89,
      23
    ]
  }
];





function STLValueBoxes({values,selected=-1}) {
  return <div style={{display:"flex",gap:9,flexWrap:"wrap",margin:"16px 0"}}>{values.length?values.map((v,i)=><div key={i} style={{minWidth:64,padding:"10px 12px",borderRadius:11,textAlign:"center",background:selected===i?"#4b367e":"#1c2139",border:selected===i?"2px solid #c4b5fd":"1px solid #565577",color:"#f8f6ff"}}><small style={{display:"block",color:"#c4b5fd"}}>Index {i}</small><strong style={{fontSize:21}}>{v}</strong></div>):<p>Empty — no values stored.</p>}</div>;
}
function STLArrayComparison(){
  const [values,setValues]=useState([10,20,30]);
  const [note,setNote]=useState('Both begin with three values. The array stays at size 3; the vector can change.');
  return <div className="cq-cond-visual"><span className="subject-label">INTERACTIVE COMPARISON</span><h3>Array vs Vector</h3><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:18}}><div><h4>Built-in array · fixed size = 3</h4><STLValueBoxes values={[10,20,30]}/></div><div><h4>Vector · current size = {values.length}</h4><STLValueBoxes values={values}/></div></div><div className="cq-cond-controls"><button type="button" onClick={()=>{setValues(v=>[...v,40]);setNote('push_back(40) adds a new box at the end. The vector size increases by 1.')}}>+ Add Element</button><button type="button" disabled={!values.length} onClick={()=>{setValues(v=>v.slice(0,-1));setNote('pop_back() removes the last element. The size decreases by 1; allocated capacity may remain unchanged.')}}>− Remove Last Element</button><button type="button" onClick={()=>{setValues([10,20,30]);setNote('Restarted: both contain 10, 20 and 30.')}}>↻ Restart</button></div><p className="cq-topic-note">{note}</p></div>;
}
function STLVectorPlayground(){
 const [values,setValues]=useState([10,20,30]);const [selected,setSelected]=useState(1);const [note,setNote]=useState('Select an operation to see how the vector changes.');
 const add=()=>{setValues(v=>[...v,40]);setNote('push_back(40): add 40 to the end. size() now increases by 1.')};
 const remove=()=>{if(!values.length){setNote('The vector is empty. pop_back() must not be called on an empty vector.');return;}setValues(v=>v.slice(0,-1));setNote('pop_back(): remove the last value. This operation does not return the removed value.')};
 return <div className="cq-cond-visual"><span className="subject-label">TRY VECTOR OPERATIONS</span><h3>Make the boxes change</h3><STLValueBoxes values={values} selected={selected<values.length?selected:-1}/><p><strong>Current size:</strong> {values.length} · <strong>empty():</strong> {String(values.length===0)}</p><div className="cq-cond-controls"><button type="button" onClick={add}>push_back(40)</button><button type="button" onClick={remove}>pop_back()</button><button type="button" onClick={()=>setNote(`size() returns ${values.length}: the current number of elements.`)}>size()</button><button type="button" onClick={()=>{if(selected<values.length)setNote(`nums[${selected}] is ${values[selected]}. Indexing starts at 0.`);else setNote('That index is outside the vector. Choose a valid index first.')}}>Access index</button><button type="button" onClick={()=>setNote(`empty() returns ${String(values.length===0)}.`)}>empty()</button><button type="button" onClick={()=>{setValues([10,20,30]);setSelected(1);setNote('Restarted the vector with three elements.')}}>↻ Restart</button></div><label>Selected index: <select value={selected} onChange={e=>setSelected(Number(e.target.value))} style={{padding:6,marginLeft:8}}>{Array.from({length:Math.max(3,values.length)},(_,i)=><option key={i} value={i}>{i}</option>)}</select></label><p className="cq-topic-note">{note}</p></div>;
}
function buildSTLVectorSteps(index){
 const code=stlVectorPrograms[index].code.split('\n');const find=q=>Math.max(0,code.findIndex(x=>x.includes(q)));const steps=[];const add=(q,title,detail,values,selected=-1,output='')=>steps.push({line:find(q),title,detail,values:[...values],selected,output});
 const initial=[10,20,30];add('vector<int> nums','Create the vector','nums starts with three values. Indices are 0, 1 and 2.',initial);
 if(index===0){let output='';for(let i=0;i<3;i++){add('for (int i',`Check i = ${i}`,`Is ${i} < nums.size() (3)? Yes, so enter the loop.`,initial,i,output);output+=initial[i]+' ';add('cout << nums[i]',`Print nums[${i}]`,`nums[${i}] is ${initial[i]}. Print it, followed by a space.`,initial,i,output);add('for (int i','Increase i',`i++ changes i from ${i} to ${i+1}. Check the loop condition again.`,initial,i,output);}add('for (int i','Loop finishes','i = 3, so 3 < 3 is false. The loop stops without accessing nums[3].',initial,-1,output)}
 if(index===1){add('nums.push_back(40)','Add a value','push_back(40) appends 40 at the end. The vector grows from 3 to 4 values.',[10,20,30,40],3);add('cout << nums.size()','Print the new size','size() returns 4, so cout prints 4 and a newline.',[10,20,30,40],-1,'4\n');add('nums.pop_back()','Remove the last value','pop_back removes 40, the final element. The vector size decreases to 3.',initial);add('cout << nums.size();','Print the final size','size() now returns 3, so cout prints 3.',initial,-1,'4\n3')}
 if(index===2){add('cout << nums[1]','Access index 1','Indexing starts at 0. nums[1] is the second element, 20.',initial,1,'20\n');add('cout << nums.size()','Print size','The vector contains three elements, so size() prints 3.',initial,-1,'20\n3')}
 return steps;
}
function STLVectorCodeVisualizer({program,index}){
 const [step,setStep]=useState(0);const steps=buildSTLVectorSteps(index);const current=steps[Math.min(step,steps.length-1)];return <div className="cq-cond-visual"><span className="subject-label">GUIDED VECTOR VISUALIZER</span><h3>Follow the code, one step at a time</h3><div className="cq-cond-progress"><div><strong>Execution progress</strong><span>Step {step+1} of {steps.length}</span></div><div className="cq-cond-track"><div style={{width:`${100*(step+1)/steps.length}%`}}/></div></div><div className="cq-cond-grid"><div className="cq-cond-editor"><div className="cq-cond-editor-head">main.cpp <small>C++</small></div><div className="cq-cond-lines">{program.code.split('\n').map((text,i)=><div key={i} className={'cq-cond-line '+(i===current.line?'cq-cond-line-active':'')}><span className="cq-cond-number">{i+1}</span><code>{text||' '}</code></div>)}</div></div><div className="cq-cond-details"><div className="cq-cond-operation"><span className="cq-cond-eyebrow">CURRENT STEP</span><h4>{current.title}</h4><p>{current.detail}</p></div><div className="cq-cond-memory"><span className="cq-cond-eyebrow">VECTOR IN MEMORY · SIZE {current.values.length}</span><STLValueBoxes values={current.values} selected={current.selected}/></div><div className="cq-cond-console"><div className="cq-cond-console-title">Console output</div><pre>{current.output||'(No output yet)'}</pre></div></div></div><div className="cq-cond-controls"><button type="button" disabled={step===0} onClick={()=>setStep(x=>x-1)}>← Previous</button><button type="button" onClick={()=>setStep(0)}>↻ Restart</button><button type="button" className="cq-cond-next" disabled={step===steps.length-1} onClick={()=>setStep(x=>x+1)}>Next step →</button></div></div>;
}
function STLContainerPlayground({kind}){
 const initial=kind==='sort'?[30,10,50,20,40]:kind==='pair'?[101,95]:[10,20];const [values,setValues]=useState(initial);const [selected,setSelected]=useState(0);const [note,setNote]=useState(kind==='stack'?'A stack is like plates: the last one added is removed first.':kind==='queue'?'A queue is like a line: the first to join leaves first.':kind==='sort'?'Click Sort to arrange the values in ascending order.':'Click either compartment to see first and second.');
 const change=(action)=>{if(action==='restart'){setValues(initial);setNote('Restarted the example.');return;}if(action==='push'){const v=values.length?Math.max(...values)+10:10;setValues(x=>[...x,v]);setNote(kind==='stack'?`push(${v}) places ${v} on the top of the stack.`:`push(${v}) joins the back of the queue.`);return;}if(action==='pop'){if(!values.length){setNote('Nothing to remove: this container is empty.');return;}const v=kind==='stack'?values[values.length-1]:values[0];setValues(x=>kind==='stack'?x.slice(0,-1):x.slice(1));setNote(kind==='stack'?`pop() removes ${v} from the top. Last In, First Out.`:`pop() removes ${v} from the front. First In, First Out.`);return;}if(action==='sort'){setValues(x=>[...x].sort((a,b)=>a-b));setNote('sort() arranges the numbers in ascending order. This shows the result, not the internal std::sort algorithm.');return;}if(!values.length){setNote('This operation requires a nonempty container.');return;}if(action==='top')setNote(`top() accesses ${values[values.length-1]}, the last item added.`);if(action==='front')setNote(`front() accesses ${values[0]}, the first item in the line.`);if(action==='back')setNote(`back() accesses ${values[values.length-1]}, the last item in the line.`);};
 return <div className="cq-cond-visual"><span className="subject-label">INTERACTIVE {kind.toUpperCase()} VISUALIZER</span><h3>{kind==='stack'?'LIFO — Last In, First Out':kind==='queue'?'FIFO — First In, First Out':kind==='sort'?'Watch the values become sorted':'Two values, one pair'}</h3>{kind==='pair'?<div style={{display:'flex',gap:12,margin:'18px 0'}}>{values.map((v,i)=><button type="button" key={i} onClick={()=>{setSelected(i);setNote(i===0?'student.first stores the roll number 101.':'student.second stores the marks 95.')}} style={{padding:18,borderRadius:12,color:'white',background:selected===i?'#503887':'#1e233c',border:'1px solid #a78bfa',minWidth:120}}><small>{i===0?'first':'second'}</small><strong style={{display:'block',fontSize:22}}>{v}</strong></button>)}</div>:<><p><strong>{kind==='queue'?'FRONT →':'TOP →'}</strong> {kind==='stack'?'(last block is at the top)':kind==='queue'?'(the earliest block is at the left)':''}</p><div style={kind==='stack'?{display:'flex',flexDirection:'column-reverse',alignItems:'flex-start',gap:8}:{display:'flex',flexWrap:'wrap',gap:8}}>{values.length?values.map((v,i)=><div key={i} style={{padding:16,minWidth:65,textAlign:'center',background:'#2c2852',border:'1px solid #8b79b8',borderRadius:10,color:'white'}}>{v}</div>):<p>Empty container</p>}</div>{kind==='queue'&&<p style={{textAlign:'right'}}>← BACK (new values join on the right)</p>}</>}
 <div className="cq-cond-controls">{kind==='stack'?<><button type="button" onClick={()=>change('push')}>Push</button><button type="button" onClick={()=>change('pop')} disabled={!values.length}>Pop</button><button type="button" onClick={()=>change('top')} disabled={!values.length}>Top</button></>:kind==='queue'?<><button type="button" onClick={()=>change('push')}>Push</button><button type="button" onClick={()=>change('pop')} disabled={!values.length}>Pop</button><button type="button" onClick={()=>change('front')} disabled={!values.length}>Front</button><button type="button" onClick={()=>change('back')} disabled={!values.length}>Back</button></>:kind==='sort'?<button type="button" onClick={()=>change('sort')}>Sort ascending</button>:null}{kind!=='pair'&&<button type="button" onClick={()=>change('restart')}>↻ Restart</button>}</div><p className="cq-topic-note">{note}</p></div>;
}
function STLProgramCard({title,code,output,children}){return <section className="lesson-card intro-section cq-new-topic"><h3>{title}</h3><pre className="cq-topic-code"><code>{code}</code></pre><div className="cq-cond-static-output"><div>OUTPUT</div><pre>{output}</pre></div>{children}</section>}
function STLBasicsLesson({onQuiz}){
 const tools=[{kind:'stack',title:'Stack — Last In, First Out',definition:'A stack is a tool that lets you add or remove values at the top.',analogy:'Imagine stacking plates. You pick up the last plate placed on top first.',why:'Useful when the newest item should be handled first.',ops:'push() adds to top; pop() removes top; top() reads top; empty() checks if there are no items.',takeaway:'Stack = LIFO. top() and pop() require a nonempty stack.'},{kind:'queue',title:'Queue — First In, First Out',definition:'A queue adds items at the back and removes items from the front.',analogy:'Imagine people waiting in a line. The first person who joined is served first.',why:'Useful when things should be processed in arrival order.',ops:'push() adds at back; pop() removes front; front() reads first; back() reads last; empty() checks for no items.',takeaway:'Queue = FIFO. front(), back() and pop() require a nonempty queue.'},{kind:'sort',title:'Sorting — Arrange Values',definition:'Sorting puts values in a chosen order, such as smallest to largest.',analogy:'Imagine arranging exam scores from lowest to highest.',why:'It makes lists easier to read and work with.',ops:'sort(nums.begin(), nums.end()) sorts the entire vector in ascending order. begin() points to the first position; end() points just after the last.',takeaway:'The visualizer shows the sorted result, not the internal steps of std::sort.'},{kind:'pair',title:'Pair — Keep Two Values Together',definition:'A pair stores two related values in one object.',analogy:'Imagine keeping a student roll number and marks together.',why:'It helps keep two connected pieces of information in one place.',ops:'pair<int, int> student = {101, 95}; student.first is 101; student.second is 95.',takeaway:'Use .first for the first value and .second for the second.'}];
 return <><p className="lesson-number">LESSON 11 · C / C++ FUNDAMENTALS</p><h1>Introduction to STL</h1><p className="lesson-intro">STL is a toolbox of ready-made C++ tools. No complicated algorithms today — we will learn the purpose of each tool with small examples.</p>
 <section className="lesson-card intro-section cq-new-topic"><span className="subject-label">01 · INTRODUCTION</span><h2>What is STL?</h2><p><strong>Formal definition:</strong> The Standard Template Library is a collection of reusable C++ templates providing containers, iterators, algorithms and utilities.</p><p><strong>Easy explanation:</strong> STL gives us ready-made tools so we do not have to build everything ourselves.</p><p><strong>Imagine this:</strong> You have a toolbox. Each tool has a different job: vector stores a list, stack handles the newest value, queue handles the oldest, sort arranges values, and pair groups two values.</p><p><strong>Why use it?</strong> It saves time, reduces code, and gives us reusable tools.</p><p><strong>New words:</strong> A <em>container</em> simply holds values. A <em>template</em> lets the same C++ tool work with different data types. An <em>iterator</em> represents a position in a container.</p><p className="cq-topic-note">You do not need to memorize every STL tool today. First, understand what each one does.</p></section>
 <section className="lesson-card intro-section cq-new-topic"><span className="subject-label">02 · VECTOR · THE MAIN TOPIC</span><h2>Vector — An Array That Can Grow</h2><p><strong>Formal definition:</strong> A vector is a sequence container of same-type values whose size can change dynamically.</p><p><strong>Easy explanation:</strong> Think of a list of students. When a new student joins, you add another entry without deciding the final list length in advance.</p><p><strong>Why not just use an array?</strong> A built-in array such as <code>int arr[3] = {'{10, 20, 30}'}</code> has a fixed size of 3. A vector can add or remove elements.</p><STLArrayComparison/><h3>Vector syntax, piece by piece</h3><pre className="cq-topic-code"><code>{'#include <vector>\n\nvector<int> nums;'}</code></pre><p><code>vector</code> is the tool, <code>&lt;int&gt;</code> means it stores integers, and <code>nums</code> is its name. The header <code>&lt;vector&gt;</code> makes the tool available.</p><h3>The Five Essential Operations</h3><div className="cq-topic-note"><p><strong>1. push_back(40)</strong> — Adds 40 at the end.</p><p><strong>2. pop_back()</strong> — Removes the last element; it does not return that value. Do not call it on an empty vector.</p><p><strong>3. size()</strong> — Tells us how many elements are currently stored.</p><p><strong>4. nums[1]</strong> — Accesses the second element because indices start at 0.</p><p><strong>5. empty()</strong> — Returns true if there are no elements, otherwise false.</p></div><STLVectorPlayground/><p><strong>Remember:</strong> A vector stores a sequence of values like an array, but its size can change.</p></section>
 {stlVectorPrograms.map((p,i)=><STLProgramCard key={i} title={`Vector Program ${i+1} — ${p.title}`} code={p.code} output={p.output}><p>{p.explanation}</p><STLVectorCodeVisualizer program={p} index={i}/></STLProgramCard>)}
 {tools.map((t,i)=><section className="lesson-card intro-section cq-new-topic" key={t.kind}><span className="subject-label">{String(i+3).padStart(2,'0')} · STL TOOL</span><h2>{t.title}</h2><p><strong>What is it?</strong> {t.definition}</p><p><strong>Imagine this:</strong> {t.analogy}</p><p><strong>Why do we need it?</strong> {t.why}</p><STLContainerPlayground kind={t.kind}/><h3>Basic syntax and operations</h3><p>{t.ops}</p><STLProgramCard title={`Small C++ ${t.kind} example`} code={stlOtherPrograms[t.kind].code} output={stlOtherPrograms[t.kind].output}><p>Read the code from top to bottom. Each operation changes or accesses the values shown in the visualizer above.</p></STLProgramCard><p className="cq-topic-note"><strong>Remember:</strong> {t.takeaway}</p></section>)}
 <section className="lesson-card intro-section cq-new-topic"><span className="subject-label">07 · DSA PREVIEW</span><h2>More STL Tools You'll Learn in DSA</h2><p><strong>set:</strong> Stores unique values in sorted order.</p><p><strong>map:</strong> Stores key–value pairs ordered by key.</p><p><strong>unordered_map:</strong> Stores key–value pairs without sorted key order.</p><p><strong>priority_queue:</strong> Gives access to the highest-priority element.</p><p className="cq-topic-note">We'll learn these tools properly in the DSA section, with examples and practice problems. For now, just remember that they exist.</p></section>
 <section className="lesson-card intro-section intro-quiz-section cq-new-topic"><span className="subject-label">08 · KNOWLEDGE CHECK</span><h2>STL Basics Quiz</h2><p>Ten simple questions. Use the same CODEQUEST quiz screen and retake it whenever you like.</p><button type="button" className="primary-button" onClick={onQuiz}>Start Quiz →</button></section>
 </>;
}

function PointerMemory({values={},links={},active="",array=null}) {
  const names=Object.keys(values);
  return <div style={{display:"flex",gap:14,flexWrap:"wrap",margin:"16px 0"}}>
    {names.map(name=><div key={name} style={{minWidth:116,padding:14,borderRadius:12,background:active===name?"#3c2b70":"#171b2d",border:active===name?"2px solid #a78bfa":"1px solid #4c476b",color:"#f5f3ff"}}>
      <small style={{color:"#c4b5fd"}}>{name}{links[name]?" · pointer":" · variable"}</small><div style={{fontSize:22,fontWeight:700,marginTop:6}}>{String(values[name])}</div><small style={{color:"#a5b4fc"}}>{links[name]?`↗ points to ${links[name]}`:`Address: ${name==="y"?"0x200":name==="x"?"0x100":"0x100"}`}</small>
    </div>)}
    {array&&<div style={{width:"100%"}}><StringCharacterBoxes value={array.join(" ")} selected={-1}/><div style={{display:"flex",gap:10}}>{array.map((v,i)=><div key={i} style={{padding:12,border:"1px solid #7668a7",borderRadius:8}}><small>arr[{i}]</small><strong style={{display:"block"}}>{v}</strong></div>)}</div></div>}
  </div>;
}
function buildPointerSteps(index) {
  const code=pointerPrograms[index].code.split("\n");
  const find=t=>Math.max(0,code.findIndex(line=>line.includes(t)));
  const steps=[];
  const add=(search,title,detail,values={},links={},active="",output="",array=null)=>steps.push({line:find(search),title,detail,values,links,active,output,array});
  if(index===0){
    add("int num = 10","Create num","Allocate a normal integer variable num and store 10 in it.",{num:10},{},"num");
    add("int* ptr =","Declare ptr","int* declares a pointer to an integer. The pointer will store an address.",{num:10,ptr:"0x100"},{ptr:"num"},"ptr");
    add("int* ptr =","Connect ptr to num","&num obtains num's illustrative address 0x100; ptr stores this address and points to the original num.",{num:10,ptr:"0x100"},{ptr:"num"},"ptr");
    add("cout << *ptr","Dereference ptr","*ptr follows the stored address to num and reads its value 10.",{num:10,ptr:"0x100"},{ptr:"num"},"num");
    add("cout << *ptr","Print the value","cout prints the value read through *ptr: 10.",{num:10,ptr:"0x100"},{ptr:"num"},"num","10");
  }else if(index===1){
    add("int num = 25","Create num","num stores 25. We use the illustrative address 0x100.",{num:25},{},"num");
    add("int* ptr =","Create pointer","&num gives num's address; ptr stores 0x100, not the number 25.",{num:25,ptr:"0x100"},{ptr:"num"},"ptr");
    add('cout << "Address:',"Print the address","cout prints the address stored in ptr. Real addresses vary between runs.",{num:25,ptr:"0x100"},{ptr:"num"},"ptr","Address: 0x100");
  }else if(index===2){
    add("int num = 10","Create num","num begins with value 10.",{num:10},{},"num");
    add("int* ptr =","Connect the pointer","ptr stores the address of num. It refers to the original variable.",{num:10,ptr:"0x100"},{ptr:"num"},"ptr");
    add("*ptr = 50","Change through the pointer","*ptr follows the address to num and assigns 50 to that same memory location. No second num is created.",{num:50,ptr:"0x100"},{ptr:"num"},"num");
    add("cout << num","Print num","Because num was changed through ptr, cout now prints 50.",{num:50,ptr:"0x100"},{ptr:"num"},"num","50");
  }else if(index===3){
    add("int arr[3]","Create array","Allocate three consecutive integer elements: arr[0]=10, arr[1]=20, arr[2]=30.",{},{},"","",[10,20,30]);
    add("int* ptr =","Point to the first element","In this expression arr provides the address of arr[0]. ptr stores this illustrative address 0x100.",{ptr:"0x100"},{ptr:"arr[0]"},"ptr","",[10,20,30]);
    add("cout << *ptr","Read and print","*ptr accesses arr[0], which contains 10. cout prints 10.",{ptr:"0x100"},{ptr:"arr[0]"},"ptr","10",[10,20,30]);
  }else{
    add("int x = 5","Create x","Create the first variable x with value 5.",{x:5},{},"x");
    add("int y = 10","Create y","Create the second variable y with value 10.",{x:5,y:10},{},"y");
    add("swapNumbers(&x, &y)","Pass the addresses","&x and &y pass the addresses of the original variables to swapNumbers.",{x:5,y:10,a:"0x100",b:"0x200"},{a:"x",b:"y"},"a");
    add("int temp = *a","Save the first value","*a reads x (5), so temp becomes 5. We save it before overwriting x.",{x:5,y:10,a:"0x100",b:"0x200",temp:5},{a:"x",b:"y"},"temp");
    add("*a = *b","Update x","*b reads y (10). Assigning it through *a changes original x from 5 to 10.",{x:10,y:10,a:"0x100",b:"0x200",temp:5},{a:"x",b:"y"},"x");
    add("*b = temp","Update y","temp still holds 5. Assigning through *b changes original y from 10 to 5.",{x:10,y:5,a:"0x100",b:"0x200",temp:5},{a:"x",b:"y"},"y");
    add('cout << "x = "',"Print x","x now contains 10, so the first line of output is x = 10.",{x:10,y:5,a:"0x100",b:"0x200",temp:5},{a:"x",b:"y"},"x","x = 10");
    add('cout << "y = "',"Print y","y now contains 5, so the second line is y = 5.",{x:10,y:5,a:"0x100",b:"0x200",temp:5},{a:"x",b:"y"},"y","x = 10\ny = 5");
  }
  return steps;
}
function PointerVisualizer({program,index}) {
  const [step,setStep]=useState(0);
  const steps=buildPointerSteps(index);
  const current=steps[Math.min(step,steps.length-1)];
  return <div className="cq-cond-visual">
    <div className="cq-cond-top"><div><span className="subject-label">GUIDED POINTER VISUALIZER</span><h3>Follow the memory, step by step</h3><p>Illustrative addresses only — not real computer memory addresses.</p></div></div>
    <div className="cq-cond-progress"><div><strong>Execution progress</strong><span>Step {step+1} of {steps.length}</span></div><div className="cq-cond-track"><div style={{width:`${100*(step+1)/steps.length}%`}}/></div></div>
    <div className="cq-cond-grid">
      <div className="cq-cond-editor"><div className="cq-cond-editor-head">main.cpp <small>C++</small></div><div className="cq-cond-lines">{program.code.split("\n").map((line,i)=><div key={i} className={"cq-cond-line "+(current.line===i?"cq-cond-line-active":"")}><span className="cq-cond-number">{i+1}</span><code>{line||" "}</code></div>)}</div></div>
      <div className="cq-cond-details"><div className="cq-cond-operation"><span className="cq-cond-eyebrow">CURRENT STEP</span><h4>{current.title}</h4><p>{current.detail}</p></div><div className="cq-cond-memory"><span className="cq-cond-eyebrow">MEMORY AND POINTER CONNECTIONS</span><PointerMemory values={current.values} links={current.links} active={current.active} array={current.array}/></div><div className="cq-cond-console"><div className="cq-cond-console-title">Console output</div><pre>{current.output||"(No output yet)"}</pre></div></div>
    </div>
    <div className="cq-cond-controls"><button type="button" disabled={step===0} onClick={()=>setStep(v=>v-1)}>← Previous</button><button type="button" onClick={()=>setStep(0)}>↻ Restart</button><button type="button" className="cq-cond-next" disabled={step===steps.length-1} onClick={()=>setStep(v=>v+1)}>Next step →</button></div>
    <p className="cq-cond-disclaimer">This is an educational simulation. Addresses such as 0x100 and 0x200 are examples, not actual runtime addresses.</p>
  </div>;
}
function PointerIntroIllustration(){
  const [choice,setChoice]=useState("ptr");
  return <div className="cq-cond-visual"><div className="cq-cond-top"><div><span className="subject-label">INTERACTIVE MEMORY EXAMPLE</span><h3>Where does ptr point?</h3></div></div>
    <pre className="cq-topic-code"><code>{'int num = 10;\nint* ptr = &num;'}</code></pre>
    <div style={{display:"flex",gap:10,flexWrap:"wrap",margin:"16px 0"}}>{["num","ptr","*ptr"].map(x=><button type="button" key={x} onClick={()=>setChoice(x)} style={{padding:"10px 18px",borderRadius:10,background:choice===x?"#5b3ca0":"#23233b",border:"1px solid #8b7bc5",color:"white",cursor:"pointer"}}>{x}</button>)}</div>
    <PointerMemory values={{num:10,ptr:"0x100"}} links={{ptr:"num"}} active={choice==="*ptr"?"num":choice}/>
    <p className="cq-topic-note">{choice==="num"?"num is a normal variable. It stores 10 at illustrative address 0x100.":choice==="ptr"?"ptr stores num's illustrative address 0x100. Follow the arrow to reach num.":"*ptr follows the address stored in ptr and accesses the value 10 inside num."}</p>
    <p>Addresses are examples only. The pointer variable also occupies its own memory location.</p>
  </div>;
}
function PointersLesson({onQuiz}){
  return <>
    <p className="lesson-number">LESSON 10 · C / C++ FUNDAMENTALS</p><h1>Introduction to Pointers</h1><p className="lesson-intro">Understand how pointers store addresses and access original variables before exploring advanced pointer topics in DSA.</p>
    <section className="lesson-card intro-section cq-new-topic"><span className="subject-label">01 · INTRODUCTION</span><h2>What is a Pointer?</h2><p><strong>Formal definition:</strong> A pointer is a variable that stores the memory address of another variable.</p><p><strong>Easy explanation:</strong> A normal variable stores a value, but a pointer stores the address where a value lives.</p><pre className="cq-topic-code"><code>{'int num = 10;\nint* ptr = &num;'}</code></pre><p>Think of <code>num</code> as a house containing the value 10. The pointer stores the house's address so we can find the value.</p><PointerIntroIllustration/></section>
    <section className="lesson-card intro-section cq-new-topic"><span className="subject-label">02 · OPERATORS</span><h2>The Two Important Pointer Operators</h2><h3>Address-of: &amp;</h3><p><code>&amp;num</code> obtains the memory address of num. That address varies across systems and executions.</p><pre className="cq-topic-code"><code>{'int num = 10;\ncout << &num;  // prints an address'}</code></pre><h3>Dereference: *</h3><p><code>*ptr</code> follows the address stored in ptr to access the original value.</p><pre className="cq-topic-code"><code>{'int num = 10;\nint* ptr = &num;\ncout << *ptr;  // prints 10'}</code></pre><p><strong>Remember:</strong> In <code>int* ptr</code>, * declares a pointer. In <code>*ptr</code>, * accesses the value it points to.</p></section>
    {pointerPrograms.map((program,index)=><section className="lesson-card intro-section cq-new-topic" key={index}><span className="subject-label">PROGRAM {index+1} / 5</span><h2>{index+1}. {program.title}</h2><p><strong>Question:</strong> {program.question}</p><h3>Complete C++ Code</h3><pre className="cq-topic-code"><code>{program.code}</code></pre><h3>Expected Output</h3><div className="cq-cond-static-output"><div>OUTPUT {index===1?"(ILLUSTRATIVE)":""}</div><pre>{program.output}</pre></div><p><strong>Explanation:</strong> {program.explanation}</p><PointerVisualizer program={program} index={index}/></section>)}
    <section className="lesson-card intro-section cq-new-topic"><span className="subject-label">08 · POINTER SAFETY</span><h2>Use Pointers Safely</h2><p>Before dereferencing a pointer, make sure it points to a valid object. You can initialize a pointer with <code>nullptr</code> when it doesn't point anywhere.</p><pre className="cq-topic-code"><code>{'int* ptr = nullptr; // points to no object'}</code></pre><p>Never dereference <code>nullptr</code>. Dereferencing an uninitialized or invalid pointer can cause undefined behavior.</p><p>Pointer arithmetic, dynamic allocation, linked lists and other advanced topics will be covered later in the CODEQUEST DSA section.</p></section>
    <section className="lesson-card intro-section intro-quiz-section cq-new-topic"><span className="subject-label">09 · KNOWLEDGE CHECK</span><h2>Pointers Quiz</h2><p>Ten beginner-friendly questions using the CODEQUEST quiz system.</p><button type="button" className="primary-button" onClick={onQuiz}>Start Quiz →</button></section>
  </>;
}

function StringCharacterBoxes({value,selected,onSelect}) {
  return <div style={{display:"flex",gap:8,flexWrap:"wrap",margin:"14px 0"}}>
    {Array.from(value).map((letter,i)=><button key={i} type="button" onClick={()=>onSelect?.(i)} style={{minWidth:58,padding:"10px 12px",borderRadius:10,cursor:"pointer",background:i===selected?"#49318a":"#171b2d",border:i===selected?"2px solid #a78bfa":"1px solid #41405b",color:"#f5f3ff"}}>
      <div style={{fontSize:12,color:"#c4b5fd"}}>Index {i}</div><strong style={{fontSize:20}}>{letter}</strong>
    </button>)}
  </div>;
}
function buildStringSteps(index,enteredName) {
  const code=stringPrograms[index].code.split("\n");
  const line=part=>Math.max(0,code.findIndex(text=>text.includes(part)));
  const steps=[];
  const add=(fragment,title,detail,value,selected=-1,output="",memory={})=>
    steps.push({line:line(fragment),title,detail,value,selected,output,memory});
  if(index===0){
    add('string name =',"Create the string",'C++ creates a variable called name and stores the nine characters of "CODEQUEST".',"CODEQUEST",-1,"",{name:"CODEQUEST"});
    add('cout << name',"Print the string",'cout reads the value stored in name and displays CODEQUEST.',"CODEQUEST",-1,"CODEQUEST",{name:"CODEQUEST"});
  } else if(index===1){
    const name=enteredName.trim().split(/\s+/)[0]||"Surya";
    add('string name;',"Declare the variable","Create a string variable called name. It is initially empty.","",-1,"",{name:'""'});
    add('cin >> name',"Read the input",`cin >> name reads the first word of the input and stores "${name}" in name.`,name,-1,"",{name});
    add('cout << "Hello "',"Print the greeting",`cout combines "Hello " with the stored name "${name}".`,name,-1,`Hello ${name}`,{name});
  } else if(index===2){
    const word="Hello";
    add('string word =',"Store the string",'word is initialized to "Hello". It has five characters at indices 0 to 4.',word,-1,"",{word});
    for(let i=0;i<word.length;i++){
      add('cout << word.length()',`Visual count: character ${i+1}`,`For learning, count character at index ${i}: '${word[i]}'. The running count becomes ${i+1}. The actual .length() method returns the length directly; it does not run this loop.`,word,i,"",{count:i+1});
    }
    add('cout << word.length()',"Display the length","word.length() directly returns 5, so cout prints 5.",word,-1,"5",{length:5});
  } else if(index===3){
    const word="CODE";
    let printed="";
    add('string word =',"Store the string",'word contains four characters. The for loop initializes i = 0.',word,-1,"",{i:0});
    for(let i=0;i<word.length;i++){
      add('for (int i', "Check the loop condition",`i = ${i}. Check i < word.length(): ${i} < 4 is TRUE. Enter the loop body.`,word,i,printed,{i,condition:"TRUE"});
      printed+=word[i]+" ";
      add('cout << word[i]',"Print the current character",`word[${i}] is '${word[i]}'. cout prints it followed by a space.`,word,i,printed,{i,"word[i]":word[i]});
      add('for (int i',"Increase i",`The loop body ends. i++ changes i from ${i} to ${i+1}. The condition is checked again.`,word,i,printed,{i:i+1});
    }
    add('for (int i',"Stop the loop","i = 4. Check 4 < 4: FALSE. The loop ends, so word[4] is not accessed.",word,-1,printed,{i:4,condition:"FALSE"});
  } else {
    add('string word =',"Create the string",'word initially stores "Cat". Its first character is C at index 0.',"Cat",-1,"",{word:"Cat"});
    add("word[0] = 'B'","Replace the first character","word[0] refers to C. Assigning 'B' replaces only this character, producing Bat.","Bat",0,"",{before:"Cat",after:"Bat"});
    add('cout << word',"Print the updated string",'cout reads the modified word and prints Bat.',"Bat",-1,"Bat",{word:"Bat"});
  }
  return steps;
}
function StringVisualizer({program,index}) {
  const [input,setInput]=useState("Surya");
  const [step,setStep]=useState(0);
  const [started,setStarted]=useState(true);
  const steps=buildStringSteps(index,input);
  const current=steps[Math.min(step,steps.length-1)];
  return <div className="cq-cond-visual">
    <div className="cq-cond-top"><div><span className="subject-label">GUIDED CODE VISUALIZER</span><h3>Understand every execution step</h3><p>See the current code line, character indices, variable values and output.</p></div></div>
    {index===1&&<div className="cq-cond-inputs"><label htmlFor="cq-string-name"><strong>Enter a name (one word)</strong></label><div style={{display:"flex",gap:10,flexWrap:"wrap",marginTop:10}}><input id="cq-string-name" type="text" value={input} onChange={e=>{setInput(e.target.value);setStep(0);setStarted(false)}} style={{padding:10,borderRadius:8}}/><button type="button" className="primary-button" onClick={()=>{setStep(0);setStarted(true)}}>Start Visualization</button></div><p style={{fontSize:13}}>This C++ example uses cin, which reads one word and stops at whitespace.</p></div>}
    {(index!==1||started)&&<>
      <div className="cq-cond-progress"><div><strong>Execution progress</strong><span>Step {step+1} of {steps.length}</span></div><div className="cq-cond-track"><div style={{width:`${100*(step+1)/steps.length}%`}}/></div></div>
      <div className="cq-cond-grid">
        <div className="cq-cond-editor"><div className="cq-cond-editor-head">main.cpp <small>C++</small></div><div className="cq-cond-lines">{program.code.split("\n").map((text,i)=><div key={i} className={'cq-cond-line '+(i===current.line?'cq-cond-line-active':'')}><span className="cq-cond-number">{i+1}</span><code>{text||" "}</code></div>)}</div></div>
        <div className="cq-cond-details">
          <div className="cq-cond-operation"><span className="cq-cond-eyebrow">CURRENT STEP</span><h4>{current.title}</h4><p>{current.detail}</p></div>
          <div className="cq-cond-memory"><span className="cq-cond-eyebrow">STRING IN MEMORY</span>{current.value.length>0?<StringCharacterBoxes value={current.value} selected={current.selected}/>:<p>Empty string — waiting for input</p>}<div className="cq-cond-memory-grid">{Object.entries(current.memory).map(([key,value])=><div className="cq-cond-memory-cell" key={key}><small>{key}</small><strong>{String(value)}</strong></div>)}</div></div>
          <div className="cq-cond-console"><div className="cq-cond-console-title">Console output</div><pre>{current.output||"(No output yet)"}</pre></div>
        </div>
      </div>
      <div className="cq-cond-controls"><button type="button" disabled={step===0} onClick={()=>setStep(v=>v-1)}>← Previous</button><button type="button" onClick={()=>setStep(0)}>↻ Restart</button><button type="button" className="cq-cond-next" disabled={step===steps.length-1} onClick={()=>setStep(v=>v+1)}>Next step →</button></div>
    </>}
    <p className="cq-cond-disclaimer">Guided simulation of the displayed C++ program, not a live C++ compiler.</p>
  </div>;
}
function StringsLesson({onQuiz}) {
  const [selected,setSelected]=useState(2);
  const sample="CODEQUEST";
  return <>
    <p className="lesson-number">LESSON 09 · C / C++ FUNDAMENTALS</p>
    <h1>Introduction to Strings</h1>
    <p className="lesson-intro">Learn to store text, access characters, read input and make simple changes. Advanced string algorithms belong in the DSA section.</p>
    <section className="lesson-card intro-section cq-new-topic"><span className="subject-label">01 · INTRODUCTION</span><h2>What is a String?</h2><p><strong>Definition:</strong> A string in C++ is a sequence of characters used to store and work with text.</p><h3>Easy Explanation</h3><p>Instead of storing each letter separately, a string stores a word, name or sentence in one variable.</p><pre className="cq-topic-code"><code>{'string name = "CODEQUEST";'}</code></pre><p>The variable <code>name</code> stores the text <strong>CODEQUEST</strong>. Every character has an index, starting at 0.</p><h3>Click a Character</h3><StringCharacterBoxes value={sample} selected={selected} onSelect={setSelected}/><p className="cq-topic-note"><strong>Selected:</strong> <code>{`name[${selected}] = '${sample[selected]}'`}</code></p><p><strong>Remember:</strong> The first character is at index 0, not 1.</p></section>
    <section className="lesson-card intro-section cq-new-topic"><span className="subject-label">02 · BASIC SYNTAX</span><h2>Creating a String</h2><pre className="cq-topic-code"><code>{'#include <string>\n\nstring variableName = "text";\n\nstring name = "Surya";\ncout << name;'}</code></pre><div className="cq-cond-static-output"><div>OUTPUT</div><pre>Surya</pre></div><p>The <code>string</code> type comes from the C++ standard library. Use <code>#include &lt;string&gt;</code> to include it.</p><h3>Difference Between char and string</h3><div className="cq-topic-note"><p><strong>char</strong> stores a single character and uses single quotes, such as <code>'A'</code>.</p><p><strong>string</strong> stores text and uses double quotes, such as <code>"Apple"</code>.</p></div></section>
    {stringPrograms.map((program,index)=><section className="lesson-card intro-section cq-new-topic" key={index}><span className="subject-label">PROGRAM {index+1} / 5</span><h2>{index+1}. {program.title}</h2><p><strong>Question:</strong> {program.question}</p><h3>Complete C++ Code</h3><pre className="cq-topic-code"><code>{program.code}</code></pre>{index===1&&<p><strong>Example input:</strong> <code>Surya</code></p>}<h3>Expected Output</h3><div className="cq-cond-static-output"><div>OUTPUT</div><pre>{program.output}</pre></div><p><strong>Explanation:</strong> {program.explanation}</p><StringVisualizer program={program} index={index}/></section>)}
    <section className="lesson-card intro-section cq-new-topic">
      <span className="subject-label">08 · ONE EXTRA CONCEPT</span>
      <h2>Reading a Full Sentence with getline()</h2>
      <p><code>cin &gt;&gt; name</code> reads just one word and stops when it reaches a space. <code>getline(cin, name)</code> reads the entire line, including spaces.</p>
      <h3>Complete C++ Example</h3>
      <pre className="cq-topic-code"><code>{'#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string name;\n\n    getline(cin, name);\n    cout << "Hello " << name;\n\n    return 0;\n}'}</code></pre>
      <h3>Example Input</h3>
      <div className="cq-cond-static-output"><div>INPUT</div><pre>I am learning strings</pre></div>
      <h3>Expected Output</h3>
      <div className="cq-cond-static-output"><div>OUTPUT</div><pre>Hello I am learning strings</pre></div>
      <p><strong>Step-by-step:</strong> First, <code>string name;</code> creates an empty string. Next, <code>getline(cin, name)</code> stores the entire input <code>I am learning strings</code>, including the space. Finally, <code>cout</code> prints <code>Hello I am learning strings</code>.</p>
      <p><strong>Remember:</strong> <code>cin &gt;&gt; name</code> would store only <code>Surya</code> for this input. When using <code>cin &gt;&gt;</code> before <code>getline()</code> in the same program, you may need to handle the leftover newline.</p>
      <p className="cq-topic-note"><strong>Coming up in DSA:</strong> This introduction is enough for now. We will learn more string techniques and problem-solving patterns in the CODEQUEST DSA sheet.</p>
    </section>
    <section className="lesson-card intro-section cq-new-topic"><span className="subject-label">09 · ONE EXTRA CONCEPT</span><h2>Joining Strings with +</h2><p>The <code>+</code> operator combines two strings into one.</p><pre className="cq-topic-code"><code>{'string first = "Hello";\nstring second = "World";\ncout << first + " " + second;'}</code></pre><div className="cq-cond-static-output"><div>OUTPUT</div><pre>Hello World</pre></div></section>
    <section className="lesson-card intro-section intro-quiz-section cq-new-topic"><span className="subject-label">10 · KNOWLEDGE CHECK</span><h2>Strings Quiz</h2><p>Answer ten questions using the usual CODEQUEST quiz screen.</p><button type="button" className="primary-button" onClick={onQuiz}>Start Quiz →</button></section>
  </>;
}

function ArrayBoxes({values,selected,onSelect}) {
  return <div style={{display:"flex",gap:9,flexWrap:"wrap",margin:"16px 0"}}>
    {values.map((value,i)=><button type="button" key={i} onClick={()=>onSelect?.(i)} style={{minWidth:66,padding:"10px 12px",borderRadius:10,cursor:"pointer",background:i===selected?"#49318a":"#171b2d",border:i===selected?"2px solid #a78bfa":"1px solid #41405b",color:"#f5f3ff"}}>
      <div style={{fontSize:12,color:"#c4b5fd"}}>Index {i}</div><strong style={{fontSize:20}}>{value===null?"?":value}</strong>
    </button>)}
  </div>;
}
function buildArraySteps(index,inputs) {
  const p=arrayPrograms[index], base=p.values, steps=[];
  const code=p.code.split("\n");
  const find=(part,after=0)=>Math.max(0,code.findIndex((line,i)=>i>=after&&line.includes(part)));
  const add=(line,title,detail,values,selected,output="",memory={})=>
    steps.push({line,title,detail,values:[...values],selected,output,memory});
  const loopLine=find("for (int i");
  const printLine=find("cout << arr[i]");
  const addLoop=(values,output,loopStart,bodyLine,bodyFn,initialMemory=()=>({}))=>{
    for(let i=0;i<values.length;i++){
      add(loopStart,"Check the loop condition",
        `i = ${i}. Check i < ${values.length}: ${i} < ${values.length} is TRUE, so the loop enters its body.`,
        values,i,output(),{...initialMemory(),i});
      bodyFn(i);
      add(loopStart,"Increase i",
        `The loop body has finished for index ${i}. i++ changes i from ${i} to ${i+1}. Now C++ checks the condition again.`,
        values,i,output(),{...initialMemory(),i:i+1});
    }
    add(loopStart,"Condition becomes false",
      `i = ${values.length}. Check i < ${values.length}: ${values.length} < ${values.length} is FALSE. The loop stops, so arr[${values.length}] is never accessed.`,
      values,-1,output(),{...initialMemory(),i:values.length});
  };
  if(index===0){
    add(find("int arr"),"Create the array",
      "The array contains 5 elements. Their indices are 0, 1, 2, 3 and 4.",base,-1);
    add(find("cout << arr[0]"),"Access the first element",
      "arr[0] means index 0. The value stored there is 10, so cout prints 10.",base,0,"10");
    add(find("cout << arr[2]"),"Access the third element",
      "arr[2] means index 2 (the third position). Its value is 30, so cout prints 30.",base,2,"10\n30");
  } else if(index===1){
    let printed="";
    add(find("int arr"),"Create the array",
      "The array has five elements. The loop will begin with i = 0.",base,-1);
    addLoop(base,()=>printed,loopLine,printLine,(i)=>{
      printed+=base[i]+" ";
      add(printLine,"Print the current element",
        `The condition passed, so execute cout << arr[i]. With i = ${i}, arr[${i}] = ${base[i]}. Print ${base[i]} and keep the previous output.`,
        base,i,printed,{i,"arr[i]":base[i]});
    });
  } else if(index===2){
    const current=Array(5).fill(null);
    let printed="";
    const inputLoop=find("for (int i");
    const inputLine=find("cin >> arr[i]");
    const outputLoop=find("for (int i",inputLoop+1);
    add(find("int arr"),"Declare the array",
      "Five integer positions are reserved, but they have not received input values yet.",current,-1);
    for(let i=0;i<5;i++){
      add(inputLoop,"Check the input-loop condition",
        `i = ${i}. Check i < 5: ${i} < 5 is TRUE. Enter the loop and read a number into arr[${i}].`,
        current,i,"",{i});
      current[i]=inputs[i];
      add(inputLine,"Store the entered number",
        `cin >> arr[i] reads ${inputs[i]}. Since i = ${i}, the number is stored at arr[${i}].`,
        current,i,"",{i,"arr[i]":inputs[i]});
      add(inputLoop,"Increase i",
        `Input stored. i++ changes i from ${i} to ${i+1}. Check the loop condition again.`,
        current,i,"",{i:i+1});
    }
    add(inputLoop,"Input loop finishes",
      "i = 5, and 5 < 5 is FALSE. All five values have been stored. The program moves to the printing loop.",current,-1,"",{i:5});
    for(let i=0;i<5;i++){
      add(outputLoop,"Check the output-loop condition",
        `The second loop starts with i = ${i}. ${i} < 5 is TRUE, so enter the loop body.`,
        current,i,printed,{i});
      printed+=inputs[i]+" ";
      add(printLine,"Print the current element",
        `With i = ${i}, arr[${i}] = ${inputs[i]}. cout prints ${inputs[i]} after the previous values.`,
        current,i,printed,{i,"arr[i]":inputs[i]});
      add(outputLoop,"Increase i",
        `i++ changes i from ${i} to ${i+1}. The program returns to the condition.`,
        current,i,printed,{i:i+1});
    }
    add(outputLoop,"Output loop finishes",
      "i = 5. The condition 5 < 5 is FALSE, so printing ends.",current,-1,printed,{i:5});
  } else if(index===3){
    let printed="";
    add(find("int arr"),"Create the array",
      "Initially arr[0] = 10, arr[1] = 20 and arr[2] = 30.",base,-1);
    const changed=[10,50,30];
    add(find("arr[1] = 50"),"Change the second element",
      "arr[1] refers to the second element. Replace its old value 20 with 50.",changed,1,"",{old:20,new:50});
    for(let i=0;i<3;i++){
      add(loopLine,"Check the loop condition",
        `i = ${i}. ${i} < 3 is TRUE, so enter the loop body.`,changed,i,printed,{i});
      printed+=changed[i]+" ";
      add(printLine,"Print the current element",
        `arr[${i}] = ${changed[i]}. Print ${changed[i]}.`,changed,i,printed,{i,"arr[i]":changed[i]});
      add(loopLine,"Increase i",
        `i++ changes i from ${i} to ${i+1}. Check the condition again.`,changed,i,printed,{i:i+1});
    }
    add(loopLine,"Loop finishes","i = 3. Since 3 < 3 is FALSE, the loop stops.",changed,-1,printed,{i:3});
  } else if(index===4) {
    let sum=0;
    add(find("int sum = 0"),"Initialize sum",
      "Set sum = 0 before the loop. The loop begins with i = 0.",base,-1,"",{sum});
    for(let i=0;i<5;i++){
      add(loopLine,"Check the loop condition",
        `i = ${i}. ${i} < 5 is TRUE, so enter the loop body and use arr[${i}].`,
        base,i,"",{i,sum});
      const old=sum;sum+=base[i];
      add(find("sum += arr[i]"),"Add the current element",
        `arr[${i}] = ${base[i]}. sum += arr[i] means sum = ${old} + ${base[i]} = ${sum}.`,
        base,i,"",{i,sum,"arr[i]":base[i]});
      add(loopLine,"Increase i",
        `i++ changes i from ${i} to ${i+1}. Check the condition again.`,
        base,i,"",{i:i+1,sum});
    }
    add(loopLine,"Loop finishes",
      "i = 5. The condition 5 < 5 is FALSE, so no more elements are added.",base,-1,"",{i:5,sum});
    add(find('cout << "Sum = "'),"Print the final sum",
      `The loop has added all five elements. cout displays Sum = ${sum}.`,
      base,-1,`Sum = ${sum}`,{sum});
  }
  else if(index===5) {
    let largest=base[0];
    const conditionLine=find("for (int i");
    const compareLine=find("if (arr[i] > largest)");
    const assignLine=find("largest = arr[i]");
    add(find("int arr"),"Create the array",
      "Store 12, 45, 7, 89 and 23 at indices 0 to 4.",base,-1,"",{});
    add(find("int largest = arr[0]"),"Assume the first number is largest",
      "Start with largest = arr[0] = 12. The comparison loop begins at i = 1 because index 0 has already been used.",base,0,"",{largest,i:1});
    for(let i=1;i<base.length;i++) {
      add(conditionLine,"Check the loop condition",
        `i = ${i}. Check ${i} < 5: TRUE. Enter the loop and inspect arr[${i}] = ${base[i]}.`,base,i,"",{i,largest});
      const old=largest;
      const bigger=base[i]>largest;
      add(compareLine,"Compare the numbers",
        `Is arr[${i}] > largest? ${base[i]} > ${old} is ${bigger?"TRUE":"FALSE"}. ${bigger?"Update largest.":"Keep the current largest."}`,base,i,"",{i,largest,"arr[i]":base[i]});
      if(bigger){
        largest=base[i];
        add(assignLine,"Update the largest number",
          `The new number ${base[i]} is greater than ${old}, so largest changes to ${largest}.`,base,i,"",{i,largest});
      }
      add(conditionLine,"Increase i",
        `The current comparison is complete. i++ changes i from ${i} to ${i+1}. Check the loop condition again.`,base,i,"",{i:i+1,largest});
    }
    add(conditionLine,"Loop finishes",
      "i = 5. Check 5 < 5: FALSE. Every element has been compared, so the loop ends.",base,-1,"",{i:5,largest});
    add(find('cout << "Largest = "'),"Print the largest number",
      `The largest value found is ${largest}. The program prints Largest = ${largest}.`,base,base.indexOf(largest),`Largest = ${largest}`,{largest});
  }
  return steps;
}
function ArrayVisualizer({program,index}) {
  const [inputs,setInputs]=useState([5,10,15,20,25]);
  const [step,setStep]=useState(0);
  const [started,setStarted]=useState(false);
  const steps=buildArraySteps(index,inputs);
  const current=steps[Math.min(step,steps.length-1)];
  const lines=program.code.split("\n");
  const update=(i,value)=>{setInputs(prev=>prev.map((v,j)=>j===i?Number(value):v));setStep(0);setStarted(false);};
  return <div className="cq-cond-visual">
    <div className="cq-cond-top"><div><span className="subject-label">GUIDED CODE VISUALIZER</span><h3>Watch the array program run</h3><p>Follow the highlighted code and array positions, one step at a time.</p></div></div>
    {index===2&&<div className="cq-cond-inputs"><strong>Enter five numbers</strong><div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:12}}>{inputs.map((v,i)=><label key={i} style={{display:"grid",gap:4,fontSize:12}}>arr[{i}]<input aria-label={`Array input ${i}`} type="number" value={v} onChange={e=>update(i,e.target.value)} style={{width:72,padding:8,borderRadius:6}} /></label>)}</div><button type="button" className="primary-button" style={{marginTop:12}} onClick={()=>{setStep(0);setStarted(true)}}>Start Visualization</button></div>}
    {(index!==2||started)&&<>
      <div className="cq-cond-progress"><div><strong>Execution progress</strong><span>Step {step+1} of {steps.length}</span></div><div className="cq-cond-track"><div style={{width:`${100*(step+1)/steps.length}%`}} /></div></div>
      <div className="cq-cond-grid">
        <div className="cq-cond-editor"><div className="cq-cond-editor-head">main.cpp <small>C++</small></div><div className="cq-cond-lines">{lines.map((line,i)=><div key={i} className={'cq-cond-line '+(i===current.line?'cq-cond-line-active':'')}><span className="cq-cond-number">{i+1}</span><code>{line||" "}</code></div>)}</div></div>
        <div className="cq-cond-details">
          <div className="cq-cond-operation"><span className="cq-cond-eyebrow">CURRENT STEP</span><h4>{current.title}</h4><p>{current.detail}</p></div>
          <div className="cq-cond-memory"><span className="cq-cond-eyebrow">ARRAY IN MEMORY</span><ArrayBoxes values={current.values} selected={current.selected}/><div className="cq-cond-memory-grid">{Object.entries(current.memory).map(([k,v])=><div className="cq-cond-memory-cell" key={k}><small>{k}</small><strong>{v}</strong></div>)}</div></div>
          <div className="cq-cond-console"><div className="cq-cond-console-title">Console output</div><pre>{current.output||"(No output yet)"}</pre></div>
        </div>
      </div>
      <div className="cq-cond-controls"><button type="button" disabled={step===0} onClick={()=>setStep(n=>n-1)}>← Previous</button><button type="button" onClick={()=>setStep(0)}>↻ Restart</button><button type="button" className="cq-cond-next" disabled={step===steps.length-1} onClick={()=>setStep(n=>n+1)}>Next step →</button></div>
    </>}
    <p className="cq-cond-disclaimer">Guided simulation of the displayed C++ code; not a live compiler.</p>
  </div>;
}
function ArraysLesson({onQuiz}) {
  const [selected,setSelected]=useState(2);
  const marks=[80,90,75,85,95];
  return <>
    <p className="lesson-number">LESSON 08 · C / C++ FUNDAMENTALS</p>
    <h1>Introduction to Arrays</h1>
    <p className="lesson-intro">Learn how arrays store values and how to access them using indices. Advanced array patterns come later in DSA.</p>
    <section className="lesson-card intro-section cq-new-topic"><span className="subject-label">01 · INTRODUCTION</span><h2>What is an Array?</h2><p><strong>Definition:</strong> An array is a collection of elements of the same data type stored together under a single variable name.</p><h3>In Simple Words</h3><p>Instead of creating five separate variables, store five values together in one array and access them by index.</p><pre className="cq-topic-code"><code>{"int marks[5] = {80, 90, 75, 85, 95};"}</code></pre><h3>Click an Array Element</h3><ArrayBoxes values={marks} selected={selected} onSelect={setSelected}/><p className="cq-topic-note"><strong>Selected:</strong> <code>{`marks[${selected}] = ${marks[selected]}`}</code></p><p><strong>Remember:</strong> Array indices start at 0, not 1. For five elements, the valid indices are 0 to 4.</p></section>
    <section className="lesson-card intro-section cq-new-topic"><span className="subject-label">02 · ARRAY SYNTAX</span><h2>Declaration and Initialization</h2><pre className="cq-topic-code"><code>{"dataType arrayName[size];\n\nint numbers[5];\n\nint numbers2[5] = {10, 20, 30, 40, 50};"}</code></pre><p><strong>Declaration:</strong> <code>int numbers[5];</code> reserves space for five integers. Local elements are not automatically initialized.</p><p><strong>Initialization:</strong> <code>int numbers2[5] = {"{10, 20, 30, 40, 50}"};</code> gives each element a starting value.</p><p>A built-in array has a fixed size. Accessing an index outside its valid range causes undefined behavior.</p></section>
    {arrayPrograms.map((program,index)=><section className="lesson-card intro-section cq-new-topic" key={index}><span className="subject-label">PROGRAM {index+1} / {arrayPrograms.length}</span><h2>{index+1}. {program.title}</h2><p><strong>Question:</strong> {program.question}</p><h3>Complete C++ Code</h3><pre className="cq-topic-code"><code>{program.code}</code></pre>{index===2&&<p><strong>Example input:</strong> <code>5 10 15 20 25</code></p>}<h3>Expected Output</h3><div className="cq-cond-static-output"><div>OUTPUT</div><pre>{program.output}</pre></div><p><strong>Explanation:</strong> {program.explanation}</p><ArrayVisualizer program={program} index={index}/></section>)}
    <section className="lesson-card intro-section cq-new-topic">
      <span className="subject-label">08 · QUICK INTRODUCTION</span>
      <h2>What Are 2D Arrays?</h2>
      <p>A <strong>2D array</strong> is an array arranged in rows and columns, like a table. Each value has two indices: one for its row and one for its column.</p>
      <pre className="cq-topic-code"><code>{"int grid[2][3] = {\n    {1, 2, 3},\n    {4, 5, 6}\n};\n\ncout << grid[1][2]; // Prints 6"}</code></pre>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,minmax(0,85px))",gap:8,margin:"16px 0"}}>
        {[1,2,3,4,5,6].map((value,i)=><div key={i} style={{background:i===5?"#49318a":"#171b2d",border:"1px solid #63548b",borderRadius:8,padding:12,textAlign:"center"}}><small style={{display:"block",color:"#c4b5fd"}}>[{Math.floor(i/3)}][{i%3}]</small><strong>{value}</strong></div>)}
      </div>
      <p><strong>Example:</strong> <code>grid[1][2]</code> means row index 1 and column index 2, so its value is <strong>6</strong>. Indexing starts at 0.</p>
      <p>For now, just understand the table structure. We'll study 2D array traversal and problem-solving in the <strong>DSA section</strong>.</p>
    </section>
    <section className="lesson-card intro-section intro-quiz-section cq-new-topic"><span className="subject-label">08 · KNOWLEDGE CHECK</span><h2>Arrays Quiz</h2><p>Answer ten beginner-friendly questions. The quiz opens in the usual CODEQUEST quiz screen.</p><button className="primary-button" onClick={onQuiz}>Start Quiz →</button></section>
  </>;
}

const quizQuestions = activeCppLesson === "stl" ? stlQuizQuestions : activeCppLesson === "pointers" ? pointersQuizQuestions : activeCppLesson === "strings" ? stringsQuizQuestions : activeCppLesson === "arrays" ? arraysQuizQuestions : activeCppLesson === "functions" ? functionsQuizQuestions : activeCppLesson === "loops" ? loopsQuizQuestions : activeCppLesson === "io" ? ioQuizQuestions : (extraLessons[activeCppLesson]?.quiz || cppQuizQuestions);
const startQuiz = () => {
  setQuizAnswers({});
  setQuizSubmitted(false);
  setCurrentQuestion(0);
  setReviewAnswers(false);
  setShowQuiz(true);
};

const selectQuizAnswer = (questionId, optionIndex, type) => {
  if (quizSubmitted) return;

  setQuizAnswers((previous) => {
    if (type === "single") {
      return {
        ...previous,
        [questionId]: [optionIndex],
      };
    }

    const current = previous[questionId] || [];

    const updated = current.includes(optionIndex)
      ? current.filter((index) => index !== optionIndex)
      : [...current, optionIndex];

    return {
      ...previous,
      [questionId]: updated,
    };
  });
};

const isQuizAnswerCorrect = (question) => {
  const selected = quizAnswers[question.id] || [];

  return (
    selected.length === question.correct.length &&
    question.correct.every((index) => selected.includes(index))
  );
};

const quizScore = quizQuestions.filter(isQuizAnswerCorrect).length;

  return (
    <div className="app">

   {showJava ? (
  <JavaFundamentals
    onBack={() => {
      setShowJava(false);
      setShowProgramming(true);
    }}
  />
) : showQuiz ? (
  <div className="introduction-screen">
    <header className="course-header">
      <div className="logo">
        <span>&lt;/&gt;</span> CODEQUEST
      </div>
      <button className="back-button" onClick={() => setShowQuiz(false)}>
        ← Back to Lesson
      </button>
    </header>

    <main className="introduction-content quiz-content cq-test">
      <p className="lesson-number">{activeCppLesson === "io" ? "LESSON 02" : activeCppLesson === "introduction" ? "LESSON 01" : `LESSON ${String(["variables","operators","conditions","loops","functions","arrays","strings","pointers","stl"].indexOf(activeCppLesson)+3).padStart(2,"0")}`} · KNOWLEDGE CHECK</p>
      <h1>{activeCppLesson === "io" ? "Input & Output Quiz" : activeCppLesson === "introduction" ? "Introduction Quiz" : `${extraLessons[activeCppLesson]?.title} Quiz`}</h1>

      {quizSubmitted && !reviewAnswers ? (
        <section className="lesson-card cq-result-screen">
          <span className="subject-label">QUIZ COMPLETED</span>
          <div className="cq-result-score">{quizScore} / {quizQuestions.length}</div>
          <p>
            {quizScore === quizQuestions.length
              ? "Excellent! You answered every question correctly."
              : "Review your answers or take the test again to improve your score."}
          </p>
          <p className="cq-result-detail">
            {quizQuestions.filter(q => (quizAnswers[q.id] || []).length > 0).length} answered · {quizQuestions.length - quizQuestions.filter(q => (quizAnswers[q.id] || []).length > 0).length} skipped
          </p>
          <div className="cq-result-actions">
            <button
              className="back-button"
              onClick={() => {
                setCurrentQuestion(0);
                setReviewAnswers(true);
              }}
            >
              Review Answers
            </button>
            <button
              className="primary-button"
              onClick={() => {
                setQuizAnswers({});
                setQuizSubmitted(false);
                setCurrentQuestion(0);
                setReviewAnswers(false);
              }}
            >
              Retest ↻
            </button>
          </div>
        </section>
      ) : (
        <>
          <div className="cq-question-topline">
            <span className="subject-label">
              QUESTION {currentQuestion + 1} OF {quizQuestions.length}
            </span>
            <span className="quiz-type">
              {quizQuestions[currentQuestion].type === "multiple"
                ? "Select all that apply"
                : "Select one answer"}
            </span>
          </div>

          <div className="cq-progress" aria-label="Quiz progress">
            {quizQuestions.map((question, index) => (
              <span
                key={question.id}
                className={index <= currentQuestion ? "cq-progress-step active" : "cq-progress-step"}
              />
            ))}
          </div>

          <section className="lesson-card quiz-question-card cq-single-question">
            <h2>{quizQuestions[currentQuestion].question}</h2>
            {quizQuestions[currentQuestion].code && <pre className="cq-question-code"><code>{quizQuestions[currentQuestion].code}</code></pre>}

            <div className="quiz-options">
              {quizQuestions[currentQuestion].options.map((option, optionIndex) => {
                const question = quizQuestions[currentQuestion];
                const selected = (quizAnswers[question.id] || []).includes(optionIndex);
                const correctOption = question.correct.includes(optionIndex);
                const showingResults = quizSubmitted && reviewAnswers;
                const resultClass = showingResults
                  ? correctOption
                    ? "quiz-option-correct"
                    : selected
                      ? "quiz-option-wrong"
                      : ""
                  : "";

                return (
                  <label
                    key={`${question.id}-${optionIndex}`}
                    className={`quiz-option ${selected ? "quiz-option-selected" : ""} ${resultClass}`}
                  >
                    <input
                      type={question.type === "multiple" ? "checkbox" : "radio"}
                      name={`question-${question.id}`}
                      checked={selected}
                      disabled={quizSubmitted}
                      onChange={() => selectQuizAnswer(question.id, optionIndex, question.type)}
                    />
                    <span className="quiz-option-letter">
                      {String.fromCharCode(65 + optionIndex)}
                    </span>
                    <span className="cq-option-text">{option}</span>
                    {showingResults && correctOption && <span className="cq-option-result">✓</span>}
                    {showingResults && selected && !correctOption && <span className="cq-option-result">✕</span>}
                  </label>
                );
              })}
            </div>

            {quizSubmitted && reviewAnswers && (
              <div className="quiz-feedback">
                <strong>
                  {(quizAnswers[quizQuestions[currentQuestion].id] || []).length === 0
                    ? "Not answered"
                    : isQuizAnswerCorrect(quizQuestions[currentQuestion])
                      ? "✓ Correct answer"
                      : "✗ Incorrect answer"}
                </strong>
                <p>{quizQuestions[currentQuestion].explanation}</p>
              </div>
            )}
          </section>

          <div className="cq-navigation">
            <button
              className="back-button"
              disabled={currentQuestion === 0}
              onClick={() => setCurrentQuestion(previous => Math.max(0, previous - 1))}
            >
              ← Previous
            </button>
            {currentQuestion < quizQuestions.length - 1 ? (
              <button
                className="primary-button"
                onClick={() => setCurrentQuestion(previous => previous + 1)}
              >
                Next Question →
              </button>
            ) : quizSubmitted && reviewAnswers ? (
              <button className="primary-button" onClick={() => setReviewAnswers(false)}>
                Back to Results →
              </button>
            ) : (
              <button
                className="primary-button"
                onClick={() => {
                  recordQuiz();
                }}
              >
                Submit Quiz →
              </button>
            )}
          </div>
          {quizSubmitted && reviewAnswers && currentQuestion < quizQuestions.length - 1 && (
            <button className="cq-back-results" onClick={() => setReviewAnswers(false)}>
              Back to Results
            </button>
          )}
          {!quizSubmitted && (
            <p className="cq-answer-count">
              {quizQuestions.filter(q => (quizAnswers[q.id] || []).length > 0).length} of {quizQuestions.length} answered · You may skip questions
            </p>
          )}
        </>
      )}
    </main>
  </div>
) : showCPlusPlus ? (

    <div className="course-screen">

      {/* Course Header */}

      <header className="course-header">

        <div className="logo">
          <span>&lt;/&gt;</span>
          CODEQUEST
        </div>

        <button
          className="back-button"
          onClick={() => {
            setShowCPlusPlus(false);
            setShowProgramming(true);
          }}
        >
          ← Back
        </button>

      </header>


      {/* Course Layout */}

      <div className="course-layout">

        {/* Sidebar */}

        <aside className="course-sidebar">

          <p className="course-label">
            C / C++ FUNDAMENTALS
          </p>

          <h2>
            Programming Basics
          </h2>

          <div className="cq-progress-mini"><strong>{progress.completed.length} / 11 lessons attempted</strong><div className="cq-progress-track"><span style={{width:`${Math.round(progress.completed.length/11*100)}%`}} /></div><small>Progress saved on this browser</small><button className="cq-continue" onClick={()=>setActiveCppLesson(courseTopics.find(t=>!progress.completed.includes(t))||'introduction')}>Continue Learning →</button></div>
          <div className="lesson-list">

            <button className={`lesson-item ${activeCppLesson === "introduction" ? "active" : ""}`} onClick={() => { setActiveCppLesson("introduction"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
              <span>01</span>
              Introduction {progress.completed.includes("introduction") && <span className="cq-done" aria-label="Quiz attempted">✓</span>}
            </button>

            <button className={`lesson-item ${activeCppLesson === "io" ? "active" : ""}`} onClick={() => { setActiveCppLesson("io"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
              <span>02</span>
              Input & Output {progress.completed.includes("io") && <span className="cq-done" aria-label="Quiz attempted">✓</span>}
            </button>

            <button className={`lesson-item ${activeCppLesson === "variables" ? "active" : ""}`} onClick={() => { setActiveCppLesson("variables"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
              <span>03</span>
              Variables and Data Types {progress.completed.includes("variables") && <span className="cq-done" aria-label="Quiz attempted">✓</span>}
            </button>

            <button className={`lesson-item ${activeCppLesson === "operators" ? "active" : ""}`} onClick={() => { setActiveCppLesson("operators"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
              <span>04</span>
              Operators {progress.completed.includes("operators") && <span className="cq-done" aria-label="Quiz attempted">✓</span>}
            </button>

            <button className={`lesson-item ${activeCppLesson === "conditions" ? "active" : ""}`} onClick={() => { setActiveCppLesson("conditions"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
              <span>05</span>
              Conditional Statements {progress.completed.includes("conditions") && <span className="cq-done" aria-label="Quiz attempted">✓</span>}
            </button>

            <button className={`lesson-item ${activeCppLesson === "loops" ? "active" : ""}`} onClick={() => { setActiveCppLesson("loops"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
              <span>06</span>
              Loops {progress.completed.includes("loops") && <span className="cq-done" aria-label="Quiz attempted">✓</span>}
            </button>

            <button className={`lesson-item ${activeCppLesson === "functions" ? "active" : ""}`} onClick={() => { setActiveCppLesson("functions"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
              <span>07</span>
              Functions {progress.completed.includes("functions") && <span className="cq-done" aria-label="Quiz attempted">✓</span>}
            </button>

            <button className={`lesson-item ${activeCppLesson === "arrays" ? "active" : ""}`} onClick={() => { setActiveCppLesson("arrays"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
              <span>08</span>
              Arrays {progress.completed.includes("arrays") && <span className="cq-done" aria-label="Quiz attempted">✓</span>}
            </button>

            <button className={`lesson-item ${activeCppLesson === "strings" ? "active" : ""}`} onClick={() => { setActiveCppLesson("strings"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
              <span>09</span>
              Strings {progress.completed.includes("strings") && <span className="cq-done" aria-label="Quiz attempted">✓</span>}
            </button>

            <button className={`lesson-item ${activeCppLesson === "pointers" ? "active" : ""}`} onClick={() => { setActiveCppLesson("pointers"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
              <span>10</span>
              Pointers {progress.completed.includes("pointers") && <span className="cq-done" aria-label="Quiz attempted">✓</span>}
            </button>

            <button className={`lesson-item ${activeCppLesson === "stl" ? "active" : ""}`} onClick={() => { setActiveCppLesson("stl"); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
              <span>11</span>
              STL Basics {progress.completed.includes("stl") && <span className="cq-done" aria-label="Quiz attempted">✓</span>}
            </button>

          </div>

        </aside>


        {/* Main Lesson */}

        <main className="lesson-content cq-embedded-lesson">
          {activeCppLesson === "conditions" ? (
            <ConditionsLesson onQuiz={startQuiz} />
          ) : activeCppLesson === "operators" ? (
            <OperatorsLesson onQuiz={startQuiz} />
          ) : activeCppLesson === "variables" ? (
            <>
              <p className="lesson-number">LESSON 03 · C / C++ FUNDAMENTALS</p>
              <h1>Variables and Data Types</h1>
              <p className="lesson-intro">Understand what a variable is, how its type controls its value, and how C++ prints that value.</p>
              <section className="lesson-card intro-section cq-new-topic">
                <span className="subject-label">01 · DEFINITIONS</span>
                <h2>What are Variables and Data Types?</h2>
                <p><strong>Variable:</strong> A named storage location that holds a value a program can use or update.</p>
                <p><strong>Data type:</strong> A classification that specifies what kind of value a variable can store and what operations are valid.</p>
                <p>Syntax: <code>dataType variableName = value;</code></p>
                <p>Example: <code>int age = 20;</code> — <code>int</code> is the type, <code>age</code> is the name, and <code>20</code> is the initial value.</p>
                <p>{extraLessons.variables.analogy}</p>
              </section>
              <section className="lesson-card intro-section cq-new-topic">
                <span className="subject-label">02 · FULL C++ EXAMPLE</span>
                <h2>Student Information Program</h2>
                <pre className="cq-topic-code"><code>{extraLessons.variables.code}</code></pre>
                <p>{extraLessons.variables.walkthrough}</p>
                <p><strong>Note:</strong> With default <code>cout</code> precision, the fees line normally prints <code>125000</code>. Use <code>fixed &lt;&lt; setprecision(2)</code> with <code>&lt;iomanip&gt;</code> to print <code>125000.50</code>.</p>
              </section>
              <section className="lesson-card intro-section cq-new-topic cq-datatypes-section">
                <span className="subject-label">03 · DATA TYPES EXPLAINED</span>
                <h2>Understand Every Data Type in This Program</h2>
                <p>A data type tells C++ what kind of information a variable stores. Here are all six types used in the student-information example.</p>
                <div className="cq-datatypes-grid">
                  {[
                    { type: "string", name: "Text / sequence of characters", definition: "Stores a sequence of characters, such as a name or sentence. std::string is a library type provided by the <string> header.", example: 'string name = "Rahul";', value: '"Rahul"', note: 'Use double quotes for text.' },
                    { type: "int", name: "Whole numbers", definition: "Stores integers without a fractional part, including negative numbers, zero, and positive numbers.", example: 'int age = 20;', value: '20', note: 'Use it for counts, ages, and indexes.' },
                    { type: "float", name: "Decimal numbers", definition: "Stores floating-point numbers, including fractions, with typically about 6–7 significant decimal digits of precision.", example: 'float percentage = 87.5f;', value: '87.5', note: 'The f suffix makes 87.5f a float literal.' },
                    { type: "double", name: "Higher-precision decimals", definition: "Stores floating-point numbers with typically about 15–16 significant decimal digits of precision; usually more precise than float.", example: 'double fees = 125000.50;', value: '125000.50', note: 'For real financial calculations, consider integer cents or a decimal-specific type to avoid floating-point rounding.' },
                    { type: "char", name: "One character", definition: "Stores one character value, such as a letter, digit, or symbol.", example: "char grade = 'A';", value: "'A'", note: 'Use single quotes for character literals.' },
                    { type: "bool", name: "True or false", definition: "Stores a Boolean value: either true or false. It is commonly used in conditions and status flags.", example: 'bool passed = true;', value: 'true', note: 'cout normally prints 1 or 0; boolalpha prints true or false.' }
                  ].map((item) => (
                    <article className="cq-datatype-card" key={item.type}>
                      <div className="cq-datatype-heading"><code>{item.type}</code><span>{item.name}</span></div>
                      <p>{item.definition}</p>
                      <pre><code>{item.example}</code></pre>
                      <p className="cq-datatype-tip">{item.note}</p>
                    </article>
                  ))}
                </div>
                <p className="cq-datatype-footnote"><strong>Remember:</strong> The exact memory size of types such as <code>int</code>, <code>float</code>, and <code>double</code> can depend on the platform. These descriptions focus on their purpose, not fixed byte sizes.</p>
              </section>
              <StudentVariablesVisualizer />
              <section className="lesson-card intro-section cq-new-topic">
                <span className="subject-label">05 · COMMON SYNTAX MISTAKES</span>
                <h2>Common Mistakes and Their Fixes</h2>
                <pre className="cq-topic-code"><code>{`// Wrong: name starts with a number
int 2age = 20;
// Correct:
int age2 = 20;

// Wrong: char uses double quotes
char grade = "A";
// Correct:
char grade = 'A';

// Wrong: missing semicolon
bool passed = true
// Correct:
bool passed = true;

// Wrong: decimal value stored in int loses fraction
int percentage = 87.5;
// Better:
float percentage = 87.5f;`}</code></pre>
                <p>Also remember: <code>=</code> assigns a value; <code>==</code> compares values.</p>
              </section>
              <section className="lesson-card intro-section intro-quiz-section cq-new-topic">
                <span className="subject-label">06 · KNOWLEDGE CHECK</span>
                <h2>Five Important Questions</h2>
                <p>Test data types, syntax, output prediction, booleans and common mistakes. Review explanations after submitting.</p>
                <button className="primary-button" onClick={startQuiz}>Start Quiz →</button>
              </section>
            </>
          ) : activeCppLesson === "loops" ? (
            <>
              <p className="lesson-number">LESSON 06 · C / C++ FUNDAMENTALS</p>
              <h1>Loops in C++</h1>
              <section className="lesson-card intro-section cq-new-topic">
                <span className="subject-label">01 · INTRODUCTION</span>
                <h2>What Are Loops in C++?</h2>
                <h3>Definition</h3>
                <p>Loops are used to repeat a set of instructions multiple times until a given condition becomes false.</p>
                <h3>In Simple Words</h3>
                <p>Instead of writing the same code again and again, we use loops to repeat it automatically.</p>
                <h3>Real-Life Example</h3>
                <p>Imagine your teacher asks you to write <strong>“I will study C++”</strong> 10 times. Instead of giving the same instruction 10 times, you can use a loop to repeat it.</p>
              </section>
              <section className="lesson-card intro-section cq-new-topic">
                <span className="subject-label">02 · TYPES OF LOOPS</span>
                <h2>C++ Has Three Main Types of Loops</h2>
                <div style={{display:"grid",gap:12,marginTop:16}}>
                  <div className="cq-topic-note"><strong>1. for loop</strong> — Used when we know how many times to repeat.</div>
                  <div className="cq-topic-note"><strong>2. while loop</strong> — Repeats as long as a condition is true.</div>
                  <div className="cq-topic-note"><strong>3. do-while loop</strong> — Executes at least once, then repeats while the condition is true.</div>
                </div>
              </section>
              <ForLoopPractice onQuiz={startQuiz} />
            </>
          ) : activeCppLesson === "functions" ? (
            <FunctionsLesson onQuiz={startQuiz} />
          ) : activeCppLesson === "arrays" ? (
            <ArraysLesson onQuiz={startQuiz} />
          ) : activeCppLesson === "strings" ? (
            <StringsLesson onQuiz={startQuiz} />
          ) : activeCppLesson === "pointers" ? (
            <PointersLesson onQuiz={startQuiz} />
          ) : activeCppLesson === "stl" ? (
            <STLBasicsLesson onQuiz={startQuiz} />
          ) : extraLessons[activeCppLesson] ? (
            <>
              <p className="lesson-number">LESSON {String(["variables","operators","conditions","loops","functions","arrays","strings","pointers","stl"].indexOf(activeCppLesson) + 3).padStart(2,"0")} · C / C++ FUNDAMENTALS</p>
              <h1>{extraLessons[activeCppLesson].title}</h1>
              <p className="lesson-intro">Learn the idea first, connect it to everyday life, and then understand the code one line at a time.</p>
              <section className="lesson-card intro-section cq-new-topic">
                <span className="subject-label">01 · FORMAL DEFINITION</span>
                <h2>What is {extraLessons[activeCppLesson].title}?</h2>
                <p>{extraLessons[activeCppLesson].definition}</p>
              </section>
              <section className="lesson-card intro-section cq-new-topic">
                <span className="subject-label">02 · LET'S UNDERSTAND</span>
                <h2>Let's Understand This with a Simple Example</h2>
                <p>{extraLessons[activeCppLesson].analogy}</p>
                <div className="cq-learning-flow"><span>Real-life idea</span><span>→</span><span>C++ concept</span><span>→</span><span>Program result</span></div>
              </section>
              <section className="lesson-card intro-section cq-new-topic">
                <span className="subject-label">03 · CODE WALKTHROUGH</span>
                <h2>See It in C++</h2>
                <p>Read the code first, then follow the explanation underneath.</p>
                <pre className="cq-topic-code"><code>{extraLessons[activeCppLesson].code}</code></pre>
                <h3>How it works, step by step</h3>
                <p>{extraLessons[activeCppLesson].walkthrough}</p>
                <p className="cq-topic-note">These snippets show the important statements. When trying them locally, put statements inside <code>main()</code> and include the appropriate headers.</p>
              </section>
              <section className="lesson-card intro-section cq-new-topic">
                <span className="subject-label">04 · ONE SMALL STEP</span>
                <h2>Start with a Tiny Example</h2>
                <pre className="cq-topic-code"><code>{extraLessons[activeCppLesson].mini}</code></pre>
                <p>Don't memorize this. Say what each symbol does in your own words.</p>
              </section>
              <section className="lesson-card intro-section cq-new-topic">
                <span className="subject-label">05 · PRACTICE YOUR THINKING</span>
                <h2>Predict the Output</h2>
                <pre className="cq-topic-code"><code>{extraLessons[activeCppLesson].practice}</code></pre>
                <p>{extraLessons[activeCppLesson].challenge}</p>
                <details className="cq-topic-reveal"><summary>Show explanation</summary><p>{({variables:"age is 18, so cout prints 18.",datatypes:"3 + 2.5 produces 5.5 because a floating-point value participates.",operators:"8 > 5 is true; cout prints 1 by default for true.",conditions:"75 is below 90 but at least 60, so B prints.",loops:"The loop repeats four times, printing Hi four times.",functions:"doubleIt(7) returns 14.",arrays:"nums[1] is the second value, 4.",strings:"word[1] is the second character, a.",pointers:"p points to x, so *p prints 9.",stl:"push_back adds a third element; size() prints 3."})[activeCppLesson]}</p></details>
              </section>
              <ExecutionVisualizer topic={activeCppLesson} />
              <DebuggingPractice topic={activeCppLesson} />
              <section className="lesson-card intro-section cq-new-topic">
                <span className="subject-label">06 · BEGINNER MISTAKES</span>
                <h2>What to Watch Out For</h2>
                <p>{extraLessons[activeCppLesson].mistake}</p>
              </section>
              <section className="lesson-card intro-section intro-quiz-section cq-new-topic">
                <span className="subject-label">07 · KNOWLEDGE CHECK</span>
                <h2>Ready to Check Your Understanding?</h2>
                <p>You've reached the end of {extraLessons[activeCppLesson].title}. Try {extraLessons[activeCppLesson].quiz.length} questions covering definitions, syntax, and code tracing. You can skip questions and review explanations after submitting.</p>
                <button className="primary-button" onClick={startQuiz}>Start Quiz →</button>
              </section>
            </>
          ) : activeCppLesson === "io" ? (
            <>
              <p className="lesson-number">LESSON 02 · C / C++ FUNDAMENTALS</p>
              <h1>Input and Output</h1>
              <p className="lesson-intro">Learn how a program receives information, processes it, and shows the result — in C++ and C.</p>

              <section className="lesson-card intro-section">
                <span className="subject-label">01 · FORMAL DEFINITIONS</span>
                <h2>What Are Input and Output?</h2>
                <h3>Input</h3>
                <p><strong>Input</strong> is the process of providing data or instructions to a computer program for processing.</p>
                <h3>Output</h3>
                <p><strong>Output</strong> is the process of presenting information or results produced by a computer program.</p>
                <p>Input and Output are commonly called <strong>I/O</strong>.</p>
              </section>

              <section className="lesson-card intro-section">
                <span className="subject-label">02 · EASY EXPLANATION</span>
                <h2>Let's Understand This with a Simple Example</h2>
                <p>Imagine using a calculator. You enter <strong>5</strong> and <strong>3</strong>. The calculator adds them and shows <strong>8</strong>.</p>
                <div className="cq-io-flow" aria-label="Input 5 and 3, processing 5 plus 3, output 8">
                  <div className="cq-io-flow-box"><small>INPUT</small><strong>5 and 3</strong></div><span aria-hidden="true">→</span>
                  <div className="cq-io-flow-box"><small>PROCESSING</small><strong>5 + 3</strong></div><span aria-hidden="true">→</span>
                  <div className="cq-io-flow-box"><small>OUTPUT</small><strong>8</strong></div>
                </div>
                <p><strong>Input</strong> means what you give the calculator. <strong>Processing</strong> is what it does with those numbers. <strong>Output</strong> is the answer you see.</p>
                <p>The same three steps happen in many computer programs, from a calculator to a marks calculator.</p>
              </section>

              <section className="lesson-card intro-section">
                <span className="subject-label">03 · C++ OUTPUT</span>
                <h2>Displaying Output with <code>cout</code></h2>
                <h3>Definition</h3>
                <p><code>cout</code> is used to display information on the console in C++.</p>
                <h3>Let's Understand</h3>
                <p>Think of <code>cout</code> as the program's way of speaking to the screen. The <code>&lt;&lt;</code> operator sends what follows it to the console.</p>
                <div className="intro-code"><pre><code>{`#include <iostream>
using namespace std;

int main() {
    cout << "Hello World";
    return 0;
}`}</code></pre></div>
                <p><strong>Output:</strong></p><div className="intro-output">Hello World</div>
                <h3>Step by Step</h3>
                <ol className="cq-io-steps">
                  <li><code>#include &lt;iostream&gt;</code> makes the input/output tools available.</li>
                  <li><code>using namespace std;</code> lets us write <code>cout</code> instead of <code>std::cout</code>.</li>
                  <li><code>int main()</code> is where the program starts.</li>
                  <li><code>cout &lt;&lt; "Hello World";</code> prints the text inside quotation marks.</li>
                  <li><code>return 0;</code> finishes the program successfully.</li>
                </ol>
                <h3>Printing More Than One Value</h3>
                <div className="intro-code"><pre><code>{`cout << "Age: " << 18;
cout << "First line\nSecond line";
cout << "Another line" << endl;`}</code></pre></div>
                <p>Multiple <code>&lt;&lt;</code> operators let you display text and numbers together. <code>\n</code> moves to the next line inside a string, and <code>endl</code> also starts a new line (and flushes the output stream).</p>
              </section>

              <section className="lesson-card intro-section">
                <span className="subject-label">04 · C++ INPUT</span>
                <h2>Reading Input with <code>cin</code></h2>
                <h3>Definition</h3>
                <p><code>cin</code> is used to read data entered by the user in C++.</p>
                <h3>Let's Understand</h3>
                <p>When a program asks for your age, you type a number. <code>cin</code> receives that number and stores it so the program can use it.</p>
                <div className="intro-code"><pre><code>{`#include <iostream>
using namespace std;

int main() {
    int age;

    cout << "Enter your age: ";
    cin >> age;

    cout << "Your age is " << age;

    return 0;
}`}</code></pre></div>
                <h3>Step by Step</h3>
                <ol className="cq-io-steps">
                  <li><code>int age;</code> creates a variable named <code>age</code> to hold a whole number.</li>
                  <li><code>cout</code> asks the user to enter their age.</li>
                  <li><code>cin &gt;&gt; age;</code> reads the number typed by the user.</li>
                  <li>The entered number is stored in <code>age</code>.</li>
                  <li><code>cout</code> displays that stored number.</li>
                </ol>
                <p><strong>Remember:</strong> <code>&gt;&gt;</code> is the input operator used with <code>cin</code>. For example, if the user enters 18, the program displays <code>Your age is 18</code>.</p>
              </section>

              <section className="lesson-card intro-section">
                <span className="subject-label">05 · C INPUT AND OUTPUT</span>
                <h2>How Does C Do the Same Thing?</h2>
                <h3>Definition</h3>
                <p>C commonly uses <code>printf()</code> to display output and <code>scanf()</code> to read input.</p>
                <h3>Let's Understand</h3>
                <p>Both languages can ask for an age and display it. They simply use different instructions.</p>
                <div className="intro-code"><pre><code>{`#include <stdio.h>

int main() {
    int age;

    printf("Enter your age: ");
    scanf("%d", &age);

    printf("Your age is %d", age);

    return 0;
}`}</code></pre></div>
                <p><code>%d</code> tells C that we're working with an integer (a whole number). <code>&amp;age</code> tells <code>scanf()</code> where to store the number. We'll learn more about that symbol later.</p>
                <div className="cq-io-table-wrap"><table className="cq-io-table"><thead><tr><th>Task</th><th>C++</th><th>C</th></tr></thead><tbody>
                  <tr><td>Display text</td><td><code>cout &lt;&lt; "Hi";</code></td><td><code>printf("Hi");</code></td></tr>
                  <tr><td>Read an integer</td><td><code>cin &gt;&gt; age;</code></td><td><code>scanf("%d", &amp;age);</code></td></tr>
                  <tr><td>Header</td><td><code>&lt;iostream&gt;</code></td><td><code>&lt;stdio.h&gt;</code></td></tr>
                </tbody></table></div>
              </section>

              <section className="lesson-card intro-section">
                <span className="subject-label">06 · TRY IT YOURSELF</span>
                <h2>Interactive Input and Output</h2>
                <h3>Let's Understand</h3>
                <p>Enter two numbers, then click <strong>Run Program</strong>. See how changing the input changes the output.</p>
                <div className="cq-io-input-grid">
                  <label>Enter first number<input type="number" value={firstNumber} onChange={(event) => { setFirstNumber(event.target.value); setDemoResult(null); }} placeholder="e.g. 10" /></label>
                  <label>Enter second number<input type="number" value={secondNumber} onChange={(event) => { setSecondNumber(event.target.value); setDemoResult(null); }} placeholder="e.g. 20" /></label>
                </div>
                <button className="primary-button cq-io-run" onClick={() => {
                  if (firstNumber.trim() === "" || secondNumber.trim() === "" || !Number.isFinite(Number(firstNumber)) || !Number.isFinite(Number(secondNumber))) {
                    setDemoResult("Please enter two valid numbers.");
                  } else {
                    setDemoResult(String(Number(firstNumber) + Number(secondNumber)));
                  }
                }}>Run Program →</button>
                <h3>Corresponding C++ Code</h3>
                <div className="intro-code"><pre><code>{`#include <iostream>
using namespace std;

int main() {
    double a, b;
    cin >> a >> b;
    cout << a + b;
    return 0;
}`}</code></pre></div>
                <p>For example, when you enter <code>{firstNumber || "…"}</code> and <code>{secondNumber || "…"}</code>, the program reads them using <code>cin</code>, adds them, and prints the sum using <code>cout</code>.</p>
                <div className="cq-io-console" aria-live="polite"><span>CONSOLE OUTPUT</span><pre>{demoResult === null ? "Click Run Program to see the result." : demoResult}</pre></div>
                <p className="cq-io-note">This is a JavaScript-powered demonstration of the same calculation, not an actual C++ compiler.</p>
              </section>

              <section className="lesson-card intro-section">
                <span className="subject-label">07 · COMMON BEGINNER MISTAKES</span>
                <h2>Small Mistakes to Avoid</h2>
                <p>These mistakes are common when you start. Compare the wrong code with the corrected code.</p>
                <div className="cq-io-mistakes">
                  <div><h3>1. Wrong operator with <code>cin</code></h3><code className="cq-io-wrong">cin &lt;&lt; age;</code><code className="cq-io-right">cin &gt;&gt; age;</code><p><code>cin</code> reads using <code>&gt;&gt;</code>, not <code>&lt;&lt;</code>.</p></div>
                  <div><h3>2. Wrong operator with <code>cout</code></h3><code className="cq-io-wrong">cout &gt;&gt; age;</code><code className="cq-io-right">cout &lt;&lt; age;</code><p><code>cout</code> displays using <code>&lt;&lt;</code>.</p></div>
                  <div><h3>3. Missing quotation marks</h3><code className="cq-io-wrong">cout &lt;&lt; Hello;</code><code className="cq-io-right">{'cout << "Hello";'}</code><p>Text must be enclosed in quotation marks; otherwise C++ treats it as a name.</p></div>
                  <div><h3>4. Missing semicolon</h3><code className="cq-io-wrong">{'cout << "Hi"'}</code><code className="cq-io-right">{'cout << "Hi";'}</code><p>A statement like this needs a semicolon at the end.</p></div>
                  <div><h3>5. Mixing up C functions</h3><code className="cq-io-wrong">{'printf("%d", &age); // does not read input'}</code><code className="cq-io-right">{'scanf("%d", &age);'}</code><p><code>printf()</code> displays information. <code>scanf()</code> reads it.</p></div>
                </div>
              </section>

              <section className="lesson-card intro-section intro-quiz-section">
                <span className="subject-label">08 · KNOWLEDGE CHECK</span>
                <h2>Ready to Test Your Understanding?</h2>
                <p>You've learned the basics of console input and output in C and C++. Answer five questions to check what you understand.</p>
                <button className="primary-button" onClick={startQuiz}>Start Quiz →</button>
              </section>
            </>
          ) : (
            <>
          <p className="lesson-number">LESSON 01 · C / C++ FUNDAMENTALS</p>
          <h1>Introduction to Programming</h1>
          <p className="lesson-intro">Understand the basics of programming, meet C and C++, and see how your first program works.</p>

      {/* SECTION 1: DEFINITION FIRST */}
      <section className="lesson-card intro-section">
        <span className="subject-label">01 · THE BASICS</span>
        <h2>What is Programming?</h2>
        <h3>Definition</h3>
        <p><strong>Programming</strong> is the process of writing instructions that tell a computer how to perform a task.</p>
        <h3>Let's Understand</h3>
        <p>Imagine your teacher gives you the marks of 1,000 students and asks you to calculate their total. Doing it manually takes time. Instead, you can write instructions for a computer to do the calculation.</p>
        <div className="intro-flow">
          <span>You write instructions</span><span>→</span>
          <span>Computer follows them</span><span>→</span>
          <span>You get the result</span>
        </div>
        <p><strong>Remember:</strong> The computer follows the instructions you give it. Those instructions form a program.</p>
      </section>

      {/* SECTION 2 */}
      <section className="lesson-card intro-section">
        <span className="subject-label">02 · LANGUAGES</span>
        <h2>Meet C and C++</h2>
        <h3>Definition</h3>
        <p>C and C++ are programming languages used to write instructions for computers.</p>
        <h3>Let's Understand</h3>

        <div className="intro-comparison">
          <div>
            <h3>C</h3>
            <p>
              C is a programming language widely used for
              system-level and procedural programming.
            </p>
          </div>

          <div>
            <h3>C++</h3>
            <p>
              C++ builds on C and supports additional
              features such as classes, objects and the STL.
            </p>
          </div>
        </div>

        <p>
          Both help you learn programming fundamentals.
          C++ is especially useful for DSA practice because
          its Standard Template Library provides ready-made
          containers and algorithms.
        </p>

        <p>
          Don't worry about classes or STL right now.
          You'll learn them in later lessons.
        </p>
      </section>

      {/* SECTION 3 */}
      <section className="lesson-card intro-section">
        <span className="subject-label">03 · EXECUTION</span>
        <h2>How Code Becomes Output</h2>
        <h3>Definition</h3>
        <p><strong>Compilation</strong> is the process of translating source code into a form that can be used to build a program the computer can run.</p>
        <h3>Let's Understand</h3>

        <p>
          When you write C++ code, the computer cannot
          directly execute that source code.
          A compiler translates it into a program
          the computer can execute.
        </p>

        <div className="intro-flow">
          <span>Source Code</span>
          <span>→</span>
          <span>Compiler</span>
          <span>→</span>
          <span>Executable</span>
          <span>→</span>
          <span>Output</span>
        </div>

        <p>
          That's the basic idea. You don't need to learn
          the internal working of a compiler yet.
        </p>
      </section>

      {/* SECTION 4 */}
      <section className="lesson-card intro-section">
        <span className="subject-label">04 · FIRST PROGRAM</span>
        <h2>Your First C++ Program</h2>
        <h3>Definition</h3>
        <p>A program is a collection of instructions. Our first C++ program will display a message using <code>cout</code>.</p>
        <h3>Let's Understand</h3>

        <p>
          Let's write a program that displays a message
          on the screen.
        </p>

        <div className="intro-code">
          <div className="intro-code-header">hello.cpp</div>

          <pre>
            <code>{`#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!";
    return 0;
}`}</code>
          </pre>
        </div>

        <h3>What does each part do?</h3>

        <div className="intro-explanations">
          <p>
            <code>#include &lt;iostream&gt;</code> — gives
            us access to input and output features.
          </p>

          <p>
            <code>using namespace std;</code> — lets us write
            <code> cout</code> instead of <code>std::cout</code>.
          </p>

          <p>
            <code>int main()</code> — the starting point
            of this program.
          </p>

          <p>
            <code>cout</code> — displays text as output.
          </p>

          <p>
            <code>return 0;</code> — indicates that
            the program finished successfully.
          </p>
        </div>

        <h3>Output</h3>

        <div className="intro-output">
          Hello, World!
        </div>

        <p>
          You don't need to memorize every line yet.
          For now, understand that this program tells
          the computer to display a message.
        </p>
      </section>

      {/* SECTION 5 */}
      {/* SECTION 5 */}
<section className="lesson-card intro-section">
  <span className="subject-label">05 · PRACTICE</span>

  <h2>Find the Syntax Mistakes</h2>
  <h3>Definition</h3>
  <p><strong>Syntax</strong> means the rules for writing valid code in a programming language.</p>
  <h3>Let's Understand</h3>

  <p>
    Beginners often make small syntax mistakes.
    Let's look at some common errors in C++.
  </p>

  <h3>1. Missing Semicolon</h3>

  <div className="intro-code">
    <pre><code>{`cout << "Hello, World!"`}</code></pre>
  </div>

  <p>
    In C++, statements like this need a semicolon
    at the end.
  </p>

  <div className="intro-output">
    {`cout << "Hello, World!";`}
  </div>

  <h3>2. Missing Double Quotes</h3>

  <div className="intro-code">
    <pre><code>{`cout << Hello World;`}</code></pre>
  </div>

  <p>
    Text should be enclosed in double quotes.
  </p>

  <div className="intro-output">
    {`cout << "Hello World";`}
  </div>

  <h3>3. Incorrect Capitalization</h3>

  <div className="intro-code">
    <pre><code>{`Cout << "Hello";`}</code></pre>
  </div>

  <p>
    C++ is case-sensitive. <code>Cout</code> and
    <code> cout</code> are not the same.
  </p>

  <div className="intro-output">
    {`cout << "Hello";`}
  </div>

  <p>
    <strong>Remember:</strong> Most beginner syntax errors
    come from missing symbols, incorrect spelling,
    or capitalization.
  </p>
</section>

      {/* QUIZ SECTION */}
      <section className="lesson-card intro-section intro-quiz-section">
        <span className="subject-label">
          06 · KNOWLEDGE CHECK
        </span>

        <h2>Ready to Test Your Understanding?</h2>

        <p>
          You've completed the Introduction!
          Next, you'll answer five simple questions
          about what you've learned.
        </p>

        <button
          className="primary-button"
          onClick={startQuiz}
        >
          Start Quiz →
        </button>

      </section>
            </>
          )}
        </main>

      </div>

    </div>

  ) : showDSA ? (
    <DSADashboard onBack={() => setShowDSA(false)} />
  ) : showProgramming ? (

        <div className="programming-screen">

  <p className="learning-eyebrow">
    PROGRAMMING FUNDAMENTALS
  </p>

  <h1>
    Choose your language
  </h1>

  <p className="programming-description">
    Start with the language you're comfortable with
    and build a strong programming foundation.
  </p>


  <div className="language-grid">

    {/* C / C++ */}

    <div className="language-card">

      <div className="language-icon">
  <ProgrammingLanguageLogo language="cpp"/>
</div>

      <span className="subject-label">
        POPULAR
      </span>

      <h2>
        C / C++
      </h2>

      <p>
        Learn programming fundamentals using
        C and C++ with a focus on problem solving.
      </p>

      <button
        className="subject-button"
        onClick={() => {
          setShowProgramming(false);
          setShowCPlusPlus(true);
        }}
      >
        Start →
      </button>

    </div>


    {/* Java */}

    <div className="language-card">

      <div className="language-icon java-icon">
  <ProgrammingLanguageLogo language="java"/>
</div>

      <span className="subject-label">
        PROGRAMMING
      </span>

      <h2>
        Java
      </h2>

      <p>
        Learn the fundamentals of programming
        and build a strong Java foundation.
      </p>

      <button
  className="subject-button"
  onClick={() => {
    setShowProgramming(false);
    setShowJava(true);
  }}
>
  Start Learning →
</button>

    </div>


    {/* Python */}

    <div className="language-card">

     <div className="language-icon">
  <ProgrammingLanguageLogo language="python"/>
</div>

      <span className="subject-label">
        PROGRAMMING
      </span>

      <h2>
        Python
      </h2>

      <p>
        Learn programming fundamentals with
        Python through simple practical examples.
      </p>

      <button className="subject-button disabled" disabled>
        Coming Soon
      </button>

    </div>

  </div>


  <button
    className="back-button"
    onClick={() => setShowProgramming(false)}
  >
    ← Back to Subjects
  </button>

</div>

      ) : showLearning ? (

        /* ========================================
           START LEARNING SCREEN
        ======================================== */

        <div className="learning-screen">

          {/* Learning Navbar */}

          <header className="learning-navbar">

            <div className="logo">
              <span>&lt;/&gt;</span>
              CODEQUEST
            </div>

            <button
              className="back-button"
              onClick={() => setShowLearning(false)}
            >
              ← Back to Home
            </button>

          </header>


          {/* Learning Content */}

          <main className="learning-content">

            <div className="learning-intro">

              <p className="learning-eyebrow">
                YOUR LEARNING JOURNEY
              </p>

              <h1>
                What will you
                <span> learn today?</span>
              </h1>

              <p>
                Follow a structured path from programming fundamentals
                to advanced problem solving and core computer science.
              </p>

            </div>


            {/* ========================================
                SUBJECT GRID
            ======================================== */}

            <div className="subject-grid">


              {/* ========================================
                  PROGRAMMING FUNDAMENTALS
              ======================================== */}

              <div className="subject-card featured">

                <div className="subject-icon">
                  &lt;/&gt;
                </div>

                <div className="subject-content">

                  <span className="subject-label">
                    START HERE
                  </span>

                  <h2>
                    Programming Fundamentals
                  </h2>

                  <p>
                    Build a strong foundation with C++ fundamentals,
                    syntax, problem solving, and essential programming concepts.
                  </p>

                  <div className="subject-meta">
                    <span>12 Topics</span>
                    <span>•</span>
                    <span>Beginner</span>
                  </div>

                  <button
                    className="subject-button"
                    onClick={() => setShowProgramming(true)}
                  >
                    Start Learning →
                  </button>

                </div>

              </div>


              {/* ========================================
                  DATA STRUCTURES & ALGORITHMS
              ======================================== */}

              <div className="subject-card">

                <div className="subject-icon">
                  ◆
                </div>

                <div className="subject-content">

                  <span className="subject-label">
                    CORE SKILL
                  </span>

                  <h2>
                    Data Structures & Algorithms
                  </h2>

                  <p>
                    Learn to analyze problems, recognize patterns,
                    and build efficient solutions.
                  </p>

                  <div className="subject-meta">
                    <span>
                      Coming after Programming
                    </span>
                  </div>

                  <button className="subject-button" onClick={() => setShowDSA(true)}>Explore DSA →</button>

                </div>

              </div>


              {/* ========================================
                  OOP
              ======================================== */}

              <div className="subject-card small-card">

                <div className="subject-icon">
                  ◇
                </div>

                <div className="subject-content">

                  <span className="subject-label">
                    CORE CSE
                  </span>

                  <h2>
                    OOP
                  </h2>

                  <p>
                    Master classes, objects, inheritance,
                    polymorphism, and encapsulation.
                  </p>

                  <div className="subject-meta">
                    <span>
                      Coming Soon
                    </span>
                  </div>

                  <button
                    className="subject-button disabled"
                  >
                    Coming Soon
                  </button>

                </div>

              </div>


              {/* ========================================
                  DBMS
              ======================================== */}

              <div className="subject-card small-card">

                <div className="subject-icon">
                  ▣
                </div>

                <div className="subject-content">

                  <span className="subject-label">
                    CORE CSE
                  </span>

                  <h2>
                    DBMS
                  </h2>

                  <p>
                    Learn SQL, databases, relationships,
                    normalization, and database design.
                  </p>

                  <div className="subject-meta">
                    <span>
                      Coming Soon
                    </span>
                  </div>

                  <button
                    className="subject-button disabled"
                  >
                    Coming Soon
                  </button>

                </div>

              </div>


              {/* ========================================
                  OPERATING SYSTEMS
              ======================================== */}

              <div className="subject-card small-card">

                <div className="subject-icon">
                  ◈
                </div>

                <div className="subject-content">

                  <span className="subject-label">
                    CORE CSE
                  </span>

                  <h2>
                    Operating Systems
                  </h2>

                  <p>
                    Understand processes, threads, memory,
                    scheduling, and file systems.
                  </p>

                  <div className="subject-meta">
                    <span>
                      Coming Soon
                    </span>
                  </div>

                  <button
                    className="subject-button disabled"
                  >
                    Coming Soon
                  </button>

                </div>

              </div>


              {/* ========================================
                  COMPUTER NETWORKS
              ======================================== */}

              <div className="subject-card small-card">

                <div className="subject-icon">
                  ◉
                </div>

                <div className="subject-content">

                  <span className="subject-label">
                    CORE CSE
                  </span>

                  <h2>
                    Computer Networks
                  </h2>

                  <p>
                    Learn networking fundamentals, TCP/IP,
                    protocols, routing, and security.
                  </p>

                  <div className="subject-meta">
                    <span>
                      Coming Soon
                    </span>
                  </div>

                  <button
                    className="subject-button disabled"
                  >
                    Coming Soon
                  </button>

                </div>

              </div>

            </div>

          </main>

        </div>

      ) : (

        /* ========================================
           LANDING PAGE
        ======================================== */

        <>

          {/* ========================================
              HEADER
          ======================================== */}

          <header className="navbar">

            <div className="logo">
              <span>&lt;/&gt;</span>
              CODEQUEST
            </div>

            <nav>

              <a href="#home">
                Home
              </a>

              <a href="#subjects">
                Subjects
              </a>

              <a href="#about">
                About
              </a>

            </nav>

            <button
              className="nav-button"
              onClick={() => setShowLearning(true)}
            >
              Start Learning
            </button>

          </header>


          {/* ========================================
              LANDING PAGE
          ======================================== */}

          <main>

            <section
              className="hero"
              id="home"
            >

              {/* ========================================
                  LEFT SIDE
              ======================================== */}

              <div className="hero-content">

                <p className="eyebrow">
                  LEARN · PRACTICE · MASTER
                </p>


                <h1>

                  Build your skills.

                  <br />

                  <span>
                    One concept at a time.
                  </span>

                </h1>


                <p className="hero-description">

                  Master programming, strengthen your problem-solving skills,
                  and prepare for technical interviews through structured
                  learning and interactive quizzes.

                </p>


                {/* Hero Buttons */}

                <div className="hero-buttons">

                  <button
                    className="primary-button"
                    onClick={() => setShowLearning(true)}
                  >
                    Start Learning
                    <span>→</span>
                  </button>


                  <button className="secondary-button">
                    Explore Subjects
                  </button>

                </div>


                {/* Journey Message */}

                <p className="journey">

                  <span>
                    ●
                  </span>

                  Your journey starts with the fundamentals.

                </p>

              </div>


              {/* ========================================
                  RIGHT SIDE
              ======================================== */}

              <div className="hero-visual">


                {/* Main Journey Visual */}

                <div className="journey-visual">


                  {/* Visual Header */}

                  <div className="journey-header">

                    <div>

                      <p>
                        YOUR CSE JOURNEY
                      </p>

                      <span>
                        Build knowledge that compounds.
                      </span>

                    </div>


                    <div className="journey-status">

                      <span></span>

                      START

                    </div>

                  </div>


                  {/* Learning Path */}

                  <div className="journey-map">


                    {/* Connecting Line */}

                    <div className="journey-line"></div>


                    {/* Programming */}

                    <div className="journey-node active">

                      <div className="node-icon">

                        &lt;/&gt;

                      </div>


                      <div className="node-info">

                        <small>
                          01
                        </small>

                        <strong>
                          Programming
                        </strong>

                        <span>
                          C++ Fundamentals
                        </span>

                      </div>


                      <div className="node-status">
                        START HERE
                      </div>

                    </div>


                    {/* Data Structures */}

                    <div className="journey-node">

                      <div className="node-icon">
                        ◆
                      </div>


                      <div className="node-info">

                        <small>
                          02
                        </small>

                        <strong>
                          Data Structures
                        </strong>

                        <span>
                          Think. Solve. Optimize.
                        </span>

                      </div>

                    </div>


                    {/* Algorithms */}

                    <div className="journey-node">

                      <div className="node-icon">
                        ◇
                      </div>


                      <div className="node-info">

                        <small>
                          03
                        </small>

                        <strong>
                          Algorithms
                        </strong>

                        <span>
                          Patterns & Problem Solving
                        </span>

                      </div>

                    </div>


                    {/* Core CSE */}

                    <div className="journey-node">

                      <div className="node-icon">
                        ◈
                      </div>


                      <div className="node-info">

                        <small>
                          04
                        </small>

                        <strong>
                          Core CSE
                        </strong>

                        <span>
                          DBMS · OS · Networks
                        </span>

                      </div>

                    </div>

                  </div>


                  {/* Journey Footer */}

                  <div className="journey-footer">

                    <span>
                      LEARN
                    </span>

                    <span>
                      →
                    </span>

                    <span>
                      PRACTICE
                    </span>

                    <span>
                      →
                    </span>

                    <span>
                      MASTER
                    </span>

                  </div>

                </div>


                {/* ========================================
                    TOP FLOATING CARD
                ======================================== */}

                <div className="floating-card top-card">

                  <span>
                    ✓
                  </span>

                  <div>

                    <strong>
                      Learn by doing
                    </strong>

                    <small>
                      One step at a time
                    </small>

                  </div>

                </div>


                {/* ========================================
                    BOTTOM FLOATING CARD
                ======================================== */}

                <div className="floating-card bottom-card">

                  <span>
                    ↗
                  </span>

                  <div>

                    <strong>
                      Keep progressing
                    </strong>

                    <small>
                      Build your skills
                    </small>

                  </div>

                </div>


              </div>

            </section>


            {/* ========================================
                FUTURE LANDING PAGE SECTIONS
            ======================================== */}

            {/* Subjects section will be added later */}

            {/* About section will be added later */}

          </main>

        </>

      )}

    </div>
  );
}

export default App;