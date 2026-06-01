import sql from 'mssql';

try {
  console.log('Starting test...');

  const pool = await sql.connect({
    user: 'sa',
    password: 'Saksham$1807s',
    server: 'localhost',
    database: 'TechStackAI',

    options: {
      trustServerCertificate: true,
      encrypt: false,
      instanceName: 'SQLEXPRESS'
    }
  });

  const result = await pool.request().query('SELECT @@VERSION AS version');

  console.log('CONNECTED SUCCESSFULLY');
  console.log(result.recordset);

  await pool.close();
} catch (err) {
  console.error('TEST FAILED');
  console.error(err);
}