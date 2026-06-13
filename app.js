/* PyLearn Main Application Controller & Compiler Engine */

// Global Application State
let currentState = {
    section: 'dashboard', // dashboard, lesson, quiz, playground, certificate
    activeModuleId: null, // m1, m2, m3, m4
    activeLessonId: null, // e.g. intro, operators, etc.
    activeQuizModuleId: null
};

// User Progress Structure (stored in LocalStorage)
let userProgress = {
    completedLessons: [], // list of keys "module_lesson", e.g. "m1_intro"
    passedQuizzes: [] // list of keys "m1", "m2", etc.
};

// List of all lessons for tracking completion percentages
const allLessonKeys = [
    'm1_intro', 'm1_operators', 'm1_conditionals', 'm1_loops',
    'm2_lists', 'm2_tuples', 'm2_dicts',
    'm3_def', 'm3_args', 'm3_return',
    'm4_files', 'm4_errors'
];
const totalMilestones = allLessonKeys.length + 4; // 12 lessons + 4 quizzes = 16 milestones

// Initialize the Application
document.addEventListener('DOMContentLoaded', () => {
    loadProgress();
    setupEventListeners();
    renderDashboardProgress();
    updateGlobalProgress();
    
    // Default: Show Dashboard
    switchSection('dashboard');
    
    // Set certificate date to current date
    const dateOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('cert-date-string').innerText = new Date().toLocaleDateString('th-TH', dateOptions);
});

// Load progress from LocalStorage
function loadProgress() {
    const saved = localStorage.getItem('pylearn_progress');
    if (saved) {
        try {
            userProgress = JSON.parse(saved);
        } catch (e) {
            console.error("Error loading progress, resetting", e);
        }
    }
}

// Save progress to LocalStorage
function saveProgress() {
    localStorage.setItem('pylearn_progress', JSON.stringify(userProgress));
    updateGlobalProgress();
    renderDashboardProgress();
    updateSidebarIcons();
}

// Calculate progress and update UI elements
function updateGlobalProgress() {
    let completedCount = userProgress.completedLessons.length + userProgress.passedQuizzes.length;
    let percentage = Math.round((completedCount / totalMilestones) * 100);
    if (percentage > 100) percentage = 100;
    
    // Update Sidebar Widget
    document.getElementById('global-progress-percent').innerText = `${percentage}%`;
    document.getElementById('global-progress-fill').style.width = `${percentage}%`;
    
    // Update Rank
    let rank = "Novice Coder (ปี 1 มือใหม่)";
    if (percentage >= 25 && percentage < 50) rank = "Variables Ninja (ผู้เชี่ยวชาญตัวแปร)";
    else if (percentage >= 50 && percentage < 75) rank = "Logic Master (ปรมาจารย์ตรรกะ)";
    else if (percentage >= 75 && percentage < 100) rank = "Python Knight (อัศวินไพธอน)";
    else if (percentage === 100) rank = "Code Wizard (พ่อมดโปรแกรมมิ่ง) 🧙‍♂️";
    
    document.getElementById('rank-title').innerText = rank;
    
    // Manage Certificate Lock State
    const certNav = document.getElementById('cert-nav-item');
    if (percentage === 100) {
        certNav.classList.remove('locked');
        const lockIcon = certNav.querySelector('.lock-icon');
        if (lockIcon) {
            lockIcon.className = 'fa-solid fa-unlock text-success';
        }
        document.getElementById('cert-locked-view').classList.add('hidden');
        document.getElementById('cert-unlocked-view').classList.remove('hidden');
    } else {
        certNav.classList.add('locked');
        const lockIcon = certNav.querySelector('.lock-icon');
        if (lockIcon) {
            lockIcon.className = 'fa-solid fa-lock lock-icon';
        }
        document.getElementById('cert-progress-text').innerText = `${percentage}%`;
        document.getElementById('cert-progress-fill').style.width = `${percentage}%`;
        document.getElementById('cert-locked-view').classList.remove('hidden');
        document.getElementById('cert-unlocked-view').classList.add('hidden');
    }
}

// Render progress info on Dashboard cards
function renderDashboardProgress() {
    const modules = {
        m1: ['intro', 'operators', 'conditionals', 'loops'],
        m2: ['lists', 'tuples', 'dicts'],
        m3: ['def', 'args', 'return'],
        m4: ['files', 'errors']
    };
    
    for (let mId in modules) {
        let total = modules[mId].length + 1; // lessons + 1 quiz
        let completed = 0;
        
        modules[mId].forEach(lId => {
            if (userProgress.completedLessons.includes(`${mId}_${lId}`)) {
                completed++;
            }
        });
        
        if (userProgress.passedQuizzes.includes(mId)) {
            completed++;
        }
        
        let pct = Math.round((completed / total) * 100);
        
        // Update Card Progress UI
        const pctEl = document.getElementById(`${mId}-progress-pct`);
        const fillEl = document.getElementById(`${mId}-progress-fill`);
        if (pctEl && fillEl) {
            pctEl.innerText = `${pct}%`;
            fillEl.style.width = `${pct}%`;
        }
    }
}

// Checkmarks inside sidebar nav
function updateSidebarIcons() {
    // Loop through all lesson items and check if completed
    document.querySelectorAll('.lesson-item').forEach(item => {
        let mId = item.getAttribute('data-module');
        let lId = item.getAttribute('data-lesson');
        let key = `${mId}_${lId}`;
        
        if (userProgress.completedLessons.includes(key)) {
            item.classList.add('completed');
            item.querySelector('i').className = 'fa-solid fa-circle-check text-success';
        } else {
            item.classList.remove('completed');
            item.querySelector('i').className = 'fa-regular fa-circle-play';
        }
    });

    // Check quiz checkmarks
    document.querySelectorAll('.quiz-item').forEach(item => {
        let mId = item.getAttribute('data-module');
        if (userProgress.passedQuizzes.includes(mId)) {
            item.querySelector('i').className = 'fa-solid fa-circle-check text-success';
        } else {
            item.querySelector('i').className = 'fa-solid fa-circle-question text-warning';
        }
    });
}

