from django.shortcuts import render, redirect
from django.views import View
from django.contrib import messages
from django.utils.translation import gettext_lazy as _
from .forms import ContactForm


class ContactView(View):
    def get(self, request):
        form = ContactForm()
        return render(request, 'contact/contact.html', {'form': form})

    def post(self, request):
        form = ContactForm(request.POST)
        if form.is_valid():
            form.save()
            messages.success(
                request,
                _('¡Mensaje enviado correctamente! Nos pondremos en contacto pronto.')
            )
            return redirect('contact:contact')
        messages.error(request, _('Verifica los datos ingresados.'))
        return render(request, 'contact/contact.html', {'form': form})
