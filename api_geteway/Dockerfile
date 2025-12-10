FROM python:3.11-slim

WORKDIR /app

COPY gateway.py /app/

RUN pip install flask requests grpcio grpcio-tools flask_cors

EXPOSE 8000

CMD ["python", "gateway.py"]
