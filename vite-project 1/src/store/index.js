import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/store';
import propertiesReducer from '../features/properties/store';

// הגדרת ה-Store המרכזי של האפליקציה
export const store = configureStore({
  reducer: {
    auth: authReducer,
    properties: propertiesReducer,
  },
});
