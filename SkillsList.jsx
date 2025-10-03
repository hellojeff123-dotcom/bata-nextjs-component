import styles from "./SkillsList.module.css";

const SkillsList = () => {
  return (
    <div className={styles.skillsList}>
      <h3>Skills</h3>
      <ul>
        <li>Gaming</li>
         <li>Singing</li>
          <li>Hardworking</li>
      </ul>
    </div>
  );
};

export default SkillsList;
