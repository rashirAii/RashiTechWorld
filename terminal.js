/**
 * Interactive Developer CLI Terminal Engine
 * Theme: Computer Science / Hacker Command Line Interface
 */

class TerminalEngine {
    constructor() {
        this.output = document.getElementById('terminal-output');
        this.input = document.getElementById('terminal-input');
        this.form = document.getElementById('terminal-form');
        this.history = [];
        this.historyIndex = -1;

        if (!this.output || !this.input || !this.form) return;

        this.commands = {
            'help': () => this.cmdHelp(),
            'about': () => this.cmdAbout(),
            'skills': () => this.cmdSkills(),
            'projects': () => this.cmdProjects(),
            'education': () => this.cmdEducation(),
            'contact': () => this.cmdContact(),
            'matrix': () => this.cmdMatrix(),
            'fetch': () => this.cmdFetch(),
            'clear': () => this.cmdClear(),
            'whoami': () => this.printLine("guest@nexus - Visitor with granted read access.", "info"),
            'date': () => this.printLine(new Date().toString(), "muted"),
            'sudo': () => this.printLine("Permission denied: You are already in superuser guest mode!", "error"),
        };

        this.init();
    }

    init() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            const cmdText = this.input.value.trim();
            if (cmdText) {
                this.execute(cmdText);
                this.history.push(cmdText);
                this.historyIndex = this.history.length;
                this.input.value = '';
            }
        });

        this.input.addEventListener('keydown', (e) => {
            if (window.soundEngine) window.soundEngine.playKeypress();

            if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (this.historyIndex > 0) {
                    this.historyIndex--;
                    this.input.value = this.history[this.historyIndex];
                }
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (this.historyIndex < this.history.length - 1) {
                    this.historyIndex++;
                    this.input.value = this.history[this.historyIndex];
                } else {
                    this.historyIndex = this.history.length;
                    this.input.value = '';
                }
            }
        });

        // Banner welcome
        this.printBanner();
    }

    printBanner() {
        const ascii = `
  ____             _     _   ____  _ 
 |  _ \\ __ _  ___| |__ (_) |  _ \\(_)
 | |_) / _\` |/ __| '_ \\| | | |_) | |
 |  _ < (_| | (__| | | | | |  _ <| |
 |_| \\_\\__,_|\\___|_| |_|_| |_| \\_\\_|
        `;
        this.printLine(ascii, "accent font-mono");
        this.printLine("Computer Science & Data Science Portfolio OS v2.6.0", "highlight");
        this.printLine("Type <span class='cmd-glow'>help</span> to list available CLI commands.\n", "normal");
    }

    execute(cmdStr) {
        this.printLine(`<span class="prompt-user">rashi@axis-cs:~$</span> ${this.escapeHTML(cmdStr)}`, "command-echo");
        const parts = cmdStr.split(' ');
        const mainCmd = parts[0].toLowerCase();

        if (this.commands[mainCmd]) {
            this.commands[mainCmd](parts.slice(1));
        } else if (mainCmd.startsWith('echo')) {
            this.printLine(parts.slice(1).join(' '), "normal");
        } else {
            this.printLine(`Command not found: '${mainCmd}'. Type <span class='cmd-glow'>help</span> for commands list.`, "error");
        }

        this.scrollToBottom();
    }

    printLine(htmlContent, className = "normal") {
        const div = document.createElement('div');
        div.className = `term-line ${className}`;
        div.innerHTML = htmlContent;
        this.output.appendChild(div);
        this.scrollToBottom();
    }

    scrollToBottom() {
        this.output.scrollTop = this.output.scrollHeight;
    }

    escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
        );
    }

    cmdHelp() {
        const helpText = `
<div class="help-grid">
  <div><span class="cmd-glow">about</span>     : Display Rashi Rai's profile & bio</div>
  <div><span class="cmd-glow">skills</span>    : List technical stack & proficiencies</div>
  <div><span class="cmd-glow">projects</span>  : Show featured CS & Data projects</div>
  <div><span class="cmd-glow">education</span> : Show academic background</div>
  <div><span class="cmd-glow">contact</span>   : Get email & social links</div>
  <div><span class="cmd-glow">fetch</span>     : System specs & summary</div>
  <div><span class="cmd-glow">matrix</span>    : Toggle Matrix code rain</div>
  <div><span class="cmd-glow">clear</span>     : Clear terminal screen</div>
</div>
        `;
        this.printLine(helpText, "normal");
    }

    cmdAbout() {
        this.printLine("--- PROFILE: Rashi Rai ---", "highlight");
        this.printLine("Major: B.Tech Computer Science & Data Science @ Axis Institute", "accent");
        this.printLine("Bio: Passionate about leveraging data-driven insights and building efficient software solutions. Skilled in Web Development, SQL/DBMS, Machine Learning algorithms, and Big Data Architecture.", "normal");
    }

    cmdSkills() {
        this.printLine("--- TECHNICAL SKILLS ---", "highlight");
        this.printLine("⚡ Web Dev      : HTML5, CSS3, JavaScript (ES6+), Three.js, REST APIs", "normal");
        this.printLine("🗄️ Database     : SQL, DBMS Architecture, Query Optimization, Power BI", "normal");
        this.printLine("🤖 Machine Learn: Support Vector Machines (SVM), Decision Trees, Scikit-learn", "normal");
        this.printLine("🐘 Big Data     : Hadoop Ecosystem, HDFS, MapReduce, YARN", "normal");
        this.printLine("💻 Languages    : Python, C++, Java, JavaScript, SQL", "normal");
    }

    cmdProjects() {
        this.printLine("--- FEATURED PROJECTS ---", "highlight");
        this.printLine("1. 📊 DBMS Monitor Dashboard (Power BI, SQL, Real-time metrics)", "accent");
        this.printLine("2. 🧠 ML Prediction Model (SVM, Decision Trees, Classification)", "accent");
        this.printLine("3. 🐘 Big Data Architecture (Hadoop, HDFS, MapReduce, YARN)", "accent");
        this.printLine("\nTip: Scroll down to interactive simulators to test them live!", "muted");
    }

    cmdEducation() {
        this.printLine("--- EDUCATION ---", "highlight");
        this.printLine("🎓 B.Tech in Computer Science & Data Science", "accent");
        this.printLine("   Axis Institute | Kanpur, UP, India", "normal");
    }

    cmdContact() {
        this.printLine("--- CONTACT INFO ---", "highlight");
        this.printLine("📧 Email   : rairashi91@gmail.com", "normal");
        this.printLine("📍 Location: Kanpur, Uttar Pradesh, India", "normal");
        this.printLine("🔗 LinkedIn: https://www.linkedin.com/in/rashi-rai-7673bb291/", "normal");
    }

    cmdFetch() {
        const info = `
 <span class="highlight">OS</span>: RashiOS (CS & DS Kernel)
 <span class="highlight">Host</span>: B.Tech Computer Science & Data Science
 <span class="highlight">Uptime</span>: 2026-ACTIVE
 <span class="highlight">Packages</span>: Python, C++, Java, JS, SQL, Hadoop, Power BI
 <span class="highlight">Shell</span>: bash/zsh 5.2.15
 <span class="highlight">Location</span>: Kanpur, UP, India
 <span class="highlight">GPU</span>: WebGL 2.0 (Three.js 3D Engine)
        `;
        this.printLine(info, "normal");
    }

    cmdMatrix() {
        if (window.toggleMatrixRain) {
            const state = window.toggleMatrixRain();
            this.printLine(`Matrix Digital Rain: ${state ? 'ENABLED' : 'DISABLED'}`, state ? "highlight" : "muted");
        }
    }

    cmdClear() {
        this.output.innerHTML = '';
    }
}

window.addEventListener('DOMContentLoaded', () => {
    window.terminal = new TerminalEngine();
});
