import { useParams } from 'react-router-dom';
import { songs } from '@/data/datasources/local/songs';
import styles from './style/Styles.module.css'

const SongPage = () => {
  const { id } = useParams<{ id: string }>();
  const song = songs.find((s) => s.id === Number(id));

  return (
    <div className={styles.container}>
      <div className={styles.boxSong}>
        <h1>{song?.title}</h1>
        <p>Текст песни</p>

        <div className={styles.lyrics}>
          {song?.lyrics}
        </div>
      </div>
    </div>
  );
};

export default SongPage;
