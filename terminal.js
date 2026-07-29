/**
 * Java JShell & GitHub Cosmos CLI Terminal Engine
 * Theme: Java Software Engineer Command Line Environment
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
            'java': () => this.cmdJava(),
            'about': () => this.cmdAbout(),
            'skills': () => this.cmdSkills(),
            'projects': () => this.cmdProjects(),
            'education': () => this.cmdEducation(),
            'contact': () => this.cmdContact(),
            'gc': () => this.cmdGC(),
            'warp': () => this.cmdWarp(),
            'fetch': () => this.cmdFetch(),
            'clear': () => this.cmdClear(),
            'whoami': () => this.printLine("rashi@java-cosmos ~ Java Software Engineer & Data Scientist", "info"),
            'date': () => this.printLine(new Date().toString(), "muted"),
            'sudo': () => this.printLine("Permission granted: Superuser access enabled for Rashi Rai.", "accent"),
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

        this.printBanner();
    }

    printBanner() {
        const ascii = `
   ____        _     _     _   _ _____ 
  / ___|  ___ | |   | |   | | | |_   _|
 | |  _  / _ \\| |   | |   | | | | | |  
 | |_| || (_) | |___| |___| |_| | | |  
  \\____| \\___/|_____|_____|\\___/  |_|  
        `;
        this.printLine(ascii, "accent font-mono");
        this.printLine("OpenJDK 21.0.2 JShell Environment [Rashi Rai Portfolio OS]", "highlight");
        this.printLine("Type <span class='cmd-glow'>help</span> to view available JShell commands.\n", "normal");
    }

    execute(cmdStr) {
        this.printLine(`<span class="prompt-user">rashi@java-cosmos:~$</span> ${this.escapeHTML(cmdStr)}`, "command-echo");
        const parts = cmdStr.split(' ');
        const mainCmd = parts[0].toLowerCase();

        if (this.commands[mainCmd]) {
            this.commands[mainCmd](parts.slice(1));
        } else if (mainCmd.startsWith('System.out') || mainCmd.startsWith('print')) {
            this.printLine(parts.slice(1).join(' '), "normal");
        } else {
            this.printLine(`Command or JShell symbol not found: '${mainCmd}'. Type <span class='cmd-glow'>help</span> for commands.`, "error");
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
  <div><span class="cmd-glow">about</span>     : Display Java Developer Profile & Bio</div>
  <div><span class="cmd-glow">java</span>      : Execute JVM specs & OpenJDK version</div>
  <div><span class="cmd-glow">skills</span>    : View Java, Spring & Data Science stack</div>
  <div><span class="cmd-glow">projects</span>  : Show featured Java & Big Data projects</div>
  <div><span class="cmd-glow">education</span> : Show B.Tech CS & DS Degree info</div>
  <div><span class="cmd-glow">contact</span>   : Get Email, LinkedIn & GitHub links</div>
  <div><span class="cmd-glow">gc</span>        : Trigger Java Garbage Collector simulation</div>
  <div><span class="cmd-glow">warp</span>      : Toggle Cosmic Hyperdrive Warp Speed</div>
  <div><span class="cmd-glow">fetch</span>     : Display system architecture specs</div>
  <div><span class="cmd-glow">clear</span>     : Clear terminal buffer</div>
</div>
        `;
        this.printLine(helpText, "normal");
    }

    cmdJava() {
        this.printLine("--- JAVA OPENJDK RUNTIME SPECS ---", "highlight");
        this.printLine("☕ JDK Version : OpenJDK 21 LTS (64-Bit Server VM)", "accent");
        this.printLine("🚀 Frameworks  : Spring Boot 3.x, Spring Data JPA, RESTful Microservices", "normal");
        this.printLine("⚡ Core Focus  : OOP Principles, Memory Optimization, Data Structures & Algorithms", "normal");
    }

    cmdAbout() {
        this.printLine("--- PROFILE: Rashi Rai ---", "highlight");
        this.printLine("Role: Java Software Developer & Data Science Specialist", "accent");
        this.printLine("Degree: B.Tech Computer Science & Data Science @ Axis Institute", "normal");
        this.printLine("Bio: Passionate about building robust Java backend applications, scalable microservices, relational database query tuning, and machine learning data pipelines.", "normal");
    }

    cmdSkills() {
        this.printLine("--- TECHNICAL SKILLS ---", "highlight");
        this.printLine("☕ Java & Backend : Core Java, Spring Boot, Microservices, REST APIs, OOP", "normal");
        this.printLine("🗄️ Database       : SQL, DBMS Architecture, Query Optimization, Power BI", "normal");
        this.printLine("🤖 Machine Learn : Support Vector Machines (SVM), Decision Trees, Scikit-learn", "normal");
        this.printLine("🐘 Big Data       : Hadoop Ecosystem, HDFS, MapReduce, YARN", "normal");
        this.printLine("💻 Languages      : Java, Python, C++, JavaScript, SQL", "normal");
    }

    cmdProjects() {
        this.printLine("--- FEATURED PROJECTS ---", "highlight");
        this.printLine("1. 📊 DBMS Monitor Dashboard (Power BI, SQL, Real-time Query Metrics)", "accent");
        this.printLine("2. 🧠 Java ML Prediction Model (SVM, Decision Trees, Classification)", "accent");
        this.printLine("3. 🐘 Big Data Architecture (Hadoop Ecosystem, HDFS, MapReduce, YARN)", "accent");
    }

    cmdEducation() {
        this.printLine("--- EDUCATION ---", "highlight");
        this.printLine("🎓 B.Tech in Computer Science & Data Science", "accent");
        this.printLine("   Axis Institute | Kanpur, UP, India", "normal");
    }

    cmdContact() {
        this.printLine("--- CONTACT & SOCIAL LINKS ---", "highlight");
        this.printLine("📧 Email    : rairashi91@gmail.com", "normal");
        this.printLine("📍 Location : Kanpur, Uttar Pradesh, India", "normal");
        this.printLine("🔗 LinkedIn : https://www.linkedin.com/in/rashi-rai-7673bb291/", "normal");
        this.printLine("🌐 GitHub   : https://github.com/", "normal");
    }

    cmdGC() {
        this.printLine("System.gc() invoked... Cleaning unreferenced heap objects.", "accent");
        if (window.soundEngine) window.soundEngine.playSuccess();
        setTimeout(() => {
            this.printLine("Garbage Collection Complete! Freed 142 MB Young Generation Heap space.", "highlight");
        }, 600);
    }

    cmdWarp() {
        if (window.portfolio3D) {
            const state = window.portfolio3D.toggleWarpSpeed();
            this.printLine(`Cosmic Warp Speed / Hyperdrive: ${state ? 'ENABLED (0.8c)' : 'NORMAL (0.03c)'}`, state ? "highlight" : "muted");
        }
    }

    cmdFetch() {
        const info = `
 <span class="highlight">OS</span>: JavaCosmos OS 2026.1
 <span class="highlight">Host</span>: B.Tech CS & Data Science (Axis Institute)
 <span class="highlight">JDK</span>: OpenJDK 21.0.2 LTS
 <span class="highlight">Heap</span>: 4096MB Allocated / 240MB Active
 <span class="highlight">Packages</span>: Java, Spring Boot, Python, SQL, Hadoop, Power BI
 <span class="highlight">Engine</span>: Three.js 3D Cosmic Galaxy Engine
        `;
        this.printLine(info, "normal");
    }

    cmdClear() {
        this.output.innerHTML = '';
    }
}

window.addEventListener('DOMContentLoaded', () => {
    window.terminal = new TerminalEngine();
});
