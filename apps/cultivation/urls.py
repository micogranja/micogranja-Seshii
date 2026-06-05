from django.urls import path
from . import views

app_name = 'cultivation'

urlpatterns = [
    path('', views.GuideListView.as_view(), name='guide_list'),
    path('<slug:slug>/', views.GuideDetailView.as_view(), name='guide_detail'),
]
