import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { validateRegisterForm } from '../../../shared/utils/validation';
import Header from '../../../shared/components/Header/Header';
import styles from './Register.module.css';

// דף הרשמה - טופס הרשמה עם שדות נדרשים
const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');

  // עדכון שדות הטופס
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  // הגשת טופס הרשמה
  const handleSubmit = (e) => {
    e.preventDefault();

    // אימות מתקדם עם validation utilities
    const validation = validateRegisterForm(
      formData.name,
      formData.email,
      formData.password,
      formData.confirmPassword
    );

    if (!validation.isValid) {
      setError(validation.errors[0]);
      return;
    }

    // בדיקה אם משתמש קיים
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const existingUser = users.find((u) => u.email === formData.email);

    if (existingUser) {
      setError('כבר קיים משתמש עם אימייל זה');
      return;
    }

    // יצירת משתמש חדש
    const newUser = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      password: formData.password,
    };

    // שמירת משתמשים
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    // הפניה לדף התחברות לאחר הרשמה מוצלחת עם הודעת הצלחה
    navigate('/login', { state: { fromRegister: true } });
  };

  return (
    <>
      <Header />
      <div className={styles.container}>
        <div className={styles.registerCard}>
          <h2>הרשמה</h2>
          <form onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label htmlFor="name">שם מלא</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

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
                minLength="6"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="confirmPassword">אימות סיסמה</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            {error && <div className={styles.error}>{error}</div>}

            <button type="submit" className={styles.submitButton}>
              הרשמה
            </button>
          </form>

          <p className={styles.loginLink}>
            כבר יש לך חשבון?{' '}
            <span onClick={() => navigate('/login')}>התחבר כאן</span>
          </p>
        </div>
      </div>
    </>
  );
};

export default Register;

