// פונקציות עזר לאימות נתונים

// בדיקת תקינות אימייל
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// בדיקת אורך סיסמה
export const isValidPassword = (password, minLength = 6) => {
  return password && password.length >= minLength;
};

// בדיקת שדות ריקים
export const hasEmptyFields = (fields) => {
  return Object.values(fields).some((value) => !value || value.trim() === '');
};

// אימות טופס התחברות
export const validateLoginForm = (email, password) => {
  const errors = [];

  if (!email || email.trim() === '') {
    errors.push('אימייל הוא שדה חובה');
  } else if (!isValidEmail(email)) {
    errors.push('אנא הכנס אימייל תקין');
  }

  if (!password || password.trim() === '') {
    errors.push('סיסמה היא שדה חובה');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

// אימות טופס הרשמה
export const validateRegisterForm = (name, email, password, confirmPassword) => {
  const errors = [];

  if (!name || name.trim() === '') {
    errors.push('שם מלא הוא שדה חובה');
  }

  if (!email || email.trim() === '') {
    errors.push('אימייל הוא שדה חובה');
  } else if (!isValidEmail(email)) {
    errors.push('אנא הכנס אימייל תקין');
  }

  if (!password || password.trim() === '') {
    errors.push('סיסמה היא שדה חובה');
  } else if (!isValidPassword(password)) {
    errors.push('הסיסמה חייבת להיות באורך של לפחות 6 תווים');
  }

  if (!confirmPassword || confirmPassword.trim() === '') {
    errors.push('אימות סיסמה הוא שדה חובה');
  } else if (password !== confirmPassword) {
    errors.push('הסיסמאות אינן תואמות');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

