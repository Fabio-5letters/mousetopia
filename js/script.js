document.addEventListener('DOMContentLoaded', () => {


    // --- Product Data and Cart Logic (existing) ---
    const products = [
        { id: 1, name: 'Mouse Gaming Pro', price: 500000, image: 'images/mouse-blue.png' },
        { id: 2, name: 'Mouse Wireless Office', price: 350000, image: 'images/mouse-green.png' },
        { id: 3, name: 'Mouse Ergonomis Vertikal', price: 450000, image: 'images/mouse-pink.png' },
        { id: 4, name: 'Mouse RGB Superlight', price: 750000, image: 'images/mouse-white.png' },
        { id: 5, name: 'Mouse Travel Mini', price: 250000, image: 'images/mouse-black.png' },
        { id: 6, name: 'Mouse Silent Click', price: 300000, image: 'images/mouse-purple.png' },
        { id: 7, name: 'Mouse Standard Black', price: 400000, image: 'images/mouse-blue.png' },
        { id: 8, name: 'Mouse RGB Gaming LED', price: 650000, image: 'images/mouse-green.png' },
        { id: 9, name: 'Mouse Gaming Pro XYZ', price: 799000, image: 'images/mouse-pink.png' },
    ];

    let cart = [];

    const productListContainer = document.getElementById('product-list');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    const cartCountElement = document.getElementById('cart-count');
    const checkoutButton = document.getElementById('checkout-button');

    // Modals
    const cartModalElement = document.getElementById('cartModal');
    const cartModal = cartModalElement ? new bootstrap.Modal(cartModalElement) : null;

    const paymentOptionsModalElement = document.getElementById('paymentOptionsModal');
    const paymentOptionsModal = paymentOptionsModalElement ? new bootstrap.Modal(paymentOptionsModalElement) : null;

    const eWalletPaymentModalElement = document.getElementById('eWalletPaymentModal');
    const eWalletPaymentModal = eWalletPaymentModalElement ? new bootstrap.Modal(eWalletPaymentModalElement) : null;

    const bankTransferPaymentModalElement = document.getElementById('bankTransferPaymentModal');
    const bankTransferPaymentModal = bankTransferPaymentModalElement ? new bootstrap.Modal(bankTransferPaymentModalElement) : null;


    // Payment Total Elements
    const finalPaymentTotalElement = document.getElementById('final-payment-total');
    const eWalletTotalElement = document.getElementById('e-wallet-total');
    const bankTransferTotalElement = document.getElementById('bank-transfer-total');

    // Payment Option Buttons
    const eWalletOptionButton = document.getElementById('e-wallet-option');
    const bankTransferOptionButton = document.getElementById('bank-transfer-option');

    const featuredProductListContainer = document.getElementById('featured-product-list');

    // Render featured products on the home page
    if (featuredProductListContainer) {
        const featuredProducts = products.slice(0, 3);
        featuredProducts.forEach(product => {
            const productCard = `
                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="card h-100">
                        <img src="${product.image}" class="card-img-top" alt="${product.name}">
                        <div class="card-body">
                            <h5 class="card-title">${product.name}</h5>
                            <p class="card-text">Rp ${product.price.toLocaleString('id-ID')}</p>
                            <button class="btn btn-primary" onclick="goToProductDetail(${product.id}, '${product.name}', ${product.price}, '${product.image}')">Lihat Detail</button>
                        </div>
                    </div>
                </div>
            `;
            featuredProductListContainer.innerHTML += productCard;
        });
    }
    
    
    // Render products on the product page
    if (productListContainer) {

        products.forEach(product => {
            const productCard = `
                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="card h-100">
                        <img src="${product.image}" class="card-img-top" alt="${product.name}">
                        <div class="card-body">
                            <h5 class="card-title">${product.name}</h5>
                            <p class="card-text">Rp ${product.price.toLocaleString('id-ID')}</p>
                            <button class="btn btn-primary" onclick="goToProductDetail(${product.id}, '${product.name}', ${product.price}, '${product.image}')">Lihat Detail</button>
                        </div>
                    </div>
                </div>
            `;
            productListContainer.innerHTML += productCard;
        });
    }

    // Add to cart function
    window.addToCart = (productId) => {
        const product = products.find(p => p.id === productId);
        const existingProduct = cart.find(p => p.id === productId);

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        updateCart();
    };
    
    // Remove from cart function
    window.removeFromCart = (productId) => {
        cart = cart.filter(p => p.id !== productId);
        updateCart();
    };
    
    // Update quantity
    window.updateQuantity = (productId, change) => {
        const product = cart.find(p => p.id === productId);
        if (product) {
            product.quantity += change;
            if (product.quantity <= 0) {
                removeFromCart(productId);
            }
        }
        updateCart();
    };


    // Update cart display
    function updateCart() {
        if (!cartItemsContainer) return;
        
        cartItemsContainer.innerHTML = '';
        let total = 0;
        let count = 0;

        cart.forEach(item => {
            total += item.price * item.quantity;
            count += item.quantity;
            const cartItem = `
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <div>
                        <h6 class="my-0">${item.name}</h6>
                        <small class="text-muted">Rp ${item.price.toLocaleString('id-ID')}</small>
                    </div>
                    <div class="d-flex align-items-center">
                        <button class="btn btn-sm btn-secondary" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span class="mx-2">${item.quantity}</span>
                        <button class="btn btn-sm btn-secondary" onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button class="btn btn-sm btn-danger ms-3" onclick="removeFromCart(${item.id})">Hapus</button>
                    </div>
                </div>
            `;
            cartItemsContainer.innerHTML += cartItem;
        });

        cartTotalElement.innerText = `Rp ${total.toLocaleString('id-ID')}`;
        cartCountElement.innerText = count;
    }
    
    if(checkoutButton){
        checkoutButton.addEventListener('click', () => {
            // Save the current cart to localStorage
            localStorage.setItem('cart', JSON.stringify(cart));
            // Redirect to the checkout page
            window.location.href = 'checkout.html';
        });
    }

    if(eWalletOptionButton) {
        eWalletOptionButton.addEventListener('click', () => {
            paymentOptionsModal?.hide(); // Hide payment options modal
            const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
            eWalletTotalElement.innerText = `Rp ${total.toLocaleString('id-ID')}`;
            eWalletPaymentModal?.show(); // Show e-wallet modal
        });
    }

    if(bankTransferOptionButton) {
        bankTransferOptionButton.addEventListener('click', () => {
            paymentOptionsModal?.hide(); // Hide payment options modal
            const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
            bankTransferTotalElement.innerText = `Rp ${total.toLocaleString('id-ID')}`;
            bankTransferPaymentModal?.show(); // Show bank transfer modal
        });
    }


    // --- Authentication Logic (new) ---
    let users = { // Use 'let' for dynamic addition of new users
        'admin': { password: 'admin', role: 'admin' },
        'user': { password: 'user', role: 'user' }
    };

    // Attempt to load users from localStorage, if any
    try {
        const storedUsers = localStorage.getItem('appUsers');
        if (storedUsers) {
            users = JSON.parse(storedUsers);

        }
    } catch (e) {

    }

    const loginForm = document.getElementById('login-form');
    const loginMessage = document.getElementById('login-message');
    const userDisplay = document.getElementById('user-display');
    const authLinksContainer = document.getElementById('auth-links'); 

    // Registration elements
    const registerForm = document.getElementById('register-form');
    const registerMessage = document.getElementById('register-message');


    // Robust element fetching








    function renderAuthLinks() {

        if (!authLinksContainer) {
    
            return; 
        }

        authLinksContainer.innerHTML = ''; 
        let loggedInUser = null;
        try {
            loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
        } catch (e) {

        }


        if (loggedInUser) {
            let userLink = '';
            if (loggedInUser.role === 'admin') {
                userLink = `<a href="admin.html" class="btn btn-outline-primary me-2">Admin (${loggedInUser.username})</a>`;
            } else {
                userLink = `<a href="profile.html" class="btn btn-outline-primary me-2">Profile (${loggedInUser.username})</a>`;
            }
            authLinksContainer.innerHTML = `
                ${userLink}
                <button class="btn btn-primary" id="logout-button-dynamic">Logout</button>
            `;
            const dynamicLogoutButton = document.getElementById('logout-button-dynamic');
            if (dynamicLogoutButton) {
                dynamicLogoutButton.addEventListener('click', handleLogout);
            } else {
    
            }


        } else {
            authLinksContainer.innerHTML = `
                <a href="login.html" class="btn btn-primary">Login</a>
            `;

        }
    }


    function checkAuth() {
                let loggedInUser = null;
        try {
            loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
        } catch (e) {

        }
        const path = window.location.pathname;
        

        if (path.includes('admin.html')) {

            if (!loggedInUser || loggedInUser.role !== 'admin') {
    
                window.location.href = 'login.html';
            } else if (userDisplay) {
                userDisplay.innerText = loggedInUser.username;
    
            } else {

            }
        } else if (path.includes('profile.html')) {

            if (!loggedInUser) {
    
                window.location.href = 'login.html';
            } else if (userDisplay) {
                userDisplay.innerText = loggedInUser.username;
    
            } else {

            }
        }
    }

    function handleLogin(event) {

        event.preventDefault();
        

        
        const usernameInput = loginForm.querySelector('#username');
        const passwordInput = loginForm.querySelector('#password');




        const username = usernameInput.value;
        const password = passwordInput.value;


        if (users[username] && users[username].password === password) {
            const user = { username: username, role: users[username].role };
            try {
                localStorage.setItem('loggedInUser', JSON.stringify(user));

                                console.log('handleLogin: Redirecting to index.html');
                                window.location.href = 'index.html';            } catch (e) {
                console.error('handleLogin: Error storing user in localStorage:', e);
                if (loginMessage) {
                    loginMessage.innerText = 'Login successful, but failed to save session. Please try again.';
                }
            }
        } else {
            console.log('handleLogin: Login failed. Incorrect credentials.');
            if (loginMessage) {
                loginMessage.innerText = 'Username atau password salah.';
            } else {
                 console.error("handleLogin: 'loginMessage' element not found.");
            }
        }
    }

    function handleRegister(event) {
        console.log('handleRegister: Function called.');
        event.preventDefault();

        if (!registerForm) {
            console.error("handleRegister: registerForm element not found.");
            return;
        }

        const regUsernameInput = registerForm.querySelector('#reg-username');
        const regPasswordInput = registerForm.querySelector('#reg-password');
        const regConfirmPasswordInput = registerForm.querySelector('#reg-confirm-password');


        if (!regPasswordInput) { console.error("handleRegister: Password input not found."); return; }
        if (!regConfirmPasswordInput) { console.error("handleRegister: Confirm password input not found."); return; }

        const username = regUsernameInput.value;
        const password = regPasswordInput.value;
        const confirmPassword = regConfirmPasswordInput.value;
        console.log('handleRegister: Attempting registration for username:', username);

        if (username === '' || password === '' || confirmPassword === '') {
            if (registerMessage) registerMessage.innerText = 'Semua field harus diisi.';
            return;
        }

        if (password !== confirmPassword) {
            if (registerMessage) registerMessage.innerText = 'Password dan konfirmasi password tidak cocok.';
            return;
        }

        if (users[username]) {
            if (registerMessage) registerMessage.innerText = 'Username sudah digunakan.';
            return;
        }

        // Add new user
        users[username] = { password: password, role: 'user' };
        try {
            localStorage.setItem('appUsers', JSON.stringify(users)); // Persist updated users object
            console.log('handleRegister: Registration successful. New user added:', username);
            alert('Pendaftaran berhasil! Silakan login.');
            window.location.href = 'login.html';
        } catch (e) {
            console.error('handleRegister: Error storing new user in localStorage:', e);
            if (registerMessage) registerMessage.innerText = 'Pendaftaran berhasil, tetapi gagal menyimpan data. Coba lagi.';
        }
    }


    function handleLogout() {
        console.log('handleLogout: Function called.');
        try {
            localStorage.removeItem('loggedInUser');
            console.log('handleLogout: User data removed from localStorage.');
        } catch (e) {
            console.error('handleLogout: Error removing user from localStorage:', e);
        }
        window.location.href = 'index.html'; // Redirect to home after logout
    }

    // Event Listeners for Auth
    if (loginForm) {
        console.log('DOMContentLoaded: Attaching login form listener.');
        loginForm.addEventListener('submit', handleLogin);
    }
    if (registerForm) {
        console.log('DOMContentLoaded: Attaching register form listener.');
        registerForm.addEventListener('submit', handleRegister);
    }

    const staticLogoutButton = document.getElementById('logout-button');
    if (staticLogoutButton) {
        console.log('DOMContentLoaded: Attaching static logout button listener.');
        staticLogoutButton.addEventListener('click', handleLogout);
    }

    // Function to navigate to product detail page
    window.goToProductDetail = (productId, productName, productPrice, productImage) => {
        const product = {
            id: productId,
            name: productName,
            price: productPrice,
            image: productImage
        };
        sessionStorage.setItem('currentProduct', JSON.stringify(product));
        window.location.href = 'product-detail.html';
    };

    // Run auth check and render links on page load
    checkAuth();
    renderAuthLinks(); 
    console.log('DOMContentLoaded: Initial auth check and renderAuthLinks completed.');
});
