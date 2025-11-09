
const productContainer = document.getElementById('productContainer');
const errorMessage = document.getElementById('errorMessage');

async function loadProducts() {
  try {
    const response = await fetch('products-2.json');


    if (!response.ok) {
      throw new Error(`HTTP Error! Status: ${response.status}`);
    }


    const products = await response.json();

   
    if (!Array.isArray(products)) {
      throw new Error('Invalid JSON structure: Expected an array');
    }

  
    products.forEach(product => {
      const div = document.createElement('div');
      div.className = 'product';
      div.innerHTML = `
        <h3>${product.name}</h3>
        <p><strong>Price:</strong> ₹${product.price}</p>
        <p>${product.description}</p>
      `;
      productContainer.appendChild(div);
    });
  } catch (error) {
    console.error('❌ Error loading products:', error);
    errorMessage.textContent = '⚠️ Failed to load products. Please try again later.';
  }
}


window.addEventListener('DOMContentLoaded', loadProducts);
