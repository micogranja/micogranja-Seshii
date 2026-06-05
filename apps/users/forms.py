from django import forms
from django.contrib.auth.forms import UserCreationForm, AuthenticationForm
from django.utils.translation import gettext_lazy as _
from .models import User


class RegisterForm(UserCreationForm):
    email = forms.EmailField(required=True, label=_('Correo electrónico'))
    first_name = forms.CharField(max_length=100, label=_('Nombre'))
    last_name = forms.CharField(max_length=100, label=_('Apellido'))
    role = forms.ChoiceField(
        choices=[
            (User.Role.CLIENT, _('Cliente')),
            (User.Role.RESEARCHER, _('Investigador')),
        ],
        label=_('Tipo de cuenta'),
    )

    class Meta:
        model = User
        fields = [
            'username', 'email', 'first_name', 'last_name',
            'role', 'password1', 'password2',
        ]


class LoginForm(AuthenticationForm):
    username = forms.CharField(label=_('Usuario'))
    password = forms.CharField(
        label=_('Contraseña'), widget=forms.PasswordInput
    )


class ProfileForm(forms.ModelForm):
    class Meta:
        model = User
        fields = [
            'first_name', 'last_name', 'email',
            'bio', 'institution', 'phone', 'avatar',
        ]
        labels = {
            'first_name': _('Nombre'),
            'last_name': _('Apellido'),
            'email': _('Correo electrónico'),
        }
