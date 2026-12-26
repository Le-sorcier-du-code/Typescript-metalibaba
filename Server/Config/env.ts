// Seul fichier qui lit process.env : le reste du code importe `env`, déjà vérifié et typé.
const problems: string[] = [];

function required(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) problems.push(`${name} est manquant`);
  return value ?? "";
}

const nodeEnv = process.env.NODE_ENV ?? "development";
const port = Number(process.env.PORT ?? 5000);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  problems.push("PORT doit être un entier entre 1 et 65535");
}

const clientUrl = required("CLIENT_URL");
const mongoUri = required("MONGODB_URI");
const tokenSecret = required("TOKEN_SECRET");
if (tokenSecret && tokenSecret.length < 32) {
  problems.push("TOKEN_SECRET doit faire au moins 32 caractères");
}

if (problems.length > 0) {
  console.error(`Configuration invalide :\n- ${problems.join("\n- ")}`);
  process.exit(1);
}

export const env = {
  isProduction: nodeEnv === "production",
  port,
  clientUrl,
  mongoUri,
  tokenSecret,
} as const;
