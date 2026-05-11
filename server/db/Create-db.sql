DROP TABLE IF EXISTS posts;

CREATE TABLE posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  author TEXT NOT NULL
);

INSERT INTO posts (title, body, author)
VALUES 
  ('First Post', 'This is the first post.', 'Brian'),
  ('Second Post', 'This is the second post.', 'Ty'),
  ('Third Post', 'This is the third post.', 'Jordan');