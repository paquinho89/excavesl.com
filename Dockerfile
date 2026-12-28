FROM node:22-slim AS frontend
WORKDIR /app/CLIENT
COPY CLIENT/package*.json ./
RUN npm ci
COPY CLIENT/ ./
RUN npm run build

FROM python:3.12-slim
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
WORKDIR /app
COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt
COPY BACKEND/ ./BACKEND/
COPY --from=frontend /app/CLIENT/dist/ ./CLIENT/dist/
RUN python BACKEND/manage.py collectstatic --noinput
CMD ["sh", "-c", "python BACKEND/manage.py migrate --noinput && exec gunicorn BACKEND.wsgi:application --bind 0.0.0.0:${PORT:-8000} --access-logfile - --error-logfile -"]
