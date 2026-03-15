# This is an auto-generated Django model module.
# You'll have to do the following manually to clean this up:
#   * Rearrange models' order
#   * Make sure each model has one field with primary_key=True
#   * Make sure each ForeignKey and OneToOneField has `on_delete` set to the desired behavior
#   * Remove `managed = False` lines if you wish to allow Django to create, modify, and delete the table
# Feel free to rename the models, but don't rename db_table values or field names.
from django.db import models
import uuid
from django.utils import timezone



class Consultation(models.Model):
    uuid = models.CharField(max_length=36, unique=True, editable=False)
    visit = models.OneToOneField('Visits', on_delete=models.CASCADE)
    diagnosis = models.TextField()
    notes = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(default=timezone.now)
    follow_up_date = models.DateField(blank=True, null=True)
    doctor = models.ForeignKey('Employee', on_delete=models.SET_NULL, null=True)

    class Meta:
        db_table = 'consultation'


class Employee(models.Model):
    user = models.OneToOneField('Users', models.DO_NOTHING)
    role = models.ForeignKey('Roles', models.DO_NOTHING)
    full_name = models.CharField(max_length=150)
    phone = models.CharField(max_length=20, blank=True, null=True)
    email = models.CharField(max_length=150, blank=True, null=True)
    is_active = models.IntegerField(blank=True, null=True)
    created_at = models.DateTimeField(blank=True, null=True)

    class Meta:
        db_table = 'employee'


class MedicineStock(models.Model):
    medicine = models.OneToOneField('Medicines', models.DO_NOTHING)
    quantity = models.IntegerField()
    last_updated = models.DateTimeField(blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'medicine_stock'


class Medicines(models.Model):
    uuid = models.CharField(unique=True, max_length=36)
    name = models.CharField(max_length=100)
    generic_name = models.CharField(max_length=100, blank=True, null=True)
    strength = models.CharField(max_length=50, blank=True, null=True)
    form = models.CharField(max_length=50, blank=True, null=True)
    created_at = models.DateTimeField(blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'medicines'


class Patient(models.Model):
    patient_code = models.CharField(unique=True, max_length=20)
    uuid = models.CharField(unique=True, max_length=36)
    first_name = models.CharField(max_length=100)
    middle_name = models.CharField(max_length=100, blank=True, null=True)
    last_name = models.CharField(max_length=100)
    dob = models.DateField()
    gender = models.CharField(max_length=6)
    blood_group = models.CharField(max_length=5, blank=True, null=True)
    mobile_number = models.CharField(max_length=15)
    address = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(blank=True, null=True)

    class Meta:
        db_table = 'patients'


class Permissions(models.Model):
    module_name = models.CharField(max_length=50)
    action = models.CharField(max_length=50)
    created_at = models.DateTimeField(blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'permissions'
        unique_together = (('module_name', 'action'),)


class PharmacyDispense(models.Model):
    uuid = models.CharField(unique=True, max_length=36)
    prescription = models.OneToOneField('Prescriptions', models.DO_NOTHING)
    pharmacist = models.ForeignKey(Employee, models.DO_NOTHING)
    total_amount = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True)
    status = models.CharField(max_length=9, blank=True, null=True)
    dispensed_at = models.DateTimeField(blank=True, null=True)
    created_at = models.DateTimeField(blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'pharmacy_dispense'


class PharmacyDispenseItems(models.Model):
    dispense = models.ForeignKey(PharmacyDispense, models.DO_NOTHING)
    medicine = models.ForeignKey(Medicines, models.DO_NOTHING)
    prescribed_quantity = models.IntegerField()
    issued_quantity = models.IntegerField()
    unit_price = models.DecimalField(max_digits=10, decimal_places=2)
    total_price = models.DecimalField(max_digits=10, decimal_places=2)

    class Meta:
        managed = False
        db_table = 'pharmacy_dispense_items'


class PrescriptionItems(models.Model):
    prescription = models.ForeignKey('Prescriptions', models.DO_NOTHING)
    medicine = models.ForeignKey(Medicines, models.DO_NOTHING)
    dosage = models.CharField(max_length=50)
    duration_days = models.IntegerField()
    quantity = models.IntegerField()
    instructions = models.TextField(blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'prescription_items'


class Prescriptions(models.Model):
    uuid = models.CharField(unique=True, max_length=36)
    consultation = models.OneToOneField(Consultation, models.DO_NOTHING)
    created_at = models.DateTimeField(blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'prescriptions'


class RolePermissions(models.Model):
    role = models.ForeignKey('Roles', models.DO_NOTHING)
    permission = models.ForeignKey(Permissions, models.DO_NOTHING)

    class Meta:
        managed = False
        db_table = 'role_permissions'
        unique_together = (('role', 'permission'),)


class Roles(models.Model):
    name = models.CharField(unique=True, max_length=50)
    description = models.CharField(max_length=255, blank=True, null=True)
    created_at = models.DateTimeField(blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'roles'


class Users(models.Model):
    username = models.CharField(unique=True, max_length=100)
    password = models.CharField(max_length=255)
    is_active = models.IntegerField(blank=True, null=True)
    last_login = models.DateTimeField(blank=True, null=True)
    created_at = models.DateTimeField(blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'users'


class Visits(models.Model):
    id = models.AutoField(primary_key=True)

    visit_code = models.CharField(max_length=20, unique=True)

    uuid = models.UUIDField(default=uuid.uuid4, editable=False, unique=True)

    patient = models.ForeignKey('Patient', on_delete=models.CASCADE)

    doctor = models.ForeignKey('Employee', on_delete=models.CASCADE)

    STATUS_CHOICES = [
        ('Started', 'Started'),
        ('Completed', 'Completed'),
    ]

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES
    )

    visit_date = models.DateField()

    created_at = models.DateTimeField(default=timezone.now)

    updated_at = models.DateTimeField(auto_now=True)

    voided = models.BooleanField(default=False)

    class Meta:
        db_table = 'visits'


class Vitals(models.Model):
    visit = models.OneToOneField(Visits, models.DO_NOTHING)
    nurse = models.ForeignKey(Employee, models.DO_NOTHING)
    temperature = models.DecimalField(max_digits=4, decimal_places=1, blank=True, null=True)
    blood_pressure = models.CharField(max_length=20, blank=True, null=True)
    pulse = models.IntegerField(blank=True, null=True)
    oxygen_level = models.IntegerField(blank=True, null=True)
    weight = models.DecimalField(max_digits=5, decimal_places=2, blank=True, null=True)
    observation_note = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'vitals'
