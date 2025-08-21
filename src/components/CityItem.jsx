import { Link } from "react-router-dom";
import styles from "./CityItem.module.css";
import { useCities } from "../contexts/CitiesContext";

const formatDate = (date) =>
  new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));

function emojiToCountryCode(emoji) {
  if (!emoji || typeof emoji !== "string") return "";
  return [...emoji]
    .map((char) => String.fromCharCode(char.codePointAt(0) - 127397))
    .join("")
    .toLowerCase();
}

function CityItem({ city }) {
  if (!city) return null;

  const { cityName, emoji, date, id, position } = city;
  const { currentCity, deleteCity } = useCities();
  const flagCode = emojiToCountryCode(emoji);

  function handleDelete(e) {
    e.preventDefault();
    deleteCity(id);
  }

  return (
    <li>
      <Link
        className={`${styles.cityItem} ${
          id === currentCity?.id ? styles["cityItem--active"] : ""
        }`}
        to={`${id}?lat=${position.lat}&lng=${position.lng}`}
      >
        {flagCode && (
          <img
            src={`https://flagcdn.com/48x36/${flagCode}.png`}
            alt={emoji}
            width={32}
            height={24}
          />
        )}
        <h3 className={styles.name}>{cityName}</h3>
        <time className={styles.date}>({formatDate(date)})</time>
        <button className={styles.deleteBtn} onClick={handleDelete}>
          &times;
        </button>
      </Link>
    </li>
  );
}

export default CityItem;
