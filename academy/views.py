from django.http import JsonResponse
from django.shortcuts import render, redirect
from .forms import StudentForm
from django.core.mail import send_mail
from django.conf import settings
from .models import StudentApplication



# Create your views here.
def home(request):
    return render(request, 'pages/index.html')





def apply_view(request):
    if request.method == 'POST':
        
        # Data Collect
        email=request.POST.get('email')
        student_name=request.POST.get('student_name')
        mobile_number=request.POST.get('mobile_number')

        # Validation
        if not student_name:
            return JsonResponse({
                'success':False,
                'message':'Name is Required'
            })
        
        if not mobile_number or len(mobile_number)!=10:
            return JsonResponse({
                'success':False,
                'message':'Invalid mobilef number'
            })



        # check duplicate email
        if StudentApplication.objects.filter(email=email).exists():
            return JsonResponse({
                'success':False,
                'message':'Email already exists'
            })


        # User email first (validation Purpose)
        try:
            send_mail(
                "Application Received",
                f"Hi {student_name}, your form submitted successfully.",
                settings.EMAIL_HOST_USER,
                [email],
                fail_silently=False
            )
        except Exception as e:
            return JsonResponse({
                'success': False,
                'message': 'Invalid email or email not reachable'
            })
            

        
        #Save Data (Only if email suceess)
        application = StudentApplication.objects.create(
            student_name=request.POST.get('student_name'),
            dob=request.POST.get('dob'),
            gender=request.POST.get('gender'),
            course=request.POST.get('course'),
            father_name=request.POST.get('father_name'),
            mother_name=request.POST.get('mother_name'),
            mobile_number=request.POST.get('mobile_number'),
            email=request.POST.get('email'),
            address=request.POST.get('address'),
            experience=request.POST.get('experience'),
        )

        

        # # # 📧 Admin Email


        subject = f"{application.student_name} Applied for {application.course} Academy"

        message = f"""
        New Student Application Received

        --------------------------------------
        👤 Student Details
        --------------------------------------
        Name: {application.student_name}
        Date of Birth: {application.dob}
        Gender: {application.gender}
        Course: {application.course}

        --------------------------------------
        👨‍👩‍👦 Parent Details
        --------------------------------------
        Father's Name: {application.father_name}
        Mother's Name: {application.mother_name}

        --------------------------------------
        📞 Contact Details
        --------------------------------------
        Mobile Number: {application.mobile_number}
        Email: {application.email}

        --------------------------------------
        🏠 Address
        --------------------------------------
        {application.address}

        --------------------------------------
        ⚽ Experience
        --------------------------------------
        {application.experience if application.experience else "No experience provided"}

        --------------------------------------
        📅 Applied On
        --------------------------------------
        {application.created_at}
        """



        send_mail(
            subject,
            message,
            settings.EMAIL_HOST_USER,     # sender (academy email)
            [settings.EMAIL_HOST_USER],   # receiver (admin email)
        )


        

        

        return render(request, 'pages/index.html', {'success': True,'message':'Form Submitted Successfully'})

    return render(request, 'pages/forms.html')