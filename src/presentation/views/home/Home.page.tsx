import { songs } from '@/data/datasources/local/songs';

import styles from './style/Styles.module.css'
import { IoMusicalNotes } from "react-icons/io5";
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className={styles.main}>
      <div className={styles.logo}>
        <IoMusicalNotes className={styles.icon} />
        <span>Қазақ Караоке</span>
        <p>Сүйікті қазақ әндерімен караоке ойнаңыз</p>
      </div>
      <div className={styles.cardGrid}>
      {songs.map((card) => (
        <Link to={`/song/${card.id}`} key={card.id} className={styles.card}>
          {card.id}
        </Link>
      ))}
      </div>
    </div>
  )
}

export default Home