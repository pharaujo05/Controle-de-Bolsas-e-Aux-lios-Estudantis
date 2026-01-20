from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.decorators import login_required
from django.contrib.auth.forms import UserCreationForm
from django.contrib.auth import login
from django.http import JsonResponse
from .models import Aluno, TipoAuxilio, Concessao
import json

def index(request):
    return redirect('login')

def cadastro(request):
    if request.method == 'POST':
        form = UserCreationForm(request.POST)
        if form.is_valid():
            user = form.save()
            login(request, user)
            return redirect('dashboard')
    else:
        form = UserCreationForm()
    return render(request, 'cadastro.html', {'form': form})

@login_required
def dashboard(request):
    return render(request, 'dashboard.html')

@login_required
def api_stats(request):
    stats = {
        'alunos': Aluno.objects.count(),
        'bolsas': Concessao.objects.filter(status='ativo').count(),
        'auxilios': TipoAuxilio.objects.count(),
    }
    return JsonResponse(stats)

@login_required
def add_aluno(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        aluno = Aluno.objects.create(
            nome_completo=data['nome'],
            matricula=data['matricula'],
            cpf=data['cpf'],
            curso=data['curso'],
            renda_familiar=data['renda']
        )
        return JsonResponse({'status': 'success', 'id': aluno.id})
    return JsonResponse({'status': 'error'}, status=400)

@login_required
def add_concessao(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        aluno = Aluno.objects.get(id=data['aluno_id'])
        auxilio = TipoAuxilio.objects.get(id=data['auxilio_id'])
        concessao = Concessao.objects.create(
            aluno=aluno,
            tipo_auxilio=auxilio,
            valor=data.get('valor'),
            data_inicio=data['data_inicio'],
            data_fim=data['data_fim'],
            status='ativo'
        )
        return JsonResponse({'status': 'success', 'id': concessao.id})
    return JsonResponse({'status': 'error'}, status=400)

@login_required
def update_status(request, pk):
    if request.method == 'POST':
        data = json.loads(request.body)
        concessao = get_object_or_404(Concessao, pk=pk)
        concessao.status = data['status']
        concessao.save()
        return JsonResponse({'status': 'success'})
    return JsonResponse({'status': 'error'}, status=400)

@login_required
def get_options(request):
    alunos = list(Aluno.objects.values('id', 'nome_completo'))
    auxilios = list(TipoAuxilio.objects.values('id', 'nome'))
    return JsonResponse({'alunos': alunos, 'auxilios': auxilios})
