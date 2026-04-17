class SimpleGradeCalculator {
    constructor() {
        this.results = JSON.parse(localStorage.getItem('simpleGradeResults')) || [];
        this.currentResult = null;
        this.init();
    }

    init() {
        document.getElementById('calculateBtn').addEventListener('click', () => this.calculate());
        document.getElementById('resetBtn').addEventListener('click', () => this.reset());
        document.getElementById('saveBtn').addEventListener('click', () => this.save());
        document.getElementById('newBtn').addEventListener('click', () => this.newCalc());
        document.getElementById('clearBtn').addEventListener('click', () => this.clearAll());
        
        this.renderHistory();
    }

    calculate() {
        const name = document.getElementById('studentName').value.trim();
        if (!name) {
            alert('Enter student name');
            return;
        }

        const scores = {
            quiz: parseFloat(document.getElementById('quiz').value) || 0,
            lab: parseFloat(document.getElementById('lab').value) || 0,
            assignment: parseFloat(document.getElementById('assignment').value) || 0,
            attendance: parseFloat(document.getElementById('attendance').value) || 0,
            majorExam: parseFloat(document.getElementById('majorExam').value) || 0
        };

        const final = (scores.quiz * 0.2) + (scores.lab * 0.3) + 
                     (scores.assignment * 0.1) + (scores.attendance * 0.1) + 
                     (scores.majorExam * 0.3);

        const letter = this.getLetter(final);
        
        this.currentResult = {
            id: Date.now(),
            name,
            scores,
            final: final.toFixed(1),
            letter,
            date: new Date().toLocaleString()
        };

        document.getElementById('resultTitle').textContent = `${name}: ${this.currentResult.final}% (${letter})`;
        document.getElementById('finalScore').textContent = this.currentResult.final + '%';
        document.getElementById('letterGrade').textContent = letter;
        document.getElementById('breakdown').innerHTML = 
            `Quiz: ${scores.quiz}% (${(scores.quiz*0.2).toFixed(1)}%) | ` +
            `Lab: ${scores.lab}% (${(scores.lab*0.3).toFixed(1)}%) | ` +
            `Assign: ${scores.assignment}% (${(scores.assignment*0.1).toFixed(1)}%) | ` +
            `Attend: ${scores.attendance}% (${(scores.attendance*0.1).toFixed(1)}%) | ` +
            `Major: ${scores.majorExam}% (${(scores.majorExam*0.3).toFixed(1)}%)`;

        document.getElementById('resultPanel').classList.remove('hidden');
    }

    getLetter(score) {
        if (score >= 90) return 'A';
        if (score >= 80) return 'B';
        if (score >= 75) return 'C+';
        if (score >= 70) return 'C';
        if (score >= 65) return 'D+';
        if (score >= 60) return 'D';
        return 'F';
    }

    save() {
        if (!this.currentResult) return;
        
        if (this.results.some(r => r.id === this.currentResult.id)) {
            alert('Already saved!');
            return;
        }
        
        this.results.unshift(this.currentResult);
        localStorage.setItem('simpleGradeResults', JSON.stringify(this.results));
        this.renderHistory();
        alert('Saved!');
    }

    newCalc() {
        this.reset();
        document.getElementById('resultPanel').classList.add('hidden');
    }

    reset() {
        document.getElementById('studentName').value = '';
        document.querySelectorAll('.grade-input input').forEach(input => input.value = '');
        document.getElementById('studentName').focus();
    }

    clearAll() {
        if (confirm('Clear all results?')) {
            this.results = [];
            localStorage.removeItem('simpleGradeResults');
            this.renderHistory();
        }
    }

    deleteResult(id) {
        this.results = this.results.filter(r => r.id !== id);
        localStorage.setItem('simpleGradeResults', JSON.stringify(this.results));
        this.renderHistory();
    }

    renderHistory() {
        const container = document.getElementById('historyList');
        if (this.results.length === 0) {
            container.innerHTML = '<div class="empty-state"><p>No results saved</p></div>';
            return;
        }

        container.innerHTML = this.results.map(r => `
            <div class="history-item">
                <div class="history-info">
                    <h4>${r.name}</h4>
                    <p>${new Date(r.date).toLocaleDateString()}</p>
                </div>
                <div class="history-score">${r.final}% <span>${r.letter}</span></div>
                <button class="delete-btn" onclick="calculator.deleteResult(${r.id})">Delete</button>
            </div>
        `).join('');
    }
}

const calculator = new SimpleGradeCalculator();