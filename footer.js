
(() => {
  if (document.getElementById("katro-footer")) return;

  const style = document.createElement("style");

  style.textContent = `
    #katro-footer {
      direction: rtl;
      background: linear-gradient(145deg,#101827,#142b48);
      color: #fff;
      margin-top: 45px;
      border-top: 3px solid #168bff;
      font-family: Tahoma,Arial,sans-serif;
    }

    #katro-footer * { box-sizing: border-box; }

    #katro-footer .ft-container {
      max-width: 1100px;
      margin: auto;
      padding: 38px 20px 0;
    }

    #katro-footer .ft-brand {
      text-align: center;
      padding-bottom: 30px;
    }

    #katro-footer .ft-logo {
      font-size: 30px;
      font-weight: 900;
      letter-spacing: 1px;
    }

    #katro-footer .ft-logo span { color:#168bff; }

    #katro-footer .ft-desc {
      color:#c5d3e5;
      line-height:1.9;
      font-size:14px;
      margin-top:12px;
    }

    #katro-footer .ft-line {
      height:1px;
      background:#ffffff20;
      margin:20px 0 28px;
    }

    #katro-footer .ft-grid {
      display:grid;
      grid-template-columns:repeat(2,minmax(0,1fr));
      gap:28px;
    }

    #katro-footer .ft-heading {
      font-size:17px;
      font-weight:bold;
      margin-bottom:18px;
      position:relative;
      padding-bottom:12px;
    }

    #katro-footer .ft-heading:after {
      content:"";
      position:absolute;
      right:0;
      bottom:0;
      width:38px;
      height:3px;
      border-radius:5px;
      background:#168bff;
    }

    #katro-footer .ft-links {
      display:flex;
      flex-direction:column;
      gap:15px;
    }

    #katro-footer .ft-links a {
      color:#c5d3e5;
      text-decoration:none;
      font-size:14px;
      transition:.2s;
    }

    #katro-footer .ft-links a:before {
      content:"›";
      color:#168bff;
      font-size:20px;
      margin-left:9px;
    }

    #katro-footer .ft-links a:hover {
      color:#168bff;
      transform:translateX(-3px);
    }

    #katro-footer .ft-social-title {
      text-align:center;
      font-weight:bold;
      font-size:18px;
      margin-bottom:20px;
    }

    #katro-footer .ft-social {
      display:flex;
      justify-content:center;
      align-items:center;
      flex-wrap:wrap;
      gap:13px;
      margin-bottom:28px;
    }

    #katro-footer .ft-social a {
      width:52px;
      height:52px;
      border-radius:15px;
      background:#ffffff12;
      border:1px solid #ffffff20;
      display:flex;
      align-items:center;
      justify-content:center;
      transition:.25s;
      text-decoration:none;
    }

    #katro-footer .ft-social a:hover {
      background:#168bff;
      border-color:#168bff;
      transform:translateY(-5px);
    }

    #katro-footer .ft-social svg {
      width:25px;
      height:25px;
      fill:#fff;
    }

    #katro-footer .ft-phone {
      display:flex;
      align-items:center;
      justify-content:center;
      gap:10px;
      margin:0 auto 28px;
      padding:13px 18px;
      width:fit-content;
      max-width:100%;
      border:1px solid #168bff70;
      border-radius:12px;
      color:#fff;
      text-decoration:none;
      background:#168bff15;
      font-weight:bold;
      direction:ltr;
    }

    #katro-footer .ft-phone svg {
      width:21px;
      height:21px;
      fill:#168bff;
    }

    #katro-footer .ft-bottom {
      border-top:1px solid #ffffff20;
      padding:20px 12px;
      text-align:center;
      color:#aebed2;
      font-size:13px;
      line-height:1.9;
    }

    @media(max-width:500px) {
      #katro-footer .ft-container { padding:32px 18px 0; }
      #katro-footer .ft-grid { gap:22px 15px; }
      #katro-footer .ft-heading { font-size:15px; }
      #katro-footer .ft-links a { font-size:13px; }
      #katro-footer .ft-social { gap:10px; }
      #katro-footer .ft-social a {
        width:48px;
        height:48px;
      }
    }
  `;

  document.head.appendChild(style);

  const footer = document.createElement("footer");
  footer.id = "katro-footer";

  footer.innerHTML = `
    <div class="ft-container">

      <div class="ft-brand">
        <div class="ft-logo">KATRO <span>SHOP</span></div>
        <div class="ft-desc">
          متجر سوداني متخصص لبيع بطاقات الألعاب وشحن الألعاب
          <br>
          تسوّق بسهولة وأمان مع KATRO SHOP
        </div>
      </div>

      <div class="ft-line"></div>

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
            <a href="tel:0924064977">اتصل بنا</a>
            <a href="https://wa.me/249924064977" target="_blank">واتساب</a>
          </div>
        </div>

      </div>

      <div class="ft-line"></div>

      <div class="ft-social-title">تابعنا على منصات التواصل</div>

      <div class="ft-social">

        <a href="https://www.facebook.com/katro_shop"
           target="_blank" aria-label="Facebook">
          <svg viewBox="0 0 24 24">
            <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8z"/>
          </svg>
        </a>

        <a href="https://www.youtube.com/@katro10"
           target="_blank" aria-label="YouTube">
          <svg viewBox="0 0 24 24">
            <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6z"/>
          </svg>
        </a>

        <a href="https://www.instagram.com/"
           target="_blank" aria-label="Instagram">
          <svg viewBox="0 0 24 24">
            <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.5-3a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z"/>
          </svg>
        </a>

        <a href="https://www.tiktok.com/@katro10"
           target="_blank" aria-label="TikTok">
          <svg viewBox="0 0 24 24">
            <path d="M19.6 5.2a5.8 5.8 0 0 1-3.5-3.5A7 7 0 0 1 15.8 0h-4.1v15.8a3.2 3.2 0 1 1-3.2-3.2c.4 0 .8.1 1.1.2V8.6a8 8 0 1 0 6.2 7.8V8.3a9.8 9.8 0 0 0 5.7 1.8V6a5.8 5.8 0 0 1-1.9-.8z"/>
          </svg>
        </a>

      </div>

      <a class="ft-phone" href="tel:0924064977">
        <svg viewBox="0 0 24 24">
          <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.2 11.4 11.4 0 0 0 3.5.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17.9 17.9 0 0 1 3 3a1 1 0 0 1 1-1h3.4a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .6 3.5 1 1 0 0 1-.2 1z"/>
        </svg>
        0924064977
      </a>

    </div>

    <div class="ft-bottom">
      © ${new Date().getFullYear()} KATRO SHOP
      <br>
      جميع الحقوق محفوظة
    </div>
  `;

  document.body.appendChild(footer);
})();
