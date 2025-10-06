from django.db import models

class Company(models.Model):
    name = models.CharField(max_length=255, unique=True)
    address = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class Department(models.Model):
    name = models.CharField(max_length=255)
    company = models.ForeignKey(Company, related_name='departments', on_delete=models.CASCADE)

    class Meta:
        unique_together = ('name', 'company')

    def __str__(self):
        return f'{self.name} - {self.company.name}'

class Employee(models.Model):
    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100, blank=True)
    email = models.EmailField(unique=True)
    department = models.ForeignKey(Department, related_name='employees', on_delete=models.SET_NULL, null=True, blank=True)
    company = models.ForeignKey(Company, related_name='employees', on_delete=models.CASCADE)
    role = models.CharField(max_length=50, default='employee')  # simple role, e.g., admin, manager, employee
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f'{self.first_name} {self.last_name}'
