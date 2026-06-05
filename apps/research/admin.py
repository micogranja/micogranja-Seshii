from django.contrib import admin
from .models import ResearchProject, Study


@admin.register(ResearchProject)
class ResearchProjectAdmin(admin.ModelAdmin):
    list_display = ('title', 'start_date', 'is_active')
    list_filter = ('is_active',)
    prepopulated_fields = {'slug': ('title',)}
    filter_horizontal = ('researchers',)


@admin.register(Study)
class StudyAdmin(admin.ModelAdmin):
    list_display = ('title', 'author', 'project', 'is_published', 'created_at')
    list_filter = ('is_published', 'project')
    prepopulated_fields = {'slug': ('title',)}
    search_fields = ('title', 'abstract')
