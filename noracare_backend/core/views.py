from django.shortcuts import render
from rest_framework.viewsets import ModelViewSet
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import Consultation, Patient
from .serializers import ConsultationSerializer, PatientSerializer
from .models import Visits
from .serializers import VisitsSerializer
from .models import Employee
from .serializers import EmployeeSerializer
from django.http import JsonResponse
from django.utils import timezone
import uuid
from rest_framework.parsers import JSONParser



from django.shortcuts import get_object_or_404, redirect
from django.contrib import messages
from .models import Patient, Visits, Employee

class PatientViewSet(ModelViewSet):
    queryset = Patient.objects.all().order_by('-id')
    serializer_class = PatientSerializer

class VisitsViewSet(ModelViewSet):
   queryset = Visits.objects.select_related('patient', 'doctor').all().order_by('-id')
   serializer_class = VisitsSerializer

class EmployeeViewSet(ModelViewSet):
    queryset = Employee.objects.all()
    serializer_class = EmployeeSerializer

class ConsultationViewSet(ModelViewSet):
    queryset = Consultation.objects.all()
    serializer_class = ConsultationSerializer

class WaitingPatientsView(APIView):

    def get(self, request):

        visited_patient_ids = Visits.objects.filter(
            status="Started",
            voided=False
        ).values_list('patient_id', flat=True)

        patients = Patient.objects.exclude(id__in=visited_patient_ids)

        serializer = PatientSerializer(patients, many=True)

        return Response(serializer.data)
    
class OngoingVisitsView(APIView):

    def get(self, request):

        visits = Visits.objects.select_related('patient', 'doctor').filter(
            status='Started',
            voided=False
        )

        serializer = VisitsSerializer(visits, many=True)

        return Response(serializer.data)
    


def create_visit(request, patient_id):
    patient = get_object_or_404(Patient, id=patient_id)

    if request.method == "POST":
        doctor_id = request.POST.get("doctor")

        doctor = get_object_or_404(Employee, id=doctor_id)

        visit = Visits.objects.create(
            patient=patient,
            doctor=doctor,
            status="Started"
        )

        messages.success(request, "Visit created successfully")
        return redirect("patient_list")

    doctors = Employee.objects.filter(role__name="Doctor")

    return render(request, "create_visit.html", {
        "patient": patient,
        "doctors": doctors
    })

def completed_visits(request):

    visits = Visits.objects.filter(
        status="Completed",
        voided=True
    ).select_related("patient", "doctor")

    data = []

    for visit in visits:
        data.append({
            "visit_id": visit.id,
            "visit_code": visit.visit_code,
            "patient_code": visit.patient.patient_code,
            "first_name": visit.patient.first_name,
            "last_name": visit.patient.last_name,
            "doctor_name": visit.doctor.full_name if visit.doctor else "Not Assigned",
            "status": visit.status,
            "visit_date": visit.visit_date
        })

    return JsonResponse(data, safe=False)

from rest_framework.views import APIView
from rest_framework.response import Response
from .models import Patient, Visits, Employee
from django.utils import timezone
import uuid

class StartVisitView(APIView):

    def post(self, request):
        print("REQUEST DATA:", request.data)
        patient_id = request.data.get("patient_id")

        if not patient_id:
            return Response({"error": "patient_id is required"}, status=400)

        try:
            patient = Patient.objects.get(id=patient_id)
        except Patient.DoesNotExist:
            return Response({"error": "Patient not found"}, status=404)

        # Assign doctor_id=1 for all new visits
        default_doctor = Employee.objects.get(id=1)

        visit = Visits.objects.create(
            visit_code=f"VIS-{uuid.uuid4().hex[:6].upper()}",
            patient=patient,
            doctor=default_doctor,  # use doctor id 1
            status="Started",
            visit_date=timezone.now().date(),
            voided=False
        )

        data = {
            "visit_id": visit.id,
            "visit_code": visit.visit_code,
            "patient_id": patient.id,
            "patient_code": patient.patient_code,
            "first_name": patient.first_name,
            "last_name": patient.last_name,
            "status": visit.status
        }

        return Response(data)
    
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import Vitals, Visits
from .serializers import VitalsSerializer

class SaveVitalsView(APIView):
    def post(self, request, visit_id):
        # Check if the visit exists
        try:
            visit = Visits.objects.get(id=visit_id)
        except Visits.DoesNotExist:
            return Response({"error": "Visit not found"}, status=status.HTTP_404_NOT_FOUND)

        # Prepare data
        data = request.data.copy()
        data['visit'] = visit.id
        # Nurse ID defaulting to 1 for now
        data['nurse_id'] = 1

        serializer = VitalsSerializer(data=data)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "Vitals saved successfully", "vitals": serializer.data})
        else:
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import Vitals, Visits
from .serializers import VitalsSerializer

@api_view(['POST'])
def save_vitals(request, visit_id):
    try:
        visit = Visits.objects.get(id=visit_id)
    except Visits.DoesNotExist:
        return Response({"error": "Visit not found"}, status=status.HTTP_404_NOT_FOUND)

    # Prepare data for serializer
    data = request.data.copy()
    data['visit'] = visit.id
    # Optional: set nurse_id from request.user if authenticated
    data.setdefault('nurse_id', 1)

    serializer = VitalsSerializer(data=data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    else:
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

# views.py

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import Consultation, Visits, Employee
from .serializers import ConsultationSerializer
import uuid

class SaveConsultationView(APIView):
    def post(self, request, visit_id):
        try:
            visit = Visits.objects.get(id=visit_id)
        except Visits.DoesNotExist:
            return Response({"error": "Visit not found"}, status=status.HTTP_404_NOT_FOUND)

        # Default doctor can be visit.doctor or a fixed id
        doctor_id = visit.doctor.id if visit.doctor else 1

        data = request.data.copy()
        data['visit'] = visit.id
        data['doctor'] = doctor_id

        serializer = ConsultationSerializer(data=data)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "Consultation saved successfully", "consultation": serializer.data})
        else:
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import Vitals, Consultation, Visits
from .serializers import VitalsSerializer, ConsultationSerializer

class GetConsultationDataView(APIView):
    """
    Get existing vitals and consultation data for a visit
    """
    def get(self, request, visit_id):
        try:
            visit = Visits.objects.get(id=visit_id)
        except Visits.DoesNotExist:
            return Response({"error": "Visit not found"}, status=status.HTTP_404_NOT_FOUND)

        # Get vitals if exists
        try:
            vitals = Vitals.objects.get(visit=visit)
            vitals_data = VitalsSerializer(vitals).data
        except Vitals.DoesNotExist:
            vitals_data = None

        # Get consultation if exists
        try:
            consultation = Consultation.objects.get(visit=visit)
            consultation_data = ConsultationSerializer(consultation).data
        except Consultation.DoesNotExist:
            consultation_data = None

        return Response({
            "vitals": vitals_data,
            "consultation": consultation_data
        })
    

from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import Visits

@api_view(['POST'])
def close_visit(request, visit_id):
    """
    Close a visit: set status to 'Completed' and voided=True
    """
    try:
        visit = Visits.objects.get(id=visit_id)
        visit.status = 'Completed'
        visit.voided = True
        visit.save()
        return Response({"message": "Visit closed successfully"}, status=status.HTTP_200_OK)
    except Visits.DoesNotExist:
        return Response({"error": "Visit not found"}, status=status.HTTP_404_NOT_FOUND)