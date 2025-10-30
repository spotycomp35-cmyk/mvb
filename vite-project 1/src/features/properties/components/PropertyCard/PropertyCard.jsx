import { useDispatch } from 'react-redux';
import {
  deleteProperty,
  togglePropertyStatus,
} from '../../store/propertiesSlice';
import styles from './PropertyCard.module.css';

// רכיב לכרטיס נכס - הצגת פרטי נכס עם אפשרויות עריכה ומחיקה
const PropertyCard = ({ property, onEdit }) => {
  const dispatch = useDispatch();

  // מחיקת נכס
  const handleDelete = () => {
    if (window.confirm('האם אתה בטוח שברצונך למחוק נכס זה?')) {
      dispatch(deleteProperty(property.id));
    }
  };

  // שינוי סטטוס נכס
  const handleToggleStatus = () => {
    dispatch(togglePropertyStatus(property.id));
  };

  return (
    <div className={styles.card}>
      <div
        className={`${styles.statusBadge} ${
          property.status === 'sold' ? styles.sold : styles.available
        }`}
      >
        {property.status === 'sold' ? 'נמכר' : 'זמין'}
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{property.title}</h3>
        <p className={styles.location}>
          <span className={styles.icon}>📍</span> {property.location}
        </p>
        <p className={styles.price}>₪{property.price.toLocaleString()}</p>
        <p className={styles.description}>{property.description}</p>
      </div>

      <div className={styles.actions}>
        <button
          className={`${styles.button} ${styles.editButton}`}
          onClick={() => onEdit(property)}
        >
          עריכה
        </button>
        <button
          className={`${styles.button} ${styles.statusButton}`}
          onClick={handleToggleStatus}
        >
          {property.status === 'sold' ? 'סמן כזמין' : 'סמן כנמכר'}
        </button>
        <button
          className={`${styles.button} ${styles.deleteButton}`}
          onClick={handleDelete}
        >
          מחיקה
        </button>
      </div>
    </div>
  );
};

export default PropertyCard;

