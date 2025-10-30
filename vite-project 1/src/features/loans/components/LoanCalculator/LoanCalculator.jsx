import { useState } from 'react';
import styles from './LoanCalculator.module.css';

// רכיב מחשבון הלוואה - חישוב תשלום חודשי להלוואת נדל"ן
const LoanCalculator = () => {
  const [loanAmount, setLoanAmount] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [years, setYears] = useState('');

  // חישוב התשלום החודשי
  const calculateMonthlyPayment = () => {
    const principal = parseFloat(loanAmount);
    const monthlyRate = parseFloat(interestRate) / 100 / 12;
    const numberOfPayments = parseFloat(years) * 12;

    if (
      !principal ||
      !monthlyRate ||
      !numberOfPayments ||
      principal <= 0 ||
      monthlyRate <= 0 ||
      numberOfPayments <= 0
    ) {
      return null;
    }

    const monthlyPayment =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

    return monthlyPayment;
  };

  const monthlyPayment = calculateMonthlyPayment();

  return (
    <div className={styles.calculator}>
      <h2>מחשבון הלוואה</h2>
      <form className={styles.form}>
        <div className={styles.inputGroup}>
          <label htmlFor="loanAmount">סכום ההלוואה (₪)</label>
          <input
            type="number"
            id="loanAmount"
            value={loanAmount}
            onChange={(e) => setLoanAmount(e.target.value)}
            placeholder="למשל: 1000000"
            min="0"
          />
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="interestRate">ריבית שנתית (%)</label>
          <input
            type="number"
            id="interestRate"
            value={interestRate}
            onChange={(e) => setInterestRate(e.target.value)}
            placeholder="למשל: 4.5"
            min="0"
            step="0.1"
          />
        </div>

        <div className={styles.inputGroup}>
          <label htmlFor="years">מספר שנים</label>
          <input
            type="number"
            id="years"
            value={years}
            onChange={(e) => setYears(e.target.value)}
            placeholder="למשל: 20"
            min="0"
          />
        </div>
      </form>

      {monthlyPayment && (
        <div className={styles.results}>
          <div className={styles.resultItem}>
            <span className={styles.label}>תשלום חודשי:</span>
            <span className={styles.value}>
              ₪{monthlyPayment.toFixed(2)}
            </span>
          </div>
          <div className={styles.resultItem}>
            <span className={styles.label}>סה"כ תשלומים:</span>
            <span className={styles.value}>
              ₪{(monthlyPayment * parseFloat(years) * 12).toFixed(2)}
            </span>
          </div>
          <div className={styles.resultItem}>
            <span className={styles.label}>סה"כ ריבית:</span>
            <span className={styles.value}>
              ₪{(
                monthlyPayment * parseFloat(years) * 12 -
                parseFloat(loanAmount)
              ).toFixed(2)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoanCalculator;

