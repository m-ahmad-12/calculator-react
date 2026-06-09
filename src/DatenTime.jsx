import { useState } from 'react';
import styles from './DatenTime.module.css';

function StudentCard() {

  let [click,setClick]=useState([]);

function result() {
  const expression = click.join('');
  try {
    const answer = eval(expression);
    setClick([String(answer)]); 
  } catch {
    setClick(['Error']);
  }

} return (
    
    <div className={styles.main}>
      
    <input type="text" value={click.join('')} readOnly className={styles.display} />

      <div className={styles.btncontainer}>
        <button onClick={()=>setClick([])} className={styles.btn}>C</button>
        <button onClick={()=>setClick([...click, '/'])} className={styles.btn}>/</button>
        <button onClick={()=>setClick([...click, '*'])} className={styles.btn}>*</button>

        <button onClick={()=>setClick([...click,'7'])} className={styles.btn}>7</button>
        <button onClick={()=>setClick([...click,'8'])} className={styles.btn}>8</button>
        <button onClick={()=>setClick([...click,'9'])} className={styles.btn}>9</button>

        <button onClick={()=>setClick([...click,'4'])} className={styles.btn}>4</button>
        <button onClick={()=>setClick([...click,'5'])} className={styles.btn}>5</button>
        <button onClick={()=>setClick([...click,'6'])} className={styles.btn}>6</button>

        <button onClick={()=>setClick([...click,'1'])} className={styles.btn}>1</button>
        <button onClick={()=>setClick([...click,'2'])} className={styles.btn}>2</button>
        <button onClick={()=>setClick([...click,'3'])} className={styles.btn}>3</button>

        <button onClick={()=>setClick([...click,'0'])} className={styles.btn}>0</button>
        <button onClick={()=>setClick([...click, '-'])} className={styles.btn}>-</button>
        <button onClick={()=>setClick([...click, '+'])} className={styles.btn}>+</button>

        <button onClick={result} className={`${styles.btn} ${styles.equals}`}>=</button>
        <button onClick={()=>setClick([...click, '.'])} className={styles.btn}>.</button>
      </div>
    </div>
  );
}

export default StudentCard;