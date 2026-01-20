from ninja import NinjaAPI, Schema
from typing import List, Optional
from .models import Aluno, Concessao, TipoAuxilio
from django.shortcuts import get_object_or_404
from datetime import date

api = NinjaAPI()

class AlunoSchema(Schema):
    id: Optional[int] = None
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
    id: Optional[int] = None
    aluno_id: int
    tipo_auxilio_id: int
    valor: Optional[float] = None
    data_inicio: date
    data_fim: date
    status: str

class ConcessaoOutSchema(Schema):
    id: int
    aluno: AlunoSchema
    tipo_auxilio: TipoAuxilioSchema
    valor: Optional[float] = None
    data_inicio: date
    data_fim: date
    status: str


@api.get("/alunos", response=List[AlunoSchema])
def listar_alunos(request):
    return list(Aluno.objects.all())

@api.post("/alunos", response=AlunoSchema)
def criar_aluno(request, payload: AlunoSchema):
    data = payload.dict(exclude={'id'})
    aluno = Aluno.objects.create(**data)
    return aluno

@api.get("/concessoes", response=List[ConcessaoOutSchema])
def listar_concessoes(request):
    return list(Concessao.objects.select_related('aluno', 'tipo_auxilio').all())
