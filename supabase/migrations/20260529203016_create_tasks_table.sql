/*
  # FocusFlow - Tasks Table

  ## Summary
  Creates the core `tasks` table for the FocusFlow productivity application.

  ## New Tables

  ### tasks
  Stores all user tasks with full metadata for time and priority management.
  - `id` (uuid, primary key) - unique task identifier
  - `user_id` (uuid, foreign key) - references auth.users, owner of the task
  - `title` (text) - task title, required
  - `description` (text) - optional task description
  - `category` (text) - task category label
  - `status` (text) - one of: 'pending', 'in_progress', 'completed'
  - `priority` (text) - one of: 'low', 'medium', 'high'
  - `estimated_time` (integer) - estimated minutes to complete
  - `created_at` (timestamptz) - creation timestamp

  ## Security
  - RLS enabled on `tasks` table
  - SELECT policy: users can only read their own tasks
  - INSERT policy: users can only create tasks for themselves
  - UPDATE policy: users can only update their own tasks
  - DELETE policy: users can only delete their own tasks
*/

CREATE TABLE IF NOT EXISTS tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text DEFAULT '',
  category text DEFAULT '',
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed')),
  priority text NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
  estimated_time integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own tasks"
  ON tasks FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own tasks"
  ON tasks FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own tasks"
  ON tasks FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own tasks"
  ON tasks FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS tasks_user_id_idx ON tasks(user_id);
CREATE INDEX IF NOT EXISTS tasks_status_idx ON tasks(status);
CREATE INDEX IF NOT EXISTS tasks_created_at_idx ON tasks(created_at DESC);
