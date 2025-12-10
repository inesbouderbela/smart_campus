FROM python:3.11-slim

WORKDIR /app
COPY app.py alerts_pb2.py alerts_pb2_grpc.py  ./

RUN pip install grpcio==1.76.0 protobuf==6.33.2


EXPOSE 5004

CMD ["python", "app.py"]
