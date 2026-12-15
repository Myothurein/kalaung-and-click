/* ==========================================================
   1. BRAND CONTACT CONFIG — ဒီတစ်နေရာတည်းမှာ ပြင်ရုံနဲ့ Website တစ်ခုလုံး Update ဖြစ်ပါမယ်
   ========================================================== */
const BRAND_CONFIG = {
  facebookUrl: "https://www.facebook.com/kalaungandclick",
  facebookUsername: "kalaungandclick",
  email: "myogyiwriter@gmail.com",
  phoneDisplay: "09951315262",
  phoneIntl: "+959951315262"
};

/* ==========================================================
   2. INTERACTIVE BEFORE & AFTER COPY LAB DATA
   ========================================================== */
const COPY_LAB_DATA = {
  sme: {
    before: "🎉 နှစ်သစ် Promotion ကြီး လာပါပြီနော်! ၁၀% Discount ချထားပေးပါတယ်။ ပစ္စည်းလေးတွေက အရမ်းကောင်းလို့ အမြန်လာဝယ်ကြပါဦးရှင့်။ စိတ်ဝင်စားရင် CB လာမေးပါ။",
    beforeNote: "အားနည်းချက် — Discount ပဲ ရှေ့တန်းတင်ထားပြီး ဝယ်သူ့ပြဿနာ၊ ကန့်သတ်ချက် (Urgency) နဲ့ တိကျတဲ့ CTA မပါဝင်ပါ။",
    after: "<span class='copy-highlight'>နှစ်သစ်မှာ အသားအရေ ခြောက်သွေ့ညစ်နွမ်းနေတာကို ၇ ရက်အတွင်း ပြန်စိုပြေစေချင်လား?</span><br><br>ဇန်နဝါရီ ၁၀ ရက်နေ့အထိ မှာယူသူ အဦးဆုံး ၃၀ ဦးအတွက် ၁၀% Off + Free Skin Guide လက်ဆောင်ပါဝင်ပါတယ်။ Comment မှာ <strong>'GLOW'</strong> လို့ ရေးခဲ့ရင် အသေးစိတ် ချက်ချင်းပို့ပေးပါမယ်။",
    afterNote: "အားသာချက် — Outcome-driven Hook + တိကျသော Urgency (၃၀ ဦး) + Keyword CTA ကြောင့် Engagement နှင့် Inquiry နှစ်မျိုးလုံး တက်စေပါသည်။"
  },
  health: {
    before: "ဒီဗီတာမင်ဆေးကို သောက်ရင် အသည်းရောဂါနဲ့ မောပန်းတာတွေ ၁၀၀% ပျောက်ကင်းစေပါတယ်။ နိုင်ငံခြားထုတ် ပစ္စည်းစစ်စစ်ပါ။ ဝယ်ချင်ရင် ဖုန်းဆက်ပါ။",
    beforeNote: "အားနည်းချက် — 'ရောဂါ ၁၀၀% ပျောက်ကင်း' ဆိုတဲ့ စကားလုံးကြောင့် Meta Ad Policy Reject/Account Ban ထိနိုင်ပြီး ဝယ်သူယုံကြည်မှုလည်း လျော့စေပါသည်။",
    after: "<span class='copy-highlight'>နေ့လယ်ရောက်တာနဲ့ ခေါင်းမကြည်ဘဲ အလုပ်လုပ်ရတာ အာရုံမစိုက်နိုင် ဖြစ်နေပြီလား?</span><br><br>နေ့စဉ် အလုပ်ဖိစီးပြီး အအိပ်နည်းသူတွေအတွက် ကိုယ်ခံအားနဲ့ နေ့စဉ်လန်းဆန်းမှုကို အားဖြည့်ပေးမယ့် Daily Supplement။ FDA မှတ်ပုံတင်ပြီးသားမို့ စိတ်ချစွာ သုံးစွဲနိုင်ပါတယ်။ သောက်သုံးနည်းနဲ့ ဈေးနှုန်းသိရန် Comment မှာ <strong>'INFO'</strong> လို့ ရေးခဲ့ပါ။",
    afterNote: "အားသာချက် — Policy 100% ဘေးကင်းပြီး နေ့စဉ်လူနေမှု Pain Point နဲ့ FDA Trust Proof ကို တွဲဖက်ဖော်ပြထားပါသည်။"
  },
  edu: {
    before: "Digital Marketing သင်တန်း အပတ်စဉ် (၅) ဖွင့်ပါပြီ။ သင်တန်းကြေး ၁၅၀,၀၀၀ ကျပ်။ အပတ်စဉ် စနေ၊ တနင်္ဂနွေ ည ၇ နာရီ။ တက်ချင်သူများ Inbox လာအပ်ပါ။",
    beforeNote: "အားနည်းချက် — အချိန်ဇယားနဲ့ ဈေးနှုန်းပဲ ပါဝင်တဲ့အတွက် တခြားသင်တန်းတွေနဲ့ ဈေးတစ်ခုတည်းသာ အပြိုင်ခံရပါမယ်။",
    after: "<span class='copy-highlight'>ကိုယ့် Page ကို ကိုယ်တိုင် Boost နှိပ်နေပေမယ့် ကြော်ငြာခပဲကုန်ပြီး အရောင်းမထွက်ဖြစ်နေလား?</span><br><br>Theory တွေချည်းမဟုတ်ဘဲ ၄ ပတ်အတွင်း ကိုယ့်လုပ်ငန်းအတွက် Content Calendar + Ads Manager ကို လက်တွေ့တည်ဆောက်နိုင်မယ့် SME Marketing Bootcamp။ ၁ ဦးချင်း Feedback ပေးမှာမို့ ၁၅ ဦးသာ လက်ခံပါမယ် — Syllabus ကြည့်ရန် <strong>'CLASS'</strong> လို့ မန့်ခဲ့ပါ။",
    afterNote: "အားသာချက် — ကျောင်းသားရမယ့် လက်တွေ့ Transformation နဲ့ Class Size ကန့်သတ်ချက်ကို ရှင်းရှင်းလင်းလင်း ပြသထားပါသည်။"
  }
};

