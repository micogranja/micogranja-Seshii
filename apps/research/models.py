from django.db import models
from django.utils.translation import gettext_lazy as _
from django.conf import settings
from django.utils.text import slugify


class ResearchProject(models.Model):
    title = models.CharField(max_length=300, verbose_name=_('Título'))
    title_en = models.CharField(max_length=300, blank=True, verbose_name=_('Título (EN)'))
    slug = models.SlugField(max_length=300, unique=True)
    description = models.TextField(verbose_name=_('Descripción'))
    description_en = models.TextField(blank=True, verbose_name=_('Descripción (EN)'))
    image = models.ImageField(upload_to='research/projects/', blank=True, null=True)
    start_date = models.DateField(verbose_name=_('Fecha de inicio'))
    end_date = models.DateField(blank=True, null=True, verbose_name=_('Fecha de fin'))
    is_active = models.BooleanField(default=True, verbose_name=_('Activo'))
    researchers = models.ManyToManyField(
        settings.AUTH_USER_MODEL,
        related_name='projects',
        limit_choices_to={'role': 'researcher'},
        verbose_name=_('Investigadores'),
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = _('Proyecto de investigación')
        verbose_name_plural = _('Proyectos de investigación')
        ordering = ['-start_date']

    def __str__(self):
        return self.title

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)


class Study(models.Model):
    title = models.CharField(max_length=300, verbose_name=_('Título'))
    title_en = models.CharField(max_length=300, blank=True, verbose_name=_('Título (EN)'))
    slug = models.SlugField(max_length=300, unique=True)
    abstract = models.TextField(verbose_name=_('Resumen'))
    abstract_en = models.TextField(blank=True, verbose_name=_('Resumen (EN)'))
    content = models.TextField(verbose_name=_('Contenido'))
    content_en = models.TextField(blank=True, verbose_name=_('Contenido (EN)'))
    image = models.ImageField(upload_to='research/studies/', blank=True, null=True)
    document = models.FileField(
        upload_to='research/documents/', blank=True, null=True,
        verbose_name=_('Documento PDF'),
    )
    project = models.ForeignKey(
        ResearchProject, on_delete=models.SET_NULL, null=True, blank=True,
        related_name='studies', verbose_name=_('Proyecto'),
    )
    author = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE,
        related_name='studies', verbose_name=_('Autor'),
    )
    is_published = models.BooleanField(default=False, verbose_name=_('Publicado'))
    published_at = models.DateTimeField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = _('Estudio')
        verbose_name_plural = _('Estudios')
        ordering = ['-created_at']

    def __str__(self):
        return self.title

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)
