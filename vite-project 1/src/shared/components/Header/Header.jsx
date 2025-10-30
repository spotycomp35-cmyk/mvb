import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../../../features/auth/store';
import { ROUTES } from '../../constants';
import styles from './Header.module.css';

// רכיב Header - תפריט ניווט ואפשרויות משתמש
const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  // פונקציה להתנתקות
  const handleLogout = () => {
    dispatch(logout());
    navigate(ROUTES.HOME);
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo} onClick={() => navigate(ROUTES.HOME)}>
          <h1>נכסים בישראל</h1>
        </div>

        <nav className={styles.nav}>
          {isAuthenticated ? (
            <>
              <span className={styles.userName}>שלום {user?.name}</span>
              <button
                className={styles.navButton}
                onClick={() => navigate(ROUTES.DASHBOARD)}
              >
                דף ניהול
              </button>
              <button className={styles.navButton} onClick={handleLogout}>
                התנתקות
              </button>
            </>
          ) : (
            <>
              <button
                className={styles.navButton}
                onClick={() => navigate(ROUTES.LOGIN)}
              >
                התחברות
              </button>
              <button
                className={styles.navButton}
                onClick={() => navigate(ROUTES.REGISTER)}
              >
                הרשמה
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;

