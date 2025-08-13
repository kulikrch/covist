-- CoVist Resume Bot Database Initialization
-- Create extensions if needed
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create initial indexes for better performance
-- These will be created automatically by JPA, but we can optimize later

-- Insert initial data if needed
INSERT INTO app_settings (setting_key, setting_value, description, created_at, updated_at) 
VALUES 
    ('bot_status', 'ONLINE', 'Current bot status', NOW(), NOW()),
    ('max_file_size_mb', '10', 'Maximum file size for uploads in MB', NOW(), NOW()),
    ('rate_limit_per_minute', '60', 'API rate limit per minute per user', NOW(), NOW()),
    ('openai_model', 'gpt-4', 'OpenAI model to use for resume processing', NOW(), NOW())
ON CONFLICT (setting_key) DO NOTHING;

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_users_telegram_id ON users(telegram_id);
CREATE INDEX IF NOT EXISTS idx_resumes_user_id ON resumes(user_id);
CREATE INDEX IF NOT EXISTS idx_resumes_created_at ON resumes(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_job_applications_user_id ON job_applications(user_id);
CREATE INDEX IF NOT EXISTS idx_job_applications_created_at ON job_applications(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_statistics_user_id ON statistics(user_id);
CREATE INDEX IF NOT EXISTS idx_statistics_created_at ON statistics(created_at DESC);