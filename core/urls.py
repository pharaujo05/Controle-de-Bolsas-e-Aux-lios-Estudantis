from django.urls import path
from django.contrib.auth import views as auth_views
from . import views

urlpatterns = [
    path('', views.index, name='index'),
    path('login/', auth_views.LoginView.as_view(template_name='login.html'), name='login'),
    path('logout/', auth_views.LogoutView.as_view(next_page='login'), name='logout'),
    path('cadastro/', views.cadastro, name='cadastro'),
    path('dashboard/', views.dashboard, name='dashboard'),
    path('api/stats/', views.api_stats, name='api_stats'),
    path('api/aluno/add/', views.add_aluno, name='add_aluno'),
    path('api/concessao/add/', views.add_concessao, name='add_concessao'),
    path('api/concessao/<int:pk>/update/', views.update_status, name='update_status'),
    path('api/options/', views.get_options, name='get_options'),
]
