const {z, json} = require('zod');
require('dotenv').config();


const envSchema = z.object({
PORT: z.coerce.number().default(3000),
API_KEY: z.string().min(20, 'API_KEY must be at least 20 characters'),
GCP_PROJECT_ID: z.string().min(1, 'GCP_PROJECT_ID is required'),
GOOGLE_APPLICATION_CREDENTIALS: z.string().optional(),
POSTGRES_TOPIC: z.string().min(1, 'POSTGRES_TOPIC is required'),
MONGODB_TOPIC: z.string().min(1, 'MONGODB_TOPIC is required'),
QUESTDB_TOPIC: z.string().min(1, 'QUESTDB_TOPIC is required'),
QDRANTDB_TOPIC: z.string().min(1, 'QDRANTDB_TOPIC is required'),
CLOUD_TASKS_QUEUE: z.string().optional(),
CLOUD_TASKS_LOCATION: z.string().default('us-central1'),
GCS_BACKUP_BUCKET: z.string().min(1, 'GCS_BACKUP_BUCKET is required'),
FRONTEND_URL: z.string().optional(),
// Cloudflare Configuration (optional - required only for automatic TXT record creation)
CLOUDFLARE_API_TOKEN: z.string().optional(),
CLOUDFLARE_ZONE_ID: z.string().optional(),
// Domain Verification Settings (optional - has defaults)
DOMAIN_VERIFICATION_RECORD_PREFIX: z.string().default('_db-backup-verify'),
DOMAIN_VERIFICATION_TOKEN_PREFIX: z.string().default('db-backup-verify'),

JWA_ACCOUNT_NUMBER: z.string().min(1, 'JWA_ACCOUNT_NUMBER is required'),
JWA_AKI_KEY: z.string().min(20, 'JWA_AKI_KEY is required'),
});

function validateEnv() {
    try {
        const env = envSchema.parse(process.env);
        console.log('✅ Environment variables validated successfully');
        return env;
    } catch (error) {
        console.error('❌ Environment variables validation failed');
        console.error(JSON.stringify(error.flatten().fieldErrors,null,2));

        error.errors.forEach(err => {
            const path = err.path.join('.');
            console.log(`❌ ${path}: ${err.message}`);
        })
        process.exit(1);
    }
}

module.exports = { env: validateEnv() };