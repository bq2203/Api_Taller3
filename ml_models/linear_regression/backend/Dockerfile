FROM python:3.10-slim

WORKDIR /backend

COPY requirements.txt .
RUN pip intall --no-cache-dir -r
requirements.txt

COPY ..

#ENTRENA Y GENERA EL ARTEFACTO EN BUILD 
RUN python train.py

CMD ["uvicorn", "main:app", "--host", '0.0.0.0', "--port", "8000"]