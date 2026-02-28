export const setup_gpu_sh = `#!/bin/bash
# AI Shorts Engine - GPU SETUP SCRIPT
# For NVIDIA Ubuntu Machines (OVH/AWS/Local)

echo "--- Installing NVIDIA Drivers and Cuda Toolkit ---"
sudo apt-get update
sudo apt-get install -y nvidia-driver-535 nvidia-utils-535

echo "--- Installing Docker & NVIDIA Container Toolkit ---"
sudo apt-get install -y docker.io
curl -fsSL https://nvidia.github.io/libnvidia-container/gpgkey | sudo gpg --dearmor -o /usr/share/keyrings/nvidia-container-toolkit-keyring.gpg
curl -s -L https://nvidia.github.io/libnvidia-container/stable/deb/nvidia-container-toolkit.list | \
  sed 's#deb https://#deb [signed-by=/usr/share/keyrings/nvidia-container-toolkit-keyring.gpg] https://#g' | \
  sudo tee /etc/apt/sources.list.d/nvidia-container-toolkit.list
sudo apt-get update
sudo apt-get install -y nvidia-container-toolkit

echo "--- Pulling SkyReels Renderer ---"
git clone https://github.com/SkyworkAI/SkyReels-V2 renderer
cd renderer && pip install -r requirements.txt

echo "--- Starting Ollama ---"
curl -fsSL https://ollama.com/install.sh | sh
ollama serve &
sleep 5
ollama run gemma:2b

echo "--- Setup Complete ---"
`;

export const start_sh = `#!/bin/bash
# AI Shorts Engine - START SCRIPT

# Start Backend
cd backend
source venv/bin/activate
uvicorn main:app --host 0.0.0.0 --port 8000 &

# Start Frontend
cd ../frontend
npm install
npm run build
serve -s dist -l 3000
`;

export const requirements_txt = `fastapi==0.109.2
uvicorn==0.27.1
sqlalchemy==2.0.27
pydantic==2.6.1
python-multipart==0.0.9
python-jose[cryptography]==3.3.0
passlib[bcrypt]==1.7.4
sqlite3
requests
aiohttp
google-api-python-client
google-auth-oauthlib
google-auth-httplib2
cryptography
`;

export const env_example = `# AUTH
SECRET_KEY=yoursecretkeyhere
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=1440

# RENDERER
RENDERER_PATH=./renderer
OUTPUT_PATH=./exports
GPU_MODE=auto

# AI (Ollama)
OLLAMA_BASE_URL=http://localhost:11434
DEFAULT_MODEL=gemma:2b

# YOUTUBE
YT_CLIENT_SECRET_FILE=client_secrets.json
`;
