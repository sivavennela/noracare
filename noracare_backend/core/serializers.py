from rest_framework import serializers
from .models import Consultation, Patient, Visits, Employee


class PatientSerializer(serializers.ModelSerializer):
    class Meta:
        model = Patient
        fields = '__all__'


class VisitsSerializer(serializers.ModelSerializer):
    visit_id = serializers.IntegerField(source='id', read_only=True)
    patient_name = serializers.CharField(source='patient.first_name', read_only=True)
    patient_code = serializers.CharField(source='patient.patient_code', read_only=True)
    patient_last_name = serializers.CharField(source='patient.last_name', read_only=True)
    doctor_name = serializers.CharField(source='doctor.full_name', read_only=True)

    class Meta:
        model = Visits
        fields = [
            'visit_id',
            'id',
            'patient',
            'patient_code',
            'patient_name',
            'patient_last_name',
            'doctor',
            'doctor_name',
            'status',
            'voided',
            'visit_date',
            'created_at',
            'updated_at',
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']

    def create(self, validated_data):
        validated_data.setdefault('status', 'Started')
        validated_data.setdefault('voided', False)
        return super().create(validated_data)


class EmployeeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Employee
        fields = '__all__'


class ConsultationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Consultation
        fields = '__all__'

from rest_framework import serializers
from .models import Vitals
from django.utils import timezone

# serializers.py
from rest_framework import serializers
from .models import Vitals
from django.utils import timezone

class VitalsSerializer(serializers.ModelSerializer):
    visit = serializers.PrimaryKeyRelatedField(queryset=Visits.objects.all())

    class Meta:
        model = Vitals
        fields = [
            'id',
            'visit',
            'nurse_id',
            'temperature',
            'blood_pressure',
            'pulse',
            'oxygen_level',
            'weight',
            'observation_note',
            'created_at',
        ]
        read_only_fields = ['id', 'created_at']

    def create(self, validated_data):
        validated_data.setdefault('nurse_id', 1)
        validated_data.setdefault('created_at', timezone.now())
        return super().create(validated_data)
    
# serializers.py

from rest_framework import serializers
from .models import Consultation, Visits, Employee
from django.utils import timezone
import uuid

class ConsultationSerializer(serializers.ModelSerializer):
    visit = serializers.PrimaryKeyRelatedField(queryset=Visits.objects.all())
    doctor = serializers.PrimaryKeyRelatedField(queryset=Employee.objects.all())

    class Meta:
        model = Consultation
        fields = [
            'id',
            'uuid',
            'visit',
            'doctor',
            'diagnosis',
            'notes',
            'follow_up_date',
            'created_at',
        ]
        read_only_fields = ['id', 'uuid', 'created_at']

    def create(self, validated_data):
        # auto-generate UUID
        validated_data.setdefault('uuid', str(uuid.uuid4()))
        validated_data.setdefault('created_at', timezone.now())
        return super().create(validated_data)