from django.urls import path

from .views import AttentionView, DashboardView

urlpatterns = [
    path("", DashboardView.as_view(), name="dashboard"),
    path("attention/", AttentionView.as_view(), name="dashboard-attention"),
]
