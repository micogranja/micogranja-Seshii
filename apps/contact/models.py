from django.db import models
from django.utils.translation import gettext_lazy as _


class ContactMessage(models.Model):
    name = models.CharField(max_length=100, verbose_name=_('Nombre'))
    email = models.EmailField(verbose_name=_('Correo electrónico'))
    subject = models.CharField(max_length=200, verbose_name=_('Asunto'))
    message = models.TextField(verbose_name=_('Mensaje'))
    is_read = models.BooleanField(default=False, verbose_name=_('Leído'))
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = _('Mensaje de contacto')
        verbose_name_plural = _('Mensajes de contacto')
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.name} - {self.subject}"
