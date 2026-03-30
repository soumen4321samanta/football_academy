from django.contrib import admin
from .models import StudentApplication

# Register your models here.
@admin.register(StudentApplication)

class StudentAdmin(admin.ModelAdmin):
    list_display=['student_name','email','course','created_at']
    search_fields=['student_name','email']
