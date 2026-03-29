# AI Financial Advisor 🎯

AI Financial Advisor is a responsive web application that helps users analyze their financial health, get a "Money Health Score", and receive a personalized action plan based on their income, expenses, savings, investments, and debt.

## Features

- **Financial Health Analysis**: Calculates a comprehensive Money Health Score (out of 100) based on your savings rate, emergency fund adequacy, debt burden, and investment strategy.
- **Key Problem Identification**: Highlights critical areas requiring immediate attention, such as low savings, high debt, or inadequate emergency funds.
- **Personalized Action Plan**: Provides actionable steps like adopting the 50/30/20 rule, aggressive debt repayment, or specific monthly SIP suggestions.
- **Suggested Monthly Strategy**: Outlines specific targets for living expenses, monthly SIPs, and emergency fund goals.
- **Modern UI**: A visually appealing, responsive user interface utilizing glassmorphism and smooth animations.

## Technologies Used

- **HTML5**: Structure and semantic layout.
- **Vanilla CSS3**: Styling, animations, flexbox/grid layouts, and responsive design mapping. No external CSS frameworks used.
- **Vanilla JavaScript**: Client-side logic for calculating financial metrics, generating personalized advice, and updating the DOM without page reloads.

## Usage

1. Clone or download this project to your local machine.
2. Simply open `index.html` in any modern web browser.
3. Enter your current financial details:
   - Age
   - Monthly Income
   - Monthly Expenses
   - Current Savings
   - Total Investments
   - Monthly EMI
   - Total Outstanding Loan
4. Click the **"Analyze My Finances 🚀"** button.
5. Review your overall Money Health Score, key problems detected, actionable plan, and your suggested monthly financial strategy.

## How the Score is Calculated

The tool evaluates your finances across four dimensions to produce a score out of 100:
1. **Savings (30%)**: Evaluates your savings rate against a 20% target.
2. **Emergency Fund (20%)**: Evaluates your liquid savings against a target of 6 months' worth of living expenses.
3. **Debt Burden (20%)**: Assesses your EMI relative to your income, penalizing ratios higher than 30%.
4. **Investments (30%)**: Compares your total investments to an age-adjusted target to ensure you're leveraging compound growth.
