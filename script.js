document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('finance-form');
    const inputSection = document.getElementById('input-section');
    const resultSection = document.getElementById('result-section');
    const recalculateBtn = document.getElementById('recalculate-btn');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Gather data
        const data = {
            age: parseInt(document.getElementById('age').value),
            income: parseFloat(document.getElementById('income').value),
            expenses: parseFloat(document.getElementById('expenses').value),
            savings: parseFloat(document.getElementById('savings').value),
            investments: parseFloat(document.getElementById('investments').value),
            emi: parseFloat(document.getElementById('emi').value),
            loan: parseFloat(document.getElementById('loan').value)
        };

        analyzeFinances(data);
    });

    recalculateBtn.addEventListener('click', () => {
        resultSection.classList.add('hidden');
        inputSection.classList.remove('hidden');
        // Reset animation
        document.getElementById('score-circle').setAttribute('stroke-dasharray', `0, 100`);
    });

    function formatINR(number) {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(number);
    }

    function analyzeFinances(data) {
        // 1. Calculate Core Metrics
        const monthlySavings = data.income - data.expenses - data.emi;
        const savingsRate = data.income > 0 ? (monthlySavings / data.income) * 100 : 0;
        
        const emergencyMonths = data.expenses > 0 ? data.savings / data.expenses : 0;
        
        const debtBurden = data.income > 0 ? (data.emi / data.income) * 100 : 0;
        
        // Target Investments based on age (rough heuristic: 15% of annual income per year over age 25)
        const ageFactor = Math.max(1, data.age - 25);
        const targetInvestments = data.income * 12 * 0.15 * ageFactor;

        // 2. Generate Money Health Score (Out of 100)
        let scoreSavings = 0;
        let scoreEmergency = 0;
        let scoreDebt = 0;
        let scoreInvestments = 0;

        // Savings (30%): Target 20% savings rate
        scoreSavings = Math.min(30, (savingsRate / 20) * 30);
        if (scoreSavings < 0) scoreSavings = 0;

        // Emergency Fund (20%): Target 6 months
        scoreEmergency = Math.min(20, (emergencyMonths / 6) * 20);

        // Debt (20%): Target EMI < 30%. If > 50%, 0.
        if (data.emi === 0) {
            scoreDebt = 20;
        } else if (debtBurden > 50) {
            scoreDebt = 0;
        } else {
            // from 0 to 50% burden, score goes from 20 to 0
            scoreDebt = Math.max(0, 20 - (debtBurden / 50) * 20);
        }

        // Investments (30%):
        if (data.investments === 0) {
            scoreInvestments = 0;
        } else {
            scoreInvestments = Math.min(30, (data.investments / targetInvestments) * 30);
            if(data.age <= 25 && data.investments > data.income) scoreInvestments = 30; // boost for young starters
        }

        const totalScore = Math.round(scoreSavings + scoreEmergency + scoreDebt + scoreInvestments);

        // 3. Identify Key Problems
        const problems = [];
        if (savingsRate < 10) {
            problems.push(`Low savings rate (${savingsRate.toFixed(1)}%). You are spending too much of your income.`);
        }
        if (emergencyMonths < 3) {
            problems.push(`Critically low emergency fund. You only have ${emergencyMonths.toFixed(1)} months of expenses saved.`);
        }
        if (debtBurden > 40) {
            problems.push(`High debt burden. ${debtBurden.toFixed(1)}% of your income goes to EMIs.`);
        }
        if (data.investments < data.income * 2 && data.age > 28) {
            problems.push("Under-invested for your age. You are losing out on compounding power.");
        }
        if (monthlySavings < 0) {
            problems.push("You are spending more than you earn! Immediate budgeting required.");
        }

        if(problems.length === 0) {
            problems.push("No major red flags detected! Keep up the good work.");
        }

        // 4. Generate Action Plan
        const actions = [];
        
        // 50-30-20 Rule suggestions
        const targetExpenses = data.income * 0.5;
        const targetWants = data.income * 0.3;
        const targetSavingsInvestments = data.income * 0.2;

        if (data.expenses > targetExpenses + targetWants) {
            actions.push(`Adopt the 50/30/20 rule. Try to bring your living expenses down to ${formatINR(targetExpenses)}.`);
        }

        if (emergencyMonths < 6) {
            const shortFall = (6 * data.expenses) - data.savings;
            actions.push(`Build your emergency fund to ${formatINR(6 * data.expenses)} (6 months expenses). Focus on keeping this in an FD or liquid fund.`);
        }

        if (debtBurden > 30) {
            actions.push(`Focus on aggressive debt repayment. Try to pre-pay high-interest loans to bring EMIs below 30% of income.`);
        }

        // SIP Suggestion
        // If they have positive savings, suggest an SIP
        let suggestedSIP = 0;
        if (monthlySavings > 0) {
            if (emergencyMonths < 3) {
                actions.push(`Before starting aggressive SIPs, allocate most of your monthly savings to build the emergency fund.`);
                suggestedSIP = monthlySavings * 0.2; // Only 20% to SIP, rest to emergency
            } else {
                suggestedSIP = monthlySavings * 0.7; // 70% to SIP, 30% buffer
                actions.push(`Start/Increase your monthly SIPs in diversified Mutual Funds to at least ${formatINR(suggestedSIP)}.`);
            }
        } else {
            actions.push("Unable to suggest an SIP as your monthly cash flow is negative/zero. Focus on cutting expenses first.");
        }

        if (actions.length === 0) {
             actions.push("Keep sticking to your current plan, your financial metrics look fantastic!");
        }

        // 5. Render Results
        renderResults(totalScore, problems, actions, data, targetExpenses, suggestedSIP);
    }

    function renderResults(score, problems, actions, data, targetExpenses, suggestedSIP) {
        // Switch sections
        inputSection.classList.add('hidden');
        resultSection.classList.remove('hidden');

        // Update Score Ring
        const circle = document.getElementById('score-circle');
        const scoreText = document.getElementById('score-text');
        
        // Color based on score
        let strokeColor = '#ef4444'; // Red
        if (score >= 75) strokeColor = '#10b981'; // Green
        else if (score >= 50) strokeColor = '#f59e0b'; // Yellow

        circle.style.stroke = strokeColor;
        
        // Animate stroke dasharray (circular progress)
        setTimeout(() => {
            circle.setAttribute('stroke-dasharray', `${score}, 100`);
            scoreText.textContent = `${score}/100`;
            scoreText.style.fill = strokeColor;
        }, 100);

        // Update Score Summary
        const summary = document.getElementById('score-summary');
        if (score >= 80) {
            summary.textContent = "Excellent financial health! 🏆";
            summary.style.color = '#10b981';
        } else if (score >= 60) {
            summary.textContent = "Good, but room for improvement. 👍";
            summary.style.color = '#34d399';
        } else if (score >= 40) {
            summary.textContent = "Needs attention. Let's fix some basics. 🛠️";
            summary.style.color = '#f59e0b';
        } else {
            summary.textContent = "High Risk! Immediate action required. 🚨";
            summary.style.color = '#ef4444';
        }

        // Render Problems
        const problemsList = document.getElementById('key-problems');
        problemsList.innerHTML = '';
        problems.forEach(p => {
            const li = document.createElement('li');
            li.textContent = p;
            problemsList.appendChild(li);
        });

        // Render Actions
        const actionsList = document.getElementById('action-plan');
        actionsList.innerHTML = '';
        actions.forEach(a => {
            const li = document.createElement('li');
            li.textContent = a;
            actionsList.appendChild(li);
        });

        // Populate Suggested Monthly Strategy
        document.getElementById('target-expenses').textContent = formatINR(targetExpenses);
        document.getElementById('actual-expenses').textContent = `Currently: ${formatINR(data.expenses)}`;
        const actualExpensesEl = document.getElementById('actual-expenses');
        if(data.expenses > targetExpenses) {
            actualExpensesEl.style.color = '#f59e0b'; // changed from red because maybe it's fine, but still warning
        } else {
            actualExpensesEl.style.color = '#10b981';
        }

        document.getElementById('target-sip').textContent = formatINR(suggestedSIP);

        document.getElementById('target-emergency').textContent = formatINR(6 * data.expenses);
        document.getElementById('actual-emergency').textContent = `Currently: ${formatINR(data.savings)}`;
        const actualEmergencyEl = document.getElementById('actual-emergency');
        if(data.savings < 6 * data.expenses) {
            actualEmergencyEl.style.color = '#f59e0b';
        } else {
            actualEmergencyEl.style.color = '#10b981';
        }
    }
});
