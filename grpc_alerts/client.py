import grpc
import alerts_pb2
import alerts_pb2_grpc

# Connect to server
channel = grpc.insecure_channel('localhost:5004')
stub = alerts_pb2_grpc.AlertsServiceStub(channel)

# Send an alert
response = stub.SendAlert(alerts_pb2.Alert(message="Test alert", type="Info"))
print("SendAlert response:", response)

# Get recent alerts
alert_list = stub.GetRecentAlerts(alerts_pb2.Empty())
for alert in alert_list.alerts:
    print(alert.message, alert.type, alert.timestamp)
