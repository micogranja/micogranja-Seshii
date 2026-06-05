from django.views.generic import ListView, DetailView
from .models import Guide, CultivationMethod


class GuideListView(ListView):
    model = Guide
    template_name = 'cultivation/guide_list.html'
    context_object_name = 'guides'
    paginate_by = 9

    def get_queryset(self):
        qs = Guide.objects.filter(is_published=True).select_related('method', 'author')
        method_slug = self.request.GET.get('method')
        if method_slug:
            qs = qs.filter(method__slug=method_slug)
        difficulty = self.request.GET.get('difficulty')
        if difficulty:
            qs = qs.filter(difficulty=difficulty)
        return qs

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context['methods'] = CultivationMethod.objects.all()
        return context


class GuideDetailView(DetailView):
    model = Guide
    template_name = 'cultivation/guide_detail.html'
    context_object_name = 'guide'

    def get_queryset(self):
        return Guide.objects.filter(is_published=True).select_related('method', 'author')
