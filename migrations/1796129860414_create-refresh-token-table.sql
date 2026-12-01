-- Up Migration
CREATE TABLE refresh_tokens (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    token_hash VARCHAR(255) CONSTRAINT refresh_token_unique UNIQUE NOT NULL,
    user_id INT NOT NULL,

    CONSTRAINT fk_refresh_tokens_users
    FOREIGN KEY (user_id) REFERENCES users (id) 
    ON DELETE CASCADE
);

-- Down Migration
DROP TABLE refresh_tokens;