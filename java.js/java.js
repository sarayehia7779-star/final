
document.addEventListener('DOMContentLoaded', () => {
    const quantityInput = document.querySelector('.quantity-control input');
    const decreaseButton = document.querySelector('.quantity-control button:first-child');
    const increaseButton = document.querySelector('.quantity-control button:last-child');
    if (increaseButton) {
        increaseButton.addEventListener('click', () => {
            quantityInput.value = parseInt(quantityInput.value) + 1;
        });
        decreaseButton.addEventListener('click', () => {
            let currentValue = parseInt(quantityInput.value);
            if (currentValue > 1) {
                quantityInput.value = currentValue - 1;
            }
        });
    }

    const mainImage = document.querySelector('.main-product-image');
    const thumbnails = document.querySelectorAll('.thumbnail-images img');

    thumbnails.forEach(thumb => {
    
        if (thumb.src === mainImage.src) {
             thumb.classList.add('active');
        }

        thumb.addEventListener('click', () => {
            mainImage.src = thumb.dataset.full; 

            thumbnails.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
        });
    });


    const mainImageContainer = document.querySelector('.main-image-container');

    mainImageContainer.addEventListener('mousemove', (e) => {
        const rect = mainImageContainer.getBoundingClientRect();
        const x = e.clientX - rect.left; 
        const y = e.clientY - rect.top;  
        const xPercent = x / rect.width;
        const yPercent = y / rect.height;

        const zoomScale = 2; 
        const xPan = (xPercent - 0.5) * -100 * (zoomScale - 1);
        const yPan = (yPercent - 0.5) * -100 * (zoomScale - 1);

        mainImage.style.transform = scale(${zoomScale}) translate(${xPan}%, ${yPan}%);
    });

    mainImageContainer.addEventListener('mouseleave', () => {
        mainImage.style.transform = 'scale(1) translate(0, 0)';
    });

    const mainCategories = document.querySelectorAll('.main-categories li.has-submenu');

    mainCategories.forEach(item => {
        const categoryKey = item.dataset.category;
        if (categoryData[categoryKey]) {
            const submenu = document.createElement('div');
            submenu.classList.add('category-submenu');
            submenu.innerHTML = categoryData[categoryKey];
            item.appendChild(submenu);
        }
    });

});

$(document).ready(function(){
  
    $(".product-carousel").owlCarousel({
        loop:true,           
        margin:15,           
        nav:true,          
        dots:false,         
        navText: ['<i class="fas fa-chevron-left"></i>', '<i class="fas fa-chevron-right"></i>'], 
        responsive:{
            0:{
                items:2  
            },
            768:{
                items:3    
            }
            992:{
                items:4     
            }
        }
    });


})