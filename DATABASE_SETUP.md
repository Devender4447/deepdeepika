# Database Setup Instructions

## Step 1: Create the Tables

Run this command in PowerShell (you'll be prompted for MySQL password):

```powershell
Get-Content scripts\create-separate-literary-tables.sql | mysql -u root -p kuldeep_literary
```

**OR** if you prefer, copy the SQL from `scripts/create-separate-literary-tables.sql` and run it in phpMyAdmin or MySQL Workbench.

## Step 2: Add Sample Data

After tables are created, run:

```powershell
Get-Content scripts\populate-separate-literary-tables.sql | mysql -u root -p kuldeep_literary
```

**OR** copy the SQL from `scripts/populate-separate-literary-tables.sql` and run it in your MySQL tool.

## What This Creates

### 6 New Tables:
- `poems` (कविताएँ)
- `shayari` (शायरियाँ)  
- `stories` (कहानियाँ)
- `songs` (गीत)
- `thoughts` (अनमोल विचार)
- `muktak` (मुक्तक)

### Sample Data:
- 10 entries per table
- 60 total literary works

## Verify Setup

After running the scripts, check if tables exist:

```sql
SHOW TABLES;
SELECT COUNT(*) FROM poems;
SELECT COUNT(*) FROM shayari;
SELECT COUNT(*) FROM stories;
SELECT COUNT(*) FROM songs;
SELECT COUNT(*) FROM thoughts;
SELECT COUNT(*) FROM muktak;
```

Each table should have 10 rows.

## Admin Access

Once setup is complete, you can manage all literary works from:

- **Main Panel**: `/admin/literary-works` (all categories together)
- **Individual Panels**:
  - `/admin/poems` - कविताएँ
  - `/admin/shayari` - शायरियाँ
  - `/admin/stories` - कहानियाँ
  - `/admin/songs` - गीत
  - `/admin/thoughts` - अनमोल विचार
  - `/admin/muktak` - मुक्तक

All panels have full **Create, Read, Update, Delete** functionality.
