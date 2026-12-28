import styles from './TestCredentials.module.css';

export function TestCredentials({ columns, rows }) {
  return (
    <table className={styles.table} data-columns={columns.length}>
      <caption className={styles.caption}>Credenciales de prueba</caption>
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={column} scope="col">
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.join('-')}>
            {row.map((value, index) => (
              <td key={columns[index]}>{value}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