function renderCopyLab(key) {
  const item = COPY_LAB_DATA[key];
  if (!item) return;
  document.getElementById("labBeforeText").innerHTML = item.before;
  document.getElementById("labBeforeNote").textContent = item.beforeNote;
  document.getElementById("labAfterText").innerHTML = item.after;
  document.getElementById("labAfterNote").textContent = item.afterNote;
}

function selectPackage(pkgValue) {
  const sel = document.getElementById("packageSelect");
  if (sel && pkgValue) {
    sel.value = pkgValue;
  }
}

function buildBriefText() {
  const name = document.getElementById("clientName").value.trim() || "[Not provided]";
  const brand = document.getElementById("brandName").value.trim() || "[Not provided]";
  const link = document.getElementById("pageLink").value.trim() || "[Not provided]";
  const industry = document.getElementById("industry").value;
  const pkg = document.getElementById("packageSelect").value;
  const challenge = document.getElementById("challenge").value.trim() || "General inquiry";

  return [
    "မင်္ဂလာပါ Kalaung & Click — Website ကနေ ဆက်သွယ်လိုက်တာပါ။",
    "----------------------------",
    "• Name: " + name,
    "• Brand / Business: " + brand,
    "• Facebook Page: " + link,
    "• Industry: " + industry,
    "• Interested Service: " + pkg,
    "• Main Challenge: " + challenge
  ].join("\n");
}

function showToast(msg) {
  const toast = document.getElementById("formToast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 5000);
}

function sendViaMessenger() {
  const text = buildBriefText();
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).catch(() => {});
  }
  const messengerUrl = "https://m.me/" + BRAND_CONFIG.facebookUsername + "?text=" + encodeURIComponent(text);
  window.open(messengerUrl, "_blank", "noopener");
  showToast("Messenger ဖွင့်ပေးလိုက်ပါပြီ — စာသားကိုလည်း Clipboard ထဲ Copy ကူးပေးထားပါတယ် (Paste လုပ်ပြီး ပို့နိုင်ပါတယ်)။");
}

