# syntax=docker/dockerfile:1
# Search by meaning with a local open model. No text leaves the machine.
FROM python:3.12-slim
WORKDIR /app
ENV PYTHONUNBUFFERED=1 PYTHONDONTWRITEBYTECODE=1 HF_HUB_DISABLE_TELEMETRY=1 OMP_NUM_THREADS=2 HOME=/tmp
RUN pip install --no-cache-dir --index-url https://download.pytorch.org/whl/cpu torch
RUN pip install --no-cache-dir 'sentence-transformers>=5,<6' sentencepiece 'fastapi>=0.170,<1' 'uvicorn>=0.58,<1'
COPY apps/discovery/download.py ./
RUN python download.py && chmod -R a+rX /model
COPY apps/discovery/main.py ./
COPY content/stories.json ./
ENV HF_HUB_OFFLINE=1
USER 10001
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8090", "--no-access-log"]
