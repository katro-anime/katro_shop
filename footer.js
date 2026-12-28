
(() => {
  const style = document.createElement("style");

  style.textContent = `
    #katro-footer {
      background: #ffffff;
      color: #fff;
      margin-top: 45px;
      border-top: 3px solid #168bff;
      font-family: Tahoma, Arial, sans-serif;
      direction: rtl;
    }

    #katro-footer * {
      box-sizing: border-box;
    }

    #katro-footer .footer-container {
      max-width: 1100px;
      margin: auto;
      padding: 45px 24px 30px;
    }

    #katro-footer .footer-brand {
      text-align: center;
      margin-bottom: 38px;
    }

    #katro-footer .footer-logo {
      font-size: 30px;
      font-weight: 900;
      color: #fff;
      letter-spacing: 1px;
    }

    #katro-footer .footer-logo span {
      color: #168bff;
    }

    #katro-footer .footer-description {
      color: #b9c5d8;
      font-size: 15px;
      line-height: 1.9;
      margin-top: 12px;
    }

    #katro-footer .footer-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 35px;
      margin-bottom: 35px;
    }

    #katro-footer .footer-title {
      font-size: 20px;
      font-weight: bold;
      margin-bottom: 20px;
      display: inline-block;
      border-bottom: 3px solid #168bff;
      padding-bottom: 9px;
    }

    #katro-footer .footer-links {
      display: flex;
      flex-direction: column;
      gap: 17px;
    }

    #katro-footer a {
      color: #b9c5d8;
      text-decoration: none;
      transition: .2s;
    }

    #katro-footer a:hover {
      color: #168bff;
    }

    #katro-footer .footer-links a::before {
      content: "›";
      color: #168bff;
      margin-left: 10px;
      font-size: 20px;
    }

    #katro-footer .footer-social {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      justify-content: center;
      margin: 25px 0 40px;
    }

    #katro-footer .social-link {
      min-width: 55px;
      height: 52px;
      padding: 0 13px;
      border: 1px solid #263d62;
      border-radius: 12px;
      background: #17243a;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 13px;
      font-weight: bold;
    }

    #katro-footer .footer-bottom {
      border-top: 1px solid #34445c;
      padding: 24px 12px;
      text-align: center;
      color: #aab8cc;
      font-size: 14px;
      line-height: 1.8;
    }

    @media (max-width: 600px) {
      #katro-footer .footer-container {
        padding: 38px 22px 25px;
      }

      #katro-footer .footer-grid {
        gap: 28px;
      }

      #katro-footer .footer-title {
        font-size: 18px;
      }

      #katro-footer .footer-description {
        font-size: 14px;
      }
    }
  `;

  document.head.appendChild(style);

  const footer = document.createElement("footer");
  footer.id = "katro-footer";

  footer.innerHTML = `
    <div class="footer-container">

      <div class="footer-brand">
        <div class="footer-logo">
          KATRO <span>SHOP</span>
        </div>

        <div class="footer-description">
          متجر سوداني متخصص لبيع بطاقات الألعاب وشحن الألعاب
        </div>
      </div>

      <div class="footer-grid">

        <div>
          <div class="footer-title">روابط مهمة</div>

          <div class="footer-links">
            <a href="/katro_shop/index.html">الرئيسية</a>
            <a href="/katro_shop/index.html">تسوّق الآن</a>
            <a href="/katro_shop/account.html">حسابي</a>
            <a href="/katro_shop/orders.html">طلباتي</a>
          </div>
        </div>

        <div>
          <div class="footer-title">خدمة العملاء</div>

          <div class="footer-links">
            <a href="/katro_shop/wallet.html">المحفظة</a>
            <a href="#contact">تواصل معنا</a>
            <a href="#privacy">سياسة الخصوصية</a>
          </div>
        </div>

      </div>

      <div class="footer-title">تابعنا على</div>

      <div class="footer-social">
        <a class="social-link" href="#" aria-label="TikTok">TikTok</a>
        <a class="social-link" href="#" aria-label="WhatsApp">WhatsApp</a>
        <a class="social-link" href="#" aria-label="Instagram">Instagram</a>
        <a class="social-link" href="#" aria-label="YouTube">YouTube</a>
        <a class="social-link" href="#" aria-label="Facebook">Facebook</a>
      </div>

    </div>

    <div class="footer-bottom">
      © ${new Date().getFullYear()} KATRO SHOP. جميع الحقوق محفوظة.
    </div>
  `;

  const placeholder = document.getElementById("katro-footer");
  if (placeholder) {
    placeholder.replaceWith(footer);
  } else {
    document.body.appendChild(footer);
  }
})();
