import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addProperty, updateProperty } from '../../features/properties/store';
import Header from '../../shared/components/Header/Header';
import PropertyCard from '../../features/properties/components/PropertyCard/PropertyCard';
import LoanCalculator from '../../features/loans/components/LoanCalculator/LoanCalculator';
import styles from './Dashboard.module.css';
import { ROUTES } from '../../shared/constants';

// דף ניהול - רשימת נכסים, הוספה, עריכה ומחיקה
const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { properties } = useSelector((state) => state.properties);
  const { isAuthenticated } = useSelector((state) => state.auth);

  const [showForm, setShowForm] = useState(false);
  const [editingProperty, setEditingProperty] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    price: '',
    description: '',
    status: 'available',
  });

  // בדיקה אם משתמש מחובר
  useEffect(() => {
    if (!isAuthenticated) {
      navigate(ROUTES.LOGIN);
    }
  }, [isAuthenticated, navigate]);

  // פתיחת טופס הוספה
  const handleAddClick = () => {
    setEditingProperty(null);
    setFormData({
      title: '',
      location: '',
      price: '',
      description: '',
      status: 'available',
    });
    setShowForm(true);
  };

  // פתיחת טופס עריכה
  const handleEditClick = (property) => {
    setEditingProperty(property);
    setFormData({
      title: property.title,
      location: property.location,
      price: property.price,
      description: property.description,
      status: property.status,
    });
    setShowForm(true);
  };

  // עדכון שדות הטופס
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // הגשת טופס
  const handleSubmit = (e) => {
    e.preventDefault();

    // אימות שדות
    if (!formData.title || !formData.location || !formData.price) {
      alert('אנא מלא את כל השדות הנדרשים');
      return;
    }

    if (editingProperty) {
      // עדכון נכס קיים
      dispatch(
        updateProperty({
          ...editingProperty,
          ...formData,
          price: parseFloat(formData.price),
        })
      );
    } else {
      // הוספת נכס חדש
      dispatch(
        addProperty({
          ...formData,
          price: parseFloat(formData.price),
        })
      );
    }

    // איפוס טופס
    setShowForm(false);
    setEditingProperty(null);
  };

  // ביטול טופס
  const handleCancel = () => {
    setShowForm(false);
    setEditingProperty(null);
  };

  return (
    <>
      <Header />
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>לוח בקרה</h1>
          <button className={styles.addButton} onClick={handleAddClick}>
            + הוסף נכס חדש
          </button>
        </div>

        {showForm && (
          <div className={styles.formModal}>
            <div className={styles.formCard}>
              <h2>{editingProperty ? 'עריכת נכס' : 'הוספת נכס חדש'}</h2>
              <form onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                  <label>כותרת *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>מיקום *</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>מחיר (₪) *</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    min="0"
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>תיאור</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="4"
                  />
                </div>

                <div className={styles.formActions}>
                  <button type="submit" className={styles.saveButton}>
                    שמור
                  </button>
                  <button
                    type="button"
                    className={styles.cancelButton}
                    onClick={handleCancel}
                  >
                    ביטול
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className={styles.propertiesGrid}>
          {properties.length > 0 ? (
            properties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onEdit={handleEditClick}
              />
            ))
          ) : (
            <div className={styles.emptyState}>
              <p>אין נכסים עדיין. הוסף נכס ראשון!</p>
            </div>
          )}
        </div>

        <div className={styles.calculatorSection}>
          <LoanCalculator />
        </div>
      </div>
    </>
  );
};

export default Dashboard;
