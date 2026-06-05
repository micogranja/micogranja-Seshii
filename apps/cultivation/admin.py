from django.contrib import admin
from .models import CultivationMethod, Guide


@admin.register(CultivationMethod)
class CultivationMethodAdmin(admin.ModelAdmin):
    list_display = ('name',)
    prepopulated_fields = {'slug': ('name',)}


@admin.register(Guide)
class GuideAdmin(admin.ModelAdmin):
    list_display = ('title', 'method', 'difficulty', 'author', 'is_published')
    list_filter = ('is_published', 'difficulty', 'method')
    prepopulated_fields = {'slug': ('title',)}
    search_fields = ('title', 'summary')
