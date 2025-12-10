from concurrent import futures
import grpc
import alerts_pb2
import alerts_pb2_grpc
from datetime import datetime

# Liste globale pour stocker les alertes
alerts = []

class AlertsService(alerts_pb2_grpc.AlertsServiceServicer):
    def SendAlert(self, request, context):
        alert = {
            "message": request.message,
            "type": request.type,
            "timestamp": datetime.now().isoformat()
        }
        alerts.append(alert)
        return alerts_pb2.AlertResponse(success=True, message="Alert added successfully")

    def GetRecentAlerts(self, request, context):
        alert_list = []
        for a in alerts:
            alert_list.append(alerts_pb2.Alert(
                message=a["message"],
                type=a["type"],
                timestamp=a["timestamp"]
            ))
        return alerts_pb2.AlertList(alerts=alert_list)

def serve():
    server = grpc.server(futures.ThreadPoolExecutor(max_workers=10))
    alerts_pb2_grpc.add_AlertsServiceServicer_to_server(AlertsService(), server)
    server.add_insecure_port('[::]:5004')
    print("gRPC Campus Alerts Server running on port 5004...")
    server.start()
    server.wait_for_termination()

if __name__ == '__main__':
    serve()
