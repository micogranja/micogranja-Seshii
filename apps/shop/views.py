from django.shortcuts import render, redirect, get_object_or_404
from django.views import View
from django.views.generic import ListView, DetailView
from django.contrib.auth.mixins import LoginRequiredMixin
from django.contrib import messages
from django.utils.translation import gettext_lazy as _
from .models import Product, Category, Order, OrderItem


class ProductListView(ListView):
    model = Product
    template_name = 'shop/product_list.html'
    context_object_name = 'products'
    paginate_by = 12

    def get_queryset(self):
        qs = Product.objects.filter(is_active=True).select_related('category')
        category_slug = self.request.GET.get('category')
        if category_slug:
            qs = qs.filter(category__slug=category_slug)
        search = self.request.GET.get('q')
        if search:
            qs = qs.filter(name__icontains=search)
        return qs

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context['categories'] = Category.objects.all()
        context['current_category'] = self.request.GET.get('category', '')
        return context


class ProductDetailView(DetailView):
    model = Product
    template_name = 'shop/product_detail.html'
    context_object_name = 'product'

    def get_queryset(self):
        return Product.objects.filter(is_active=True)


class CartView(View):
    def get(self, request):
        cart = request.session.get('cart', {})
        items = []
        total = 0
        for product_id, quantity in cart.items():
            try:
                product = Product.objects.get(pk=product_id, is_active=True)
                subtotal = product.price * quantity
                total += subtotal
                items.append({
                    'product': product,
                    'quantity': quantity,
                    'subtotal': subtotal,
                })
            except Product.DoesNotExist:
                continue
        return render(request, 'shop/cart.html', {
            'items': items, 'total': total,
        })


class AddToCartView(View):
    def post(self, request, pk):
        product = get_object_or_404(Product, pk=pk, is_active=True)
        if not product.is_available:
            messages.error(request, _('El producto no está disponible.'))
            return redirect('shop:product_detail', slug=product.slug)

        cart = request.session.get('cart', {})
        product_key = str(pk)
        current_qty = cart.get(product_key, 0)
        new_qty = current_qty + 1

        if new_qty > product.stock:
            messages.warning(request, _('No hay suficiente stock disponible.'))
            return redirect('shop:product_detail', slug=product.slug)

        cart[product_key] = new_qty
        request.session['cart'] = cart
        messages.success(request, _('Producto agregado al carrito.'))
        return redirect('shop:cart')


class RemoveFromCartView(View):
    def post(self, request, pk):
        cart = request.session.get('cart', {})
        product_key = str(pk)
        if product_key in cart:
            del cart[product_key]
            request.session['cart'] = cart
            messages.success(request, _('Producto eliminado del carrito.'))
        return redirect('shop:cart')


class CheckoutView(LoginRequiredMixin, View):
    def get(self, request):
        cart = request.session.get('cart', {})
        if not cart:
            messages.info(request, _('Tu carrito está vacío.'))
            return redirect('shop:product_list')
        items = []
        total = 0
        for product_id, quantity in cart.items():
            try:
                product = Product.objects.get(pk=product_id, is_active=True)
                subtotal = product.price * quantity
                total += subtotal
                items.append({
                    'product': product,
                    'quantity': quantity,
                    'subtotal': subtotal,
                })
            except Product.DoesNotExist:
                continue
        return render(request, 'shop/checkout.html', {
            'items': items, 'total': total,
        })

    def post(self, request):
        cart = request.session.get('cart', {})
        if not cart:
            messages.info(request, _('Tu carrito está vacío.'))
            return redirect('shop:product_list')

        address = request.POST.get('address', '').strip()
        if not address:
            messages.error(request, _('Verifica los datos ingresados.'))
            return redirect('shop:checkout')

        order = Order.objects.create(
            user=request.user,
            address=address,
            notes=request.POST.get('notes', ''),
        )

        for product_id, quantity in cart.items():
            try:
                product = Product.objects.get(pk=product_id, is_active=True)
                if product.stock >= quantity:
                    OrderItem.objects.create(
                        order=order,
                        product=product,
                        quantity=quantity,
                        price=product.price,
                    )
                    product.stock -= quantity
                    product.save(update_fields=['stock'])
            except Product.DoesNotExist:
                continue

        order.calculate_total()
        request.session['cart'] = {}
        messages.success(request, _('¡Orden realizada con éxito!'))
        return redirect('shop:order_detail', pk=order.pk)


class OrderDetailView(LoginRequiredMixin, DetailView):
    model = Order
    template_name = 'shop/order_detail.html'
    context_object_name = 'order'

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user).prefetch_related('items__product')


class OrderListView(LoginRequiredMixin, ListView):
    model = Order
    template_name = 'shop/order_list.html'
    context_object_name = 'orders'
    paginate_by = 10

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user)