// Set up UI navigation clicks
function setupEventListeners() {
    // 1. Sidebar Nav Item Clicks
    document.querySelectorAll('.sidebar-nav .nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            if (item.classList.contains('locked')) {
                // Shake effect or warning
                alert("กรุณาเรียนให้จบครบ 100% และผ่านแบบทดสอบทั้งหมดก่อน จึงจะเข้าถึงส่วนนี้ได้!");
                return;
            }
            
            const target = item.getAttribute('data-target');
            if (target === 'lesson') {
                const mId = item.getAttribute('data-module');
                const lId = item.getAttribute('data-lesson');
                loadLesson(mId, lId);
            } else if (target === 'quiz') {
                const mId = item.getAttribute('data-module');
                loadQuiz(mId);
            } else {
                switchSection(target);
            }
            
            // Highlight active nav item
            document.querySelectorAll('.sidebar-nav .nav-item').forEach(n => n.classList.remove('active'));
            item.classList.add('active');
            
            // Close mobile sidebar if open
            document.getElementById('sidebar').classList.remove('open');
        });
    });

    // 2. Expand/Collapse Module Headers
    document.querySelectorAll('.module-header').forEach(header => {
        header.addEventListener('click', () => {
            const moduleWrapper = header.parentElement;
            moduleWrapper.classList.toggle('expanded');
        });
    });

    // 3. Mobile Hamburger Menu Toggle
    document.getElementById('mobile-toggle-btn').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('open');
    });

    // 4. Dashboard Card buttons
    document.querySelectorAll('.start-module-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const mId = btn.getAttribute('data-module');
            const lessons = {
                m1: 'intro',
                m2: 'lists',
                m3: 'def',
                m4: 'files'
            };
            loadLesson(mId, lessons[mId]);
            
            // Automatically expand the sidebar module header
            const header = document.querySelector(`.module-header[data-module="${mId}"]`);
            if (header) {
                header.parentElement.classList.add('expanded');
            }
        });
    });

    // 5. Lesson Previous and Next Buttons
    document.getElementById('btn-prev-lesson').addEventListener('click', () => {
        navigateLesson(-1);
    });
    document.getElementById('btn-next-lesson').addEventListener('click', () => {
        navigateLesson(1);
    });

    // 6. Quiz Action Buttons
    document.getElementById('btn-submit-quiz').addEventListener('click', submitQuizAnswers);
    document.getElementById('btn-reset-quiz').addEventListener('click', resetQuizState);
    document.getElementById('btn-result-action').addEventListener('click', handleQuizResultAction);

    // 7. Playground Action Buttons
    document.getElementById('btn-clear-editor').addEventListener('click', () => {
        document.getElementById('code-editor-textarea').value = '';
        updateLineNumbers();
    });
    
    document.getElementById('btn-reset-editor').addEventListener('click', () => {
        document.getElementById('code-editor-textarea').value = `# พิมพ์โค้ด Python ของคุณที่นี่...\nprint('สวัสดีปี 1! ยินดีต้อนรับสู่การเขียนโค้ด')\nx = 10\ny = 20\nprint('ผลรวม x + y =', x + y)`;
        updateLineNumbers();
    });

    document.getElementById('btn-run-code').addEventListener('click', runPythonCodeInTerminal);
    
    // Editor Textarea line numbers auto-grow
    const textarea = document.getElementById('code-editor-textarea');
    textarea.addEventListener('input', updateLineNumbers);
    textarea.addEventListener('keydown', handleTabKey);

    // 8. Certificate Page Realtime Name Update
    const nameInput = document.getElementById('cert-student-name');
    nameInput.addEventListener('input', (e) => {
        document.getElementById('cert-display-name').innerText = e.target.value || "ชื่อ - นามสกุล ของคุณ";
    });

    // 9. Print / Download Certificate Button
    document.getElementById('btn-print-cert').addEventListener('click', () => {
        window.print();
    });

    document.getElementById('btn-back-to-learning').addEventListener('click', () => {
        switchSection('dashboard');
    });

    // Close Hint Modal
    document.querySelector('.close-modal-btn').addEventListener('click', () => {
        document.getElementById('hint-modal').classList.add('hidden');
    });
}

