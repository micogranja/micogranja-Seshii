from django.db import models
from django.utils.translation import gettext_lazy as _
from django.conf import settings
from django.utils.text import slugify


class Tag(models.Model):
    name = models.CharField(max_length=50, unique=True, verbose_name=_('Nombre'))
    name_en = models.CharField(max_length=50, blank=True, verbose_name=_('Nombre (EN)'))
    slug = models.SlugField(max_length=50, unique=True)

    class Meta:
        verbose_name = _('Etiqueta')
        verbose_name_plural = _('Etiquetas')

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)


class ArticleCategory(models.Model):
    name = models.CharField(max_length=100, verbose_name=_('Nombre'))
    name_en = models.CharField(max_length=100, blank=True, verbose_name=_('Nombre (EN)'))
    slug = models.SlugField(max_length=100, unique=True)

    class Meta:
        verbose_name = _('Categoría de artículo')
        verbose_name_plural = _('Categorías de artículos')

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)


class Article(models.Model):
    title = models.CharField(max_length=300, verbose_name=_('Título'))
    title_en = models.CharField(max_length=300, blank=True, verbose_name=_('Título (EN)'))
    slug = models.SlugField(max_length=300, unique=True)
    excerpt = models.TextField(verbose_name=_('Extracto'))
    excerpt_en = models.TextField(blank=True, verbose_name=_('Extracto (EN)'))
    content = models.TextField(verbose_name=_('Contenido'))
    content_en = models.TextField(blank=True, verbose_name=_('Contenido (EN)'))
    image = models.ImageField(
        upload_to='blog/articles/', blank=True, null=True,
        verbose_name=_('Imagen'),
    )
    category = models.ForeignKey(
        ArticleCategory, on_delete=models.SET_NULL, null=True, blank=True,
        related_name='articles', verbose_name=_('Categoría'),
    )
    tags = models.ManyToManyField(
        Tag, blank=True, related_name='articles', verbose_name=_('Etiquetas'),
    )
    author = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE,
        related_name='articles', verbose_name=_('Autor'),
    )
    is_published = models.BooleanField(default=False, verbose_name=_('Publicado'))
    published_at = models.DateTimeField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = _('Artículo')
        verbose_name_plural = _('Artículos')
        ordering = ['-created_at']

    def __str__(self):
        return self.title

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)
