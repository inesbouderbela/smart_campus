from spyne import Application, rpc, ServiceBase, Unicode
from spyne.protocol.soap import Soap11
from spyne.server.wsgi import WsgiApplication
import xml.etree.ElementTree as ET

EXAMS_FILE = "exams.xml"

def read_exams():
    tree = ET.parse(EXAMS_FILE)
    root = tree.getroot()
    exams_list = []
    for exam in root.findall('exam'):
        exams_list.append({
            "filiere": exam.find('filiere').text,
            "date": exam.find('date').text,
            "matiere": exam.find('matiere').text,
            "salle": exam.find('salle').text
        })
    return exams_list

class ExamService(ServiceBase):
    @rpc(Unicode, Unicode, Unicode, Unicode, _returns=Unicode)
    def AddExam(ctx, filiere, date, matiere, salle):
        tree = ET.parse(EXAMS_FILE)
        root = tree.getroot()

        new_exam = ET.SubElement(root, "exam")
        ET.SubElement(new_exam, "filiere").text = filiere
        ET.SubElement(new_exam, "date").text = date
        ET.SubElement(new_exam, "matiere").text = matiere
        ET.SubElement(new_exam, "salle").text = salle

        tree.write(EXAMS_FILE)
        return "Exam added successfully"
    @rpc(Unicode, _returns=Unicode)
    def FindExamBySubject(ctx, matiere):
        exams = read_exams()
        filtered = [e for e in exams if e["matiere"].lower() == matiere.lower()]

        xml = "<exams>" + "".join(
            f"<exam><filiere>{e['filiere']}</filiere><date>{e['date']}</date><matiere>{e['matiere']}</matiere><salle>{e['salle']}</salle></exam>"
            for e in filtered
        ) + "</exams>"
        return xml


    @rpc(Unicode, _returns=Unicode)
    def GetExamSchedule(ctx, filiere):
        exams = read_exams()
        filtered = [e for e in exams if e['filiere'].lower() == filiere.lower()]
        xml_result = "<exams>" + "".join(
            f"<exam><filiere>{e['filiere']}</filiere><date>{e['date']}</date><matiere>{e['matiere']}</matiere><salle>{e['salle']}</salle></exam>"
            for e in filtered
        ) + "</exams>"
        return xml_result

    @rpc(Unicode, Unicode, _returns=Unicode)
    def CompareExamSchedules(ctx, dept1, dept2):
        exams = read_exams()
        exams1 = [e for e in exams if e['filiere'].lower() == dept1.lower()]
        exams2 = [e for e in exams if e['filiere'].lower() == dept2.lower()]
        xml_result = "<comparison>"
        for e1, e2 in zip(exams1, exams2):
            xml_result += f"<pair><{dept1}>{e1['matiere']} - {e1['date']}</{dept1}><{dept2}>{e2['matiere']} - {e2['date']}</{dept2}></pair>"
        xml_result += "</comparison>"
        return xml_result

application = Application([ExamService], 'spyne.exams.soap',
                          in_protocol=Soap11(validator='lxml'),
                          out_protocol=Soap11())

if __name__ == '__main__':
    from wsgiref.simple_server import make_server
    wsgi_app = WsgiApplication(application)
    server = make_server('0.0.0.0', 5002, wsgi_app)
    print("SOAP Exam Service running on port 5002...")
    server.serve_forever()
