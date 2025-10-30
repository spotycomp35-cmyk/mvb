import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { setUser } from '../store';
import { validateLoginForm } from '../../../shared/utils/validation';
import Header from '../../../shared/components/Header/Header';
import styles from './Login.module.css';

// דף התחברות - טופס התחברות עם אימייל וסיסמה
const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  
  // בדיקה אם יש הודעת הצלחה מהרשמה
  const successMessage = location.state?.fromRegister ? 'ההרשמה בוצעה בהצלחה! אנא התחבר עם הפרטים שלך' : null;

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');

  // עדכון שדות הטופס
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  // הגשת טופס התחברות
  const handleSubmit = (e) => {
    e.preventDefault();

    // אימות מתקדם
    const validation = validateLoginForm(formData.email, formData.password);
    if (!validation.isValid) {
      setError(validation.errors[0]);
      return;
    }

    // בדיקה אם משתמש קיים (במערכת הנוכחית ללא backend)
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(
      (u) =>
        u.email === formData.email && u.password === formData.password
    );

    if (user) {
      // שמירת משתמש בהצלחה
      dispatch(setUser(user));
      navigate('/dashboard');
    } else {
      setError('אימייל או סיסמה שגויים');
    }
  };

  return (
    <>
      <Header />
      <div className={styles.container}>
        <div className={styles.loginCard}>
          <h2>התחברות</h2>
          {successMessage && <div className={styles.success}>{successMessage}</div>}
          <form onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label htmlFor="email">אימייל</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="password">סיסמה</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            {error && <div className={styles.error}>{error}</div>}

            <button type="submit" className={styles.submitButton}>
              התחברות
            </button>
          </form>

          <p className={styles.registerLink}>
            אין לך חשבון?{' '}
            <span onClick={() => navigate('/register')}>הירשם כאן</span>
          </p>
        </div>
      </div>
    </>
  );
};

export default Login;

