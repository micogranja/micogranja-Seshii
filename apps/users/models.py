from django.contrib.auth.models import AbstractUser
from django.db import models
from django.utils.translation import gettext_lazy as _


class User(AbstractUser):
    class Role(models.TextChoices):
        ADMIN = 'admin', _('Administrador')
        RESEARCHER = 'researcher', _('Investigador')
        CLIENT = 'client', _('Cliente')

    role = models.CharField(
        max_length=20,
        choices=Role.choices,
        default=Role.CLIENT,
        verbose_name=_('Rol'),
    )
    bio = models.TextField(blank=True, verbose_name=_('Biografía'))
    institution = models.CharField(
        max_length=200, blank=True, verbose_name=_('Institución')
    )
    avatar = models.ImageField(
        upload_to='avatars/', blank=True, null=True,
        verbose_name=_('Foto de perfil')
    )
    phone = models.CharField(
        max_length=20, blank=True, verbose_name=_('Teléfono')
    )

    class Meta:
        verbose_name = _('Usuario')
        verbose_name_plural = _('Usuarios')

    def __str__(self):
        return self.get_full_name() or self.username

    @property
    def is_researcher(self):
        return self.role == self.Role.RESEARCHER

    @property
    def is_admin_role(self):
        return self.role == self.Role.ADMIN
