def cart_count(request):
    """Context processor to make cart item count available in all templates."""
    cart = request.session.get('cart', {})
    count = sum(cart.values())
    return {'cart_item_count': count}
