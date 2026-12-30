FROM mcr.microsoft.com/playwright/python:v1.66.1-noble
WORKDIR /tests
RUN pip install --no-cache-dir playwright==1.66.1 'pypdf>=6,<7' 'mcp>=2.4,<3' pytest pytest-xdist
COPY tests/e2e/ ./
COPY content/ /content/
ENV PYTHONDONTWRITEBYTECODE=1 OUTPUT_DIR=/out
CMD ["pytest", "-q", "-n", "4", "-p", "no:cacheprovider"]
