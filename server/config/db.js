import sql from 'mssql/msnodesqlv8.js';

function parseHostAndInstance() {
  const rawHost = String(process.env.DB_HOST || '').trim();
  const [serverHost, instanceName] = rawHost.split('\\');
  const configuredPort = process.env.DB_PORT ? Number(process.env.DB_PORT) : undefined;

  return {
    server: instanceName ? serverHost : rawHost,
    instanceName: instanceName || process.env.DB_INSTANCE || undefined,
    port: Number.isFinite(configuredPort) ? configuredPort : undefined,
  };
}

function getConfig() {
  const { server, instanceName, port } = parseHostAndInstance();
  const serverTarget = instanceName ? `${server}\\${instanceName}` : server;

  return {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server,
    database: process.env.DB_NAME,
    driver: 'msnodesqlv8',
    connectionString: `Driver={ODBC Driver 18 for SQL Server};Server=${serverTarget}${port ? `,${port}` : ''};Database=${process.env.DB_NAME};Uid=${process.env.DB_USER};Pwd=${process.env.DB_PASSWORD};Trusted_Connection=no;Encrypt=no;TrustServerCertificate=yes;`,

    options: {
      trustServerCertificate: String(process.env.DB_TRUST_SERVER_CERTIFICATE).toLowerCase() !== 'false',
      encrypt: String(process.env.DB_ENCRYPT).toLowerCase() === 'true',
      trustedConnection: false,
      ...(instanceName ? { instanceName } : {}),
    },

    pool: {
      max: 10,
      min: 0,
      idleTimeoutMillis: 30000,
    },
  };
}

let pool;

export async function connectDatabase() {
  if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_NAME) {
    throw new Error(
      'Missing SQL Server env vars: DB_HOST, DB_USER, and DB_NAME are required'
    );
  }

  if (!pool) {
    const config = getConfig();

    console.log('DB CONFIG:');
    console.log({
      server: config.server,
      port: config.port,
      database: config.database,
      user: config.user,
      instanceName: config.options?.instanceName,
    });

    try {
      pool = await sql.connect(config);
      console.log('✅ SQL Connected Successfully');
    } catch (err) {
      console.error('❌ SQL Connection Error:');
      console.error(err);
      throw err;
    }
  }

  return pool;
}

export async function query(statement, inputs = {}) {
  const connection = await connectDatabase();
  const request = connection.request();

  Object.entries(inputs).forEach(([key, value]) => {
    request.input(key, value);
  });

  return request.query(statement);
}

export { sql };