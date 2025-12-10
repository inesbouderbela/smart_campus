FROM python:3.11-slim

WORKDIR /app

COPY app.py menu.json /app/

RUN pip install flask ariadne==0.26.2

EXPOSE 5003

CMD ["python", "app.py"]
