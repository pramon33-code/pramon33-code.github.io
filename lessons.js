/* PyLearn Interactive Lessons Content Database */

const lessonsData = {
    m1: {
        title: "บทที่ 1: พื้นฐานและโครงสร้างควบคุม",
        lessons: {
            intro: {
                title: "ตัวแปร & ชนิดข้อมูล (Variables & Data Types)",
                content: `
                    <div class="lesson-body">
                        <h1>ตัวแปร & ชนิดข้อมูล (Variables & Data Types)</h1>
                        <p>ยินดีต้อนรับนิสิต/นักศึกษาใหม่ทุกคนเข้าสู่โลกแห่งการเขียนโปรแกรม! เครื่องมือชิ้นแรกที่สำคัญที่สุดในการเขียนโค้ดคือ <strong>"ตัวแปร" (Variable)</strong> เปรียบเสมือนกล่องเก็บข้อมูลที่เราตั้งชื่อกำกับไว้ เพื่อเรียกใช้งานในภายหลัง</p>
                        
                        <h2>1. การประกาศตัวแปร (Variables Declaration)</h2>
                        <p>ในภาษา Python เราสามารถประกาศตัวแปรได้ง่ายมาก โดยไม่ต้องพิมพ์ชนิดข้อมูลระบุล่วงหน้า (Dynamic Typing) เพียงเขียนชื่อตัวแปร ตามด้วยเครื่องหมายเท่ากับ (<code>=</code>) และค่าที่ต้องการเก็บ เช่น:</p>
                        
                        <div class="code-block-container">
                            <div class="code-block-header">
                                <span class="code-lang-label">python</span>
                                <button class="btn-open-playground" onclick="loadCodeInPlayground('age = 18\\nname = \\'Somsak\\'\\ngpa = 3.85\\nprint(name, age, gpa)')">
                                    <i class="fa-solid fa-play"></i> รันใน Playground
                                </button>
                            </div>
                            <div class="code-block-body">
                                <pre><code><span class="comment"># ประกาศตัวแปรและกำหนดค่า</span>
age = 18
name = <span class="string">'Somsak'</span>
gpa = 3.85

<span class="builtin">print</span>(name, age, gpa)</code></pre>
                            </div>
                        </div>

                        <div class="info-box warning">
                            <div class="info-box-title"><i class="fa-solid fa-triangle-exclamation"></i> กฎการตั้งชื่อตัวแปร (Variable Naming Rules)</div>
                            <div class="info-box-content">
                                <ul>
                                    <li>ต้องขึ้นต้นด้วยตัวอักษรภาษาอังกฤษ (A-Z, a-z) หรือเครื่องหมาย Under score (_) เท่านั้น ห้ามขึ้นต้นด้วยตัวเลข</li>
                                    <li>ห้ามมีช่องว่างหรือสัญลักษณ์พิเศษ เช่น @, $, %, -, +</li>
                                    <li>ภาษา Python เป็นแบบ Case-Sensitive (ตัวพิมพ์ใหญ่-เล็กต่างกัน) เช่น <code>name</code> และ <code>Name</code> คือตัวแปรคนละตัวกัน</li>
                                    <li>ห้ามซ้ำกับคำสงวนใน Python (Keywords) เช่น <code>if</code>, <code>else</code>, <code>for</code>, <code>def</code></li>
                                </ul>
                            </div>
                        </div>

                        <h2>2. ชนิดข้อมูลพื้นฐาน (Basic Data Types)</h2>
                        <p>ชนิดข้อมูลใน Python ที่นักศึกษาชั้นปีที่ 1 จำเป็นต้องรู้อย่างถ่องแท้ มีดังนี้:</p>
                        <ul>
                            <li><strong>Integer (<code>int</code>):</strong> จำนวนเต็ม เช่น <code>10</code>, <code>-5</code>, <code>0</code></li>
                            <li><strong>Float (<code>float</code>):</strong> จำนวนจริงหรือทศนิยม เช่น <code>3.14</code>, <code>-0.5</code></li>
                            <li><strong>String (<code>str</code>):</strong> ข้อความหรืออักขระ ต้องคร่อมด้วยเครื่องหมาย Single Quote (<code>'</code>) หรือ Double Quote (<code>"</code>) เช่น <code>"Hello"</code>, <code>'Python'</code></li>
                            <li><strong>Boolean (<code>bool</code>):</strong> ค่าความจริง มีเพียงสองค่าคือ <code>True</code> และ <code>False</code> (สังเกตตัวพิมพ์ใหญ่หน้านะครับ!)</li>
                        </ul>

                        <div class="code-block-container">
                            <div class="code-block-header">
                                <span class="code-lang-label">python</span>
                                <button class="btn-open-playground" onclick="loadCodeInPlayground('x = 42\\ny = 3.14\\nz = \\'เรียนเขียนโปรแกรม\\'\\nis_active = True\\n\\nprint(type(x))\\nprint(type(y))\\nprint(type(z))\\nprint(type(is_active))')">
                                    <i class="fa-solid fa-play"></i> รันใน Playground
                                </button>
                            </div>
                            <div class="code-block-body">
                                <pre><code>x = 42
y = 3.14
z = <span class="string">'เรียนเขียนโปรแกรม'</span>
is_active = <span class="keyword">True</span>

<span class="comment"># ตรวจสอบชนิดข้อมูลด้วยฟังก์ชัน type()</span>
<span class="builtin">print</span>(<span class="builtin">type</span>(x))          <span class="comment"># Output: &lt;class 'int'&gt;</span>
<span class="builtin">print</span>(<span class="builtin">type</span>(y))          <span class="comment"># Output: &lt;class 'float'&gt;</span>
<span class="builtin">print</span>(<span class="builtin">type</span>(z))          <span class="comment"># Output: &lt;class 'str'&gt;</span>
<span class="builtin">print</span>(<span class="builtin">type</span>(is_active))  <span class="comment"># Output: &lt;class 'bool'&gt;</span></code></pre>
                            </div>
                        </div>

                        <div class="info-box tip">
                            <div class="info-box-title"><i class="fa-solid fa-lightbulb"></i> การแปลงชนิดข้อมูล (Type Casting)</div>
                            <div class="info-box-content">
                                บางครั้งข้อมูลที่เราได้มาต้องการแปลงประเภท เช่น รับข้อมูลจากผู้ใช้งานจะเป็นข้อความ (String) เสมอ แต่เราอยากแปลงเป็นตัวเลขเพื่อคำนวณ เราสามารถแปลงได้โดยใช้ฟังก์ชันดังนี้:
                                <ul>
                                    <li><code>int("50")</code> จะได้จำนวนเต็ม <code>50</code></li>
                                    <li><code>float("3.5")</code> จะได้ทศนิยม <code>3.5</code></li>
                                    <li><code>str(100)</code> จะได้ข้อความ <code>"100"</code></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                `
            },
            operators: {
                title: "ตัวดำเนินการ (Operators)",
                content: `
                    <div class="lesson-body">
                        <h1>ตัวดำเนินการ (Operators)</h1>
                        <p>ตัวดำเนินการเปรียบเสมือนเครื่องหมายคำนวณที่เราเห็นคุ้นตาในวิชาคณิตศาสตร์ โดยแบ่งออกเป็นสองกลุ่มหลักๆ ที่เราใช้งานบ่อย ได้แก่ ตัวดำเนินการคณิตศาสตร์ และ ตัวดำเนินการตรรกศาสตร์</p>
                        
                        <h2>1. ตัวดำเนินการทางคณิตศาสตร์ (Arithmetic Operators)</h2>
                        <p>ทำหน้าที่คำนวณหาค่าทางคณิตศาสตร์จากตัวเลข:</p>
                        
                        <table class="variables-table" style="background: rgba(255,255,255,0.02); border: 1px solid var(--border-color); border-radius: 8px; margin-bottom: 24px;">
                            <thead>
                                <tr>
                                    <th>เครื่องหมาย</th>
                                    <th>การทำงาน</th>
                                    <th>ตัวอย่าง (กำหนดให้ a = 10, b = 3)</th>
                                    <th>ผลลัพธ์</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><code>+</code></td>
                                    <td>บวก (Addition)</td>
                                    <td><code>a + b</code></td>
                                    <td><code>13</code></td>
                                </tr>
                                <tr>
                                    <td><code>-</code></td>
                                    <td>ลบ (Subtraction)</td>
                                    <td><code>a - b</code></td>
                                    <td><code>7</code></td>
                                </tr>
                                <tr>
                                    <td><code>*</code></td>
                                    <td>คูณ (Multiplication)</td>
                                    <td><code>a * b</code></td>
                                    <td><code>30</code></td>
                                </tr>
                                <tr>
                                    <td><code>/</code></td>
                                    <td>หารแบบทศนิยม (Division)</td>
                                    <td><code>a / b</code></td>
                                    <td><code>3.3333333333333335</code></td>
                                </tr>
                                <tr>
                                    <td><code>//</code></td>
                                    <td>หารเอาส่วน/ปัดเศษทิ้ง (Floor Division)</td>
                                    <td><code>a // b</code></td>
                                    <td><code>3</code></td>
                                </tr>
                                <tr>
                                    <td><code>%</code></td>
                                    <td>หารเอาเศษ (Modulo)</td>
                                    <td><code>a % b</code></td>
                                    <td><code>1</code></td>
                                </tr>
                                <tr>
                                    <td><code>**</code></td>
                                    <td>ยกกำลัง (Exponentiation)</td>
                                    <td><code>a ** b</code></td>
                                    <td><code>1000</code></td>
                                </tr>
                            </tbody>
                        </table>

                        <div class="code-block-container">
                            <div class="code-block-header">
                                <span class="code-lang-label">python</span>
                                <button class="btn-open-playground" onclick="loadCodeInPlayground('a = 10\\nb = 3\\nprint(\\'บวก:\\\', a + b)\\nprint(\\'หารทศนิยม:\\\', a / b)\\nprint(\\'หารปัดเศษ:\\\', a // b)\\nprint(\\'หารเอาเศษ:\\\', a % b)\\nprint(\\'ยกกำลัง:\\\', a ** b)')">
                                    <i class="fa-solid fa-play"></i> รันใน Playground
                                </button>
                            </div>
                            <div class="code-block-body">
                                <pre><code>a = 10
b = 3
<span class="builtin">print</span>(<span class="string">'บวก:'</span>, a + b)
<span class="builtin">print</span>(<span class="string">'หารทศนิยม:'</span>, a / b)
<span class="builtin">print</span>(<span class="string">'หารปัดเศษ:'</span>, a // b)
<span class="builtin">print</span>(<span class="string">'หารเอาเศษ (mod):'</span>, a % b)
<span class="builtin">print</span>(<span class="string">'ยกกำลัง:'</span>, a ** b)</code></pre>
                            </div>
                        </div>

                        <h2>2. ตัวดำเนินการเปรียบเทียบและตรรกศาสตร์ (Comparison & Logical Operators)</h2>
                        <p>ใช้ในการเปรียบเทียบค่าสองค่า ผลลัพธ์ที่ได้จะออกมาเป็นค่าความจริง (<code>True</code> หรือ <code>False</code>) เสมอ</p>
                        
                        <h3>ตัวดำเนินการเปรียบเทียบ:</h3>
                        <ul>
                            <li><code>==</code> : เท่ากับ (เปรียบเทียบค่า)</li>
                            <li><code>!=</code> : ไม่เท่ากับ</li>
                            <li><code>&gt;</code>, <code>&lt;</code> : มากกว่า, น้อยกว่า</li>
                            <li><code>&gt;=</code>, <code>&lt;=</code> : มากกว่าหรือเท่ากับ, น้อยกว่าหรือเท่ากับ</li>
                        </ul>

                        <h3>ตัวดำเนินการทางตรรกศาสตร์:</h3>
                        <ul>
                            <li><code>and</code> : จะส่งกลับ <code>True</code> ก็ต่อเมื่อเงื่อนไขฝั่งซ้ายและขวาเป็นจริงทั้งคู่</li>
                            <li><code>or</code> : จะส่งกลับ <code>True</code> หากมีเงื่อนไขฝั่งใดฝั่งหนึ่งเป็นจริง</li>
                            <li><code>not</code> : สลับค่าความจริงตรงกันข้าม จาก <code>True</code> เป็น <code>False</code> และจาก <code>False</code> เป็น <code>True</code></li>
                        </ul>

                        <div class="code-block-container">
                            <div class="code-block-header">
                                <span class="code-lang-label">python</span>
                                <button class="btn-open-playground" onclick="loadCodeInPlayground('score = 75\\nattendance = 90\\n\\n# เปรียบเทียบและเชื่อมทางตรรกศาสตร์\\nis_pass = score >= 50 and attendance >= 80\\n\\nprint(\\'คะแนนมากกว่าหรือเท่ากับ 50:\\\', score >= 50)\\nprint(\\'การเข้าเรียนมากกว่าหรือเท่ากับ 80:\\\', attendance >= 80)\\nprint(\\'ผลสอบผ่านวิชาหรือไม่:\\\', is_pass)\\nprint(\\'ไม่ผ่านสอบ (not is_pass):\\\', not is_pass)')">
                                    <i class="fa-solid fa-play"></i> รันใน Playground
                                </button>
                            </div>
                            <div class="code-block-body">
                                <pre><code>score = 75
attendance = 90

<span class="comment"># นิสิตจะผ่านเมื่อคะแนน >= 50 และเวลาเข้าเรียน >= 80%</span>
is_pass = score >= 50 <span class="keyword">and</span> attendance >= 80

<span class="builtin">print</span>(<span class="string">'คะแนนผ่านเกณฑ์:'</span>, score >= 50)
<span class="builtin">print</span>(<span class="string">'เวลาเข้าเรียนผ่านเกณฑ์:'</span>, attendance >= 80)
<span class="builtin">print</span>(<span class="string">'ผลการสอบผ่าน:'</span>, is_pass)
<span class="builtin">print</span>(<span class="string">'กลับผลลัพธ์ (not is_pass):'</span>, <span class="keyword">not</span> is_pass)</code></pre>
                            </div>
                        </div>
                    </div>
                `
            },
            conditionals: {
                title: "คำสั่งเงื่อนไข (Conditional Statements)",
                content: `
                    <div class="lesson-body">
                        <h1>คำสั่งเงื่อนไข (if, elif, else)</h1>
                        <p>เวลาที่เราเขียนโปรแกรมเพื่อแก้ไขปัญหาต่างๆ ในชีวิตจริง คอมพิวเตอร์จำเป็นต้องตัดสินใจเลือกทำบางอย่างตามเงื่อนไขที่เปลี่ยนแปลงไป โครงสร้างคำสั่งที่ช่วยแก้ปัญหานี้คือ <strong>คำสั่งเงื่อนไข (Conditional Statement)</strong></p>
                        
                        <h2>1. โครงสร้างและหลักการทำงาน</h2>
                        <p>ในภาษา Python คำสั่งควบคุมเงื่อนไขประกอบด้วย <code>if</code> (ถ้า), <code>elif</code> (ถ้าเป็นกรณีอื่น), และ <code>else</code> (นอกจากเหนือกรณีทั้งหมด) สัญลักษณ์ที่สำคัญที่สุดคือเครื่องหมาย <strong>Colon (<code>:</code>)</strong> ที่ใช้หลังจบประโยคเงื่อนไข และสิ่งที่สำคัญรองลงมาคือ <strong>การย่อหน้า (Indentation)</strong> เพื่อบอกว่าคำสั่งใดอยู่ภายใต้เงื่อนไขนั้นๆ</p>

                        <div class="code-block-container">
                            <div class="code-block-header">
                                <span class="code-lang-label">python</span>
                                <button class="btn-open-playground" onclick="loadCodeInPlayground('score = 78\\n\\nif score >= 80:\\n    print(\\'เกรด A\\')\\nelif score >= 70:\\n    print(\\'เกรด B\\')\\nelif score >= 60:\\n    print(\\'เกรด C\\')\\nelse:\\n    print(\\'เกรด F\\')')">
                                    <i class="fa-solid fa-play"></i> รันใน Playground
                                </button>
                            </div>
                            <div class="code-block-body">
                                <pre><code>score = 78

<span class="keyword">if</span> score >= 80:
    <span class="builtin">print</span>(<span class="string">'เกรด A'</span>)      <span class="comment"># คำสั่งนี้ต้องย่อหน้า (มักเป็น 4 Spaces หรือ 1 Tab)</span>
<span class="keyword">elif</span> score >= 70:
    <span class="builtin">print</span>(<span class="string">'เกรด B'</span>)      <span class="comment"># จะถูกทำเมื่อเงื่อนไขก่อนหน้าเป็นเท็จ และเข้าเงื่อนไขนี้</span>
<span class="keyword">elif</span> score >= 60:
    <span class="builtin">print</span>(<span class="string">'เกรด C'</span>)
<span class="keyword">else:</span>
    <span class="builtin">print</span>(<span class="string">'เกรด F'</span>)      <span class="comment"># ทำเมื่อเงื่อนไขข้างบนทั้งหมดเป็นเท็จ</span></code></pre>
                            </div>
                        </div>

                        <div class="info-box warning">
                            <div class="info-box-title"><i class="fa-solid fa-triangle-exclamation"></i> ข้อควรระวัง: Indentation Error ใน Python</div>
                            <div class="info-box-content">
                                แตกต่างจากภาษาอื่นๆ (เช่น C, Java) ที่ใช้เครื่องหมายปีกกา <code>{}</code> ในการแบ่งขอบเขตของโค้ด แต่ Python บังคับให้ใช้ <strong>"การย่อหน้า"</strong> เท่านั้น หากย่อหน้าไม่ตรงกัน หรือไม่ย่อหน้าในจุดที่ต้องย่อหน้า โปรแกรมจะฟ้อง <code>IndentationError</code> และไม่ทำงานทันที
                            </div>
                        </div>

                        <h2>2. การใช้งานเงื่อนไขซ้อนกัน (Nested if)</h2>
                        <p>บางครั้งเราจำเป็นต้องเช็คเงื่อนไขย่อยซ้อนไปอีกระดับเพื่อเพิ่มความละเอียดในการประเมินข้อมูล เช่น ตรวจสอบระบบล็อกอิน และตามด้วยการตรวจระดับสิทธิ์การใช้งานของผู้ใช้:</p>

                        <div class="code-block-container">
                            <div class="code-block-header">
                                <span class="code-lang-label">python</span>
                                <button class="btn-open-playground" onclick="loadCodeInPlayground('username = \\'admin\\'\\nis_logged_in = True\\n\\nif is_logged_in:\\n    print(\\'เข้าสู่ระบบเรียบร้อย\\')\\n    if username == \\'admin\\':\\n        print(\\'สิทธิ์การทำงาน: ผู้ควบคุมระบบ (Administrator)\\')\\n    else:\\n        print(\\'สิทธิ์การทำงาน: สมาชิกทั่วไป\\')\\nelse:\\n    print(\\'กรุณาเข้าสู่ระบบก่อน\\')')">
                                    <i class="fa-solid fa-play"></i> รันใน Playground
                                </button>
                            </div>
                            <div class="code-block-body">
                                <pre><code>username = <span class="string">'admin'</span>
is_logged_in = <span class="keyword">True</span>

<span class="keyword">if</span> is_logged_in:
    <span class="builtin">print</span>(<span class="string">'เข้าสู่ระบบเรียบร้อย'</span>)
    <span class="keyword">if</span> username == <span class="string">'admin'</span>:   <span class="comment"># เงื่อนไขซ้อนชั้นที่สอง</span>
        <span class="builtin">print</span>(<span class="string">'สิทธิ์การทำงาน: ผู้ควบคุมระบบ (Admin)'</span>)
    <span class="keyword">else:</span>
        <span class="builtin">print</span>(<span class="string">'สิทธิ์การทำงาน: สมาชิกทั่วไป'</span>)
<span class="keyword">else:</span>
    <span class="builtin">print</span>(<span class="string">'กรุณาเข้าสู่ระบบก่อน'</span>)</code></pre>
                            </div>
                        </div>
                    </div>
                `
            },
            loops: {
                title: "คำสั่งวนซ้ำ (Loops)",
                content: `
                    <div class="lesson-body">
                        <h1>คำสั่งวนซ้ำ (for และ while)</h1>
                        <p>พลังของคอมพิวเตอร์คือความเร็วในการประมวลผลคำสั่งซ้ำๆ กันนับล้านรอบได้โดยไม่มีวันเหน็ดเหนื่อย ในทางคอมพิวเตอร์โปรแกรมเมอร์จะใช้ <strong>"คำสั่งควบคุมการทำงานวนซ้ำ" (Loops)</strong> ในการจัดการปริมาณงานซ้ำซ้อนเหล่านี้</p>
                        
                        <h2>1. คำสั่ง <code>for</code> loop</h2>
                        <p>มักใช้เมื่อเรา <strong>"ทราบจำนวนรอบที่แน่นอน"</strong> หรือต้องการดึงค่าสมาชิกแต่ละตัวออกมาจากโครงสร้างข้อมูล (เช่น รายการข้อความ, ลิสต์) ฟังก์ชันที่คู่กับ for เสมอคือ <code>range(start, stop, step)</code></p>
                        
                        <div class="code-block-container">
                            <div class="code-block-header">
                                <span class="code-lang-label">python</span>
                                <button class="btn-open-playground" onclick="loadCodeInPlayground('print(\\'พิมพ์ตัวเลข 0 ถึง 4 ด้วย range(5)\\')\\nfor i in range(5):\\n    print(\\'รอบที่:\\\', i)\\n\\nprint(\\'\\\\nวนซ้ำตามค่าในช่วง range(1, 10, 2)\\')\\nfor j in range(1, 10, 2):\\n    print(\\'ค่า j:\\\', j)')">
                                    <i class="fa-solid fa-play"></i> รันใน Playground
                                </button>
                            </div>
                            <div class="code-block-body">
                                <pre><code><span class="comment"># พิมพ์ตัวเลข 0 ถึง 4 (range จะเริ่มที่ 0 และสิ้นสุดก่อนค่า stop เสมอ)</span>
<span class="keyword">for</span> i <span class="keyword">in</span> <span class="builtin">range</span>(5):
    <span class="builtin">print</span>(<span class="string">'รอบที่:'</span>, i)

<span class="comment"># range(start, stop, step) -> เริ่มที่ 1, สิ้นสุดก่อน 10, เพิ่มค่าทีละ 2</span>
<span class="keyword">for</span> j <span class="keyword">in</span> <span class="builtin">range</span>(1, 10, 2):
    <span class="builtin">print</span>(<span class="string">'ค่า j:'</span>, j) <span class="comment"># พิมพ์ 1, 3, 5, 7, 9</span></code></pre>
                            </div>
                        </div>

                        <h2>2. คำสั่ง <code>while</code> loop</h2>
                        <p>มักใช้เมื่อเรา <strong>"ไม่ทราบจำนวนรอบที่แน่นอน"</strong> โดยให้โปรแกรมทำงานวนซ้ำไปเรื่อยๆ ตราบใดที่เงื่อนไขยังคงเป็นจริง (<code>True</code>) และจะหยุดการทำงานเมื่อเงื่อนไขกลายเป็นเท็จ (<code>False</code>)</p>

                        <div class="code-block-container">
                            <div class="code-block-header">
                                <span class="code-lang-label">python</span>
                                <button class="btn-open-playground" onclick="loadCodeInPlayground('count = 1\\n\\nwhile count <= 5:\\n    print(\\'นับรอบที่:\\\', count)\\n    count = count + 1\\nprint(\\'หลุดออกจากวงจรการวนซ้ำแล้ว!\\')')">
                                    <i class="fa-solid fa-play"></i> รันใน Playground
                                </button>
                            </div>
                            <div class="code-block-body">
                                <pre><code>count = 1

<span class="keyword">while</span> count <= 5:
    <span class="builtin">print</span>(<span class="string">'นับรอบที่:'</span>, count)
    count = count + 1     <span class="comment"># เพิ่มค่าทีละ 1 เพื่อหลีกเลี่ยงการติด Infinite Loop (ลูปไม่รู้จบ)</span>

<span class="builtin">print</span>(<span class="string">'หลุดออกจากวงจรการวนซ้ำแล้ว!'</span>)</code></pre>
                            </div>
                        </div>

                        <div class="info-box warning">
                            <div class="info-box-title"><i class="fa-solid fa-triangle-exclamation"></i> ข้อควรระวัง: Infinite Loop</div>
                            <div class="info-box-content">
                                หากนิสิตเขียนเงื่อนไขใน <code>while</code> ให้เป็นจริงตลอดเวลา โดยไม่มีบรรทัดที่ทำให้ตัวแปรควบคุมค่าเปลี่ยน เช่น ลืมเขียน <code>count = count + 1</code> โปรแกรมจะทำงานตลอดไปไม่มีวันหยุดจนกระทั่งหน่วยความจำเต็มหรือเครื่องค้าง
                            </div>
                        </div>

                        <h2>3. คำสั่งควบคุมลูปเพิ่มเติม (break & continue)</h2>
                        <ul>
                            <li><strong><code>break</code>:</strong> สั่งให้หลุดออกจากลูปทันทีโดยไม่สนใจเงื่อนไขของลูปอีกต่อไป</li>
                            <li><strong><code>continue</code>:</strong> สั่งให้ข้ามบรรทัดที่เหลือภายในลูปรอบนั้นๆ แล้วย้อนกลับขึ้นไปทำรอบใหม่ทันที</li>
                        </ul>

                        <div class="code-block-container">
                            <div class="code-block-header">
                                <span class="code-lang-label">python</span>
                                <button class="btn-open-playground" onclick="loadCodeInPlayground('print(\\'ตัวอย่าง break (จะหยุดเมื่อเจอ 5)\\')\\nfor i in range(1, 10):\\n    if i == 5:\\n        break\\n    print(i)\\n\\nprint(\\'\\\\nตัวอย่าง continue (จะข้ามเลขคี่)\\')\\nfor i in range(1, 6):\\n    if i % 2 != 0:\\n        continue\\n    print(i)')">
                                    <i class="fa-solid fa-play"></i> รันใน Playground
                                </button>
                            </div>
                            <div class="code-block-body">
                                <pre><code><span class="comment"># แสดงการหยุดด่วนด้วย break</span>
<span class="keyword">for</span> i <span class="keyword">in</span> <span class="builtin">range</span>(1, 10):
    <span class="keyword">if</span> i == 5:
        <span class="keyword">break</span>            <span class="comment"># ลูปจะจบการทำงานทันที</span>
    <span class="builtin">print</span>(i)             <span class="comment"># ผลลัพธ์: 1, 2, 3, 4</span>

<span class="comment"># แสดงการข้ามขั้นตอนด้วย continue</span>
<span class="keyword">for</span> i <span class="keyword">in</span> <span class="builtin">range</span>(1, 6):
    <span class="keyword">if</span> i % 2 != 0:
        <span class="keyword">continue</span>         <span class="comment"># ถ้าเป็นเลขคี่ จะข้ามบรรทัดปริ้นด้านล่าง ย้อนกลับไปลูปรอบถัดไป</span>
    <span class="builtin">print</span>(i)             <span class="comment"># ผลลัพธ์: 2, 4</span></code></pre>
                            </div>
                        </div>
                    </div>
                `
            }
        }
    },
    m2: {
        title: "บทที่ 2: โครงสร้างข้อมูล (Data Structures)",
        lessons: {
            lists: {
                title: "List (โครงสร้างข้อมูลแบบรายการ)",
                content: `
                    <div class="lesson-body">
                        <h1>List (โครงสร้างข้อมูลแบบรายการ)</h1>
                        <p>ในชีวิตจริงการมีตัวแปรเดี่ยวเก็บข้อมูลทีละค่าอาจไม่พอ เช่น การเก็บรายชื่อผู้เรียนทั้งห้อง 50 คน การมี <code>name1, name2, name3...</code> เป็นเรื่องยากลำบาก ภาษา Python จึงเตรียมโครงสร้างเก็บข้อมูลที่เรียกว่า <strong>List (ลิสต์)</strong> ขึ้นมา</p>
                        
                        <h2>1. คุณสมบัติของ List</h2>
                        <p>List คือโครงสร้างข้อมูลที่เรียงลำดับต่อเนื่องกัน คร่อมด้วยเครื่องหมายวงเล็บเหลี่ยม (Square Bracket <code>[]</code>) โดยมีคุณสมบัติสำคัญดังนี้:</p>
                        <ul>
                            <li><strong>สามารถเปลี่ยนข้อมูลภายในได้ (Mutable):</strong> เราสามารถเพิ่ม ลบ หรือแก้ไขสมาชิกในลิสต์ได้ตลอดเวลา</li>
                            <li><strong>เข้าถึงข้อมูลผ่าน Index (ดัชนี):</strong> ลำดับตัวแรกในคอมพิวเตอร์จะเริ่มต้นด้วยเลขดัชนีเป็น <code>0</code> เสมอ</li>
                            <li><strong>เก็บข้อมูลต่างชนิดร่วมกันได้:</strong> ในลิสต์เดียวกันสามารถเก็บทั้งข้อความ ตัวเลข และบูลีนได้</li>
                        </ul>

                        <div class="code-block-container">
                            <div class="code-block-header">
                                <span class="code-lang-label">python</span>
                                <button class="btn-open-playground" onclick="loadCodeInPlayground('fruits = [\\'Apple\\', \\'Banana\\', \\'Cherry\\']\\nprint(\\'สมาชิกลำดับแรก (index 0):\\', fruits[0])\\nprint(\\'สมาชิกลำดับสุดท้าย (index -1):\\', fruits[-1])\\n\\n# แก้ไขข้อมูล\\nfruits[1] = \\'Mango\\'\\nprint(\\'แก้ไขแล้ว:\\', fruits)')">
                                    <i class="fa-solid fa-play"></i> รันใน Playground
                                </button>
                            </div>
                            <div class="code-block-body">
                                <pre><code>fruits = [<span class="string">'Apple'</span>, <span class="string">'Banana'</span>, <span class="string">'Cherry'</span>]

<span class="builtin">print</span>(<span class="string">'ตัวแรก (Index 0):'</span>, fruits[0])     <span class="comment"># Output: Apple</span>
<span class="builtin">print</span>(<span class="string">'ตัวสุดท้าย (Index -1):'</span>, fruits[-1]) <span class="comment"># ดัชนีติดลบหมายถึงนับจากท้ายสุดย้อนกลับมา -> Cherry</span>

<span class="comment"># เปลี่ยนค่ากล้วยเป็นมะม่วง</span>
fruits[1] = <span class="string">'Mango'</span>
<span class="builtin">print</span>(<span class="string">'รายการผลไม้ใหม่:'</span>, fruits)         <span class="comment"># Output: ['Apple', 'Mango', 'Cherry']</span></code></pre>
                            </div>
                        </div>

                        <h2>2. คำสั่งจัดการภายใน List (List Operations)</h2>
                        <p>คำสั่งเบื้องต้นที่นักพัฒนาจำเป็นต้องใช้งานอย่างคล่องแคล่ว:</p>
                        <ul>
                            <li><code>.append(value)</code> : เพิ่มสมาชิกใหม่ต่อท้ายลิสต์</li>
                            <li><code>.remove(value)</code> : ค้นหาและลบสมาชิกตัวนั้นออกจากลิสต์</li>
                            <li><code>len(list)</code> : หาจำนวนสมาชิกทั้งหมดในลิสต์</li>
                            <li><strong>การหั่นย่อย (Slicing)</strong> : คัดกรองสมาชิกบางส่วนออกมาโดยระบุ <code>[start:stop]</code></li>
                        </ul>

                        <div class="code-block-container">
                            <div class="code-block-header">
                                <span class="code-lang-label">python</span>
                                <button class="btn-open-playground" onclick="loadCodeInPlayground('numbers = [10, 20, 30, 40, 50]\\n\\n# เพิ่มข้อมูล\\nnumbers.append(60)\\n# ลบข้อมูล\\nnumbers.remove(30)\\n\\nprint(\\'สมาชิกหลังจัดการ:\\', numbers)\\nprint(\\'จำนวนสมาชิก:\\', len(numbers))\\n\\n# ดึงข้อมูลจาก index 1 ถึงก่อนหน้า index 4\\nprint(\\'การดึงช่วงข้อมูล (Slicing) 1:4 :\\', numbers[1:4])')">
                                    <i class="fa-solid fa-play"></i> รันใน Playground
                                </button>
                            </div>
                            <div class="code-block-body">
                                <pre><code>numbers = [10, 20, 30, 40, 50]

numbers.append(60)       <span class="comment"># ใส่ 60 ต่อท้ายสุด</span>
numbers.remove(30)       <span class="comment"># ค้นหาค่า 30 แล้วเอาทิ้งไป</span>

<span class="builtin">print</span>(<span class="string">'รายการปัจจุบัน:'</span>, numbers)      <span class="comment"># [10, 20, 40, 50, 60]</span>
<span class="builtin">print</span>(<span class="string">'จำนวนสมาชิก:'</span>, <span class="builtin">len</span>(numbers))    <span class="comment"># 5</span>

<span class="comment"># Slicing: ดึงค่าตำแหน่งดัชนี 1 ถึงก่อนตำแหน่ง 4</span>
sub_list = numbers[1:4]
<span class="builtin">print</span>(<span class="string">'ผลการหั่นลิสต์:'</span>, sub_list)       <span class="comment"># [20, 40, 50]</span></code></pre>
                            </div>
                        </div>
                    </div>
                `
            },
            tuples: {
                title: "Tuple (รายการข้อมูลแบบค่าคงที่)",
                content: `
                    <div class="lesson-body">
                        <h1>Tuple (รายการข้อมูลแบบค่าคงที่)</h1>
                        <p><strong>Tuple (ทูเพิล)</strong> มีลักษณะโครงสร้างคล้ายกับ List เกือบทุกประการ แต่ข้อแตกต่างข้อใหญ่ข้อเดียวที่ทำให้มันมีความพิเศษคือ <strong>"ไม่สามารถเปลี่ยนแปลงแก้ไขข้อมูลภายในได้" (Immutable)</strong></p>
                        
                        <h2>1. รูปแบบและเหตุผลการใช้งาน</h2>
                        <p>Tuple คร่อมข้อมูลด้วยวงเล็บโค้ง <code>()</code> แทนที่จะเป็นวงเล็บเหลี่ยม <code>[]</code></p>
                        
                        <div class="code-block-container">
                            <div class="code-block-header">
                                <span class="code-lang-label">python</span>
                                <button class="btn-open-playground" onclick="loadCodeInPlayground('point = (10, 20)\\nprint(\\'พิกัด point:\\', point)\\nprint(\\'แกน X:\\', point[0])\\n\\n# ลองรันโค้ดแก้ไขด้านล่าง (จะทำให้เกิดข้อผิดพลาด Error)\\ntry:\\n    point[0] = 99\\nexcept Exception as e:\\n    print(\\'ERROR:\\', type(e).__name__, \\': Cannot modify Tuple!\\')')">
                                    <i class="fa-solid fa-play"></i> รันใน Playground
                                </button>
                            </div>
                            <div class="code-block-body">
                                <pre><code>point = (10, 20)
<span class="builtin">print</span>(<span class="string">'พิกัด X, Y:'</span>, point)
<span class="builtin">print</span>(<span class="string">'ค่าแกน X:'</span>, point[0])

<span class="comment"># ข้อควรระวัง: คำสั่งด้านล่างนี้จะทำให้เกิด TypeError ทันที!</span>
<span class="comment"># point[0] = 99  <- บรรทัดนี้ไม่สามารถทำได้ใน Tuple</span></code></pre>
                            </div>
                        </div>

                        <div class="info-box tip">
                            <div class="info-box-title"><i class="fa-solid fa-lightbulb"></i> ทำไมโปรแกรมเมอร์ต้องใช้ Tuple แทนที่จะใช้ List ตลอดไป?</div>
                            <div class="info-box-content">
                                <ol>
                                    <li><strong>ความปลอดภัยของข้อมูล (Data Integrity):</strong> บางข้อมูลเราไม่ต้องการให้ใครมาเปลี่ยนในภายหลัง เช่น พิกัดแผนที่ (Latitude/Longitude), วันเกิด, ค่าระบบตั้งต้น</li>
                                    <li><strong>ประสิทธิภาพความเร็ว (Performance):</strong> เนื่องจาก Python รู้อยู่แล้วว่าขนาดของ Tuple จะไม่ขยายตัวหรือเปลี่ยนค่า จึงใช้หน่วยความจำน้อยกว่าและทำงานเร็วกว่า List</li>
                                </ol>
                            </div>
                        </div>

                        <h2>2. การทำ Tuple Packing & Unpacking</h2>
                        <p>คุณลักษณะเด่นของทูเพิลคือการดึงข้อมูลออกมาเก็บแยกตัวแปร หรือจับตัวแปรมารวมกันเป็นทูเพิลได้อย่างรวดเร็ว:</p>
                        <div class="code-block-container">
                            <div class="code-block-header">
                                <span class="code-lang-label">python</span>
                                <button class="btn-open-playground" onclick="loadCodeInPlayground('student = (\\'69012345\\', \\'Somsri\\', \\'Computer Science\\')\\n\\n# ทำ Unpacking ดึงค่ากระจายลง 3 ตัวแปร\\nstd_id, std_name, std_major = student\\n\\nprint(\\'รหัส:\\', std_id)\\nprint(\\'ชื่อ:\\', std_name)\\nprint(\\'สาขา:\\', std_major)')">
                                    <i class="fa-solid fa-play"></i> รันใน Playground
                                </button>
                            </div>
                            <div class="code-block-body">
                                <pre><code><span class="comment"># Tuple Packing</span>
student = (<span class="string">'69012345'</span>, <span class="string">'Somsri'</span>, <span class="string">'Computer Science'</span>)

<span class="comment"># Tuple Unpacking (ตัวแปรต้องมีจำนวนเท่ากับสมาชิกทูเพิลพอดี)</span>
std_id, std_name, std_major = student

<span class="builtin">print</span>(<span class="string">'รหัสประจำตัว:'</span>, std_id)
<span class="builtin">print</span>(<span class="string">'ชื่อนิสิต:'</span>, std_name)
<span class="builtin">print</span>(<span class="string">'สาขาวิชา:'</span>, std_major)</code></pre>
                            </div>
                        </div>
                    </div>
                `
            },
            dicts: {
                title: "Dictionary (คู่ข้อมูล Key-Value)",
                content: `
                    <div class="lesson-body">
                        <h1>Dictionary (โครงสร้างแบบคู่ Key-Value)</h1>
                        <p>ลองจินตนาการถึงพจนานุกรมจริงๆ เวลาเราต้องการหาความหมายของคำว่า "Python" เราจะต้องเปิดหน้าคำนั้นๆ เช่นเดียวกัน <strong>Dictionary (ดิกชันนารี)</strong> ในภาษาโปรแกรมใช้วิธีค้นหาข้อมูลด้วยการระบุ <strong>"คำค้นหา" (Key)</strong> เพื่อเข้าถึง <strong>"ข้อมูลจริง" (Value)</strong></p>
                        
                        <h2>1. โครงสร้างและการใช้งาน</h2>
                        <p>Dictionary คร่อมข้อมูลด้วยวงเล็บปีกกา <code>{}</code> และแบ่งรูปแบบสมาชิกแต่ละคู่ด้วยเครื่องหมาย Colon (<code>Key : Value</code>) แยกแต่ละชิ้นด้วยจุลภาค (<code>,</code>)</p>
                        
                        <div class="code-block-container">
                            <div class="code-block-header">
                                <span class="code-lang-label">python</span>
                                <button class="btn-open-playground" onclick="loadCodeInPlayground('student_info = {\\n    \\'name\\': \\'Anan\\',\\n    \\'gpa\\': 3.75,\\n    \\'year\\': 1\\n}\\n\\n# ดึงข้อมูลจาก Key\\nprint(\\'ชื่อนักศึกษา:\\', student_info[\\'name\\'])\\nprint(\\'ผล GPA:\\', student_info[\\'gpa\\'])\\n\\n# เพิ่ม Key-Value ใหม่\\nstudent_info[\\'email\\'] = \\'anan@university.edu\\'\\nprint(\\'อัปเดตแล้ว:\\', student_info)')">
                                    <i class="fa-solid fa-play"></i> รันใน Playground
                                </button>
                            </div>
                            <div class="code-block-body">
                                <pre><code>student_info = {
    <span class="string">'name'</span>: <span class="string">'Anan'</span>,
    <span class="string">'gpa'</span>: 3.75,
    <span class="string">'year'</span>: 1
}

<span class="comment"># เข้าถึงข้อมูลด้วยการระบุ Key ในวงเล็บเหลี่ยม</span>
<span class="builtin">print</span>(<span class="string">'ชื่อนิสิต:'</span>, student_info[<span class="string">'name'</span>])
<span class="builtin">print</span>(<span class="string">'GPA สะสม:'</span>, student_info[<span class="string">'gpa'</span>])

<span class="comment"># เปลี่ยนแปลงข้อมูล หรือเพิ่มคู่ Key-Value ใหม่</span>
student_info[<span class="string">'email'</span>] = <span class="string">'anan@university.edu'</span>
<span class="builtin">print</span>(<span class="string">'ข้อมูลอัปเดต:'</span>, student_info)</code></pre>
                            </div>
                        </div>

                        <h2>2. เมธอดที่สำคัญใน Dictionary</h2>
                        <p>ในการจัดการฐานข้อมูลขนาดเล็กที่เป็น Dictionary เรามักใช้ฟังก์ชันย่อยเหล่านี้:</p>
                        <ul>
                            <li><code>.keys()</code> : คืนค่ากลุ่มของ Key ทั้งหมดในดิกชันนารี</li>
                            <li><code>.values()</code> : คืนค่ากลุ่มของ Value (ข้อมูลจริง) ทั้งหมด</li>
                            <li><code>.items()</code> : คืนค่าคู่ Key และ Value มาคู่กัน (มักใช้งานร่วมกับ loops)</li>
                        </ul>

                        <div class="code-block-container">
                            <div class="code-block-header">
                                <span class="code-lang-label">python</span>
                                <button class="btn-open-playground" onclick="loadCodeInPlayground('scores = {\\'math\\': 85, \\'english\\': 78, \\'programming\\': 95}\\n\\n# วนลูปแสดงเฉพาะ Key\\nfor subject in scores.keys():\\n    print(\\'วิชา:\\', subject)\\n\\nprint()\\n# วนลูปดึงออกมาทั้งคู่ Key และ Value ด้วย .items()\\nfor subject, score in scores.items():\\n    print(\\'วิชา:\\', subject, \\'-> คะแนน:\\', score)')">
                                    <i class="fa-solid fa-play"></i> รันใน Playground
                                </button>
                            </div>
                            <div class="code-block-body">
                                <pre><code>scores = {<span class="string">'math'</span>: 85, <span class="string">'english'</span>: 78, <span class="string">'programming'</span>: 95}

<span class="comment"># แสดงเฉพาะ Key</span>
<span class="keyword">for</span> subject <span class="keyword">in</span> scores.keys():
    <span class="builtin">print</span>(<span class="string">'ชื่อวิชา:'</span>, subject)

<span class="comment"># แสดงคู่ของ Key และ Value พร้อมๆ กัน</span>
<span class="keyword">for</span> subject, score <span class="keyword">in</span> scores.items():
    <span class="builtin">print</span>(<span class="string">'วิชา'</span>, subject, <span class="string">'ได้คะแนน:'</span>, score)</code></pre>
                            </div>
                        </div>
                    </div>
                `
            }
        }
    },
    m3: {
        title: "บทที่ 3: การใช้งานฟังก์ชัน (Functions)",
        lessons: {
            def: {
                title: "การสร้างฟังก์ชัน (def keyword)",
                content: `
                    <div class="lesson-body">
                        <h1>การสร้างฟังก์ชันด้วยคำสั่ง <code>def</code></h1>
                        <p>เมื่อโปรแกรมเมอร์เขียนโค้ดเพื่อพัฒนาแอปพลิเคชันที่ซับซ้อนขึ้น มักเจอปัญหาโค้ดเดิมซ้ำๆ กระจายตามจุดต่างๆ หากอยากแก้โค้ดสักจุดก็ต้องคอยตามแก้ทั้งหมด คอนเซ็ปต์การจัดกลุ่มโค้ดให้ทำงานเฉพาะเจาะจงที่เรียกว่า <strong>"ฟังก์ชัน" (Function)</strong> จึงเป็นแนวคิดพื้นฐาน (Modular Programming) ที่นิสิตวิศวกรรม/วิทยาการคอมพิวเตอร์ทุกคนเลี่ยงไม่ได้</p>
                        
                        <h2>1. การประกาศฟังก์ชัน (Defining a Function)</h2>
                        <p>ในภาษา Python เราประกาศเริ่มฟังก์ชันด้วยคำสั่ง <code>def</code> ย่อมาจาก Define ตามด้วย <code>ชื่อฟังก์ชัน()</code> และปิดท้ายด้วยเครื่องหมาย <code>:</code> (อย่าลืมการย่อหน้าคำสั่งภายในล่ะ!):</p>
                        
                        <div class="code-block-container">
                            <div class="code-block-header">
                                <span class="code-lang-label">python</span>
                                <button class="btn-open-playground" onclick="loadCodeInPlayground('def say_welcome():\\n    print(\\'=======================\\')\\n    print(\\'  ยินดีต้อนรับสู่ระบบเรียนรู้  \\')\\n    print(\\'=======================\\')\\n\\n# การเรียกใช้งานฟังก์ชัน (Function Call)\\nsay_welcome()\\nsay_welcome()')">
                                    <i class="fa-solid fa-play"></i> รันใน Playground
                                </button>
                            </div>
                            <div class="code-block-body">
                                <pre><code><span class="comment"># สร้างฟังก์ชันเก็บรูปแบบการปริ้นต์</span>
<span class="keyword">def</span> say_welcome():
    <span class="builtin">print</span>(<span class="string">'======================='</span>)
    <span class="builtin">print</span>(<span class="string">'  ยินดีต้อนรับสู่ระบบเรียนรู้  '</span>)
    <span class="builtin">print</span>(<span class="string">'======================='</span>)

<span class="comment"># หากไม่เรียกใช้ ฟังก์ชันจะไม่ทำงานเอง</span>
say_welcome() <span class="comment"># เรียกครั้งที่ 1</span>
say_welcome() <span class="comment"># เรียกครั้งที่ 2</span></code></pre>
                            </div>
                        </div>

                        <h2>2. ประโยชน์ของการใช้งานฟังก์ชัน</h2>
                        <ol>
                            <li><strong>DRY Principle (Don't Repeat Yourself)</strong>: ป้องกันการก็อปปี้วางโค้ดแบบเดิมซ้ำๆ</li>
                            <li><strong>ง่ายต่อการดูแลรักษา (Maintainability)</strong>: แก้ไขโค้ดเพียงแค่จุดเดียวในฟังก์ชัน ระบบงานที่ดึงฟังก์ชันนั้นไปใช้จะเปลี่ยนตามทันที</li>
                            <li><strong>โค้ดสะอาดตาและอ่านง่าย (Readability)</strong>: ตัวระบบหลักจะเหลือเพียงชื่อเรียกฟังก์ชันที่เข้าใจง่าย</li>
                        </ol>
                    </div>
                `
            },
            args: {
                title: "พารามิเตอร์ & อาร์กิวเมนต์ (Parameters & Arguments)",
                content: `
                    <div class="lesson-body">
                        <h1>การรับค่าข้อมูล (Parameters & Arguments)</h1>
                        <p>ฟังก์ชันในบทเรียนก่อนหน้านี้ทำได้เพียงแสดงข้อความเดิมซ้ำๆ เสมอ แต่ในความเป็นจริงเรามักต้องการให้ฟังก์ชันรับข้อมูลนำเข้า (Inputs) แตกต่างกันออกไป เพื่อเอาไปประมวลผลให้ยืดหยุ่น</p>
                        
                        <h2>1. ข้อแตกต่างระหว่าง Parameter และ Argument</h2>
                        <ul>
                            <li><strong>Parameter (พารามิเตอร์):</strong> คือตัวแปรที่ระบุไว้ในวงเล็บตอนสร้างฟังก์ชัน ทำหน้าที่เหมือนตัวรับข้อมูล</li>
                            <li><strong>Argument (อาร์กิวเมนต์):</strong> คือค่าของข้อมูลจริงๆ ที่เราส่งผ่านวงเล็บเข้าไปตอนที่สั่งเรียกฟังก์ชันจริง</li>
                        </ul>

                        <div class="code-block-container">
                            <div class="code-block-header">
                                <span class="code-lang-label">python</span>
                                <button class="btn-open-playground" onclick="loadCodeInPlayground('# name และ year คือ Parameters\\ndef greet_student(name, year):\\n    print(\\'สวัสดีคุณ\\\', name)\\n    print(\\'คุณกำลังเรียนชั้นปีที่\\\', year)\\n\\n# Somsak และ 1 คือ Arguments ที่ส่งเข้ามาจริงๆ\\ngreet_student(\\'Somsak\\', 1)\\ngreet_student(\\'Somying\\', 2)')">
                                    <i class="fa-solid fa-play"></i> รันใน Playground
                                </button>
                            </div>
                            <div class="code-block-body">
                                <pre><code><span class="comment"># สร้างฟังก์ชันที่มี Parameters 2 ตัว</span>
<span class="keyword">def</span> greet_student(name, year):
    <span class="builtin">print</span>(<span class="string">'สวัสดีคุณ'</span>, name)
    <span class="builtin">print</span>(<span class="string">'คุณกำลังศึกษาอยู่ชั้นปีที่'</span>, year)

<span class="comment"># เรียกฟังก์ชันโดยการส่ง Arguments เข้าไปให้ตรงลำดับ</span>
greet_student(<span class="string">'Somsak'</span>, 1)
greet_student(<span class="string">'Somying'</span>, 2)</code></pre>
                            </div>
                        </div>

                        <h2>2. การกำหนดค่าเริ่มต้นของพารามิเตอร์ (Default Parameter)</h2>
                        <p>เราสามารถตั้งค่าเริ่มต้นให้พารามิเตอร์ได้ ในกรณีที่ผู้ใช้งานฟังก์ชันไม่ได้ส่งค่าอาร์กิวเมนต์มา ฟังก์ชันก็จะเลือกดึงค่าเริ่มต้นนี้มาทำงานโดยไม่ออเรอร์:</p>
                        <div class="code-block-container">
                            <div class="code-block-header">
                                <span class="code-lang-label">python</span>
                                <button class="btn-open-playground" onclick="loadCodeInPlayground('def calculate_price(price, vat=0.07):\\n    total = price + (price * vat)\\n    print(\\'ราคาสินค้ารวม VAT :\\', total)\\n\\n# ส่งเฉพาะราคา (จะคำนวณ VAT 7% จากดีฟอลต์)\\ncalculate_price(100)\\n\\n# ส่งราคาพร้อมเปลี่ยนอัตรา VAT เป็น 10% (ส่ง 0.1 เข้าไปแทนที่)\\ncalculate_price(100, 0.10)')">
                                    <i class="fa-solid fa-play"></i> รันใน Playground
                                </button>
                            </div>
                            <div class="code-block-body">
                                <pre><code><span class="comment"># กำหนดให้ vat มีค่าเริ่มต้นเป็น 0.07 (7%)</span>
<span class="keyword">def</span> calculate_price(price, vat=0.07):
    total = price + (price * vat)
    <span class="builtin">print</span>(<span class="string">'ราคารวมสุทธิ:'</span>, total)

calculate_price(100)       <span class="comment"># ใช้ vat=0.07 อัตโนมัติ -> พิมพ์ 107.0</span>
calculate_price(100, 0.10) <span class="comment"># vat ถูกเขียนทับด้วย 0.10 -> พิมพ์ 110.0</span></code></pre>
                            </div>
                        </div>
                    </div>
                `
            },
            return: {
                title: "การคืนค่า (Return Values)",
                content: `
                    <div class="lesson-body">
                        <h1>การส่งคืนค่ากลับ (Return Values)</h1>
                        <p>การแสดงผลด้วยฟังก์ชัน <code>print()</code> ภายในฟังก์ชัน เป็นเพียงการปริ้นข้อมูลออกมาโชว์ผู้ใช้ แต่ระบบโปรแกรมหลังบ้านไม่สามารถเอาข้อมูลนั้นไปคิดเลขต่อได้ หากเราอยากให้ฟังก์ชันคำนวณแล้วส่งข้อมูลกลับคืนมาให้ตัวแปรภายนอก เราจำเป็นต้องใช้คำสั่ง <strong><code>return</code></strong></p>
                        
                        <h2>1. คำสั่ง <code>return</code></h2>
                        <p>คำสั่ง <code>return</code> จะหยุดการทำงานของฟังก์ชันนั้นในทันที และ "ส่งค่า" ที่อยู่ด้านขวากลับไปแทนที่จุดที่ฟังก์ชันนั้นโดนเรียกใช้</p>

                        <div class="code-block-container">
                            <div class="code-block-header">
                                <span class="code-lang-label">python</span>
                                <button class="btn-open-playground" onclick="loadCodeInPlayground('def find_square(number):\\n    result = number * number\\n    return result # ส่งค่ากลับ\\n\\n# นำค่าที่รีเทิร์นมาเก็บในตัวแปรภายนอก\\nans = find_square(5)\\nprint(\\'ผลลัพธ์ยกกำลังสอง 5 :\\', ans)\\n\\n# นำไปประมวลผลต่อได้ทันที\\nfinal_calc = ans + 10\\nprint(\\'บวกเพิ่ม 10 :\\', final_calc)')">
                                    <i class="fa-solid fa-play"></i> รันใน Playground
                                </button>
                            </div>
                            <div class="code-block-body">
                                <pre><code><span class="keyword">def</span> find_square(number):
    result = number * number
    <span class="keyword">return</span> result          <span class="comment"># ส่งค่ากลับทันทีและยุติการทำงานในฟังก์ชันนี้</span>

<span class="comment"># ฟังก์ชันส่งคืนค่า 25 กลับออกมาเก็บในตัวแปร ans</span>
ans = find_square(5)
<span class="builtin">print</span>(<span class="string">'5 ยกกำลังสอง ='</span>, ans)   <span class="comment"># 25</span>

<span class="comment"># นำตัวแปรไปคำนวณต่อได้จริง</span>
final_score = ans + 10
<span class="builtin">print</span>(<span class="string">'ผลสรุปสุดท้าย:'</span>, final_score) <span class="comment"># 35</span></code></pre>
                            </div>
                        </div>

                        <h2>2. ขอบเขตตัวแปร (Variable Scope)</h2>
                        <p>นิสิตชั้นปีที่ 1 มักสับสนเรื่องขอบเขตตัวแปรอย่างมาก:</p>
                        <ul>
                            <li><strong>Local Variable (ตัวแปรท้องถิ่น):</strong> ตัวแปรที่ประกาศขึ้น "ภายในฟังก์ชัน" จะเข้าถึงได้เฉพาะในฟังก์ชันนั้นเท่านั้น บล็อกโค้ดด้านนอกเรียกใช้จะเออเรอร์</li>
                            <li><strong>Global Variable (ตัวแปรส่วนกลาง):</strong> ตัวแปรที่ประกาศไว้นอกฟังก์ชัน บล็อกโค้ดทุกส่วนรวมถึงในฟังก์ชันสามารถดึงไปใช้ได้</li>
                        </ul>

                        <div class="code-block-container">
                            <div class="code-block-header">
                                <span class="code-lang-label">python</span>
                                <button class="btn-open-playground" onclick="loadCodeInPlayground('global_var = 100\\n\\ndef my_func():\\n    local_var = 50\\n    print(\\'ในฟังก์ชันดึง Global มาใช้:\\', global_var)\\n    print(\\'ในฟังก์ชันดึง Local มาใช้:\\', local_var)\\n\\nmy_func()\\n\\nprint(\\'นอกฟังก์ชันดึง Global:\\', global_var)\\n# ลองรันด้านล่าง (ลบบรรทัดเครื่องหมาย # ออกจะพัง เพราะหาตัวแปร local_var ไม่เจอ)\\n# print(local_var)')">
                                    <i class="fa-solid fa-play"></i> รันใน Playground
                                </button>
                            </div>
                            <div class="code-block-body">
                                <pre><code>global_var = 100

<span class="keyword">def</span> my_func():
    local_var = 50
    <span class="builtin">print</span>(<span class="string">'ในฟังก์ชัน:'</span>, global_var) <span class="comment"># เข้าถึงได้</span>
    <span class="builtin">print</span>(<span class="string">'ในฟังก์ชัน:'</span>, local_var)  <span class="comment"># เข้าถึงได้</span>

my_func()

<span class="builtin">print</span>(<span class="string">'นอกฟังก์ชัน:'</span>, global_var)  <span class="comment"># เข้าถึงได้</span>
<span class="comment"># print(local_var)  <- ERROR! โค้ดรอบนอกมองไม่เห็น local_var</span></code></pre>
                            </div>
                        </div>
                    </div>
                `
            }
        }
    },
    m4: {
        title: "บทที่ 4: การจัดการไฟล์ & ขั้นสูง",
        lessons: {
            files: {
                title: "การจัดการไฟล์ (File Operations)",
                content: `
                    <div class="lesson-body">
                        <h1>การจัดการไฟล์ภายนอก (File Operations)</h1>
                        <p>เวลาเราปิดเครื่องคอมพิวเตอร์ ข้อมูลที่อยู่ในตัวแปรของโปรแกรมเราจะหายไปทันที (Volatile Memory) ดังนั้น หากเราต้องการให้ข้อมูลที่บันทึกยังคงอยู่ข้ามวันข้ามคืน เราจะต้องเก็บข้อมูลนั้นลงในฮาร์ดดิสก์ในรูปแบบของ <strong>"ไฟล์" (File)</strong></p>
                        
                        <h2>1. โหมดสำคัญและคำสั่งเปิดไฟล์</h2>
                        <p>คำสั่งมาตรฐานในการทำงานกับไฟล์คือ <code>open(filename, mode)</code> โดยโหมดหลักที่นิยมใช้คือ:</p>
                        <ul>
                            <li><code>'r'</code> (Read): เปิดเพื่ออ่านข้อมูลเท่านั้น (หากไม่มีไฟล์จะเกิด Error)</li>
                            <li><code>'w'</code> (Write): เปิดเพื่อเขียนข้อมูลทับใหม่ทั้งหมด (หากไม่มีไฟล์จะสร้างให้เอง หากมีอยู่แล้วจะทับค่าเดิม)</li>
                            <li><code>'a'</code> (Append): เปิดเพื่อเขียนต่อท้ายไฟล์ต่อจากเนื้อหาเดิม</li>
                        </ul>

                        <h2>2. การเขียนและอ่านไฟล์ด้วย Context Manager (with open)</h2>
                        <p>วิธีการเปิดไฟล์ที่ดีที่สุดและปลอดภัยที่สุดคือการใช้โครงสร้าง <code>with open(...) as alias:</code> เนื่องจาก Python จะเป็นผู้รับผิดชอบการปิดไฟล์ (Close File) ให้อัตโนมัติเมื่อสิ้นสุดช่วงการย่อหน้า ป้องกันไม่ให้ไฟล์ค้างในหน่วยความจำเครื่อง</p>

                        <div class="code-block-container">
                            <div class="code-block-header">
                                <span class="code-lang-label">python</span>
                                <button class="btn-open-playground" onclick="loadCodeInPlayground('# จำลองการสร้างไฟล์ใหม่และเขียนข้อมูลลงไป\\nwith open(\\'student.txt\\', \\'w\\') as f:\\n    f.write(\\'Somsak Year 1\\\\nSomying Year 2\\')\\n\\n# จำลองการเปิดอ่านข้อมูลจากไฟล์ที่สร้าง\\nwith open(\\'student.txt\\', \\'r\\') as f:\\n    content = f.read()\\n    print(\\'เนื้อหาที่อ่านได้จากไฟล์:\\')\\n    print(content)')">
                                    <i class="fa-solid fa-play"></i> รันใน Playground
                                </button>
                            </div>
                            <div class="code-block-body">
                                <pre><code><span class="comment"># 1. การเขียนข้อมูลลงไฟล์ (Write Mode)</span>
<span class="keyword">with</span> <span class="builtin">open</span>(<span class="string">'student.txt'</span>, <span class="string">'w'</span>) <span class="keyword">as</span> f:
    f.write(<span class="string">'Somsak Year 1\\nSomying Year 2'</span>) <span class="comment"># \\n คือคำสั่งขึ้นบรรทัดใหม่</span>

<span class="comment"># 2. การอ่านข้อมูลจากไฟล์ (Read Mode)</span>
<span class="keyword">with</span> <span class="builtin">open</span>(<span class="string">'student.txt'</span>, <span class="string">'r'</span>) <span class="keyword">as</span> f:
    content = f.read()
    <span class="builtin">print</span>(<span class="string">'อ่านสำเร็จ! เนื้อหาในไฟล์คือ:'</span>)
    <span class="builtin">print</span>(content)</code></pre>
                            </div>
                        </div>
                    </div>
                `
            },
            errors: {
                title: "Try-Except (การจัดการข้อผิดพลาด)",
                content: `
                    <div class="lesson-body">
                        <h1>Try-Except (การจัดการข้อผิดพลาด)</h1>
                        <p>แม้ว่าโปรแกรมของเราจะไม่มีความผิดพลาดทางไวยากรณ์ (Syntax Error) เลยก็ตาม แต่ก็อาจเกิดข้อผิดพลาดขณะรันโปรแกรมจริงได้ (Runtime Errors) เช่น ผู้ใช้งานป้อนคำว่า "สิบ" แทนตัวเลข "10" หรือ การหารตัวเลขด้วยศูนย์ หากโปรแกรมไม่มีระบบจัดการ โปรแกรมจะหยุดทำงาน (Crash) ทันที ซึ่งเป็นเรื่องที่ยอมรับไม่ได้ในระบบจริง</p>
                        
                        <h2>1. โครงสร้าง Try-Except</h2>
                        <p>เราสามารถดักจับและแก้ไขไม่ให้แอปพลิเคชันค้างลงได้ด้วย บล็อกคำสั่ง <code>try</code> และ <code>except</code>:</p>
                        
                        <div class="code-block-container">
                            <div class="code-block-header">
                                <span class="code-lang-label">python</span>
                                <button class="btn-open-playground" onclick="loadCodeInPlayground('try:\\n    number1 = 10\\n    number2 = 0\\n    result = number1 / number2 # จะเกิด ZeroDivisionError\\n    print(result)\\nexcept ZeroDivisionError:\\n    print(\\'เกิดข้อผิดพลาด: ห้ามหารตัวเลขด้วยศูนย์!\\')\\nexcept Exception as e:\\n    print(\\'ตรวจพบข้อผิดพลาดอื่นๆ:\\', e)\\n\\nprint(\\'โปรแกรมยังคงทำงานบรรทัดต่อๆ ไปได้ตามปกติ...\\')')">
                                    <i class="fa-solid fa-play"></i> รันใน Playground
                                </button>
                            </div>
                            <div class="code-block-body">
                                <pre><code><span class="keyword">try:</span>
    number1 = 10
    number2 = 0
    result = number1 / number2    <span class="comment"># บรรทัดนี้จะส่งปัญหา (ZeroDivisionError) และกระโดดข้ามบรรทัดล่าง</span>
    <span class="builtin">print</span>(result)
<span class="keyword">except ZeroDivisionError:</span>
    <span class="comment"># ดักจับตรงประเด็นกรณีหารด้วยศูนย์</span>
    <span class="builtin">print</span>(<span class="string">'ตรวจพบเออเรอร์: ห้ามใช้เลข 0 เป็นตัวหาร!'</span>)
<span class="keyword">except Exception as e:</span>
    <span class="comment"># ดักจับเออเรอร์ทั่วไปที่อาจหลงเหลือ</span>
    <span class="builtin">print</span>(<span class="string">'เกิดความผิดพลาดแบบอื่น:'</span>, e)

<span class="builtin">print</span>(<span class="string">'ระบบทำงานต่อไปได้ตามปกติ...'</span>) <span class="comment"># หน้าต่างโปรแกรมไม่ค้างปิดตัวลง</span></code></pre>
                            </div>
                        </div>

                        <h2>2. คำสั่งเพิ่มเติม: finally</h2>
                        <p>บล็อกของ <code>finally</code> จะถูกสั่งให้ทำเสมอกลางทาง ไม่ว่าจะเกิดข้อผิดพลาดในบล็อก try หรือไม่ก็ตาม มักนำมาประยุกต์ใช้กับงานที่ต้องการล้างสถานะ เช่น ปิดฐานข้อมูล หรือ ปิดพอร์ตเชื่อมต่อเน็ตเวิร์กที่กำลังค้างอยู่</p>

                        <div class="code-block-container">
                            <div class="code-block-header">
                                <span class="code-lang-label">python</span>
                                <button class="btn-open-playground" onclick="loadCodeInPlayground('try:\\n    print(\\'1. กำลังเปิดใช้งานข้อมูล...\\')\\n    num = int(\\'invalid_number\\') # จะเด้งไป except ทันที\\nexcept ValueError:\\n    print(\\'2. เกิดValueError: แปลงค่าไม่สำเร็จ\\')\\nfinally:\\n    print(\\'3. finally ทำงานเสมอเพื่อเคลียร์หน่วยความจำ\\')')">
                                    <i class="fa-solid fa-play"></i> รันใน Playground
                                </button>
                            </div>
                            <div class="code-block-body">
                                <pre><code><span class="keyword">try:</span>
    <span class="builtin">print</span>(<span class="string">'1. เชื่อมต่อระบบ'</span>)
    num = <span class="builtin">int</span>(<span class="string">'ข้อความที่ไม่ใช่ตัวเลข'</span>)  <span class="comment"># เกิด ValueError</span>
<span class="keyword">except ValueError:</span>
    <span class="builtin">print</span>(<span class="string">'2. ตรวจพบข้อผิดพลาดของการแปลงตัวเลข'</span>)
<span class="keyword">finally:</span>
    <span class="builtin">print</span>(<span class="string">'3. ดำเนินการตัดการเชื่อมต่อเพื่อความปลอดภัย (ทำงานเสมอ)'</span>)</code></pre>
                            </div>
                        </div>
                    </div>
                `
            }
        }
    }
};
