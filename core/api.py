from ninja import NinjaAPI, Schema
from typing import List
from .models import Aluno, Concessao, TipoAuxilio
from django.shortcuts import get_object_or_404
from datetime import date

api = NinjaAPI()

class AlunoSchema(Schema):
    id: int = None
    nome_completo: str
    matricula: str
    cpf: str
    curso: str
    renda_familiar: float

class TipoAuxilioSchema(Schema):
    id: int
    nome: str
    valor_padrao: float

class ConcessaoSchema(Schema):
    id: int = None
    aluno_id: int
    tipo_auxilio_id: int
    data_inicio: date
    data_fim: date
    ativo: bool

class ConcessaoOutSchema(Schema):
    id: int
    aluno: AlunoSchema
    tipo_auxilio: TipoAuxilioSchema
    data_inicio: date
    data_fim: date
    ativo: bool


@api.get("/alunos", response=List[AlunoSchema])
def listar_alunos(request):
    return Aluno.objects.all()

@api.post("/alunos", response=AlunoSchema)
def criar_aluno(request, payload: AlunoSchema):
    aluno = Aluno.objects.create(**payload.dict(exclude={'id'}))
    return aluno

@api.get("/concessoes", response=List[ConcessaoOutSchema])
def listar_concessoes(request):
    return Concessao.objects.select_related('aluno', 'tipo_auxilio').all()
