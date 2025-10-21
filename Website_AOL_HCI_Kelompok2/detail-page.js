document.getElementById('add-to-cart').addEventListener('click', function() {
    const item = {
        name: 'Iphone 13 Pertamax',
        price: 1300,
        quantity: 1
    };

    const storedItem = JSON.parse(localStorage.getItem('cartItem'));
    
    if (storedItem) {
        item.quantity = storedItem.quantity + 1;
    }    
    
    localStorage.setItem('cartItem', JSON.stringify(item));
});
