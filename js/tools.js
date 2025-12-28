/**
 * Student Project Helper Hub - Tools JavaScript
 * CGPA Calculator, Project Title Generator, Resume Keyword Checker
 */

// CGPA Calculator
class CGPACalculator {
    constructor() {
        this.grades = [];
        this.init();
    }
    
    init() {
        const addBtn = document.getElementById('addSemester');
        const calculateBtn = document.getElementById('calculateCGPA');
        const resultDiv = document.getElementById('cgpaResult');
        
        if (addBtn) {
            addBtn.addEventListener('click', () => this.addSemester());
        }
        
        if (calculateBtn) {
            calculateBtn.addEventListener('click', () => this.calculate());
        }
    }
    
    addSemester() {
        const container = document.getElementById('semestersContainer');
        const semesterCount = this.grades.length + 1;
        
        const semesterDiv = document.createElement('div');
        semesterDiv.className = 'semester-entry';
        semesterDiv.innerHTML = `
            <div class="form-group">
                <label>Semester ${semesterCount} - Credits:</label>
                <input type="number" class="credits-input" min="0" step="0.5" placeholder="e.g., 20">
            </div>
            <div class="form-group">
                <label>Semester ${semesterCount} - SGPA:</label>
                <input type="number" class="sgpa-input" min="0" max="10" step="0.01" placeholder="e.g., 8.5">
            </div>
        `;
        
        container.appendChild(semesterDiv);
    }
    
    calculate() {
        const creditsInputs = document.querySelectorAll('.credits-input');
        const sgpaInputs = document.querySelectorAll('.sgpa-input');
        
        let totalPoints = 0;
        let totalCredits = 0;
        
        creditsInputs.forEach((creditInput, index) => {
            const credits = parseFloat(creditInput.value) || 0;
            const sgpa = parseFloat(sgpaInputs[index].value) || 0;
            
            if (credits > 0 && sgpa > 0) {
                totalPoints += credits * sgpa;
                totalCredits += credits;
            }
        });
        
        const resultDiv = document.getElementById('cgpaResult');
        if (totalCredits > 0) {
            const cgpa = (totalPoints / totalCredits).toFixed(2);
            const percentage = (cgpa * 10).toFixed(2);
            
            resultDiv.innerHTML = `
                <div class="result-box">
                    <div class="result-title">Your CGPA:</div>
                    <div style="font-size: 2rem; font-weight: 700; color: var(--primary-color); margin: 1rem 0;">${cgpa} / 10</div>
                    <div class="result-title">Percentage Equivalent:</div>
                    <div style="font-size: 1.5rem; color: var(--text-dark);">${percentage}%</div>
                </div>
            `;
        } else {
            resultDiv.innerHTML = `
                <div class="message message-error">
                    Please enter at least one semester's credits and SGPA.
                </div>
            `;
        }
    }
}

// Project Title Generator
class ProjectTitleGenerator {
    constructor() {
        this.domains = [
            'E-commerce', 'Healthcare', 'Education', 'Finance', 'Transportation',
            'Social Media', 'Food Delivery', 'Real Estate', 'Entertainment', 'Agriculture',
            'Weather', 'Fitness', 'Tourism', 'Automation', 'Security'
        ];
        
        this.technologies = [
            'Web Application', 'Mobile App', 'Desktop Software', 'IoT System',
            'AI-Powered', 'Blockchain-Based', 'Cloud-Based', 'Machine Learning'
        ];
        
        this.features = [
            'Management System', 'Analytics Platform', 'Recommendation System',
            'Monitoring System', 'Booking System', 'Tracking System', 'Dashboard',
            'Marketplace', 'Forum', 'Portfolio', 'Blog'
        ];
        
        this.init();
    }
    
    init() {
        const generateBtn = document.getElementById('generateTitle');
        const resultDiv = document.getElementById('titleResult');
        
        if (generateBtn) {
            generateBtn.addEventListener('click', () => this.generate());
        }
    }
    
    generate() {
        const domain = this.domains[Math.floor(Math.random() * this.domains.length)];
        const tech = this.technologies[Math.floor(Math.random() * this.technologies.length)];
        const feature = this.features[Math.floor(Math.random() * this.features.length)];
        
        const title = `${domain} ${feature} Using ${tech}`;
        
        const resultDiv = document.getElementById('titleResult');
        resultDiv.innerHTML = `
            <div class="result-box">
                <div class="result-title">Generated Project Title:</div>
                <div id="generatedTitle" style="font-size: 1.5rem; font-weight: 600; color: var(--primary-color); margin: 1rem 0; padding: 1rem; background: var(--bg-light); border-radius: 5px;">
                    ${title}
                </div>
                <button class="btn btn-outline" onclick="navigator.clipboard.writeText('${title}').then(() => { alert('Title copied to clipboard!'); })">Copy Title</button>
            </div>
        `;
    }
}

