< !DOCTYPE html >
    <html lang="en">
        <head>
            <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>PharmaCare - Advanced Pharmacy Network</title>
                    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
                        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap">
                            <style>
                                :root {
                                    --primary - blue: #1E88E5;
                                --primary-dark: #1565C0;
                                --baby-blue: #81D4FA;
                                --light-blue: #E3F2FD;
                                --white: #FFFFFF;
                                --off-white: #FAFAFA;
                                --dark-text: #212121;
                                --gray-text: #757575;
                                --light-gray: #E0E0E0;
                                --success-green: #4CAF50;
                                --warning-orange: #FF9800;
                                --error-red: #F44336;
                                --shadow-sm: 0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24);
                                --shadow-md: 0 4px 6px rgba(0,0,0,0.1), 0 1px 3px rgba(0,0,0,0.08);
                                --shadow-lg: 0 10px 25px rgba(0,0,0,0.1), 0 5px 10px rgba(0,0,0,0.05);
                                --transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
        }

                                * {
                                    box - sizing: border-box;
                                margin: 0;
                                padding: 0;
        }

                                body {
                                    font - family: 'Poppins', sans-serif;
                                margin: 0;
                                padding: 0;
                                color: var(--dark-text);
                                background-color: var(--off-white);
                                line-height: 1.6;
        }

                                header {
                                    background - color: var(--white);
                                box-shadow: var(--shadow-sm);
                                padding: 15px 0;
                                position: sticky;
                                top: 0;
                                z-index: 1000;
                                transition: var(--transition);
        }

                                header.scrolled {
                                    padding: 10px 0;
                                box-shadow: var(--shadow-md);
        }

                                .container {
                                    width: 90%;
                                max-width: 1400px;
                                margin: 0 auto;
        }

                                .header-content {
                                    display: flex;
                                justify-content: space-between;
                                align-items: center;
        }

                                .logo {
                                    display: flex;
                                align-items: center;
                                text-decoration: none;
        }

                                .logo img {
                                    height: 45px;
                                transition: var(--transition);
        }

                                .logo-text {
                                    margin - left: 12px;
                                font-size: 26px;
                                font-weight: 700;
                                color: var(--primary-blue);
                                background: linear-gradient(to right, var(--primary-blue), var(--primary-dark));
                                -webkit-background-clip: text;
                                -webkit-text-fill-color: transparent;
        }

                                nav ul {
                                    display: flex;
                                list-style: none;
        }

                                nav ul li {
                                    margin - left: 25px;
                                position: relative;
        }

                                nav ul li a {
                                    text - decoration: none;
                                color: var(--dark-text);
                                font-weight: 500;
                                transition: var(--transition);
                                display: flex;
                                align-items: center;
                                padding: 8px 0;
        }

                                nav ul li a:hover {
                                    color: var(--primary-blue);
        }

                                nav ul li a i {
                                    margin - right: 8px;
                                font-size: 16px;
        }

                                .dropdown {
                                    position: relative;
        }

                                .dropdown-content {
                                    display: none;
                                position: absolute;
                                top: 100%;
                                left: 0;
                                background-color: var(--white);
                                min-width: 220px;
                                box-shadow: var(--shadow-lg);
                                border-radius: 8px;
                                z-index: 1;
                                padding: 10px 0;
                                opacity: 0;
                                transform: translateY(10px);
                                transition: var(--transition);
        }

                                .dropdown:hover .dropdown-content {
                                    display: block;
                                opacity: 1;
                                transform: translateY(0);
        }

                                .dropdown-content li {
                                    margin: 0;
                                padding: 0;
        }

                                .dropdown-content a {
                                    padding: 10px 20px;
                                color: var(--gray-text);
                                display: block;
        }

                                .dropdown-content a:hover {
                                    color: var(--primary-blue);
                                background-color: var(--light-blue);
        }

                                .mobile-menu-btn {
                                    display: none;
                                background: none;
                                border: none;
                                font-size: 24px;
                                color: var(--primary-blue);
                                cursor: pointer;
        }

                                .user-actions {
                                    display: flex;
                                align-items: center;
                                margin-left: 30px;
        }

                                .btn {
                                    display: inline-flex;
                                align-items: center;
                                justify-content: center;
                                padding: 10px 24px;
                                border-radius: 8px;
                                text-decoration: none;
                                font-weight: 600;
                                transition: var(--transition);
                                cursor: pointer;
                                border: none;
                                font-size: 15px;
        }

                                .btn i {
                                    margin - right: 8px;
        }

                                .btn-primary {
                                    background - color: var(--primary-blue);
                                color: white;
        }

                                .btn-primary:hover {
                                    background - color: var(--primary-dark);
                                box-shadow: var(--shadow-md);
        }

                                .btn-outline {
                                    background - color: transparent;
                                color: var(--primary-blue);
                                border: 2px solid var(--primary-blue);
                                margin-left: 15px;
        }

                                .btn-outline:hover {
                                    background - color: var(--light-blue);
                                box-shadow: var(--shadow-sm);
        }

                                .hero {
                                    background: linear-gradient(135deg, var(--light-blue) 0%, var(--baby-blue) 100%);
                                padding: 100px 0 80px;
                                text-align: center;
                                position: relative;
                                overflow: hidden;
        }

                                .hero::before {
                                    content: '';
                                position: absolute;
                                top: 0;
                                left: 0;
                                width: 100%;
                                height: 100%;
                                background: url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxkZWZzPjxwYXR0ZXJuIGlkPSJwYXR0ZXJuIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHBhdHRlcm5UcmFuc2Zvcm09InJvdGF0ZSg0NSkiPjxyZWN0IHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNwYXR0ZXJuKSIvPjwvc3ZnPg==');
                                opacity: 0.3;
        }

                                .hero-content {
                                    position: relative;
                                z-index: 1;
        }

                                .hero h1 {
                                    font - size: 48px;
                                color: var(--primary-blue);
                                margin-bottom: 20px;
                                font-weight: 700;
                                line-height: 1.2;
        }

                                .hero p {
                                    font - size: 18px;
                                color: var(--gray-text);
                                max-width: 700px;
                                margin: 0 auto 30px;
        }

                                .search-container {
                                    max - width: 800px;
                                margin: 0 auto;
                                position: relative;
        }

                                .search-bar {
                                    display: flex;
                                width: 100%;
                                box-shadow: var(--shadow-lg);
                                border-radius: 8px;
                                overflow: hidden;
        }

                                .search-bar input {
                                    flex: 1;
                                padding: 18px 20px;
                                border: none;
                                font-size: 16px;
                                outline: none;
        }

                                .search-bar button {
                                    background - color: var(--primary-blue);
                                color: white;
                                border: none;
                                padding: 0 30px;
                                font-weight: 600;
                                cursor: pointer;
                                transition: var(--transition);
        }

                                .search-bar button:hover {
                                    background - color: var(--primary-dark);
        }

                                .search-suggestions {
                                    position: absolute;
                                top: 100%;
                                left: 0;
                                right: 0;
                                background-color: var(--white);
                                border-radius: 0 0 8px 8px;
                                box-shadow: var(--shadow-md);
                                z-index: 10;
                                display: none;
                                max-height: 300px;
                                overflow-y: auto;
        }

                                .search-suggestions.active {
                                    display: block;
        }

                                .suggestion-item {
                                    padding: 12px 20px;
                                cursor: pointer;
                                display: flex;
                                align-items: center;
                                transition: var(--transition);
        }

                                .suggestion-item:hover {
                                    background - color: var(--light-blue);
        }

                                .suggestion-item i {
                                    margin - right: 12px;
                                color: var(--gray-text);
        }

                                .hero-stats {
                                    display: flex;
                                justify-content: center;
                                margin-top: 40px;
                                flex-wrap: wrap;
        }

                                .stat-item {
                                    background - color: rgba(255,255,255,0.9);
                                border-radius: 8px;
                                padding: 15px 25px;
                                margin: 0 10px;
                                display: flex;
                                align-items: center;
                                box-shadow: var(--shadow-sm);
                                transition: var(--transition);
        }

                                .stat-item:hover {
                                    transform: translateY(-5px);
                                box-shadow: var(--shadow-md);
        }

                                .stat-icon {
                                    width: 40px;
                                height: 40px;
                                border-radius: 50%;
                                background-color: var(--light-blue);
                                display: flex;
                                align-items: center;
                                justify-content: center;
                                margin-right: 15px;
                                color: var(--primary-blue);
        }

                                .stat-text strong {
                                    display: block;
                                font-size: 20px;
                                color: var(--primary-blue);
                                font-weight: 700;
        }

                                .stat-text span {
                                    font - size: 14px;
                                color: var(--gray-text);
        }

                                .features {
                                    padding: 80px 0;
                                background-color: var(--white);
        }

                                .section-title {
                                    text - align: center;
                                margin-bottom: 50px;
        }

                                .section-title h2 {
                                    font - size: 36px;
                                color: var(--primary-blue);
                                margin-bottom: 15px;
                                font-weight: 700;
                                position: relative;
                                display: inline-block;
        }

                                .section-title h2::after {
                                    content: '';
                                position: absolute;
                                bottom: -10px;
                                left: 50%;
                                transform: translateX(-50%);
                                width: 80px;
                                height: 3px;
                                background: linear-gradient(to right, var(--primary-blue), var(--baby-blue));
                                border-radius: 3px;
        }

                                .section-title p {
                                    color: var(--gray-text);
                                max-width: 700px;
                                margin: 0 auto;
                                font-size: 16px;
        }

                                .features-grid {
                                    display: grid;
                                grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                                gap: 30px;
        }

                                .feature-card {
                                    background - color: var(--white);
                                border-radius: 12px;
                                padding: 35px 30px;
                                text-align: center;
                                box-shadow: var(--shadow-sm);
                                transition: var(--transition);
                                border: 1px solid var(--light-gray);
                                position: relative;
                                overflow: hidden;
        }

                                .feature-card:hover {
                                    transform: translateY(-10px);
                                box-shadow: var(--shadow-lg);
                                border-color: var(--baby-blue);
        }

                                .feature-card::before {
                                    content: '';
                                position: absolute;
                                top: 0;
                                left: 0;
                                width: 100%;
                                height: 5px;
                                background: linear-gradient(to right, var(--primary-blue), var(--baby-blue));
        }

                                .feature-icon {
                                    width: 80px;
                                height: 80px;
                                border-radius: 50%;
                                display: flex;
                                align-items: center;
                                justify-content: center;
                                margin: 0 auto 25px;
                                background: linear-gradient(135deg, var(--light-blue) 0%, var(--baby-blue) 100%);
                                color: var(--primary-blue);
                                font-size: 32px;
                                box-shadow: var(--shadow-sm);
        }

                                .feature-card h3 {
                                    color: var(--primary-blue);
                                margin-bottom: 15px;
                                font-size: 22px;
                                font-weight: 600;
        }

                                .feature-card p {
                                    color: var(--gray-text);
                                font-size: 15px;
                                margin-bottom: 20px;
        }

                                .feature-link {
                                    color: var(--primary-blue);
                                text-decoration: none;
                                font-weight: 500;
                                display: inline-flex;
                                align-items: center;
                                transition: var(--transition);
        }

                                .feature-link i {
                                    margin - left: 5px;
                                transition: var(--transition);
        }

                                .feature-link:hover {
                                    color: var(--primary-dark);
        }

                                .feature-link:hover i {
                                    transform: translateX(3px);
        }

                                .pharmacies {
                                    padding: 80px 0;
                                background-color: var(--off-white);
        }

                                .section-header {
                                    display: flex;
                                justify-content: space-between;
                                align-items: center;
                                margin-bottom: 30px;
        }

                                .filter-controls {
                                    display: flex;
                                gap: 15px;
        }

                                .filter-select {
                                    padding: 10px 15px;
                                border-radius: 8px;
                                border: 1px solid var(--light-gray);
                                background-color: var(--white);
                                font-family: inherit;
                                font-size: 14px;
                                cursor: pointer;
                                transition: var(--transition);
        }

                                .filter-select:focus {
                                    outline: none;
                                border-color: var(--primary-blue);
                                box-shadow: 0 0 0 2px rgba(30, 136, 229, 0.2);
        }

                                .pharmacy-cards {
                                    display: grid;
                                grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
                                gap: 30px;
        }

                                .pharmacy-card {
                                    background - color: var(--white);
                                border-radius: 12px;
                                overflow: hidden;
                                box-shadow: var(--shadow-sm);
                                transition: var(--transition);
                                position: relative;
        }

                                .pharmacy-card:hover {
                                    transform: translateY(-5px);
                                box-shadow: var(--shadow-lg);
        }

                                .pharmacy-badge {
                                    position: absolute;
                                top: 15px;
                                right: 15px;
                                background-color: var(--success-green);
                                color: white;
                                padding: 5px 10px;
                                border-radius: 20px;
                                font-size: 12px;
                                font-weight: 600;
                                z-index: 1;
        }

                                .pharmacy-badge.offline {
                                    background - color: var(--gray-text);
        }

                                .pharmacy-badge.delivery {
                                    background - color: var(--warning-orange);
        }

                                .pharmacy-image {
                                    height: 200px;
                                position: relative;
                                overflow: hidden;
        }

                                .pharmacy-image img {
                                    width: 100%;
                                height: 100%;
                                object-fit: cover;
                                transition: var(--transition);
        }

                                .pharmacy-card:hover .pharmacy-image img {
                                    transform: scale(1.05);
        }

                                .pharmacy-overlay {
                                    position: absolute;
                                bottom: 0;
                                left: 0;
                                right: 0;
                                background: linear-gradient(to top, rgba(0,0,0,0.7), transparent);
                                padding: 20px;
                                color: white;
        }

                                .pharmacy-hours {
                                    font - size: 14px;
                                display: flex;
                                align-items: center;
        }

                                .pharmacy-hours i {
                                    margin - right: 5px;
        }

                                .pharmacy-info {
                                    padding: 20px;
        }

                                .pharmacy-info h3 {
                                    color: var(--primary-blue);
                                margin-bottom: 10px;
                                font-size: 20px;
                                font-weight: 600;
        }

                                .pharmacy-address {
                                    color: var(--gray-text);
                                margin-bottom: 15px;
                                font-size: 14px;
                                display: flex;
                                align-items: flex-start;
        }

                                .pharmacy-address i {
                                    margin - right: 8px;
                                margin-top: 2px;
        }

                                .pharmacy-meta {
                                    display: flex;
                                justify-content: space-between;
                                font-size: 14px;
                                color: var(--gray-text);
                                border-top: 1px solid var(--light-gray);
                                padding-top: 15px;
                                margin-top: 15px;
        }

                                .pharmacy-rating {
                                    display: flex;
                                align-items: center;
                                color: var(--warning-orange);
        }

                                .pharmacy-rating i {
                                    margin - right: 3px;
        }

                                .pharmacy-distance {
                                    display: flex;
                                align-items: center;
        }

                                .pharmacy-distance i {
                                    margin - right: 5px;
        }

                                .pharmacy-actions {
                                    display: flex;
                                gap: 10px;
                                margin-top: 15px;
        }

                                .btn-sm {
                                    padding: 8px 15px;
                                font-size: 14px;
                                flex: 1;
                                text-align: center;
        }

                                .btn-icon {
                                    width: 40px;
                                height: 40px;
                                border-radius: 50%;
                                display: flex;
                                align-items: center;
                                justify-content: center;
                                padding: 0;
                                background-color: var(--light-blue);
                                color: var(--primary-blue);
                                transition: var(--transition);
        }

                                .btn-icon:hover {
                                    background - color: var(--primary-blue);
                                color: white;
        }

                                .view-all {
                                    text - align: center;
                                margin-top: 40px;
        }

                                .medications {
                                    padding: 80px 0;
                                background-color: var(--white);
        }

                                .medication-tabs {
                                    display: flex;
                                justify-content: center;
                                margin-bottom: 30px;
                                border-bottom: 1px solid var(--light-gray);
        }

                                .tab-btn {
                                    padding: 12px 25px;
                                background: none;
                                border: none;
                                border-bottom: 3px solid transparent;
                                font-family: inherit;
                                font-weight: 600;
                                color: var(--gray-text);
                                cursor: pointer;
                                transition: var(--transition);
                                position: relative;
        }

                                .tab-btn.active {
                                    color: var(--primary-blue);
                                border-bottom-color: var(--primary-blue);
        }

                                .tab-btn:focus {
                                    outline: none;
        }

                                .medication-grid {
                                    display: grid;
                                grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
                                gap: 25px;
        }

                                .medication-card {
                                    background - color: var(--white);
                                border-radius: 10px;
                                padding: 20px;
                                box-shadow: var(--shadow-sm);
                                transition: var(--transition);
                                border: 1px solid var(--light-gray);
                                text-align: center;
        }

                                .medication-card:hover {
                                    transform: translateY(-5px);
                                box-shadow: var(--shadow-md);
                                border-color: var(--baby-blue);
        }

                                .medication-image {
                                    height: 120px;
                                display: flex;
                                align-items: center;
                                justify-content: center;
                                margin-bottom: 15px;
        }

                                .medication-image img {
                                    max - height: 100%;
                                max-width: 100%;
                                object-fit: contain;
        }

                                .medication-name {
                                    font - weight: 600;
                                margin-bottom: 5px;
                                color: var(--dark-text);
        }

                                .medication-dosage {
                                    color: var(--gray-text);
                                font-size: 14px;
                                margin-bottom: 10px;
        }

                                .medication-price {
                                    font - size: 20px;
                                font-weight: 700;
                                color: var(--primary-blue);
                                margin-bottom: 15px;
        }

                                .medication-compare {
                                    color: var(--gray-text);
                                font-size: 12px;
                                margin-bottom: 15px;
        }

                                .medication-stock {
                                    display: inline-block;
                                padding: 3px 10px;
                                border-radius: 20px;
                                font-size: 12px;
                                font-weight: 500;
                                margin-bottom: 15px;
        }

                                .medication-stock.in-stock {
                                    background - color: rgba(76, 175, 80, 0.1);
                                color: var(--success-green);
        }

                                .medication-stock.low-stock {
                                    background - color: rgba(255, 152, 0, 0.1);
                                color: var(--warning-orange);
        }

                                .medication-stock.out-of-stock {
                                    background - color: rgba(244, 67, 54, 0.1);
                                color: var(--error-red);
        }

                                .testimonials {
                                    padding: 80px 0;
                                background-color: var(--light-blue);
                                position: relative;
                                overflow: hidden;
        }

                                .testimonials::before {
                                    content: '';
                                position: absolute;
                                top: 0;
                                left: 0;
                                width: 100%;
                                height: 100%;
                                background: url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxkZWZzPjxwYXR0ZXJuIGlkPSJwYXR0ZXJuIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHBhdHRlcm5UcmFuc2Zvcm09InJvdGF0ZSg0NSkiPjxyZWN0IHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNwYXR0ZXJuKSIvPjwvc3ZnPg==');
                                opacity: 0.3;
        }

                                .testimonials-content {
                                    position: relative;
                                z-index: 1;
        }

                                .testimonial-slider {
                                    position: relative;
                                max-width: 1000px;
                                margin: 0 auto;
        }

                                .testimonial-slide {
                                    background - color: var(--white);
                                border-radius: 12px;
                                padding: 40px;
                                box-shadow: var(--shadow-md);
                                text-align: center;
                                margin: 0 15px;
                                display: none;
        }

                                .testimonial-slide.active {
                                    display: block;
                                animation: fadeIn 0.5s ease-in-out;
        }

                                @keyframes fadeIn {
                                    from {opacity: 0; }
                                to {opacity: 1; }
        }

                                .testimonial-quote {
                                    font - size: 20px;
                                color: var(--dark-text);
                                margin-bottom: 30px;
                                position: relative;
                                line-height: 1.6;
        }

                                .testimonial-quote::before,
                                .testimonial-quote::after {
                                    content: '"';
                                font-size: 50px;
                                color: var(--baby-blue);
                                position: absolute;
                                opacity: 0.3;
        }

                                .testimonial-quote::before {
                                    top: -20px;
                                left: -15px;
        }

                                .testimonial-quote::after {
                                    bottom: -40px;
                                right: -15px;
        }

                                .testimonial-author {
                                    display: flex;
                                flex-direction: column;
                                align-items: center;
        }

                                .author-avatar {
                                    width: 70px;
                                height: 70px;
                                border-radius: 50%;
                                overflow: hidden;
                                margin-bottom: 15px;
                                border: 3px solid var(--baby-blue);
        }

                                .author-avatar img {
                                    width: 100%;
                                height: 100%;
                                object-fit: cover;
        }

                                .author-name {
                                    font - weight: 600;
                                color: var(--primary-blue);
                                margin-bottom: 5px;
        }

                                .author-title {
                                    color: var(--gray-text);
                                font-size: 14px;
        }

                                .slider-controls {
                                    display: flex;
                                justify-content: center;
                                margin-top: 30px;
        }

                                .slider-dot {
                                    width: 12px;
                                height: 12px;
                                border-radius: 50%;
                                background-color: var(--baby-blue);
                                margin: 0 5px;
                                cursor: pointer;
                                transition: var(--transition);
        }

                                .slider-dot.active {
                                    background - color: var(--primary-blue);
                                transform: scale(1.2);
        }

                                .newsletter {
                                    padding: 60px 0;
                                background: linear-gradient(135deg, var(--primary-blue) 0%, var(--primary-dark) 100%);
                                color: white;
                                text-align: center;
        }

                                .newsletter h2 {
                                    font - size: 32px;
                                margin-bottom: 15px;
        }

                                .newsletter p {
                                    max - width: 600px;
                                margin: 0 auto 30px;
                                opacity: 0.9;
        }

                                .newsletter-form {
                                    display: flex;
                                max-width: 500px;
                                margin: 0 auto;
        }

                                .newsletter-form input {
                                    flex: 1;
                                padding: 15px 20px;
                                border: none;
                                border-radius: 8px 0 0 8px;
                                font-family: inherit;
                                font-size: 16px;
                                outline: none;
        }

                                .newsletter-form button {
                                    background - color: var(--dark-text);
                                color: white;
                                border: none;
                                padding: 0 25px;
                                border-radius: 0 8px 8px 0;
                                font-weight: 600;
                                cursor: pointer;
                                transition: var(--transition);
        }

                                .newsletter-form button:hover {
                                    background - color: #000;
        }

                                footer {
                                    background - color: var(--dark-text);
                                color: white;
                                padding: 70px 0 20px;
        }

                                .footer-content {
                                    display: grid;
                                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                                gap: 40px;
                                margin-bottom: 50px;
        }

                                .footer-logo {
                                    display: flex;
                                align-items: center;
                                margin-bottom: 20px;
        }

                                .footer-logo img {
                                    height: 40px;
        }

                                .footer-logo-text {
                                    margin - left: 10px;
                                font-size: 22px;
                                font-weight: 700;
                                color: white;
        }

                                .footer-about p {
                                    color: #BDBDBD;
                                margin-bottom: 20px;
                                font-size: 14px;
                                line-height: 1.6;
        }

                                .social-links {
                                    display: flex;
                                gap: 15px;
        }

                                .social-link {
                                    width: 40px;
                                height: 40px;
                                border-radius: 50%;
                                background-color: rgba(255,255,255,0.1);
                                display: flex;
                                align-items: center;
                                justify-content: center;
                                color: white;
                                transition: var(--transition);
        }

                                .social-link:hover {
                                    background - color: var(--primary-blue);
                                transform: translateY(-3px);
        }

                                .footer-column h3 {
                                    font - size: 18px;
                                margin-bottom: 25px;
                                position: relative;
                                padding-bottom: 10px;
        }

                                .footer-column h3::after {
                                    content: '';
                                position: absolute;
                                left: 0;
                                bottom: 0;
                                width: 40px;
                                height: 2px;
                                background-color: var(--baby-blue);
        }

                                .footer-links {
                                    list - style: none;
        }

                                .footer-links li {
                                    margin - bottom: 12px;
        }

                                .footer-links a {
                                    color: #BDBDBD;
                                text-decoration: none;
                                transition: var(--transition);
                                display: flex;
                                align-items: center;
        }

                                .footer-links a i {
                                    margin - right: 8px;
                                font-size: 14px;
        }

                                .footer-links a:hover {
                                    color: white;
                                transform: translateX(5px);
        }

                                .footer-contact p {
                                    display: flex;
                                align-items: flex-start;
                                color: #BDBDBD;
                                margin-bottom: 15px;
                                font-size: 14px;
        }

                                .footer-contact i {
                                    margin - right: 10px;
                                margin-top: 3px;
                                color: var(--baby-blue);
        }

                                .copyright {
                                    text - align: center;
                                padding-top: 30px;
                                border-top: 1px solid rgba(255,255,255,0.1);
                                font-size: 14px;
                                color: #BDBDBD;
        }

                                /* Responsive styles */
                                @media (max-width: 1024px) {
            .hero h1 {
                                    font - size: 42px;
            }

                                .features-grid {
                                    grid - template - columns: repeat(2, 1fr);
            }
        }

                                @media (max-width: 768px) {
            .header - content {
                                    flex - wrap: wrap;
            }

                                nav {
                                    order: 3;
                                width: 100%;
                                margin-top: 15px;
                                display: none;
            }

                                nav.active {
                                    display: block;
            }

                                nav ul {
                                    flex - direction: column;
            }

                                nav ul li {
                                    margin: 0;
                                padding: 10px 0;
                                border-bottom: 1px solid var(--light-gray);
            }

                                .dropdown-content {
                                    position: static;
                                box-shadow: none;
                                padding: 10px 0 0 20px;
                                display: none;
            }

                                .dropdown:hover .dropdown-content {
                                    display: block;
            }

                                .mobile-menu-btn {
                                    display: block;
            }

                                .user-actions {
                                    margin - left: auto;
                                margin-right: 15px;
            }

                                .hero {
                                    padding: 80px 0 60px;
            }

                                .hero h1 {
                                    font - size: 36px;
            }

                                .hero-stats {
                                    flex - direction: column;
                                align-items: center;
            }

                                .stat-item {
                                    margin: 5px 0;
                                width: 100%;
                                max-width: 300px;
            }

                                .section-title h2 {
                                    font - size: 30px;
            }

                                .pharmacy-cards, .medication-grid {
                                    grid - template - columns: 1fr;
            }

                                .filter-controls {
                                    flex - direction: column;
                                width: 100%;
                                margin-top: 15px;
            }

                                .section-header {
                                    flex - direction: column;
                                align-items: flex-start;
            }
        }

                                @media (max-width: 480px) {
            .hero h1 {
                                    font - size: 30px;
            }

                                .hero p {
                                    font - size: 16px;
            }

                                .search-bar {
                                    flex - direction: column;
            }

                                .search-bar input {
                                    border - radius: 8px;
                                margin-bottom: 10px;
            }

                                .search-bar button {
                                    border - radius: 8px;
                                padding: 15px;
            }

                                .newsletter-form {
                                    flex - direction: column;
            }

                                .newsletter-form input {
                                    border - radius: 8px;
                                margin-bottom: 10px;
            }

                                .newsletter-form button {
                                    border - radius: 8px;
                                padding: 15px;
            }

                                .features-grid {
                                    grid - template - columns: 1fr;
            }

                                .testimonial-slide {
                                    padding: 30px 20px;
            }

                                .testimonial-quote {
                                    font - size: 18px;
            }
        }

                                /* Animations */
                                @keyframes float {
                                    0 % { transform: translateY(0px); }
            50% {transform: translateY(-10px); }
                                100% {transform: translateY(0px); }
        }

                                .floating {
                                    animation: float 3s ease-in-out infinite;
        }
                            </style>
                        </head>
                        <body>
                            <header id="mainHeader">
                                <div class="container">
                                    <div class="header-content">
                                        <a href="#" class="logo">
                                            <img src="https://via.placeholder.com/45x45/1E88E5/FFFFFF?text=Rx" alt="PharmaCare Logo" class="floating">
                                                <span class="logo-text">PharmaCare</span>
                                        </a>

                                        <button class="mobile-menu-btn" id="mobileMenuBtn">
                                            <i class="fas fa-bars"></i>
                                        </button>

                                        <nav id="mainNav">
                                            <ul>
                                                <li><a href="#"><i class="fas fa-home"></i> Home</a></li>
                                                <li class="dropdown">
                                                    <a href="#"><i class="fas fa-map-marker-alt"></i> Pharmacies <i class="fas fa-chevron-down"></i></a>
                                                    <ul class="dropdown-content">
                                                        <li><a href="#">Find a Pharmacy</a></li>
                                                        <li><a href="#">24 Hour Pharmacies</a></li>
                                                        <li><a href="#">Online Pharmacies</a></li>
                                                        <li><a href="#">Pharmacy Reviews</a></li>
                                                    </ul>
                                                </li>
                                                <li class="dropdown">
                                                    <a href="#"><i class="fas fa-pills"></i> Medications <i class="fas fa-chevron-down"></i></a>
                                                    <ul class="dropdown-content">
                                                        <li><a href="#">Prescription Drugs</a></li>
                                                        <li><a href="#">Over-the-Counter</a></li>
                                                        <li><a href="#">Generic Drugs</a></li>
                                                        <li><a href="#">Price Comparison</a></li>
                                                    </ul>
                                                </li>
                                                <li><a href="#"><i class="fas fa-heartbeat"></i> Healthcare Products</a></li>
                                                <li><a href="#"><i class="fas fa-info-circle"></i> About Us</a></li>
                                            </ul>
                                        </nav>

                                        <div class="user-actions">
                                            <a href="#" class="btn btn-outline"><i class="fas fa-sign-in-alt"></i> Login</a>
                                            <a href="#" class="btn btn-primary"><i class="fas fa-user-plus"></i> Register</a>
                                        </div>
                                    </div>
                                </div>
                            </header>

                            <section class="hero">
                                <div class="container hero-content">
                                    <h1>Your Trusted Pharmacy Network</h1>
                                    <p>Find medications, healthcare products, and nearby pharmacies all in one place. Compare prices and get the best deals on your prescriptions with real-time inventory tracking.</p>

                                    <div class="search-container">
                                        <div class="search-bar">
                                            <input type="text" id="searchInput" placeholder="Search for medications, products, or pharmacies..." autocomplete="off">
                                                <button id="searchButton"><i class="fas fa-search"></i> Search</button>
                                        </div>
                                        <div class="search-suggestions" id="searchSuggestions">
                                            <div class="suggestion-item">
                                                <i class="fas fa-pills"></i>
                                                <span>Amoxicillin 500mg Capsules</span>
                                            </div>
                                            <div class="suggestion-item">
                                                <i class="fas fa-pills"></i>
                                                <span>Lisinopril 10mg Tablets</span>
                                            </div>
                                            <div class="suggestion-item">
                                                <i class="fas fa-store"></i>
                                                <span>24-Hour Pharmacy Near You</span>
                                            </div>
                                            <div class="suggestion-item">
                                                <i class="fas fa-heartbeat"></i>
                                                <span>Blood Pressure Monitors</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="hero-stats">
                                        <div class="stat-item">
                                            <div class="stat-icon">
                                                <i class="fas fa-map-marker-alt"></i>
                                            </div>
                                            <div class="stat-text">
                                                <strong>1,250+</strong>
                                                <span>Pharmacies Nationwide</span>
                                            </div>
                                        </div>
                                        <div class="stat-item">
                                            <div class="stat-icon">
                                                <i class="fas fa-pills"></i>
                                            </div>
                                            <div class="stat-text">
                                                <strong>15,000+</strong>
                                                <span>Medications Available</span>
                                            </div>
                                        </div>
                                        <div class="stat-item">
                                            <div class="stat-icon">
                                                <i class="fas fa-users"></i>
                                            </div>
                                            <div class="stat-text">
                                                <strong>500K+</strong>
                                                <span>Satisfied Customers</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <section class="features">
                                <div class="container">
                                    <div class="section-title">
                                        <h2>Why Choose PharmaCare?</h2>
                                        <p>We connect you with trusted pharmacies and healthcare providers to ensure you get the best service and prices with our advanced platform.</p>
                                    </div>
                                    <div class="features-grid">
                                        <div class="feature-card">
                                            <div class="feature-icon">
                                                <i class="fas fa-prescription-bottle-alt"></i>
                                            </div>
                                            <h3>Smart Prescription Management</h3>
                                            <p>Our intelligent system tracks your prescriptions, sends refill reminders, and checks for potential drug interactions automatically.</p>
                                            <a href="#" class="feature-link">Learn more <i class="fas fa-arrow-right"></i></a>
                                        </div>
                                        <div class="feature-card">
                                            <div class="feature-icon">
                                                <i class="fas fa-search-dollar"></i>
                                            </div>
                                            <h3>Real-Time Price Comparison</h3>
                                            <p>Compare medication prices across pharmacies in your area with our live pricing data, updated every 15 minutes.</p>
                                            <a href="#" class="feature-link">Learn more <i class="fas fa-arrow-right"></i></a>
                                        </div>
                                        <div class="feature-card">
                                            <div class="feature-icon">
                                                <i class="fas fa-clock"></i>
                                            </div>
                                            <h3>24/7 Virtual Pharmacy</h3>
                                            <p>Chat with licensed pharmacists anytime through our secure platform for medication questions and advice.</p>
                                            <a href="#" class="feature-link">Learn more <i class="fas fa-arrow-right"></i></a>
                                        </div>
                                        <div class="feature-card">
                                            <div class="feature-icon">
                                                <i class="fas fa-truck"></i>
                                            </div>
                                            <h3>Same-Day Delivery</h3>
                                            <p>Get your medications delivered to your door within hours from our network of partner pharmacies.</p>
                                            <a href="#" class="feature-link">Learn more <i class="fas fa-arrow-right"></i></a>
                                        </div>
                                        <div class="feature-card">
                                            <div class="feature-icon">
                                                <i class="fas fa-mobile-alt"></i>
                                            </div>
                                            <h3>Mobile App Integration</h3>
                                            <p>Access all features through our mobile app with medication reminders and digital prescription cards.</p>
                                            <a href="#" class="feature-link">Learn more <i class="fas fa-arrow-right"></i></a>
                                        </div>
                                        <div class="feature-card">
                                            <div class="feature-icon">
                                                <i class="fas fa-shield-alt"></i>
                                            </div>
                                            <h3>Secure Health Records</h3>
                                            <p>Your medical information is encrypted and protected with enterprise-grade security measures.</p>
                                            <a href="#" class="feature-link">Learn more <i class="fas fa-arrow-right"></i></a>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <section class="pharmacies">
                                <div class="container">
                                    <div class="section-header">
                                        <div class="section-title">
                                            <h2>Featured Pharmacies</h2>
                                            <p>Browse through our network of trusted pharmacies in your area</p>
                                        </div>
                                        <div class="filter-controls">
                                            <select class="filter-select">
                                                <option>Filter by Distance</option>
                                                <option>Within 1 mile</option>
                                                <option>Within 5 miles</option>
                                                <option>Within 10 miles</option>
                                            </select>
                                            <select class="filter-select">
                                                <option>Filter by Services</option>
                                                <option>24-Hour</option>
                                                <option>Delivery Available</option>
                                                <option>Compounding</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div class="pharmacy-cards">
                                        <div class="pharmacy-card">
                                            <div class="pharmacy-badge delivery">
                                                <i class="fas fa-truck"></i> Delivery
                                            </div>
                                            <div class="pharmacy-image">
                                                <img src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" alt="City Center Pharmacy">
                                                    <div class="pharmacy-overlay">
                                                        <div class="pharmacy-hours">
                                                            <i class="far fa-clock"></i> Open until 10:00 PM
                                                        </div>
                                                    </div>
                                            </div>
                                            <div class="pharmacy-info">
                                                <h3>City Center Pharmacy</h3>
                                                <div class="pharmacy-address">
                                                    <i class="fas fa-map-marker-alt"></i>
                                                    <span>123 Main Street, Downtown, NY 10001</span>
                                                </div>
                                                <div class="pharmacy-meta">
                                                    <div class="pharmacy-rating">
                                                        <i class="fas fa-star"></i>
                                                        <i class="fas fa-star"></i>
                                                        <i class="fas fa-star"></i>
                                                        <i class="fas fa-star"></i>
                                                        <i class="fas fa-star-half-alt"></i>
                                                        <span>(120)</span>
                                                    </div>
                                                    <div class="pharmacy-distance">
                                                        <i class="fas fa-location-arrow"></i> 0.8 mi
                                                    </div>
                                                </div>
                                                <div class="pharmacy-actions">
                                                    <a href="#" class="btn btn-primary btn-sm"><i class="fas fa-directions"></i> Directions</a>
                                                    <a href="#" class="btn btn-icon"><i class="fas fa-phone"></i></a>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="pharmacy-card">
                                            <div class="pharmacy-badge">
                                                <i class="fas fa-clock"></i> 24/7
                                            </div>
                                            <div class="pharmacy-image">
                                                <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" alt="Green Valley Drugs">
                                                    <div class="pharmacy-overlay">
                                                        <div class="pharmacy-hours">
                                                            <i class="far fa-clock"></i> Open 24 Hours
                                                        </div>
                                                    </div>
                                            </div>
                                            <div class="pharmacy-info">
                                                <h3>Green Valley Drugs</h3>
                                                <div class="pharmacy-address">
                                                    <i class="fas fa-map-marker-alt"></i>
                                                    <span>456 Oak Avenue, Green Valley, NY 10002</span>
                                                </div>
                                                <div class="pharmacy-meta">
                                                    <div class="pharmacy-rating">
                                                        <i class="fas fa-star"></i>
                                                        <i class="fas fa-star"></i>
                                                        <i class="fas fa-star"></i>
                                                        <i class="fas fa-star"></i>
                                                        <i class="far fa-star"></i>
                                                        <span>(85)</span>
                                                    </div>
                                                    <div class="pharmacy-distance">
                                                        <i class="fas fa-location-arrow"></i> 1.2 mi
                                                    </div>
                                                </div>
                                                <div class="pharmacy-actions">
                                                    <a href="#" class="btn btn-primary btn-sm"><i class="fas fa-directions"></i> Directions</a>
                                                    <a href="#" class="btn btn-icon"><i class="fas fa-phone"></i></a>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="pharmacy-card">
                                            <div class="pharmacy-badge delivery">
                                                <i class="fas fa-truck"></i> Delivery
                                            </div>
                                            <div class="pharmacy-image">
                                                <img src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80" alt="Family Care Pharmacy">
                                                    <div class="pharmacy-overlay">
                                                        <div class="pharmacy-hours">
                                                            <i class="far fa-clock"></i> Open until 9:00 PM
                                                        </div>
                                                    </div>
                                            </div>
                                            <div class="pharmacy-info">
                                                <h3>Family Care Pharmacy</h3>
                                                <div class="pharmacy-address">
                                                    <i class="fas fa-map-marker-alt"></i>
                                                    <span>789 Elm Road, West District, NY 10003</span>
                                                </div>
                                                <div class="pharmacy-meta">
                                                    <div class="pharmacy-rating">
                                                        <i class="fas fa-star"></i>
                                                        <i class="fas fa-star"></i>
                                                        <i class="fas fa-star"></i>
                                                        <i class="fas fa-star"></i>
                                                        <i class="fas fa-star"></i>
                                                        <span>(210)</span>
                                                    </div>
                                                    <div class="pharmacy-distance">
                                                        <i class="fas fa-location-arrow"></i> 1.5 mi
                                                    </div>
                                                </div>
                                                <div class="pharmacy-actions">
                                                    <a href="#" class="btn btn-primary btn-sm"><i class="fas fa-directions"></i> Directions</a>
                                                    <a href="#" class="btn btn-icon"><i class="fas fa-phone"></i></a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="view-all">
                                        <a href="#" class="btn btn-primary"><i class="fas fa-store"></i> View All Pharmacies</a>
                                    </div>
                                </div>
                            </section>

                            <section class="medications">
                                <div class="container">
                                    <div class="section-title">
                                        <h2>Popular Medications</h2>
                                        <p>Find the best prices for commonly prescribed medications in your area</p>
                                    </div>

                                    <div class="medication-tabs">
                                        <button class="tab-btn active" data-tab="all">All Medications</button>
                                        <button class="tab-btn" data-tab="generic">Generic Drugs</button>
                                        <button class="tab-btn" data-tab="brand">Brand Name</button>
                                        <button class="tab-btn" data-tab="otc">OTC Products</button>
                                    </div>

                                    <div class="medication-grid">
                                        <div class="medication-card" data-category="generic">
                                            <div class="medication-image">
                                                <img src="https://via.placeholder.com/150x100/E3F2FD/1E88E5?text=Amox" alt="Amoxicillin">
                                            </div>
                                            <div class="medication-name">Amoxicillin</div>
                                            <div class="medication-dosage">500mg Capsule</div>
                                            <div class="medication-price">$4.99</div>
                                            <div class="medication-compare">Average price: $7.50 (Save 33%)</div>
                                            <div class="medication-stock in-stock">In Stock</div>
                                            <a href="#" class="btn btn-primary btn-sm">View Pharmacies</a>
                                        </div>

                                        <div class="medication-card" data-category="generic">
                                            <div class="medication-image">
                                                <img src="https://via.placeholder.com/150x100/E3F2FD/1E88E5?text=Lis" alt="Lisinopril">
                                            </div>
                                            <div class="medication-name">Lisinopril</div>
                                            <div class="medication-dosage">10mg Tablet</div>
                                            <div class="medication-price">$6.25</div>
                                            <div class="medication-compare">Average price: $8.00 (Save 22%)</div>
                                            <div class="medication-stock in-stock">In Stock</div>
                                            <a href="#" class="btn btn-primary btn-sm">View Pharmacies</a>
                                        </div>

                                        <div class="medication-card" data-category="brand">
                                            <div class="medication-image">
                                                <img src="https://via.placeholder.com/150x100/E3F2FD/1E88E5?text=Lip" alt="Lipitor">
                                            </div>
                                            <div class="medication-name">Lipitor</div>
                                            <div class="medication-dosage">20mg Tablet</div>
                                            <div class="medication-price">$45.99</div>
                                            <div class="medication-compare">Average price: $52.00 (Save 12%)</div>
                                            <div class="medication-stock low-stock">Low Stock</div>
                                            <a href="#" class="btn btn-primary btn-sm">View Pharmacies</a>
                                        </div>

                                        <div class="medication-card" data-category="otc">
                                            <div class="medication-image">
                                                <img src="https://via.placeholder.com/150x100/E3F2FD/1E88E5?text=Adv" alt="Advil">
                                            </div>
                                            <div class="medication-name">Advil</div>
                                            <div class="medication-dosage">Ibuprofen 200mg</div>
                                            <div class="medication-price">$8.49</div>
                                            <div class="medication-compare">Average price: $9.25 (Save 8%)</div>
                                            <div class="medication-stock in-stock">In Stock</div>
                                            <a href="#" class="btn btn-primary btn-sm">View Pharmacies</a>
                                        </div>

                                        <div class="medication-card" data-category="generic">
                                            <div class="medication-image">
                                                <img src="https://via.placeholder.com/150x100/E3F2FD/1E88E5?text=Met" alt="Metformin">
                                            </div>
                                            <div class="medication-name">Metformin</div>
                                            <div class="medication-dosage">500mg Tablet</div>
                                            <div class="medication-price">$3.99</div>
                                            <div class="medication-compare">Average price: $4.50 (Save 11%)</div>
                                            <div class="medication-stock in-stock">In Stock</div>
                                            <a href="#" class="btn btn-primary btn-sm">View Pharmacies</a>
                                        </div>

                                        <div class="medication-card" data-category="brand">
                                            <div class="medication-image">
                                                <img src="https://via.placeholder.com/150x100/E3F2FD/1E88E5?text=Nex" alt="Nexium">
                                            </div>
                                            <div class="medication-name">Nexium</div>
                                            <div class="medication-dosage">20mg Capsule</div>
                                            <div class="medication-price">$32.75</div>
                                            <div class="medication-compare">Average price: $38.00 (Save 14%)</div>
                                            <div class="medication-stock in-stock">In Stock</div>
                                            <a href="#" class="btn btn-primary btn-sm">View Pharmacies</a>
                                        </div>
                                    </div>

                                    <div class="view-all">
                                        <a href="#" class="btn btn-primary"><i class="fas fa-pills"></i> Browse All Medications</a>
                                    </div>
                                </div>
                            </section>

                            <section class="testimonials">
                                <div class="container testimonials-content">
                                    <div class="section-title">
                                        <h2>What Our Customers Say</h2>
                                        <p>Hear from people who have used PharmaCare to manage their medications and healthcare needs</p>
                                    </div>

                                    <div class="testimonial-slider">
                                        <div class="testimonial-slide active">
                                            <div class="testimonial-quote">
                                                PharmaCare saved me over $200 on my monthly prescriptions. Their price comparison tool is incredibly easy to use and the pharmacists at my local partner pharmacy are always so helpful.
                                            </div>
                                            <div class="testimonial-author">
                                                <div class="author-avatar">
                                                    <img src="https://randomuser.me/api/portraits/women/65.jpg" alt="Sarah Johnson">
                                                </div>
                                                <div class="author-name">Sarah Johnson</div>
                                                <div class="author-title">Patient since 2020</div>
                                            </div>
                                        </div>

                                        <div class="testimonial-slide">
                                            <div class="testimonial-quote">
                                                As a senior with multiple prescriptions, managing my medications was overwhelming. PharmaCare's reminder system and automatic refill service have been life-changing for me.
                                            </div>
                                            <div class="testimonial-author">
                                                <div class="author-avatar">
                                                    <img src="https://randomuser.me/api/portraits/men/75.jpg" alt="Robert Chen">
                                                </div>
                                                <div class="author-name">Robert Chen</div>
                                                <div class="author-title">Patient since 2021</div>
                                            </div>
                                        </div>

                                        <div class="testimonial-slide">
                                            <div class="testimonial-quote">
                                                The 24/7 virtual pharmacist feature helped me when my child had an allergic reaction late at night. I got immediate advice that may have prevented a trip to the ER.
                                            </div>
                                            <div class="testimonial-author">
                                                <div class="author-avatar">
                                                    <img src="https://randomuser.me/api/portraits/women/33.jpg" alt="Maria Garcia">
                                                </div>
                                                <div class="author-name">Maria Garcia</div>
                                                <div class="author-title">Patient since 2022</div>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="slider-controls">
                                        <div class="slider-dot active" data-slide="0"></div>
                                        <div class="slider-dot" data-slide="1"></div>
                                        <div class="slider-dot" data-slide="2"></div>
                                    </div>
                                </div>
                            </section>

                            <section class="newsletter">
                                <div class="container">
                                    <h2>Stay Informed About Healthcare</h2>
                                    <p>Subscribe to our newsletter for medication tips, pharmacy news, and exclusive discounts</p>
                                    <form class="newsletter-form">
                                        <input type="email" placeholder="Enter your email address" required>
                                            <button type="submit">Subscribe</button>
                                    </form>
                                </div>
                            </section>

                            <footer>
                                <div class="container">
                                    <div class="footer-content">
                                        <div class="footer-column">
                                            <div class="footer-logo">
                                                <img src="https://via.placeholder.com/40x40/1E88E5/FFFFFF?text=Rx" alt="PharmaCare Logo">
                                                    <span class="footer-logo-text">PharmaCare</span>
                                            </div>
                                            <div class="footer-about">
                                                <p>Your trusted partner for all pharmaceutical needs. Connecting you with the best pharmacies and healthcare products since 2015.</p>
                                                <div class="social-links">
                                                    <a href="#" class="social-link"><i class="fab fa-facebook-f"></i></a>
                                                    <a href="#" class="social-link"><i class="fab fa-twitter"></i></a>
                                                    <a href="#" class="social-link"><i class="fab fa-instagram"></i></a>
                                                    <a href="#" class="social-link"><i class="fab fa-linkedin-in"></i></a>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="footer-column">
                                            <h3>Quick Links</h3>
                                            <ul class="footer-links">
                                                <li><a href="#"><i class="fas fa-chevron-right"></i> Home</a></li>
                                                <li><a href="#"><i class="fas fa-chevron-right"></i> Find a Pharmacy</a></li>
                                                <li><a href="#"><i class="fas fa-chevron-right"></i> Medication Prices</a></li>
                                                <li><a href="#"><i class="fas fa-chevron-right"></i> Healthcare Products</a></li>
                                                <li><a href="#"><i class="fas fa-chevron-right"></i> About Us</a></li>
                                            </ul>
                                        </div>

                                        <div class="footer-column">
                                            <h3>Services</h3>
                                            <ul class="footer-links">
                                                <li><a href="#"><i class="fas fa-chevron-right"></i> Prescription Refills</a></li>
                                                <li><a href="#"><i class="fas fa-chevron-right"></i> Price Alerts</a></li>
                                                <li><a href="#"><i class="fas fa-chevron-right"></i> Medication Reminders</a></li>
                                                <li><a href="#"><i class="fas fa-chevron-right"></i> Home Delivery</a></li>
                                                <li><a href="#"><i class="fas fa-chevron-right"></i> Health Blog</a></li>
                                            </ul>
                                        </div>

                                        <div class="footer-column">
                                            <h3>Contact Us</h3>
                                            <div class="footer-contact">
                                                <p><i class="fas fa-phone-alt"></i> +1 (800) 555-1234</p>
                                                <p><i class="fas fa-envelope"></i> info@pharmacare.com</p>
                                                <p><i class="fas fa-map-marker-alt"></i> 123 Health Street<br>Medical City, MC 12345</p>
                                                <p><i class="fas fa-clock"></i> Customer Support:<br>Monday-Friday, 8AM-8PM EST</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="copyright">
                                        &copy; 2023 PharmaCare. All rights reserved. | <a href="#">Privacy Policy</a> | <a href="#">Terms of Service</a> | <a href="#">HIPAA Compliance</a>
                                    </div>
                                </div>
                            </footer>

                            <script>
        // Mobile menu toggle
                                const mobileMenuBtn = document.getElementById('mobileMenuBtn');
                                const mainNav = document.getElementById('mainNav');
        
        mobileMenuBtn.addEventListener('click', () => {
                                    mainNav.classList.toggle('active');
                                mobileMenuBtn.innerHTML = mainNav.classList.contains('active') ?
                                '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
        });

                                // Header scroll effect
                                const header = document.getElementById('mainHeader');
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                                    header.classList.add('scrolled');
            } else {
                                    header.classList.remove('scrolled');
            }
        });

                                // Search suggestions
                                const searchInput = document.getElementById('searchInput');
                                const searchSuggestions = document.getElementById('searchSuggestions');
        
        searchInput.addEventListener('focus', () => {
                                    searchSuggestions.classList.add('active');
        });
        
        searchInput.addEventListener('blur', () => {
                                    setTimeout(() => {
                                        searchSuggestions.classList.remove('active');
                                    }, 200);
        });

                                // Tab functionality
                                const tabBtns = document.querySelectorAll('.tab-btn');
                                const medicationCards = document.querySelectorAll('.medication-card');
        
        tabBtns.forEach(btn => {
                                    btn.addEventListener('click', () => {
                                        // Update active tab
                                        tabBtns.forEach(b => b.classList.remove('active'));
                                        btn.classList.add('active');

                                        // Filter cards
                                        const category = btn.getAttribute('data-tab');

                                        medicationCards.forEach(card => {
                                            if (category === 'all' || card.getAttribute('data-category') === category) {
                                                card.style.display = 'block';
                                            } else {
                                                card.style.display = 'none';
                                            }
                                        });
                                    });
        });

                                // Testimonial slider
                                const testimonialSlides = document.querySelectorAll('.testimonial-slide');
                                const sliderDots = document.querySelectorAll('.slider-dot');
                                let currentSlide = 0;

                                function showSlide(index) {
                                    testimonialSlides.forEach(slide => slide.classList.remove('active'));
            sliderDots.forEach(dot => dot.classList.remove('active'));

                                testimonialSlides[index].classList.add('active');
                                sliderDots[index].classList.add('active');
                                currentSlide = index;
        }
        
        sliderDots.forEach(dot => {
                                    dot.addEventListener('click', () => {
                                        const slideIndex = parseInt(dot.getAttribute('data-slide'));
                                        showSlide(slideIndex);
                                    });
        });

        // Auto-rotate testimonials
        setInterval(() => {
                                    let nextSlide = (currentSlide + 1) % testimonialSli