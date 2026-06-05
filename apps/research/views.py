from django.views.generic import ListView, DetailView
from .models import Study, ResearchProject


class StudyListView(ListView):
    model = Study
    template_name = 'research/study_list.html'
    context_object_name = 'studies'
    paginate_by = 9

    def get_queryset(self):
        return Study.objects.filter(is_published=True).select_related('author', 'project')


class StudyDetailView(DetailView):
    model = Study
    template_name = 'research/study_detail.html'
    context_object_name = 'study'

    def get_queryset(self):
        return Study.objects.filter(is_published=True).select_related('author', 'project')


class ProjectListView(ListView):
    model = ResearchProject
    template_name = 'research/project_list.html'
    context_object_name = 'projects'
    paginate_by = 9

    def get_queryset(self):
        return ResearchProject.objects.filter(is_active=True).prefetch_related('researchers')


class ProjectDetailView(DetailView):
    model = ResearchProject
    template_name = 'research/project_detail.html'
    context_object_name = 'project'

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context['studies'] = self.object.studies.filter(is_published=True)
        return context