// Router switcher helper
function switchSection(sectionId) {
    currentState.section = sectionId;
    
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(sec => {
        sec.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(`section-${sectionId}`);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Sync active class in sidebar if matched
    document.querySelectorAll('.sidebar-nav .nav-item').forEach(item => {
        if (item.getAttribute('data-target') === sectionId && !item.classList.contains('lesson-item') && !item.classList.contains('quiz-item')) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Reset breadcrumbs
    if (sectionId === 'dashboard') {
        setBreadcrumbs('แดชบอร์ด', 'หน้าหลักการเรียนรู้');
    } else if (sectionId === 'playground') {
        setBreadcrumbs('เครื่องมือฝึกฝน', 'Python Code Playground');
    } else if (sectionId === 'certificate') {
        setBreadcrumbs('รางวัลความสำเร็จ', 'เกียรติบัตรเรียนจบการศึกษา');
    }
    
    updateSidebarIcons();
}

function setBreadcrumbs(modTitle, lesTitle) {
    document.getElementById('breadcrumb-module').innerText = modTitle;
    document.getElementById('breadcrumb-lesson').innerText = lesTitle;
}

// Load a specific lesson into the viewer
function loadLesson(moduleId, lessonId) {
    if (!lessonsData[moduleId] || !lessonsData[moduleId].lessons[lessonId]) return;
    
    currentState.section = 'lesson';
    currentState.activeModuleId = moduleId;
    currentState.activeLessonId = lessonId;
    
    const moduleInfo = lessonsData[moduleId];
    const lessonInfo = moduleInfo.lessons[lessonId];
    
    // Render HTML content
    document.getElementById('lesson-html-container').innerHTML = lessonInfo.content;
    
    // Sync Breadcrumbs
    setBreadcrumbs(moduleInfo.title, lessonInfo.title);
    
    // Show section
    switchSection('lesson');
    
    // Mark as completed immediately
    const key = `${moduleId}_${lessonId}`;
    if (!userProgress.completedLessons.includes(key)) {
        userProgress.completedLessons.push(key);
        saveProgress();
    }
    
    // Focus active lesson item in sidebar
    document.querySelectorAll('.sidebar-nav .nav-item').forEach(n => {
        n.classList.remove('active');
        if (n.getAttribute('data-module') === moduleId && n.getAttribute('data-lesson') === lessonId) {
            n.classList.add('active');
        }
    });

    // Scroll container to top
    document.getElementById('lesson-html-container').scrollTop = 0;
}

// Navigate lesson (Previous / Next)
function navigateLesson(direction) {
    const modules = {
        m1: ['intro', 'operators', 'conditionals', 'loops'],
        m2: ['lists', 'tuples', 'dicts'],
        m3: ['def', 'args', 'return'],
        m4: ['files', 'errors']
    };
    
    const moduleKeys = ['m1', 'm2', 'm3', 'm4'];
    let currentMIdx = moduleKeys.indexOf(currentState.activeModuleId);
    let lessonsList = modules[currentState.activeModuleId];
    let currentLIdx = lessonsList.indexOf(currentState.activeLessonId);
    
    if (direction === 1) {
        // Next
        if (currentLIdx < lessonsList.length - 1) {
            // Next lesson in current module
            loadLesson(currentState.activeModuleId, lessonsList[currentLIdx + 1]);
        } else {
            // Reached end of lessons, prompt to take Quiz
            if (confirm("คุณอ่านบทเรียนหัวข้อนี้ครบถ้วนแล้ว! ต้องการทำแบบทดสอบเพื่อเก็บคะแนนและปลดล็อกบทเรียนถัดไปหรือไม่?")) {
                loadQuiz(currentState.activeModuleId);
            }
        }
    } else {
        // Previous
        if (currentLIdx > 0) {
            loadLesson(currentState.activeModuleId, lessonsList[currentLIdx - 1]);
        } else {
            // First lesson, go back to dashboard
            switchSection('dashboard');
        }
    }
}

// Global hook to open code snippet in playground
window.loadCodeInPlayground = function(code) {
    switchSection('playground');
    document.getElementById('code-editor-textarea').value = code;
    updateLineNumbers();
    
    // Clear terminal and print ready status
    document.getElementById('terminal-stdout').innerHTML = 'โค้ดบทเรียนถูกโหลดเข้ามาในระบบ Sandbox แล้ว คลิก "รันโปรแกรม (Run)" เพื่อทำงาน.';
    document.getElementById('variables-monitor-body').innerHTML = `<tr><td colspan="3" class="no-vars">รันโปรแกรมเพื่อตรวจสอบความแปรผันของตัวแปร</td></tr>`;
};

// Editor UI Utilities
function updateLineNumbers() {
    const textarea = document.getElementById('code-editor-textarea');
    const lines = textarea.value.split('\n');
    const lineNumbersContainer = document.getElementById('editor-line-numbers');
    
    let html = '';
    for (let i = 1; i <= Math.max(lines.length, 1); i++) {
        html += `<span>${i}</span>`;
    }
    lineNumbersContainer.innerHTML = html;
}

function handleTabKey(e) {
    if (e.key === 'Tab') {
        e.preventDefault();
        const start = this.selectionStart;
        const end = this.selectionEnd;

        // Insert 4 spaces
        this.value = this.value.substring(0, start) + "    " + this.value.substring(end);

        // Put caret at right position
        this.selectionStart = this.selectionEnd = start + 4;
        updateLineNumbers();
    }
}

// -------------------------------------------------------------
// COMPILER RUNTIME SIMULATION SECTION (THE SECRETS!)
// -------------------------------------------------------------
function translateExpression(expr) {
    let s = expr.trim();
    
    // Replace boolean literals
    s = s.replace(/\bTrue\b/g, 'true');
    s = s.replace(/\bFalse\b/g, 'false');
    s = s.replace(/\bNone\b/g, 'null');
    
    // Replace logic operators
    s = s.replace(/\band\b/g, '&&');
    s = s.replace(/\bor\b/g, '||');
    s = s.replace(/\bnot\b/g, '!');
    
    // Replace dictionary prototypes
    s = s.replace(/\.items\(\)/g, '._items()');
    s = s.replace(/\.keys\(\)/g, '._keys()');
    s = s.replace(/\.values\(\)/g, '._values()');
    
    // Python slices syntax, e.g. items[1:4] -> items.slice(1, 4)
    // Replace name[start:stop]
    s = s.replace(/([a-zA-Z_][a-zA-Z0-9_]*)\[\s*([^\]:]*)?\s*:\s*([^\]:]*)?\s*\]/g, (match, arrayName, start, end) => {
        let jsStart = start ? start.trim() : '0';
        let jsEnd = end ? end.trim() : 'undefined';
        return `${arrayName}.slice(${jsStart}, ${jsEnd})`;
    });

    // Replace Python operators with safe division, modulus and exponents
    // ** -> Math.pow
    s = s.replace(/([a-zA-Z0-9_\(\)\[\]\.\'\"]+)\s*\*\*\s*([a-zA-Z0-9_\(\)\[\]\.\'\"]+)/g, 'Math.pow($1, $2)');
    
    // // -> _pyFloorDivide
    s = s.replace(/([a-zA-Z0-9_\(\)\[\]\.\'\"]+)\s*\/\/\s*([a-zA-Z0-9_\(\)\[\]\.\'\"]+)/g, '_pyFloorDivide($1, $2)');
    
    // / -> _pyDivide
    s = s.replace(/([a-zA-Z0-9_\(\)\[\]\.\'\"]+)\s*\/\s*([a-zA-Z0-9_\(\)\[\]\.\'\"]+)/g, '_pyDivide($1, $2)');
    
    // % -> _pyMod
    s = s.replace(/([a-zA-Z0-9_\(\)\[\]\.\'\"]+)\s*%\s*([a-zA-Z0-9_\(\)\[\]\.\'\"]+)/g, '_pyMod($1, $2)');
    
    return s;
}

function compilePythonToJS(pyCode) {
    const lines = pyCode.split('\n');
    let jsCode = '';
    let indentStack = [0];
    let declaredVars = new Set();
    let tryBlocks = []; // track try block details: { indent: number, catchOpened: boolean }
    
    // Standard prototypes extended to arrays
    jsCode += `
        // Extend array prototypes for Python methods
        if (!Array.prototype.append) {
            Array.prototype.append = function(item) { this.push(item); };
        }
        if (!Array.prototype.remove) {
            Array.prototype.remove = function(item) {
                const idx = this.indexOf(item);
                if (idx > -1) { this.splice(idx, 1); }
                else { throw new Error("ValueError: list.remove(x): x not in list"); }
            };
        }
        
        // Define dict prototype mock
        Object.defineProperty(Object.prototype, '_items', {
            value: function() { return Object.entries(this); },
            writable: true,
            configurable: true
        });
        Object.defineProperty(Object.prototype, '_keys', {
            value: function() { return Object.keys(this); },
            writable: true,
            configurable: true
        });
        Object.defineProperty(Object.prototype, '_values', {
            value: function() { return Object.values(this); },
            writable: true,
            configurable: true
        });

        // Safe arithmetic operations
        function _pyDivide(a, b) {
            if (b === 0) throw new Error("ZeroDivisionError: division by zero");
            return a / b;
        }
        function _pyFloorDivide(a, b) {
            if (b === 0) throw new Error("ZeroDivisionError: integer division or modulo by zero");
            return Math.floor(a / b);
        }
        function _pyMod(a, b) {
            if (b === 0) throw new Error("ZeroDivisionError: integer division or modulo by zero");
            return a % b;
        }

        // Basic output capture
        let _output = [];
        function print(...args) {
            _output.push(args.map(a => {
                if (a === null) return 'None';
                if (a === true) return 'True';
                if (a === false) return 'False';
                if (Array.isArray(a)) return '[' + a.map(val => typeof val === 'string' ? "'" + val + "'" : String(val)).join(', ') + ']';
                if (typeof a === 'object') {
                    // Python format dictionary prints
                    let entries = Object.entries(a).map(([k, v]) => {
                        let formattedKey = typeof k === 'string' ? "'" + k + "'" : k;
                        let formattedVal = typeof v === 'string' ? "'" + v + "'" : v;
                        return \`\${formattedKey}: \${formattedVal}\`;
                    });
                    return '{' + entries.join(', ') + '}';
                }
                return String(a);
            }).join(' '));
        }

        // Built-ins functions
        function type(v) {
            if (v === null) return "<class 'NoneType'>";
            if (typeof v === 'number') return v % 1 === 0 ? "<class 'int'>" : "<class 'float'>";
            if (typeof v === 'string') return "<class 'str'>";
            if (typeof v === 'boolean') return "<class 'bool'>";
            if (Array.isArray(v)) return "<class 'list'>";
            if (typeof v === 'object') return "<class 'dict'>";
            return "<class 'unknown'>";
        }
        
        function int(v) {
            let res = parseInt(v, 10);
            if (isNaN(res)) throw new Error("ValueError: invalid literal for int() with base 10: " + v);
            return res;
        }
        function float(v) {
            let res = parseFloat(v);
            if (isNaN(res)) throw new Error("ValueError: invalid literal for float(): " + v);
            return res;
        }
        function str(v) {
            if (v === null) return 'None';
            return String(v);
        }
        function len(v) {
            if (v && v.length !== undefined) return v.length;
            if (v && typeof v === 'object') return Object.keys(v).length;
            throw new Error("TypeError: object of type '" + typeof v + "' has no len()");
        }
        
        function range(start, stop, step) {
            if (stop === undefined) {
                stop = start;
                start = 0;
            }
            if (step === undefined) step = 1;
            if (step === 0) throw new Error("ValueError: range() arg 3 must not be zero");
            
            let arr = [];
            if (step > 0) {
                for (let i = start; i < stop; i += step) arr.push(i);
            } else {
                for (let i = start; i > stop; i += step) arr.push(i);
            }
            return arr;
        }

        // Basic File Mock
        let _files = {
            'info.txt': 'ระบบการศึกษาวิทยาการคอมพิวเตอร์ ยินดีต้อนรับครับ\\nนี่คือตัวอย่างไฟล์ด่านที่ 4',
            'note.txt': 'บันทึกสรุปการเขียนโปรแกรม Python 101'
        };
        
        function open(filename, mode='r') {
            return {
                write: function(data) {
                    _files[filename] = String(data);
                },
                read: function() {
                    if (!_files[filename]) {
                        throw new Error("FileNotFoundError: [Errno 2] No such file or directory: '" + filename + "'");
                    }
                    return _files[filename];
                },
                close: function() {}
            };
        }

        // Variable inspector hook
        let _variables = {};
        function _track(name, val) {
            if (typeof val === 'function') return;
            // clone arrays or objects to preserve state
            let valClone = val;
            if (Array.isArray(val)) valClone = [...val];
            else if (val && typeof val === 'object') valClone = { ...val };
            
            _variables[name] = {
                type: type(val),
                value: valClone
            };
        }
    \n`;

    for (let idx = 0; idx < lines.length; idx++) {
        let line = lines[idx];
        let trimmed = line.trim();
        
        // Handle empty or comment lines
        if (trimmed === '' || trimmed.startsWith('#')) {
            jsCode += line.replace(/#/g, '//') + '\n';
            continue;
        }

        const leadingSpaces = line.search(/\S/);
        let currentIndent = leadingSpaces;

        // Auto close indent blocks
        while (currentIndent < indentStack[indentStack.length - 1]) {
            indentStack.pop();
            jsCode += ' '.repeat(indentStack[indentStack.length - 1]) + '}\n';
        }

        // Check if we exited a try block that has open catch block
        const isExceptOrFinally = trimmed.startsWith('except') || trimmed.startsWith('finally');
        if (!isExceptOrFinally) {
            while (tryBlocks.length > 0 && tryBlocks[tryBlocks.length - 1].indent >= currentIndent) {
                let tb = tryBlocks.pop();
                if (tb.catchOpened) {
                    jsCode += ' '.repeat(tb.indent) + '}\n'; // close the catch block
                }
            }
        }

        let lineContent = trimmed;
        let isBlockHeader = false;

        if (trimmed.endsWith(':')) {
            isBlockHeader = true;
            lineContent = trimmed.slice(0, -1).trim();
        }

        let translated = lineContent;

        if (isBlockHeader) {
            if (lineContent.startsWith('if ')) {
                let cond = lineContent.substring(3).trim();
                translated = `if (${translateExpression(cond)}) {`;
                indentStack.push(currentIndent + 4);
            } else if (lineContent.startsWith('elif ')) {
                let cond = lineContent.substring(5).trim();
                translated = `else if (${translateExpression(cond)}) {`;
                indentStack.push(currentIndent + 4);
            } else if (lineContent === 'else') {
                translated = `else {`;
                indentStack.push(currentIndent + 4);
            } else if (lineContent.startsWith('for ')) {
                let forParts = lineContent.substring(4).split(/\s+in\s+/);
                let loopVar = forParts[0].trim();
                let iterable = forParts[1].trim();

                // Destructuring keys and values
                if (loopVar.includes(',')) {
                    loopVar = `[${loopVar}]`;
                }

                translated = `for (let ${loopVar} of ${translateExpression(iterable)}) {`;
                indentStack.push(currentIndent + 4);
            } else if (lineContent.startsWith('while ')) {
                let cond = lineContent.substring(6).trim();
                translated = `while (${translateExpression(cond)}) {`;
                indentStack.push(currentIndent + 4);
            } else if (lineContent.startsWith('def ')) {
                let funcDef = lineContent.substring(4).trim();
                translated = `function ${funcDef} {`;
                indentStack.push(currentIndent + 4);
            } else if (lineContent === 'try') {
                translated = `try {`;
                tryBlocks.push({ indent: currentIndent, catchOpened: false });
                indentStack.push(currentIndent + 4);
            } else if (lineContent.startsWith('except')) {
                let activeTry = tryBlocks[tryBlocks.length - 1];
                let exceptPart = lineContent.substring(6).trim();
                let errType = '';
                let errVar = '';

                if (exceptPart.includes(' as ')) {
                    let parts = exceptPart.split(' as ');
                    errType = parts[0].trim();
                    errVar = parts[1].trim();
                } else {
                    errType = exceptPart;
                }

                if (activeTry && !activeTry.catchOpened) {
                    jsCode += ' '.repeat(activeTry.indent) + '} catch (_err) {\n';
                    jsCode += ' '.repeat(activeTry.indent + 4) + 'let _handled = false;\n';
                    activeTry.catchOpened = true;
                }

                let condStr = '';
                if (errType) {
                    condStr = `!_handled && (_err.message.includes('${errType}') || _err.name === '${errType}')`;
                } else {
                    condStr = `!_handled`;
                }

                translated = `if (${condStr}) { _handled = true;`;
                if (errVar) {
                    translated += ` let ${errVar} = _err;`;
                }
                indentStack.push(currentIndent + 4);
            } else if (lineContent === 'finally') {
                let activeTry = tryBlocks[tryBlocks.length - 1];
                if (activeTry && activeTry.catchOpened) {
                    jsCode += ' '.repeat(activeTry.indent) + '}\n'; // close the catch block
                    activeTry.catchOpened = false;
                }
                translated = `finally {`;
                indentStack.push(currentIndent + 4);
            }
        } else {
            // Expression evaluation
            if (trimmed.startsWith('print(')) {
                // translate args inside print
                let inner = trimmed.substring(6, trimmed.length - 1);
                translated = `print(${translateExpression(inner)});`;
            } else if (trimmed.startsWith('return ')) {
                let retExpr = trimmed.substring(7).trim();
                translated = `return ${translateExpression(retExpr)};`;
            } else if (trimmed.startsWith('return')) {
                translated = `return;`;
            } else if (trimmed.includes('=')) {
                // Assignment parser
                let eqIdx = trimmed.indexOf('=');
                let left = trimmed.substring(0, eqIdx).trim();
                let right = trimmed.substring(eqIdx + 1).trim();

                if (/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(left)) {
                    if (!declaredVars.has(left)) {
                        declaredVars.add(left);
                        translated = `let ${left} = ${translateExpression(right)}`;
                    } else {
                        translated = `${left} = ${translateExpression(right)}`;
                    }
                    translated += `; _track('${left}', ${left});`;
                } else {
                    // Index assignment like fruits[1] = 'Mango' or dict['key'] = value
                    let baseObj = left.split('[')[0].trim();
                    translated = `${left} = ${translateExpression(right)}`;
                    if (declaredVars.has(baseObj)) {
                        translated += `; _track('${baseObj}', ${baseObj});`;
                    }
                }
            } else {
                // Call standard function or evaluation expression
                translated = translateExpression(trimmed) + ';';
            }
        }

        jsCode += ' '.repeat(leadingSpaces) + translated + '\n';
    }

    // Append remaining braces
    while (indentStack.length > 1) {
        indentStack.pop();
        jsCode += ' '.repeat(indentStack[indentStack.length - 1]) + '}\n';
    }

    // Close remaining catch blocks
    while (tryBlocks.length > 0) {
        let tb = tryBlocks.pop();
        if (tb.catchOpened) {
            jsCode += ' '.repeat(tb.indent) + '}\n';
        }
    }

    // Force final variable tracking dump
    declaredVars.forEach(v => {
        jsCode += `try { _track('${v}', ${v}); } catch(e) {}\n`;
    });

    jsCode += `\nreturn { output: _output, variables: _variables };`;
    return jsCode;
}

function runPythonCodeInTerminal() {
    const pyCode = document.getElementById('code-editor-textarea').value;
    const terminalEl = document.getElementById('terminal-stdout');
    const monitorEl = document.getElementById('variables-monitor-body');
    
    terminalEl.innerHTML = ''; // Clear output
    
    try {
        const compiledJS = compilePythonToJS(pyCode);
        
        // Execute Compiled Code in a secure sandboxed function container
        const execFunction = new Function(compiledJS);
        const result = execFunction();
        
        // Render Output in Terminal
        if (result.output.length === 0) {
            terminalEl.innerHTML = `<span class="terminal-stdout-line" style="color:var(--text-muted);">[โปรแกรมจบการทำงานโดยไม่แสดงผลค่า Output ใดๆ]</span>`;
        } else {
            result.output.forEach(line => {
                const lineDiv = document.createElement('div');
                lineDiv.className = 'terminal-stdout-line';
                lineDiv.innerText = line;
                terminalEl.appendChild(lineDiv);
            });
        }
        
        // Update Variables Inspector
        let monitorHTML = '';
        let hasVariables = false;
        
        for (let name in result.variables) {
            hasVariables = true;
            let varInfo = result.variables[name];
            let valStr = '';
            
            if (varInfo.value === null) valStr = 'None';
            else if (varInfo.value === true) valStr = 'True';
            else if (varInfo.value === false) valStr = 'False';
            else if (Array.isArray(varInfo.value)) {
                valStr = '[' + varInfo.value.map(x => typeof x === 'string' ? `'${x}'` : String(x)).join(', ') + ']';
            } else if (typeof varInfo.value === 'object') {
                valStr = '{' + Object.entries(varInfo.value).map(([k, v]) => `'${k}': ${typeof v === 'string' ? `'${v}'` : String(v)}`).join(', ') + '}';
            } else {
                valStr = String(varInfo.value);
            }

            monitorHTML += `
                <tr>
                    <td><strong style="color: var(--accent);">${name}</strong></td>
                    <td><span class="badge-status" style="font-size:11px; padding: 2px 6px;">${varInfo.type}</span></td>
                    <td style="color: var(--text-highlight);">${valStr}</td>
                </tr>
            `;
        }

        if (hasVariables) {
            monitorEl.innerHTML = monitorHTML;
        } else {
            monitorEl.innerHTML = `<tr><td colspan="3" class="no-vars">ไม่มีตัวแปรที่ใช้งานในปัจจุบัน</td></tr>`;
        }
        
    } catch (err) {
        // Output translation error to terminal
        const errDiv = document.createElement('div');
        errDiv.className = 'terminal-error-line';
        
        // Format syntax error names for Python styles
        let errMsg = err.message;
        if (err.name === 'ReferenceError') {
            errMsg = errMsg.replace('is not defined', 'is not defined (NameError)');
        }
        errDiv.innerText = `Traceback (most recent call last):\n  File "main.py", line 1, in <module>\n${errMsg}`;
        terminalEl.appendChild(errDiv);
    }
}

// -------------------------------------------------------------
// QUIZ SYSTEM RENDER & VALIDATION ENGINE
// -------------------------------------------------------------
function loadQuiz(moduleId) {
    if (!quizzesData[moduleId]) return;
    
    currentState.section = 'quiz';
    currentState.activeQuizModuleId = moduleId;
    
    const quizTitleEl = document.getElementById('quiz-title');
    const quizDescEl = document.getElementById('quiz-description');
    const container = document.getElementById('quiz-questions-container');
    const statusBadge = document.getElementById('quiz-score-badge');
    const resultBox = document.getElementById('quiz-result-box');
    
    // Reset layout states
    resultBox.classList.add('hidden');
    document.getElementById('btn-submit-quiz').classList.remove('hidden');
    document.getElementById('btn-reset-quiz').classList.remove('hidden');
    
    const moduleNames = {
        m1: "บทที่ 1: พื้นฐานและโครงสร้างควบคุม",
        m2: "บทที่ 2: โครงสร้างข้อมูล",
        m3: "บทที่ 3: การใช้งานฟังก์ชัน",
        m4: "บทที่ 4: การจัดการไฟล์ & ขั้นสูง"
    };
    
    quizTitleEl.innerText = `แบบทดสอบประเมินผล: ${moduleNames[moduleId]}`;
    
    // Status Badge check
    if (userProgress.passedQuizzes.includes(moduleId)) {
        statusBadge.innerText = "สถานะ: ผ่านแล้ว";
        statusBadge.className = "quiz-status-badge passed";
    } else {
        statusBadge.innerText = "สถานะ: ยังไม่ผ่าน";
        statusBadge.className = "quiz-status-badge";
    }
    
    // Render Questions
    let questionsHTML = '';
    const questions = quizzesData[moduleId];
    
    questions.forEach((q, qIdx) => {
        let questionBody = '';
        
        if (q.type === 'choice') {
            let optionsHTML = '';
            q.options.forEach((opt, oIdx) => {
                optionsHTML += `
                    <label class="quiz-option" id="q${qIdx}-opt${oIdx}-label">
                        <input type="radio" name="question-${qIdx}" value="${oIdx}" id="q${qIdx}-opt${oIdx}">
                        <span>${opt}</span>
                    </label>
                `;
            });
            questionBody = `<div class="quiz-options">${optionsHTML}</div>`;
        } else if (q.type === 'text') {
            questionBody = `
                <input type="text" class="quiz-input-text" id="q${qIdx}-text-input" placeholder="${q.placeholder}" autocomplete="off">
            `;
        } else if (q.type === 'parsons') {
            // Render Parsons puzzles blocks (shuffled)
            // Create a temporary layout.
            let indices = q.blocks.map((_, i) => i);
            // Shuffle
            indices.sort(() => Math.random() - 0.5);
            
            let blocksHTML = '';
            indices.forEach((shuffledIdx) => {
                blocksHTML += `
                    <div class="parsons-block" data-idx="${shuffledIdx}" id="q${qIdx}-block-${shuffledIdx}">
                        <i class="fa-solid fa-grip-lines drag-handle"></i>
                        <span style="flex-grow:1; white-space:pre;">${q.blocks[shuffledIdx]}</span>
                        <div class="block-controls" style="display:flex; gap:6px;">
                            <button class="btn btn-small btn-secondary" onclick="moveBlockUp(${qIdx}, ${shuffledIdx}, event)"><i class="fa-solid fa-arrow-up"></i></button>
                            <button class="btn btn-small btn-secondary" onclick="moveBlockDown(${qIdx}, ${shuffledIdx}, event)"><i class="fa-solid fa-arrow-down"></i></button>
                        </div>
                    </div>
                `;
            });
            
            questionBody = `
                <p style="font-size:12px; color:var(--text-muted); margin-bottom: 8px;"><i class="fa-solid fa-info-circle"></i> กดปุ่มลูกศรขึ้น/ลง เพื่อจัดเรียงลำดับโค้ดจากบนลงล่างให้ถูกต้องตามหลักโครงสร้างไวยากรณ์</p>
                <div class="parsons-puzzle-container" id="q${qIdx}-parsons-container">
                    ${blocksHTML}
                </div>
            `;
        }
        
        questionsHTML += `
            <div class="quiz-card" id="quiz-card-${qIdx}">
                <span class="quiz-bloom-tag">ระดับ Bloom: ${q.bloom}</span>
                <div class="quiz-question-text">${q.question}</div>
                ${questionBody}
                <div class="feedback-msg" id="q${qIdx}-feedback-msg"></div>
            </div>
        `;
    });
    
    container.innerHTML = questionsHTML;
    
    // Switch View
    switchSection('quiz');
    
    // Setup option listeners for radio selects (adds styling)
    document.querySelectorAll('.quiz-option').forEach(optLabel => {
        const radio = optLabel.querySelector('input');
        if (radio) {
            radio.addEventListener('change', () => {
                const name = radio.getAttribute('name');
                document.querySelectorAll(`input[name="${name}"]`).forEach(input => {
                    input.parentElement.classList.remove('selected');
                });
                optLabel.classList.add('selected');
            });
        }
    });
}

// Block move logic (up/down)
window.moveBlockUp = function(qIdx, blockIdx, e) {
    e.preventDefault();
    const container = document.getElementById(`q${qIdx}-parsons-container`);
    const block = document.getElementById(`q${qIdx}-block-${blockIdx}`);
    const prev = block.previousElementSibling;
    if (prev) {
        container.insertBefore(block, prev);
    }
};

window.moveBlockDown = function(qIdx, blockIdx, e) {
    e.preventDefault();
    const container = document.getElementById(`q${qIdx}-parsons-container`);
    const block = document.getElementById(`q${qIdx}-block-${blockIdx}`);
    const next = block.nextElementSibling;
    if (next) {
        container.insertBefore(next, block);
    }
};

// Reset quiz state
function resetQuizState() {
    if (currentState.activeQuizModuleId) {
        loadQuiz(currentState.activeQuizModuleId);
    }
}

// Verify answers and score
function submitQuizAnswers() {
    const moduleId = currentState.activeQuizModuleId;
    const questions = quizzesData[moduleId];
    let correctCount = 0;
    
    questions.forEach((q, qIdx) => {
        const quizCard = document.getElementById(`quiz-card-${qIdx}`);
        const feedback = document.getElementById(`q${qIdx}-feedback-msg`);
        
        let isCorrect = false;
        
        // Reset classes
        quizCard.classList.remove('correct-answer', 'incorrect-answer');
        feedback.className = 'feedback-msg';
        
        if (q.type === 'choice') {
            const selected = document.querySelector(`input[name="question-${qIdx}"]:checked`);
            if (selected) {
                const answerVal = parseInt(selected.value);
                if (answerVal === q.answer) {
                    isCorrect = true;
                }
                
                // Style choices
                q.options.forEach((_, oIdx) => {
                    const label = document.getElementById(`q${qIdx}-opt${oIdx}-label`);
                    label.classList.remove('correct-choice', 'incorrect-choice');
                    if (oIdx === q.answer) {
                        label.classList.add('correct-choice');
                    } else if (selected && parseInt(selected.value) === oIdx) {
                        label.classList.add('incorrect-choice');
                    }
                });
            }
        } else if (q.type === 'text') {
            const input = document.getElementById(`q${qIdx}-text-input`);
            if (input) {
                let userVal = input.value.trim().replace(/\s+/g, '');
                let correctVal = q.answer.trim().replace(/\s+/g, '');
                
                if (userVal === correctVal) {
                    isCorrect = true;
                }
            }
        } else if (q.type === 'parsons') {
            const container = document.getElementById(`q${qIdx}-parsons-container`);
            const blocks = Array.from(container.children);
            
            // Check order indices
            let userOrder = blocks.map(b => parseInt(b.getAttribute('data-idx')));
            let isOrderCorrect = true;
            
            for (let i = 0; i < q.correctOrder.length; i++) {
                if (userOrder[i] !== q.correctOrder[i]) {
                    isOrderCorrect = false;
                    break;
                }
            }
            if (isOrderCorrect) {
                isCorrect = true;
            }
        }
        
        // Highlight Quiz Card and Render Feedback Info
        if (isCorrect) {
            correctCount++;
            quizCard.classList.add('correct-answer');
            feedback.classList.add('correct');
            feedback.innerHTML = `<i class="fa-solid fa-circle-check"></i> ถูกต้อง! ${q.explanation}`;
        } else {
            quizCard.classList.add('incorrect-answer');
            feedback.classList.add('incorrect');
            feedback.innerHTML = `<i class="fa-solid fa-circle-xmark"></i> ผิดพลาด! คำอธิบาย: ${q.explanation}`;
        }
    });

    // Score evaluation
    const scorePct = Math.round((correctCount / questions.length) * 100);
    const passed = scorePct >= 80;
    
    const resultBox = document.getElementById('quiz-result-box');
    const resultTitle = document.getElementById('quiz-result-title');
    const resultScoreText = document.getElementById('quiz-result-score-text');
    const resultDetailText = document.getElementById('quiz-result-detail-text');
    const resultActionBtn = document.getElementById('btn-result-action');
    const resultIcon = document.getElementById('quiz-result-icon');
    
    resultBox.classList.remove('hidden');
    
    // Hide controls during review
    document.getElementById('btn-submit-quiz').classList.add('hidden');
    document.getElementById('btn-reset-quiz').classList.add('hidden');
    
    if (passed) {
        resultBox.className = 'quiz-result-card';
        resultIcon.innerHTML = `<i class="fa-solid fa-square-check"></i>`;
        resultTitle.innerText = "ยินดีด้วย! คุณผ่านเกณฑ์การทดสอบ";
        resultScoreText.innerText = `คะแนนที่ได้รับ: ${correctCount} / ${questions.length} (${scorePct}%)`;
        resultDetailText.innerText = "ท่านได้สะสมเหรียญความคืบหน้าของหัวข้อนี้เป็นที่เรียบร้อย บทเรียนถัดไปพร้อมปลดล็อกให้ศึกษาเรียนรู้อย่างต่อเนื่องแล้ว!";
        resultActionBtn.innerText = "ศึกษาบทเรียนถัดไป";
        
        // Save progress if quiz passed
        if (!userProgress.passedQuizzes.includes(moduleId)) {
            userProgress.passedQuizzes.push(moduleId);
            saveProgress();
        }
    } else {
        resultBox.className = 'quiz-result-card failed';
        resultIcon.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i>`;
        resultTitle.innerText = "คะแนนของคุณยังไม่ถึงเกณฑ์ (80%)";
        resultScoreText.innerText = `คะแนนที่ได้รับ: ${correctCount} / ${questions.length} (${scorePct}%)`;
        resultDetailText.innerText = "การเขียนโปรแกรมต้องอาศัยการฝึกฝนวิเคราะห์และทำซ้ำอย่างสม่ำเสมอ กรุณาอ่านทบทวนเฉลยข้อมูลและลองคลิกทำใหม่อีกครั้งครับ";
        resultActionBtn.innerText = "ลองทำใหม่อีกครั้ง";
    }

    // Scroll to the bottom to see results
    resultBox.scrollIntoView({ behavior: 'smooth' });
}

// Action button on results panel clicked
function handleQuizResultAction() {
    const resultBox = document.getElementById('quiz-result-box');
    const scorePctText = document.getElementById('quiz-result-score-text').innerText;
    
    if (scorePctText.includes('failed') || resultBox.classList.contains('failed')) {
        // Try again
        resetQuizState();
    } else {
        // Go to next module/lesson
        const nextModuleMap = {
            m1: { mod: 'm2', les: 'lists' },
            m2: { mod: 'm3', les: 'def' },
            m3: { mod: 'm4', les: 'files' },
            m4: { mod: 'cert', les: 'cert' }
        };
        
        const next = nextModuleMap[currentState.activeQuizModuleId];
        if (next) {
            if (next.mod === 'cert') {
                switchSection('certificate');
            } else {
                loadLesson(next.mod, next.les);
                // Expand sidebar header for next module
                const header = document.querySelector(`.module-header[data-module="${next.mod}"]`);
                if (header) {
                    header.parentElement.classList.add('expanded');
                }
            }
        }
    }
}
