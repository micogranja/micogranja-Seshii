from django.urls import path
from . import views

app_name = 'research'

urlpatterns = [
    path('', views.StudyListView.as_view(), name='study_list'),
    path('projects/', views.ProjectListView.as_view(), name='project_list'),
    path('projects/<slug:slug>/', views.ProjectDetailView.as_view(), name='project_detail'),
    path('<slug:slug>/', views.StudyDetailView.as_view(), name='study_detail'),
]
