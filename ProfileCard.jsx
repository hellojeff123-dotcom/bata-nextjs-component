import styles from "./ProfileCard.module.css";

const ProfileCard = () => {
  return (
    <div className={styles.profileCard}>
      <img src="https://picsum.photos/200" alt="Profile" />
      <h3>AJI</h3>
      <p>Age: 19</p>
      <h3>I love chinita girl with eyeglasses.</h3>
    </div>
  );
};

export default ProfileCard;
