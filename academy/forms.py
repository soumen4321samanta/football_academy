from django import forms
from .models import StudentApplication

class StudentForm(forms.ModelForm):
    class Meta:
        model=StudentApplication
        fields='__all__'