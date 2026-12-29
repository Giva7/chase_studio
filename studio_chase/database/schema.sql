
-- ==========================================
-- STUDIO CHASE DATABASE
-- File: schema.sql
-- Purpose: Initial database structure
-- ==========================================

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS pgcrypto;



CREATE TABLE IF NOT EXISTS projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    title VARCHAR(200) NOT NULL,

    description TEXT NOT NULL,

    -- Cloudflare R2 object key
    video_key TEXT NOT NULL,

    created_at TIMESTAMPTZ DEFAULT NOW(),

    updated_at TIMESTAMPTZ DEFAULT NOW()
);

