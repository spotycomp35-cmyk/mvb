import { createSlice } from '@reduxjs/toolkit';

// Slice לניהול רשימת הנכסים
const propertiesSlice = createSlice({
  name: 'properties',
  initialState: {
    properties: JSON.parse(localStorage.getItem('properties')) || [],
  },
  reducers: {
    // הוספת נכס חדש
    addProperty: (state, action) => {
      const newProperty = {
        id: Date.now(),
        ...action.payload,
      };
      state.properties.push(newProperty);
      localStorage.setItem('properties', JSON.stringify(state.properties));
    },
    // עדכון נכס קיים
    updateProperty: (state, action) => {
      const { id } = action.payload;
      const index = state.properties.findIndex((prop) => prop.id === id);
      if (index !== -1) {
        state.properties[index] = action.payload;
        localStorage.setItem('properties', JSON.stringify(state.properties));
      }
    },
    // מחיקת נכס
    deleteProperty: (state, action) => {
      state.properties = state.properties.filter(
        (prop) => prop.id !== action.payload
      );
      localStorage.setItem('properties', JSON.stringify(state.properties));
    },
    // עדכון סטטוס נכס
    togglePropertyStatus: (state, action) => {
      const index = state.properties.findIndex(
        (prop) => prop.id === action.payload
      );
      if (index !== -1) {
        state.properties[index].status =
          state.properties[index].status === 'available'
            ? 'sold'
            : 'available';
        localStorage.setItem('properties', JSON.stringify(state.properties));
      }
    },
  },
});

export const {
  addProperty,
  updateProperty,
  deleteProperty,
  togglePropertyStatus,
} = propertiesSlice.actions;
export default propertiesSlice.reducer;

