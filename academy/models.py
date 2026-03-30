from django.db import models

# Create your models here.
class StudentApplication(models.Model):
    GENDER_CHOICES=[
        ('Male','Male'),
        ('Female','Female'),
        ('Other','Other'),
    ]
    student_name=models.CharField(max_length=100)
    dob=models.DateField()
    gender=models.CharField(max_length=10,choices=GENDER_CHOICES)
    course=models.CharField(max_length=100)

    father_name=models.CharField(max_length=100)
    mother_name=models.CharField(max_length=100)

    mobile_number=models.CharField(max_length=10, unique=True)
    email=models.EmailField(unique=True)

    address=models.TextField()
    experience=models.TextField(blank=True,null=True)

    created_at=models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.student_name
    
