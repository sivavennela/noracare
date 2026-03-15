from django.urls import path
from rest_framework.routers import DefaultRouter
from . import views
from .views import ConsultationViewSet, PatientViewSet, VisitsViewSet, EmployeeViewSet, WaitingPatientsView, OngoingVisitsView, StartVisitView, SaveVitalsView, SaveConsultationView, GetConsultationDataView,close_visit

router = DefaultRouter()
router.register(r'patients', PatientViewSet)
router.register(r'visits', VisitsViewSet)
router.register(r'employees', EmployeeViewSet)
router.register(r'consultations', ConsultationViewSet)

urlpatterns = [
    path('consultation/waiting-patients/', WaitingPatientsView.as_view()),
    path('consultation/ongoing-visits/', OngoingVisitsView.as_view()),
    path('create-visit/<int:patient_id>/', views.create_visit, name='create_visit'),
    path('consultation/completed-visits/', views.completed_visits, name='completed_visits'),
    path('consultation/start-visit/', StartVisitView.as_view()),
    path('consultation/save-vitals/<int:visit_id>/', views.save_vitals, name='save-vitals'),
    path('consultation/save-consultation/<int:visit_id>/', SaveConsultationView.as_view(), name='save-consultation'),
    path('consultation/get-data/<int:visit_id>/', GetConsultationDataView.as_view(), name='get_consultation_data'),
    path('consultation/close-visit/<int:visit_id>/', close_visit, name='close_visit'),


]

urlpatterns += router.urls