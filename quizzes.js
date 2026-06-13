/* PyLearn Bloom's Taxonomy Quizzes Database */

const quizzesData = {
    m1: [
        {
            type: "choice",
            bloom: "Remembering (ความจำ)",
            question: "1. ข้อใดคือชื่อตัวแปรที่สามารถประกาศและใช้งานได้จริงในภาษา Python โดยไม่ทำให้เกิดข้อผิดพลาด (Error)?",
            options: [
                "1st_score = 100",
                "student-name = 'Somsri'",
                "my_gpa_2026 = 3.90",
                "class = 'Science'"
            ],
            answer: 2,
            explanation: "ตัวแปรห้ามขึ้นต้นด้วยตัวเลข (1st_score), ห้ามใช้เครื่องหมายขีดกลาง - (student-name) และห้ามซ้ำกับคำสงวนของภาษาอย่าง class ดังนั้น my_gpa_2026 จึงถูกต้อง"
        },
        {
            type: "choice",
            bloom: "Understanding (ความเข้าใจ)",
            question: "2. พิจารณาคำสั่ง: x = 17 // 3  และ  y = 17 % 3 ผลลัพธ์ในตัวแปร x และ y จะมีค่าเป็นเท่าใดตามลำดับ?",
            options: [
                "x = 5.66, y = 2",
                "x = 5, y = 2",
                "x = 5, y = 5",
                "x = 2, y = 5"
            ],
            answer: 1,
            explanation: "เครื่องหมาย // คือการหารปัดเศษทิ้ง (Floor Division) ซึ่ง 17 // 3 ได้ค่าเป็นจำนวนเต็มคือ 5 ส่วนเครื่องหมาย % คือ Modulo หรือการหารเอาเศษ ซึ่ง 17 หารด้วย 3 เหลือเศษ 2"
        },
        {
            type: "text",
            bloom: "Applying (การประยุกต์ใช้)",
            question: "3. เติมคำสั่งทางตรรกศาสตร์ (and, or, not) ในช่องว่าง เพื่อให้ตัวแปร is_eligible มีค่าเป็น True เมื่อคะแนน (score) ตั้งแต่ 50 ขึ้นไป และการเข้าเรียน (attendance) ตั้งแต่ 80 ขึ้นไป:<br><code style='background:#011627; padding:4px 8px; border-radius:4px; color:#e2e8f0; font-family: monospace;'>is_eligible = (score >= 50) [ช่องว่าง] (attendance >= 80)</code>",
            placeholder: "พิมพ์คำสั่งที่ถูกต้องตรงนี้ (ตัวพิมพ์เล็กทั้งหมด)",
            answer: "and",
            explanation: "เราต้องการให้เงื่อนไขเป็นจริง 'ทั้งคู่' (และ) จึงต้องใช้ตัวดำเนินการตรรกศาสตร์ 'and'"
        },
        {
            type: "choice",
            bloom: "Analyzing (การวิเคราะห์)",
            question: "4. เมื่อรันโค้ดชุดนี้ วงจร loop จะพิมพ์คำว่า 'PyLearn' ทั้งหมดกี่ครั้ง?<br><pre style='background:#011627; padding:12px; border-radius:6px; color:#e2e8f0; margin-top:10px;'><code>count = 1
while count &lt; 5:
    print('PyLearn')
    count = count + 2</code></pre>",
            options: [
                "2 ครั้ง",
                "3 ครั้ง",
                "4 ครั้ง",
                "5 ครั้ง"
            ],
            answer: 0,
            explanation: "เริ่มแรก count = 1 (พิมพ์ครั้งที่ 1) -> count บวกเพิ่ม 2 กลายเป็น 3 (พิมพ์ครั้งที่ 2) -> count บวกเพิ่ม 2 กลายเป็น 5 -> เช็คเงื่อนไข 5 < 5 เป็นเท็จ หลุดลูป จึงพิมพ์ทั้งหมด 2 ครั้ง"
        },
        {
            type: "choice",
            bloom: "Evaluating (การประเมินค่า)",
            question: "5. หากต้องการปรับปรุงคำสั่งเงื่อนไขนี้ให้มีประสิทธิภาพดียิ่งขึ้นในแง่ของความเร็วในการทำงาน (โดยทั่วไปจำนวนคะแนนเฉลี่ยส่วนใหญ่อยู่ต่ำกว่า 50):<br><pre style='background:#011627; padding:12px; border-radius:6px; color:#e2e8f0; margin-top:10px;'><code>if score >= 90:
    grade = 'A'
else:
    grade = 'F'</code></pre><br>วิธีประเมินการออกแบบใดเหมาะสมที่สุด?",
            options: [
                "ใช้คำสั่งแบบเดิมเพราะเข้าใจง่ายที่สุด",
                "ควรเช็คเงื่อนไขที่เกิดบ่อยที่สุดขึ้นก่อน (เช่น เช็คคะแนนต่ำกว่า 90) เพื่อประหยัดขั้นตอนเปรียบเทียบในกรณีทั่วไป",
                "เปลี่ยนไปใช้ loop ในการเช็คเงื่อนไขแทน",
                "ลบเงื่อนไข else ออกเพื่อให้โค้ดกระชับขึ้น"
            ],
            answer: 1,
            explanation: "ในการออกแบบโปรแกรมที่ดี (Optimization) เราควรนำกรณีที่มีสถิติการเกิดบ่อยที่สุดขึ้นมาตรวจสอบเป็นลำดับแรกๆ เพื่อลดจำนวนครั้งของการเปรียบเทียบของ CPU"
        },
        {
            type: "parsons",
            bloom: "Creating (การสร้างสรรค์)",
            question: "6. (แบบฝึกหัดต่อบล็อก) จงเรียงลำดับบล็อกโค้ดด้านล่างให้ถูกต้อง เพื่อหาผลรวมของเลขคู่ตั้งแต่ 2 ถึง 10 (2, 4, 6, 8, 10) และพิมพ์ผลรวมออกมาทางหน้าจอ:",
            blocks: [
                "total = 0",
                "for i in range(2, 11, 2):",
                "    total = total + i",
                "print(total)"
            ],
            correctOrder: [0, 1, 2, 3],
            explanation: "ขั้นตอนคือ: 1. กำหนดค่าเริ่มต้นของผลรวมเป็น 0 (total = 0) 2. สร้าง loop ดึงตัวเลขคู่โดยเริ่มที่ 2 สิ้นสุดก่อน 11 (คือถึง 10) และขยับทีละ 2 ค่า (range(2, 11, 2)) 3. ในลูปนำค่า i มาบวกสะสมลง total 4. หลังจบลูปปริ้นผลรวมลัพธ์"
        }
    ],
    m2: [
        {
            type: "choice",
            bloom: "Remembering (ความจำ)",
            question: "1. โครงสร้างข้อมูลแบบใดในภาษา Python ที่มีคุณสมบัติ 'ไม่สามารถเปลี่ยนค่าและจำนวนสมาชิกภายในหลังจากสร้างขึ้นมาได้' (Immutable)?",
            options: [
                "List",
                "Tuple",
                "Dictionary",
                "Set"
            ],
            answer: 1,
            explanation: "Tuple คือตัวแปรประเภทรายการที่มีสัญลักษณ์คือวงเล็บโค้ง () ซึ่งถูกออกแบบมาให้ปลอดภัยจากการแก้ไขข้อมูล (Immutable)"
        },
        {
            type: "choice",
            bloom: "Understanding (ความเข้าใจ)",
            question: "2. ผลลัพธ์ของคำสั่งพิมพ์ช่วงข้อมูล (Slicing) นี้คืออะไร?<br><pre style='background:#011627; padding:12px; border-radius:6px; color:#e2e8f0; margin-top:10px;'><code>items = [10, 20, 30, 40, 50]
print(items[1:4])</code></pre>",
            options: [
                "[10, 20, 30]",
                "[20, 30, 40]",
                "[20, 30, 40, 50]",
                "[10, 20, 30, 40]"
            ],
            answer: 1,
            explanation: "ดัชนีเริ่มต้นที่ 1 (คือ 20) และจะดึงไปจนถึงตัวก่อนดัชนีสุดท้ายที่ระบุ (ตัวก่อนดัชนี 4 คือดัชนี 3 ซึ่งคือ 40) ดังนั้นผลลัพธ์จึงได้ [20, 30, 40]"
        },
        {
            type: "text",
            bloom: "Applying (การประยุกต์ใช้)",
            question: "3. หากมีลิสต์ตัวแปรชื่อ <code style='background:#011627; padding:4px; border-radius:4px; color:#e2e8f0;'>todo = ['Homework']</code> จงพิมพ์คำสั่งเพื่อเพิ่มค่าสมาชิกตัวใหม่ชื่อข้อความ 'Quiz' เข้าไปต่อท้ายลิสต์ตัวแปรนี้:",
            placeholder: "พิมพ์คำสั่งตัวแปรและการเรียกใช้ฟังก์ชันตรงนี้ (เช่น x.append('val'))",
            answer: "todo.append('Quiz')",
            explanation: "คำสั่งในการใส่สมาชิกตัวใหม่ต่อท้ายลิสต์ คือ การเรียกใช้งานเมธอด .append() บนอ็อบเจกต์ลิสต์นั้น"
        },
        {
            type: "choice",
            bloom: "Analyzing (การวิเคราะห์)",
            question: "4. เมื่อรันโค้ดด้านล่าง ผลลัพธ์ค่าที่ได้จากตัวแปร final_val คืออะไร?<br><pre style='background:#011627; padding:12px; border-radius:6px; color:#e2e8f0; margin-top:10px;'><code>data = {
    'banana': 20,
    'apple': 50,
    'banana': 35
}
final_val = data['banana']</code></pre>",
            options: [
                "20",
                "35",
                "เกิดข้อผิดพลาด Syntax Error เนื่องจากคีย์ซ้ำกัน",
                "55 (ผลรวมของ 20 + 35)"
            ],
            answer: 1,
            explanation: "ใน Dictionary คีย์ (Key) จะต้องเป็นค่าที่ไม่ซ้ำกัน หากมีการใส่คีย์เดิมซ้ำลงไป ค่าอันหลังสุด (35) จะวิ่งไปเขียนทับค่าตัวเก่า (20) ทันที"
        },
        {
            type: "choice",
            bloom: "Evaluating (การประเมินค่า)",
            question: "5. สมมติว่าต้องการเก็บพิกัด GPS ละติจูดและลองจิจูดของมหาวิทยาลัย ซึ่งเป็นค่าคงที่ไม่ต้องขยับเขยื้อน คุณควรเลือกโครงสร้างข้อมูลใดเก็บเพื่อประสิทธิภาพสูงสุดและความปลอดภัยของข้อมูล?",
            options: [
                "ใช้ List เก็บพิกัด เนื่องจากแก้ไขภายหลังได้สะดวก",
                "ใช้ Tuple เก็บพิกัด เนื่องจากป้องกันการเผลอแก้ไข และรวดเร็วกว่าในระดับหน่วยความจำ",
                "ใช้ Dictionary เก็บโดยแยกข้อมูลแต่ละหลักเป็นคีย์ละตัวแปร",
                "ใช้ตัวแปร String เชื่อมตัวเลขละติจูด-ลองจิจูดเข้าด้วยกัน"
            ],
            answer: 1,
            explanation: "ข้อมูลที่มีลักษณะคงที่ ปลอดภัยจากการทับข้อมูล และใช้พื้นที่จำกัด ควรเลือกใช้ Tuple ซึ่งเป็นทางเลือกที่ดีที่สุดตามสถาปัตยกรรมโปรแกรม"
        },
        {
            type: "parsons",
            bloom: "Creating (การสร้างสรรค์)",
            question: "6. (แบบฝึกหัดต่อบล็อก) จงเรียงลำดับโค้ดในการสร้างพจนานุกรมราคาสินค้า และวนลูปดึงเฉพาะชื่อสินค้าที่มีราคามากกว่า 40 บาท ออกมาแสดงผล:",
            blocks: [
                "products = {'pen': 15, 'notebook': 45, 'bag': 120}",
                "for name, price in products.items():",
                "    if price > 40:",
                "        print(name)"
            ],
            correctOrder: [0, 1, 2, 3],
            explanation: "การเขียนขั้นตอนที่ถูกต้อง: 1. สร้าง Dictionary สินค้า 2. สั่งวนลูปโดยดึงคีย์คู่ค่าด้วย .items() 3. เปรียบเทียบตรวจสอบหากราคาเกิน 40 4. สั่งปริ้นแสดงผลชื่อสินค้าตัวนั้น"
        }
    ],
    m3: [
        {
            type: "choice",
            bloom: "Remembering (ความจำ)",
            question: "1. คีย์เวิร์ดใดในภาษา Python ที่ใช้สำหรับขึ้นต้นการประกาศสร้างฟังก์ชันการทำงาน?",
            options: [
                "function",
                "def",
                "func",
                "define"
            ],
            answer: 1,
            explanation: "ภาษา Python ใช้คีย์เวิร์ด def (ย่อมาจาก define) ในการเริ่มเขียนคำจำกัดความฟังก์ชันใหม่"
        },
        {
            type: "choice",
            bloom: "Understanding (ความเข้าใจ)",
            question: "2. ผลลัพธ์จากการรันโปรแกรมด้านล่างนี้คืออะไร?<br><pre style='background:#011627; padding:12px; border-radius:6px; color:#e2e8f0; margin-top:10px;'><code>def add_ten(x):
    return x + 10

result = add_ten(5)
print(result)</code></pre>",
            options: [
                "10",
                "15",
                "ไม่มีการพิมพ์ผลลัพธ์ใดๆ (ไม่มี Output)",
                "เกิดข้อผิดพลาด Syntax Error"
            ],
            answer: 1,
            explanation: "ฟังก์ชันรับค่าอาร์กิวเมนต์ 5 เข้าไปยังตัวแปรพารามิเตอร์ x และคำนวณ 5 + 10 = 15 แล้วใช้ return ส่งค่า 15 กลับมาเก็บไว้ใน result จากนั้นฟังก์ชัน print(result) จึงพิมพ์ค่า 15 ออกมา"
        },
        {
            type: "text",
            bloom: "Applying (การประยุกต์ใช้)",
            question: "3. เติมคำสั่งคีย์เวิร์ดในช่องว่างเพื่อระบุการส่งค่าตัวแปร score กลับออกไปนอกฟังก์ชัน:<br><pre style='background:#011627; padding:12px; border-radius:6px; color:#e2e8f0; margin-top:10px;'><code>def check_score():
    score = 100
    [ช่องว่าง] score</code></pre>",
            placeholder: "พิมพ์คีย์เวิร์ดที่ถูกต้อง (ตัวพิมพ์เล็กทั้งหมด)",
            answer: "return",
            explanation: "คำสั่งที่จะส่งคืนค่าของฟังก์ชันกลับออกไปใช้ภายนอกคือคำสั่ง return"
        },
        {
            type: "choice",
            bloom: "Analyzing (การวิเคราะห์)",
            question: "4. เมื่อพิจารณาโค้ดด้านล่างนี้ จะเกิดข้อผิดพลาดประเภทใดเมื่อรันคำสั่งบรรทัดที่ 6?<br><pre style='background:#011627; padding:12px; border-radius:6px; color:#e2e8f0; margin-top:10px;'><code># บรรทัดที่ 1
def calculate():
    num = 10
calculate()
# บรรทัดที่ 6
print(num)</code></pre>",
            options: [
                "ไม่มี Error และแสดงผลลัพธ์ค่า 10",
                "NameError เนื่องจากตัวแปร num เป็นตัวแปรประเภท Local ใช้งานได้เฉพาะในฟังก์ชันเท่านั้น",
                "TypeError เนื่องจากฟังก์ชัน calculate() ไม่ได้ส่งค่ากลับมา",
                "ValueError เนื่องจากเรียกใช้ตัวแปรผิดเวลา"
            ],
            answer: 1,
            explanation: "ตัวแปร num ถูกประกาศภายในฟังก์ชัน calculate() ทำให้มีสถานะเป็น Local Variable ดำเนินการใช้งานได้เฉพาะขอบเขตด้านในเท่านั้น ด้านนอกจึงเกิด NameError เพราะไม่รู้จักตัวแปรนี้"
        },
        {
            type: "choice",
            bloom: "Evaluating (การประเมินค่า)",
            question: "5. พิจารณาฟังก์ชันคำนวณราคาสินค้ารวมภาษีมูลค่าเพิ่ม (VAT 7%):<br><pre style='background:#011627; padding:12px; border-radius:6px; color:#e2e8f0; margin-top:10px;'><code># รูปแบบ A
def vat_calc(price):
    return price + (price * 0.07)

# รูปแบบ B
def vat_calc(price, rate=0.07):
    return price + (price * rate)</code></pre><br>แนวทางใดถือเป็นการออกแบบที่ยืดหยุ่นและรองรับอนาคตได้ดีกว่ากัน?",
            options: [
                "รูปแบบ A ดีกว่า เพราะพิมพ์โค้ดสั้นกว่าและรวดเร็วกว่า",
                "รูปแบบ B ดีกว่า เพราะกำหนดค่าดีฟอลต์ (Default Parameter) อัตโนมัติเป็น 7% แต่ผู้ใช้ยังเลือกเปลี่ยนอัตราภาษีได้ หากนโยบายภาษีเปลี่ยนแปลงในอนาคต",
                "ทั้งคู่มีค่าเท่ากันและไม่มีข้อดีเด่นที่แตกต่างชัดเจน",
                "รูปแบบ A ดีกว่า เพราะช่วยลดความเสี่ยงที่โปรแกรมเมอร์จะสับสนส่งค่าอาร์กิวเมนต์ที่สองผิดพลาด"
            ],
            answer: 1,
            explanation: "รูปแบบ B มีความยืดหยุ่น (Flexibility) ดีกว่ามาก เพราะรองรับค่าภาษีเริ่มต้น แต่ก็เปิดโอกาสให้แก้ไขได้ทันทีโดยไม่ต้องไปแก้ขอดไส้ในฟังก์ชันเมื่อกฎหมายเปลี่ยนภาษี"
        },
        {
            type: "parsons",
            bloom: "Creating (การสร้างสรรค์)",
            question: "6. (แบบฝึกหัดต่อบล็อก) จงเรียงลำดับบล็อกโค้ดด้านล่าง เพื่อสร้างฟังก์ชันสำหรับตรวจคะแนนว่านักเรียนสอบผ่าน (Pass) หรือไม่ (เกณฑ์ผ่านคือ 50 คะแนนขึ้นไป):",
            blocks: [
                "def check_exam(score):",
                "    if score >= 50:",
                "        return 'Pass'",
                "    else:",
                "        return 'Fail'"
            ],
            correctOrder: [0, 1, 2, 3, 4],
            explanation: "ลำดับการทำงานคือ: 1. นิยามฟังก์ชันรับพารามิเตอร์ score 2. ตรวจสอบเงื่อนไขว่าคะแนนมากกว่าหรือเท่ากับ 50 3. หากเข้าเงื่อนไขให้รีเทิร์น 'Pass' 4. นอกเหนือจากนั้น (else) 5. ให้ส่งรีเทิร์นค่ากลับเป็น 'Fail'"
        }
    ],
    m4: [
        {
            type: "choice",
            bloom: "Remembering (ความจำ)",
            question: "1. การเปิดไฟล์ในภาษา Python เพื่อทำการ 'เขียนเนื้อหาใหม่ทับเนื้อหาเดิมทั้งหมด' (Overwriting) จะต้องระบุโหมดการเปิดไฟล์ใดลงในฟังก์ชัน open()?",
            options: [
                "'r'",
                "'w'",
                "'a'",
                "'x'"
            ],
            answer: 1,
            explanation: "โหมด 'w' ย่อมาจาก Write ใช้สำหรับการเขียนทับข้อมูลใหม่ทั้งหมด หากไฟล์เดิมยังไม่เคยมี ระบบจะทำการสร้างขึ้นให้ใหม่ทันที"
        },
        {
            type: "choice",
            bloom: "Understanding (ความเข้าใจ)",
            question: "2. เพราะเหตุใดนิสิตจึงควรเขียนโค้ดเปิดไฟล์ด้วยคำสั่ง with open() แทนการเรียกใช้งาน open() และ f.close() แบบธรรมดา?",
            options: [
                "เพราะ with open() สามารถเปิดหลายไฟล์พร้อมกันในเวลาเดียวได้เร็วกว่า",
                "เพราะ Python จะช่วยปิดการเปิดไฟล์แบบอัติโนมัติ (Auto Close) เมื่ออยู่นอกบล็อกย่อหน้า ป้องกันการเกิดไฟล์พังหรือค้างในระบบแชร์พอร์ต",
                "เพราะ with open() ทำให้อ่านไฟล์ประเภทรูปภาพและเสียงได้ดีขึ้น",
                "เพราะ with open() มีเพียงอย่างเดียวที่สามารถใช้โหมดเขียนไฟล์ ('w') ได้"
            ],
            answer: 1,
            explanation: "Context Manager 'with' ช่วยให้มั่นใจได้ว่าระบบปิดการเชื่อมต่อทรัพยากรไฟล์ให้เองทันทีเมื่อสิ้นสุดการทำงาน ไม่ว่าโค้ดด้านในจะเกิด Error หรือไม่ก็ตาม"
        },
        {
            type: "text",
            bloom: "Applying (การประยุกต์ใช้)",
            question: "3. เติมคำสั่งโครงสร้างจัดการข้อผิดพลาดในช่องว่าง เพื่อดักจับปัญหาที่เกิดขึ้นไม่ให้ตัวระบบแอปพลิเคชันค้างลงขณะป้อนข้อมูล:<br><pre style='background:#011627; padding:12px; border-radius:6px; color:#e2e8f0; margin-top:10px;'><code>[ช่องว่าง]:
    num = int(input())
except ValueError:
    print('กรุณาป้อนเฉพาะตัวเลข')</code></pre>",
            placeholder: "พิมพ์คำหลักที่ถูกต้องตรงนี้ (ตัวพิมพ์เล็กทั้งหมด)",
            answer: "try",
            explanation: "โครงสร้างดักจับข้อผิดพลาดจะเริ่มต้นตรวจสอบด้วยบล็อกคำสั่ง 'try:' เสมอ"
        },
        {
            type: "choice",
            bloom: "Analyzing (การวิเคราะห์)",
            question: "4. เมื่อรันโค้ดชุดนี้ จะพิมพ์ข้อความใดออกทางหน้าต่าง Console?<br><pre style='background:#011627; padding:12px; border-radius:6px; color:#e2e8f0; margin-top:10px;'><code>try:
    x = 10 / 0
except ZeroDivisionError:
    print('A')
except Exception:
    print('B')
finally:
    print('C')</code></pre>",
            options: [
                "A",
                "A ตามด้วย C",
                "B ตามด้วย C",
                "A ตามด้วย B และ C"
            ],
            answer: 1,
            explanation: "คำสั่ง 10 / 0 ส่งผลให้เกิด ZeroDivisionError ทำให้ข้ามไปรันที่ except ตัวแรก ซึ่งพิมพ์ 'A' จากนั้นไม่ทำ except ตัวอื่น แต่บล็อก finally จะต้องทำงานเสมอเมื่อสิ้นสุด จึงพิมพ์ 'C' ด้วย สรุปได้เป็น A และ C"
        },
        {
            type: "choice",
            bloom: "Evaluating (การประเมินค่า)",
            question: "5. พิจารณาโค้ดดักจับข้อผิดพลาดในการเปิดไฟล์ 2 แบบ:<br><pre style='background:#011627; padding:12px; border-radius:6px; color:#e2e8f0; margin-top:10px;'><code># แบบที่ 1
try:
    with open('info.txt', 'r') as f:
        data = f.read()
except Exception:
    print('Error!')

# แบบที่ 2
try:
    with open('info.txt', 'r') as f:
        data = f.read()
except FileNotFoundError:
    print('ไม่พบไฟล์ที่ระบุ')
except PermissionError:
    print('ไม่มีสิทธิ์เข้าถึงไฟล์นี้')</code></pre><br>แนวทางใดคือวิธีการเขียนที่ดีที่สุดตามมาตรฐานอุตสาหกรรมซอฟต์แวร์?",
            options: [
                "แบบที่ 1 ดีกว่า เพราะมีขนาดย่อกระชับ ไม่ยุ่งยากซับซ้อน",
                "แบบที่ 2 ดีกว่า เพราะระบุชนิดของปัญหาเจาะจง (Specific Exception) ทำให้แสดงข้อมูลช่วยเหลือแก้ไขปัญหาแก่ผู้ใช้งานได้อย่างแม่นตรงประเด็น",
                "ไม่มีการเขียนแบบใดดีกว่า ขึ้นอยู่กับว่าไฟล์มีขนาดเท่าใด",
                "ควรยกเลิกการใช้ Try-Except ไปเลย เพราะมีโอกาสทำให้โปรแกรมช้าลงมาก"
            ],
            answer: 1,
            explanation: "แนวปฏิบัติที่ดีของการเขียนโปรแกรมคือการระบุข้อผิดพลาดเฉพาะตัว (Specific Exceptions) เพื่อให้ตัวโปรแกรมตอบสนองแก้ปัญหาได้ตรงเหตุการณ์ ไม่ใช่ดักคลุมจักรวาลแบบ Exception ทั่วไป"
        },
        {
            type: "parsons",
            bloom: "Creating (การสร้างสรรค์)",
            question: "6. (แบบฝึกหัดต่อบล็อก) จงเรียงลำดับขั้นตอนโค้ดเพื่อเปิดอ่านไฟล์ชื่อ 'note.txt' และดักจับความผิดพลาดกรณีหาตัวไฟล์ในคอมพิวเตอร์ไม่เจอ (FileNotFoundError) ให้พ่นเตือนผู้ใช้:",
            blocks: [
                "try:",
                "    with open('note.txt', 'r') as f:",
                "        print(f.read())",
                "except FileNotFoundError:",
                "    print('ไม่พบไฟล์ดังกล่าวในโฟลเดอร์')"
            ],
            correctOrder: [0, 1, 2, 3, 4],
            explanation: "ลำดับที่ถูกต้อง: 1. ใช้ try เพื่อทดสอบโค้ดที่อาจเสี่ยงเออเรอร์ 2. ใช้ with open เปิดไฟล์ในโหมดอ่าน 3. แสดงเนื้อหาที่ดึงได้ 4. วางบล็อกดักจับ FileNotFoundError 5. พิมพ์แจ้งเตือนว่าไม่เจอดังกล่าว"
        }
    ]
};
