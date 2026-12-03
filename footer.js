
/* ========================================
   ALFANSAY - FOOTER
======================================== */

document.addEventListener("DOMContentLoaded", function () {

    const footerContainer = document.getElementById("site-footer");

    if (!footerContainer) return;

    footerContainer.innerHTML = `

        <footer class="site-footer">

            <div class="container">

                <div class="footer-grid">

                    <div class="footer-about">

                        <a href="index.html">
                            <img src="images/logo.webp"
                                 alt="Alfansay Logo"
                                 class="footer-logo">
                        </a>

                        <p>
                            Alfansay is an integrated advertising,
                            media and business growth company.
                            We help businesses connect with audiences
                            through marketing, creative production,
                            publications and sponsored programmes.
                        </p>

                        <div class="social-links">

                            <a href="https://www.youtube.com/@alfansay"
                               target="_blank"
                               rel="noopener"
                               aria-label="YouTube">YT</a>

                            <a href="https://www.tiktok.com/@alfansay?lang=en-GB"
                               target="_blank"
                               rel="noopener"
                               aria-label="TikTok">TT</a>

                            <a href="https://www.facebook.com/alfansayemporium/"
                               target="_blank"
                               rel="noopener"
                               aria-label="Facebook">FB</a>

                            <a href="https://www.instagram.com/alfansayemp/"
                               target="_blank"
                               rel="noopener"
                               aria-label="Instagram">IG</a>

                        </div>

                    </div>


                    <div class="footer-column">

                        <h3>Explore</h3>

                        <a href="#services">Our Services</a>

                        <a href="#programmes">Media Programmes</a>

                        <a href="#platforms">Our Platforms</a>

                        <a href="#contact">Contact Us</a>

                    </div>


                    <div class="footer-column">

                        <h3>Get in Touch</h3>

                        <a href="https://wa.me/923224217059"
                           target="_blank"
                           rel="noopener">
                            WhatsApp: +92 322 4217059
                        </a>

                        <a href="https://www.google.com/maps/search/?api=1&query=Scheme+3+Rawalpindi+Pakistan"
                           target="_blank"
                           rel="noopener">
                            Scheme 3, Rawalpindi, Pakistan
                        </a>

                        <a href="https://hijabian.com/"
                           target="_blank"
                           rel="noopener">
                            Hijabian
                        </a>

                        <a href="https://avenvera.com/"
                           target="_blank"
                           rel="noopener">
                            Avenvera
                        </a>

                    </div>

                </div>


                <div class="footer-bottom">

                    <p>
                        &copy; ${new Date().getFullYear()}
                        Alfansay. All Rights Reserved.
                    </p>

                </div>

            </div>

        </footer>

    `;

});

