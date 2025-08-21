import styles from "./CountryItem.module.css";

function emojiToCountryCode(emoji) {
  return [...emoji]
    .map((char) => String.fromCharCode(char.codePointAt(0) - 127397))
    .join("")
    .toLowerCase();
}

function CountryItem({ country }) {
  const flagCode = emojiToCountryCode(country.emoji);
  return (
    <li className={styles.countryItem}>
      <span>
        <img
          src={`https://flagcdn.com/48x36/${flagCode}.png`}
          alt={country.emoji}
          className={styles.emoji}
          width={32}
          height={24}
        />
      </span>
      <span>{country.country}</span>
    </li>
  );
}

export default CountryItem;
