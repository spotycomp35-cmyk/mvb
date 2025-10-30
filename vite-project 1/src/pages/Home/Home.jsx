import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import LoanCalculator from '../../features/loans/components/LoanCalculator/LoanCalculator';
import Header from '../../shared/components/Header/Header';
import { ROUTES } from '../../shared/constants';
import styles from './Home.module.css';

// דף בית - הצגת מידע כללי ומחשבון הלוואה
const Home = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state) => state.auth);

  const handleScrollToCalculator = () => {
    const el = document.getElementById('loan-calculator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <Header />
      <div className={styles.container}>
        <div className={styles.hero}>
          <h1>ניהול נכסי נדל"ן בישראל</h1>
          <p className={styles.subtitle}>
            הכלי המקיף לניהול נכסי נדל"ן, חישוב הלוואות ועוד
          </p>
          {!isAuthenticated && (
            <div className={styles.ctaButtons}>
              <button
                className={styles.primaryButton}
                onClick={() => navigate(ROUTES.REGISTER)}
              >
                הרשמה חינם
              </button>
              <button
                className={styles.secondaryButton}
                onClick={() => navigate(ROUTES.LOGIN)}
              >
                התחברות
              </button>
            </div>
          )}
        </div>

        <div className={styles.features}>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>🏠</div>
            <h3>ניהול נכסים</h3>
            <p>הוסף, ערוך ונהל את כל הנכסים שלך במקום אחד</p>
            <button
              className={styles.featureButton}
              onClick={() => navigate(ROUTES.DASHBOARD)}
            >
           עבור לדף ניהול 
            </button>
          </div>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>💰</div>
            <h3>מחשבון הלוואה</h3>
            <p>חשב תשלומים חודשיים וסה"כ עלויות על ההלוואה</p>
            <button
              className={styles.featureButton}
              onClick={handleScrollToCalculator}
            >
              פתח את המחשבון
            </button>
          </div>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>📊</div>
            <h3>ניהול מתקדם</h3>
            <p>עדכן סטטוס נכסים ועקוב אחריהם בקלות</p>
            <button
              className={styles.featureButton}
              onClick={() => navigate(ROUTES.DASHBOARD)}
            >
              ניהול נכסים
            </button>
          </div>
        </div>

        <div id="loan-calculator">
          <LoanCalculator />
        </div>
      </div>
    </>
  );
};

export default Home;
