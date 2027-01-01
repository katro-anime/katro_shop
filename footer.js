
(() => {
  const old = document.getElementById("katro-footer");
  if (old) old.remove();

  const oldStyle = document.getElementById("katro-footer-style");
  if (oldStyle) oldStyle.remove();

  const style = document.createElement("style");
  style.id = "katro-footer-style";

  style.textContent = `
    #katro-footer {
      direction: rtl;
      background: #ffffff;
      color: #111827;
      margin-top: 45px;
      border-top: 4px solid #168bff;
      font-family: Tahoma, Arial, sans-serif;
      box-shadow: 0 -5px 25px rgba(0,0,0,.06);
    }

    #katro-footer * {
      box-sizing: border-box;
    }

    #katro-footer .ft-container {
      max-width: 1100px;
      margin: auto;
      padding: 40px 22px 25px;
    }

    #katro-footer .ft-brand {
      text-align: center;
      margin-bottom: 30px;
    }

    #katro-footer .ft-logo {
      font-size: 31px;
      font-weight: 900;
      color: #111827;
      letter-spacing: 1px;
    }

    #katro-footer .ft-logo span {
      color: #168bff;
    }

    #katro-footer .ft-description {
      color: #475569;
      font-size: 14px;
      line-height: 2;
      margin-top: 12px;
    }

    #katro-footer .ft-divider {
      height: 1px;
      background: #e5e7eb;
      margin: 27px 0;
    }

    #katro-footer .ft-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 35px;
    }

    #katro-footer .ft-heading {
      color: #111827;
      font-size: 17px;
      font-weight: 900;
      margin-bottom: 20px;
      padding-bottom: 11px;
      border-bottom: 3px solid #168bff;
      width: fit-content;
    }

    #katro-footer .ft-links {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    #katro-footer .ft-links a {
      color: #475569;
      font-size: 14px;
      text-decoration: none;
      transition: .2s;
    }

    #katro-footer .ft-links a::before {
      content: "›";
      color: #168bff;
      font-size: 21px;
      margin-left: 10px;
      font-weight: bold;
    }

    #katro-footer .ft-links a:hover {
      color: #168bff;
      transform: translateX(-3px);
    }

    #katro-footer .ft-social-title {
      text-align: center;
      font-size: 18px;
      font-weight: 900;
      color: #111827;
      margin-bottom: 22px;
    }

    #katro-footer .ft-social {
      display: flex;
      justify-content: center;
      align-items: center;
      flex-wrap: wrap;
      gap: 14px;
    }

    #katro-footer .ft-social a {
      width: 55px;
      height: 55px;
      border-radius: 15px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #f1f6fd;
      border: 1px solid #dbeafe;
      color: #168bff;
      transition: .25s;
      text-decoration: none;
    }

    #katro-footer .ft-social a:hover {
      background: #168bff;
      border-color: #168bff;
      transform: translateY(-5px);
    }

    #katro-footer .ft-social svg {
      width: 27px;
      height: 27px;
      display: block;
      fill: currentColor;
      color: #168bff;
    }

    #katro-footer .ft-social a:hover svg {
      color: #ffffff;
    }

    #katro-footer .ft-bottom {
      background: #f3f6fa;
      border-top: 1px solid #e5e7eb;
      padding: 21px 12px;
      text-align: center;
      color: #475569;
      font-size: 13px;
      line-height: 2;
    }

    #katro-footer .ft-bottom strong {
      color: #168bff;
    }

    @media(max-width: 500px) {
      #katro-footer .ft-container {
        padding: 32px 18px 23px;
      }

      #katro-footer .ft-grid {
        gap: 20px 12px;
      }

      #katro-footer .ft-heading {
        font-size: 15px;
      }

      #katro-footer .ft-links a {
        font-size: 13px;
      }

      #katro-footer .ft-social {
        gap: 11px;
      }

      #katro-footer .ft-social a {
        width: 50px;
        height: 50px;
      }
    }
  `;

  document.head.appendChild(style);

  const footer = document.createElement("footer");
  footer.id = "katro-footer";

  footer.innerHTML = `
    <div class="ft-container">

      <div class="ft-brand">
        <div class="ft-logo">
          KATRO <span>SHOP</span>
        </div>

        <div class="ft-description">
          متجر سوداني متخصص لبيع بطاقات الألعاب وشحن الألعاب
          <br>
          تسوّق بسهولة وأمان مع KATRO SHOP
        </div>
      </div>

      <div class="ft-divider"></div>

      <div class="ft-grid">

        <div>
          <div class="ft-heading">روابط المتجر</div>

          <div class="ft-links">
            <a href="/katro_shop/index.html">الرئيسية</a>
            <a href="/katro_shop/index.html">تسوّق الآن</a>
            <a href="/katro_shop/account.html">حسابي</a>
            <a href="/katro_shop/orders.html">طلباتي</a>
          </div>
        </div>

        <div>
          <div class="ft-heading">خدمة العملاء</div>

          <div class="ft-links">
            <a href="/katro_shop/wallet.html">المحفظة</a>
            <a href="https://wa.me/249924064977"
               target="_blank" rel="noopener">
              تواصل معنا
            </a>
            <a href="/katro_shop/">تسوّق بأمان</a>
          </div>
        </div>

      </div>

      <div class="ft-divider"></div>

      <div class="ft-social-title">
        تابعنا على منصات التواصل
      </div>

      <div class="ft-social">

        <!-- Facebook -->
        <a href="https://www.facebook.com/katro_shop"
           target="_blank" rel="noopener"
           aria-label="Facebook">
          <svg viewBox="0 0 24 24">
            <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8z"/>
          </svg>
        </a>

        <!-- YouTube -->
        <a href="https://www.youtube.com/@katro10"
           target="_blank" rel="noopener"
           aria-label="YouTube">
          <svg viewBox="0 0 24 24">
            <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6z"/>
          </svg>
        </a>

        <!-- Instagram -->
        <a href="https://www.instagram.com/"
           target="_blank" rel="noopener"
           aria-label="Instagram">
          <svg viewBox="0 0 24 24">
            <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.5-3a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z"/>
          </svg>
        </a>

        <!-- TikTok -->
        <a href="https://www.tiktok.com/@katro10"
           target="_blank" rel="noopener"
           aria-label="TikTok">
          <svg viewBox="0 0 24 24">
            <path d="M19.6 5.2a5.8 5.8 0 0 1-3.5-3.5A7 7 0 0 1 15.8 0h-4.1v15.8a3.2 3.2 0 1 1-3.2-3.2c.4 0 .8.1 1.1.2V8.6a8 8 0 1 0 6.2 7.8V8.3a9.8 9.8 0 0 0 5.7 1.8V6a5.8 5.8 0 0 1-1.9-.8z"/>
          </svg>
        </a>

        <!-- WhatsApp -->
        <a href="https://wa.me/249924064977"
           target="_blank" rel="noopener"
           aria-label="WhatsApp">
          <svg viewBox="0 0 24 24">
            <path d="M12.04 2a9.94 9.94 0 0 0-8.56 15l-1.32 4.83 4.95-1.3A9.96 9.96 0 1 0 12.04 2zm0 18.1c-1.48 0-2.93-.4-4.18-1.16l-.3-.18-2.94.77.79-2.86-.2-.31A8.15 8.15 0 1 1 12.04 20.1zm4.47-6.1c-.25-.13-1.47-.72-1.7-.8-.23-.08-.4-.13-.56.13-.17.25-.65.8-.8.96-.14.17-.29.19-.54.06-.25-.12-1.06-.39-2.02-1.24-.75-.67-1.25-1.5-1.4-1.75-.15-.25-.02-.39.11-.52.11-.11.25-.29.37-.44.12-.14.16-.25.25-.42.08-.17.04-.32-.02-.44-.06-.13-.56-1.36-.77-1.86-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.09s.9 2.42 1.02 2.59c.13.17 1.77 2.71 4.29 3.8.6.26 1.07.41 1.43.52.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.11-.23-.17-.48-.29z"/>
          </svg>
        </a>

      </div>

    </div>

    <div class="ft-bottom">
      © ${new Date().getFullYear()} <strong>KATRO SHOP</strong>
      <br>
      جميع الحقوق محفوظة
    </div>
  `;

  document.body.appendChild(footer);

  const notificationsScript = document.createElement("script");
  notificationsScript.src = "/katro_shop/notifications.js";
  notificationsScript.defer = true;
  document.body.appendChild(notificationsScript);
})();
