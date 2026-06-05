from django.views.generic import TemplateView
from apps.research.models import Study
from apps.shop.models import Product
from apps.blog.models import Article


class HomeView(TemplateView):
    template_name = 'core/home.html'

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context['latest_studies'] = Study.objects.filter(
            is_published=True
        ).order_by('-created_at')[:3]
        context['featured_products'] = Product.objects.filter(
            is_active=True, is_featured=True
        ).order_by('-created_at')[:4]
        context['latest_articles'] = Article.objects.filter(
            is_published=True
        ).order_by('-created_at')[:3]
        return context


class AboutView(TemplateView):
    template_name = 'core/about.html'
