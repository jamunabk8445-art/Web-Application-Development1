from rest_framework import serializers
from .models import Company, Department, Employee

class CompanySerializer(serializers.ModelSerializer):
    class Meta:
        model = Company
        fields = '__all__'

class DepartmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Department
        fields = '__all__'

    def validate(self, data):
        # simple validation example
        if 'name' in data and not data['name'].strip():
            raise serializers.ValidationError('Department name cannot be blank.')
        return data

class EmployeeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Employee
        fields = '__all__'
        read_only_fields = ('created_at',)
