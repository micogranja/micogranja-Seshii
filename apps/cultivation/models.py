from django.db import models
from django.utils.translation import gettext_lazy as _
from django.conf import settings
from django.utils.text import slugify


class CultivationMethod(models.Model):
    name = models.CharField(max_length=200, verbose_name=_('Nombre'))
    name_en = models.CharField(max_length=200, blank=True, verbose_name=_('Nombre (EN)'))
    slug = models.SlugField(max_length=200, unique=True)
    description = models.TextField(verbose_name=_('Descripción'))
    description_en = models.TextField(blank=True, verbose_name=_('Descripción (EN)'))

    class Meta:
        verbose_name = _('Método de cultivo')
        verbose_name_plural = _('Métodos de cultivo')

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)


class Guide(models.Model):
    class Difficulty(models.TextChoices):
        BEGINNER = 'beginner', _('Principiante')
        INTERMEDIATE = 'intermediate', _('Intermedio')
        ADVANCED = 'advanced', _('Avanzado')

    title = models.CharField(max_length=300, verbose_name=_('Título'))
    title_en = models.CharField(max_length=300, blank=True, verbose_name=_('Título (EN)'))
    slug = models.SlugField(max_length=300, unique=True)
    summary = models.TextField(verbose_name=_('Resumen'))
    summary_en = models.TextField(blank=True, verbose_name=_('Resumen (EN)'))
    content = models.TextField(verbose_name=_('Contenido'))
    content_en = models.TextField(blank=True, verbose_name=_('Contenido (EN)'))
    image = models.ImageField(
        upload_to='cultivation/guides/', blank=True, null=True,
        verbose_name=_('Imagen'),
    )
    method = models.ForeignKey(
        CultivationMethod, on_delete=models.SET_NULL, null=True, blank=True,
        related_name='guides', verbose_name=_('Método'),
    )
    difficulty = models.CharField(
        max_length=20, choices=Difficulty.choices, default=Difficulty.BEGINNER,
        verbose_name=_('Dificultad'),
    )
    author = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE,
        related_name='guides', verbose_name=_('Autor'),
    )
    is_published = models.BooleanField(default=False, verbose_name=_('Publicado'))
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = _('Guía de cultivo')
        verbose_name_plural = _('Guías de cultivo')
        ordering = ['-created_at']

    def __str__(self):
        return self.title

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)