// Resume Keyword Checker
class ResumeKeywordChecker {
    constructor() {
        this.commonKeywords = [
            'python', 'javascript', 'java', 'react', 'node.js', 'sql', 'mongodb',
            'machine learning', 'data analysis', 'project management', 'problem solving',
            'communication', 'teamwork', 'leadership', 'agile', 'scrum', 'git',
            'rest api', 'microservices', 'docker', 'kubernetes', 'aws', 'cloud',
            'database', 'html', 'css', 'bootstrap', 'express', 'django', 'flask'
        ];
        
        this.init();
    }
    
    init() {
        const checkBtn = document.getElementById('checkKeywords');
        
        if (checkBtn) {
            checkBtn.addEventListener('click', () => this.check());
        }
    }
    
    check() {
        const resumeText = document.getElementById('resumeText').value.toLowerCase();
        const jobDescription = document.getElementById('jobDescription').value.toLowerCase();
        
        if (!resumeText.trim()) {
            document.getElementById('keywordResult').innerHTML = `
                <div class="message message-error">
                    Please paste your resume text.
                </div>
            `;
            return;
        }
        
        // Extract keywords from job description if provided
        const jobKeywords = jobDescription ? this.extractKeywords(jobDescription) : [];
        const allKeywords = [...new Set([...this.commonKeywords, ...jobKeywords])];
        
        // Check which keywords are in resume
        const foundKeywords = [];
        const missingKeywords = [];
        
        allKeywords.forEach(keyword => {
            if (resumeText.includes(keyword.toLowerCase())) {
                foundKeywords.push(keyword);
            } else if (jobKeywords.includes(keyword)) {
                missingKeywords.push(keyword);
            }
        });
        
        const matchPercentage = jobDescription 
            ? Math.round((foundKeywords.length / (foundKeywords.length + missingKeywords.length)) * 100)
            : Math.round((foundKeywords.length / allKeywords.length) * 100);
        
        const resultDiv = document.getElementById('keywordResult');
        resultDiv.innerHTML = `
            <div class="result-box">
                <div class="result-title">Keyword Match Score: ${matchPercentage}%</div>
                <div style="margin-top: 1rem;">
                    <div style="margin-bottom: 1rem;">
                        <strong>Found Keywords (${foundKeywords.length}):</strong>
                        <div style="margin-top: 0.5rem;">
                            ${foundKeywords.map(kw => `<span style="display: inline-block; background: var(--secondary-color); color: white; padding: 0.25rem 0.75rem; border-radius: 20px; margin: 0.25rem; font-size: 0.875rem;">${kw}</span>`).join('')}
                        </div>
                    </div>
                    ${missingKeywords.length > 0 ? `
                        <div>
                            <strong>Missing Keywords (${missingKeywords.length}):</strong>
                            <div style="margin-top: 0.5rem;">
                                ${missingKeywords.map(kw => `<span style="display: inline-block; background: var(--accent-color); color: white; padding: 0.25rem 0.75rem; border-radius: 20px; margin: 0.25rem; font-size: 0.875rem;">${kw}</span>`).join('')}
                            </div>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    }
    
    extractKeywords(text) {
        // Simple keyword extraction - look for technical terms
        const techPatterns = [
            /\b(python|javascript|java|c\+\+|react|angular|vue|node|express|django|flask|spring)\b/gi,
            /\b(sql|mysql|postgresql|mongodb|redis|oracle)\b/gi,
            /\b(aws|azure|gcp|docker|kubernetes|jenkins|git|github)\b/gi,
            /\b(machine learning|ai|artificial intelligence|deep learning|nlp|cv)\b/gi,
            /\b(data science|data analysis|data visualization|pandas|numpy|scikit-learn)\b/gi
        ];
        
        const keywords = [];
        techPatterns.forEach(pattern => {
            const matches = text.match(pattern);
            if (matches) {
                keywords.push(...matches.map(m => m.toLowerCase()));
            }
        });
        
        return [...new Set(keywords)];
    }
}

// Initialize tools when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('cgpaResult')) {
        new CGPACalculator();
    }
    
    if (document.getElementById('titleResult')) {
        new ProjectTitleGenerator();
    }
    
    if (document.getElementById('keywordResult')) {
        new ResumeKeywordChecker();
    }
});

