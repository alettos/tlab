> Issue #1
> Problema para traer el path de las imagenes segun la ubicacion en los folder
> Solucion Aplicada: 
> > 1. Cargar la ubicacion actual en una variable en cada pagina
> > 2. Completar el src segun corresponde con "../img/img1.jpg" o "./img/img2.jpg"

# FEATURES PLUS
1. TopBar: Banner / Marquee
2. Vista Rapida de Productos
3. Busqueda en TopBar o NavBar


## FEATURES BASICAS

*. NavBar: MenuH - 
*. Acceso a Mi Cuenta


> quota


# PAGINAS
1. Pagina Principal -   (HOME)
2. Pagina Catalogo  -   (PLP) Product List Page
3. --Pagina Producto  -   (PDP) Product Details Page--
4. Pagina Carrito   -   (CHEKOUT)
5. Pagina Contacto  -   (CONTACT)


# UI RESPONSIVE

## UI Tamaños para tipografías
### Elemento	    Desktop     Tablet      Mobile      Código Recomendado
    H1 / Hero	    56-72px	    40-56px	    32-40px	    clamp(32px, 5vw, 72px)
    H2	            40-48px	    32-40px	    28-32px	    clamp(28px, 4vw, 48px)
    H3	            32-36px	    28-32px	    24-28px	    clamp(24px, 3vw, 36px)
    H4	            24-28px	    22-24px	    20-22px	    clamp(20px, 2.5vw, 28px)
    Body / Párrafo	16-18px	    16px	    14-16px	    clamp(14px, 1.2vw, 18px)
    Body Large	    18-20px	    17-18px	    16-17px	    clamp(16px, 1.5vw, 20px)
    Body Small	    14-16px	    14px	    13-14px	    clamp(13px, 1vw, 16px)
    Caption	        12-14px	    12-13px	    11-12px	    clamp(11px, 0.9vw, 14px)
    Label/Tag	    12-14px	    12px	    11-12px	    clamp(11px, 0.9vw, 14px)

## UI Tamaños para espaciado / padding
### Elemento	                Desktop	    Tablet	    Mobile
    Sección Padding	            80-120px	60-80px	    40-60px
    Card Padding	            40-60px	    30-40px	    20-30px
    Button Padding (Vertical)   14-18px	    12-16px	    10-14px
    Button Padding (Horizontal)	30-50px	    25-40px	    20-35px
    Input Padding	            12-16px	    12-14px	    10-12px
    Container Max Width	        1200-1440px	768-1024px	100%
    Margen entre elementos	    30-40px	    24-32px	    20-24px
    Gap en Grid/Flex	        30-40px	    20-30px	    15-20px

## UI Tamaño de botones
### Tipo	                Desktop	    Tablet	    Mobile
    Primary Button Height	48-56px	    44-48px	    44-48px
    Secondary Button Height	44-48px	    40-44px	    40-44px
    Small Button Height	    36-40px	    36-40px	    36-40px
    Button Font Size	    16-18px	    15-16px 	14-16px
    Border Radius	        8-12px	    8-10px	    8-10px
    Icon Size en Button	    20-24px	    18-20px	    18-20px


## UI Tamaño para imágenes y media
### Elemento	            Desktop	    Tablet	    Mobile
    Hero Image Height	    600-800px	400-600px	300-500px
    Card Image Aspect Ratio	16:9 o 4:3	16:9	    16:9 o 1:1
    Avatar Small	        40-48px	    36-40px	    32-36px
    Avatar Medium	        64-80px	    56-64px	    48-56px
    Avatar Large	        120-150px	100-120px	80-100px
    Icon Standard	        24-32px	    20-24px	    20-24px
    Icon Large	            48-64px	    40-48px	    36-40px

## UI Tamaño para layouts y grids
### Elemento	        Desktop	    Tablet	    Mobile
    Columnas Grid	    12 o 4-6	8 o 2-4	    4 o 1-2
    Sidebar Width	    250-320px	200-250px	100%
    Navigation Height	70-90px	    60-70px	    56-64px
    Footer Height	    Auto	    Auto	    Auto
    Modal Width	        600-800px	90%	        95%

## UI Tamaño para componentes
### Elemento	            Desktop	    Tablet	    Mobile
    Input Height	        44-52px	    42-48px	    44-48px
    Select/Dropdown Height	44-52px	    42-48px	    44-48px
    Checkbox/Radio Size	    20-24px	    18-20px	    20-24px
    Toggle Switch Width	    48-56px	    44-48px	    44-48px
    Progress Bar Height	    6-10px	    6-8px	    6-8px
    Badge/Chip Height	    24-32px	    22-28px	    22-28px
    Tooltip Max Width	    250-300px	200-250px	200px

## Breakpoints Estándar

/* Mobile First */
/* Mobile: 320px – 767px (default) */

/* Tablet */
@media(min-width: 768px) { }

/* Desktop Small */
@media (min-width: 1024px) { }

/* Desktop Large */
@media (min-width: 1440px) { }

/* Desktop XL */
@media (min-width: 1920px) { }


https://github.com/miguelDocente/proyectoFinal_26238.git



## Codigo Desechado

Header Anterior cart.html

    <header class="hdr-cart">
        <div class="trow-cnt">
            <div class="trow-brand">
                °° Talento Tech °°
            </div>
        </div>

        <nav class="nav-cnt">
            <button class="mnu-ham" id="mnuHam">
                <span></span>
                <span></span>
                <span></span>
            </button>
            <div class="mnu-lgo">
                <a href="../index.html">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                        class="lucide lucide-house preview-icon">
                        <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
                        <path
                            d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    </svg>
                </a>
            </div>
            <div class="mnu-cnt">
                <ul class="mnu-lst">
                    <li>
                        <a href="">Lanzamientos</a>
                    </li>
                    <li>
                        <a href="../pages/tienda.html">Catalogo</a>
                    </li>
                    <li>
                        <a href="">Ofertas</a>
                    </li>
                    <li>
                        <a href="">Comentarios</a>
                    </li>
                    <li>
                        <a href="./pages/contacto.html">Contacto</a>
                    </li>
                </ul>
            </div>
            <div class="mnu-cart mnu-der">
                <!-- Icono Buscar -->
                <!-- <a href="./pages/busqueda.html">
                <svg aria-hidden="true" width="15" height="15" viewBox="0 0 15 15" fill="none">
                    <path stroke="currentColor" stroke-width="1" d="M14.8,13.7L12,11c0.9-1.2,1.5-2.6,1.5-4.2c0-3.7-3-6.8-6.8-6.8S0,3,0,6.8s3,6.8,6.8,6.8c1.6,0,3.1-0.6,4.2-1.5l2.8,2.8c0.1,0.1,0.3,0.2,0.5,0.2s0.4-0.1,0.5-0.2C15.1,14.5,15.1,14,14.8,13.7zM1.5,6.8c0-2.9,2.4-5.2,5.2-5.2S12,3.9,12,6.8S9.6,12,6.8,12S1.5,9.6,1.5,6.8z"></path>
                </svg>
                </a> -->
                <!-- Icono Login -->
                <a href="./pages/login.html">

                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"
                        class="lucide lucide-user preview-icon">
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                    </svg>
                </a>
                </a>
            </div>
            <!-- <div class="mobile">
                <a href="pages/carrito.html">
                    <i class="fa-solid fa-shopping-bag"></i>
                </a>
                <a href="index.html">
                    <i id="mnu-h" class="fas fa-outdent"></i>
                </a>
            </div> -->
        </nav>

