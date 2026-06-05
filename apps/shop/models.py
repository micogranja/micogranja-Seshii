from django.db import models
from django.utils.translation import gettext_lazy as _
from django.conf import settings
from django.utils.text import slugify


class Category(models.Model):
    name = models.CharField(max_length=100, verbose_name=_('Nombre'))
    name_en = models.CharField(max_length=100, blank=True, verbose_name=_('Nombre (EN)'))
    slug = models.SlugField(max_length=100, unique=True)
    description = models.TextField(blank=True, verbose_name=_('Descripción'))

    class Meta:
        verbose_name = _('Categoría')
        verbose_name_plural = _('Categorías')
        ordering = ['name']

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)


class Product(models.Model):
    name = models.CharField(max_length=200, verbose_name=_('Nombre'))
    name_en = models.CharField(max_length=200, blank=True, verbose_name=_('Nombre (EN)'))
    slug = models.SlugField(max_length=200, unique=True)
    description = models.TextField(verbose_name=_('Descripción'))
    description_en = models.TextField(blank=True, verbose_name=_('Descripción (EN)'))
    price = models.DecimalField(
        max_digits=10, decimal_places=2, verbose_name=_('Precio')
    )
    image = models.ImageField(
        upload_to='shop/products/', blank=True, null=True,
        verbose_name=_('Imagen'),
    )
    category = models.ForeignKey(
        Category, on_delete=models.SET_NULL, null=True,
        related_name='products', verbose_name=_('Categoría'),
    )
    stock = models.PositiveIntegerField(default=0, verbose_name=_('Stock'))
    is_active = models.BooleanField(default=True, verbose_name=_('Activo'))
    is_featured = models.BooleanField(default=False, verbose_name=_('Destacado'))
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = _('Producto')
        verbose_name_plural = _('Productos')
        ordering = ['-created_at']

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    @property
    def is_available(self):
        return self.is_active and self.stock > 0


class Order(models.Model):
    class Status(models.TextChoices):
        PENDING = 'pending', _('Pendiente')
        CONFIRMED = 'confirmed', _('Confirmado')
        SHIPPED = 'shipped', _('Enviado')
        DELIVERED = 'delivered', _('Entregado')
        CANCELLED = 'cancelled', _('Cancelado')

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE,
        related_name='orders', verbose_name=_('Usuario'),
    )
    status = models.CharField(
        max_length=20, choices=Status.choices, default=Status.PENDING,
        verbose_name=_('Estado'),
    )
    total = models.DecimalField(
        max_digits=10, decimal_places=2, default=0,
        verbose_name=_('Total'),
    )
    address = models.TextField(verbose_name=_('Dirección de envío'))
    notes = models.TextField(blank=True, verbose_name=_('Notas'))
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = _('Orden')
        verbose_name_plural = _('Órdenes')
        ordering = ['-created_at']

    def __str__(self):
        return f"Orden #{self.pk} - {self.user}"

    def calculate_total(self):
        self.total = sum(item.subtotal for item in self.items.all())
        self.save(update_fields=['total'])


class OrderItem(models.Model):
    order = models.ForeignKey(
        Order, on_delete=models.CASCADE, related_name='items',
        verbose_name=_('Orden'),
    )
    product = models.ForeignKey(
        Product, on_delete=models.CASCADE, verbose_name=_('Producto'),
    )
    quantity = models.PositiveIntegerField(default=1, verbose_name=_('Cantidad'))
    price = models.DecimalField(
        max_digits=10, decimal_places=2, verbose_name=_('Precio unitario'),
    )

    class Meta:
        verbose_name = _('Ítem de orden')
        verbose_name_plural = _('Ítems de orden')

    def __str__(self):
        return f"{self.quantity}x {self.product.name}"

    @property
    def subtotal(self):
        return self.price * self.quantity
