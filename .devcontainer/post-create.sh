curl -fsSL https://openrouter.ai/labs/ori/install.sh | bash
curl -fsSL https://opencode.ai/v2/install | bash


cp .devcontainer/.bashrc ~/.bashrc


npm install --global typescript @openai/codex playwright && playwright install
