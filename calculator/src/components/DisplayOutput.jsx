import styles from "./Display.module.css"

const DisplayOutput = ({ displayVal }) => {

    return <input type='text' className={styles.display} value={displayVal} readOnly></input>
};

export default DisplayOutput;