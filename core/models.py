from django.db import models

class Aluno(models.Model):
    nome_completo = models.CharField(max_length=255)
    matricula = models.CharField(max_length=50, unique=True)
    cpf = models.CharField(max_length=14, unique=True)
    curso = models.CharField(max_length=100)
    renda_familiar = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self) -> str:
        return str(self.nome_completo)

class TipoAuxilio(models.Model):
    nome = models.CharField(max_length=100)
    valor_padrao = models.DecimalField(max_digits=10, decimal_places=2)
    descricao = models.TextField()

    def __str__(self) -> str:
        return str(self.nome)

class Concessao(models.Model):
    STATUS_CHOICES = [
        ('ativo', 'Ativo'),
        ('cancelado', 'Cancelado'),
        ('suspenso', 'Suspenso'),
        ('finalizado', 'Finalizado'),
    ]
    aluno = models.ForeignKey(Aluno, on_delete=models.CASCADE)
    tipo_auxilio = models.ForeignKey(TipoAuxilio, on_delete=models.PROTECT)
    valor = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    data_inicio = models.DateField()
    data_fim = models.DateField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='ativo')

    def __str__(self) -> str:
        return f"{self.aluno} - {self.tipo_auxilio}"