function sendViaEmail() {
  const brand = document.getElementById("brandName").value.trim() || "New Client";
  const pkg = document.getElementById("packageSelect").value;
  const subject = "[Kalaung & Click Inquiry] " + brand + " — " + pkg;
  const body = buildBriefText();
  window.location.href = "mailto:" + BRAND_CONFIG.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  showToast("Email App ဖွင့်ပေးလိုက်ပါပြီ။");
}

function copyBrief() {
  const text = buildBriefText();
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => {
      showToast("Brief စာသားကို Copy ကူးပြီးပါပြီ — Messenger / Viber မှာ Paste ချပြီး တိုက်ရိုက်ပို့နိုင်ပါတယ်။");
    }).catch(() => {
      showToast("Copy မရပါက စာသားကို ကိုယ်တိုင်ကူးယူပေးပါ။");
    });
  } else {
    showToast("Copy မရပါက စာသားကို ကိုယ်တိုင်ကူးယူပေးပါ။");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Apply Contact Config
  const topEmailLink = document.getElementById("topEmailLink");
  const contactEmailDisplay = document.getElementById("contactEmailDisplay");
  if (topEmailLink) {
    topEmailLink.textContent = BRAND_CONFIG.email;
    topEmailLink.href = "mailto:" + BRAND_CONFIG.email;
  }
  if (contactEmailDisplay) {
    contactEmailDisplay.textContent = BRAND_CONFIG.email;
    contactEmailDisplay.href = "mailto:" + BRAND_CONFIG.email;
  }

  const topFbLink = document.getElementById("topFbLink");
  const founderFbBtn = document.getElementById("founderFbBtn");
  const contactFbDisplay = document.getElementById("contactFbDisplay");
  const contactPhoneDisplay = document.getElementById("contactPhoneDisplay");

  if (topFbLink) {
    topFbLink.textContent = "fb.com/" + BRAND_CONFIG.facebookUsername;
    topFbLink.href = BRAND_CONFIG.facebookUrl;
  }
  if (founderFbBtn) {
    founderFbBtn.href = BRAND_CONFIG.facebookUrl;
  }
  if (contactFbDisplay) {
    contactFbDisplay.textContent = "fb.com/" + BRAND_CONFIG.facebookUsername;
    contactFbDisplay.href = BRAND_CONFIG.facebookUrl;
  }
  if (contactPhoneDisplay) {
    contactPhoneDisplay.textContent = BRAND_CONFIG.phoneDisplay;
    contactPhoneDisplay.href = "tel:" + BRAND_CONFIG.phoneIntl;
  }

  // Mobile Navigation Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // Copy Lab Tabs
  document.querySelectorAll(".lab-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".lab-tab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderCopyLab(btn.dataset.lab);
    });
  });
  renderCopyLab("sme");

  // Q1 Launch Rate vs Standard Agency Rate Toggle
  const btnQ1 = document.getElementById("btnQ1Rate");
  const btnStd = document.getElementById("btnStdRate");
  const priceEls = document.querySelectorAll(".dynamic-price");

  if (btnQ1 && btnStd) {
    btnQ1.addEventListener("click", () => {
      btnQ1.classList.add("active");
      btnStd.classList.remove("active");
      priceEls.forEach(el => {
        el.textContent = el.dataset.q1;
      });
    });

    btnStd.addEventListener("click", () => {
      btnStd.classList.add("active");
      btnQ1.classList.remove("active");
      priceEls.forEach(el => {
        el.textContent = el.dataset.std;
      });
    });
  }

  // Package Select Buttons
  document.querySelectorAll("[data-select-package]").forEach(btn => {
    btn.addEventListener("click", () => {
      selectPackage(btn.getAttribute("data-select-package"));
    });
  });

  // Brief Builder Action Buttons
  const btnSendMessenger = document.getElementById("btnSendMessenger");
  const btnSendEmail = document.getElementById("btnSendEmail");
  const btnCopyBrief = document.getElementById("btnCopyBrief");

  if (btnSendMessenger) btnSendMessenger.addEventListener("click", sendViaMessenger);
  if (btnSendEmail) btnSendEmail.addEventListener("click", sendViaEmail);
  if (btnCopyBrief) btnCopyBrief.addEventListener("click", copyBrief);
});
