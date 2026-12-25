    // =====================================================================
    // PART F: DIRECT CUSTOMER LOGIN + BLOCK LIST + OWNER PIN + SILENT DEVICE ID
    // =====================================================================
    function normalizePhone10(raw) {
      let digits = String(raw || "").replace(/\D/g, "");
      if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
      return digits;
    }

    function getOrCreateDeviceId() {
      let id = "";
      try { id = localStorage.getItem(KEYS.DEVICE_ID) || ""; } catch (e) {}
      if (!id) {
        id = "DEV-" + Math.random().toString(36).slice(2, 6).toUpperCase() + Date.now().toString(36).slice(-2).toUpperCase();
        try { localStorage.setItem(KEYS.DEVICE_ID, id); } catch (e) {}
      }
      return id;
    }

    function getLinkedPhonesForDevice(deviceId, excludePhone = "") {
      if (!deviceId) return [];
      const phones = new Set();
      getCustomersList().forEach(c => {
        if (c && c.deviceId === deviceId && c.phone && c.phone !== excludePhone) {
          phones.add(c.phone);
        }
      });
      return Array.from(phones);
    }

    function getCustomerDeviceAlertMeta(phone, deviceId = "") {
      const custs = getCustomersList();
      const rec = custs.find(c => c.phone === phone);
      const devId = deviceId || (rec && rec.deviceId) || "";
      const linkedPhones = getLinkedPhonesForDevice(devId, phone);
      const blocked = getBlockedList();
      const hasBlockedLinked = linkedPhones.some(p => blocked.includes(p));
      return { devId, linkedPhones, hasBlockedLinked };
    }

    window.handleDirectMobileLogin = function (ev) {
      if (ev && typeof ev.preventDefault === "function") ev.preventDefault();

      const mobEl = document.getElementById("loginMobileInput");
      const nameEl = document.getElementById("loginCustomerNameInput");
      const errBox = document.getElementById("loginMobileError");
      const errTxt = document.getElementById("loginMobileErrorText");

      const mobile = normalizePhone10(mobEl ? mobEl.value : "");
      const custName = nameEl ? nameEl.value.trim() : "";

      if (errBox) errBox.classList.add("hidden");

      if (!/^\d{10}$/.test(mobile)) {
        if (errTxt) errTxt.textContent = "Please enter a valid 10-digit mobile number.";
        if (errBox) errBox.classList.remove("hidden");
        if (mobEl) mobEl.focus();
        return false;
      }

      if (mobile !== OWNER_MOBILE_NUMBER && custName.length < 2) {
        if (errTxt) errTxt.textContent = "Please enter your Name or Shop Name (required for quotation & billing).";
        if (errBox) errBox.classList.remove("hidden");
        if (nameEl) nameEl.focus();
        return false;
      }

      if (mobile === OWNER_MOBILE_NUMBER) {
        document.getElementById("loginStepMobile").classList.add("hidden");
        document.getElementById("loginStepOwnerPin").classList.remove("hidden");
        document.getElementById("loginPinError").classList.add("hidden");
        const pinInput = document.getElementById("ownerPasswordInput");
        if (pinInput) {
          pinInput.value = "";
          setTimeout(() => pinInput.focus(), 60);
        }
        return false;
      }
const blocked = getBlockedList();
      if (blocked.includes(mobile)) {
        if (errTxt) errTxt.textContent = "Access denied";
        if (errBox) errBox.classList.remove("hidden");
        return false;
      }

      const deviceId = getOrCreateDeviceId();
      const customers = getCustomersList();
      const verified = getVerifiedList();
      const nowStr = new Date().toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
      const idx = customers.findIndex(c => c.phone === mobile);
      const isAlreadyVerified = verified.includes(mobile);
      let custRecord;
      if (idx >= 0) {
        if (custName) customers[idx].name = custName;
        customers[idx].lastLogin = nowStr;
        customers[idx].loginCount = (customers[idx].loginCount || 1) + 1;
        customers[idx].verified = isAlreadyVerified;
        customers[idx].deviceId = customers[idx].deviceId || deviceId;
        custRecord = customers[idx];
      } else {
        custRecord = {
          phone: mobile,
          name: custName || "Customer",
          firstLogin: nowStr,
          lastLogin: nowStr,
          loginCount: 1,
          verified: isAlreadyVerified,
          deviceId: deviceId
        };
        customers.unshift(custRecord);
      }
      writeJson(KEYS.CUSTOMERS, customers);
      GhwsFirebaseSync.pushCustomerRecord(custRecord, false, isAlreadyVerified);
      updateSettingsCustomerBadge();

      enterAppSession({
        role: "customer",
        phone: mobile,
        name: custName || (idx >= 0 ? customers[idx].name : "Customer"),
        deviceId: custRecord.deviceId
      });
      return false;
    };

    window.backToMobileInput = function () {
      document.getElementById("loginStepOwnerPin").classList.add("hidden");
      document.getElementById("loginStepMobile").classList.remove("hidden");
      document.getElementById("loginPinError").classList.add("hidden");
    };

    window.verifyOwnerPassword = function (ev) {
      if (ev && typeof ev.preventDefault === "function") ev.preventDefault();

      const cfg = getAppConfig();
      const pinInput = document.getElementById("ownerPasswordInput");
      const entered = String(pinInput ? pinInput.value : "").trim();
      const pinErr = document.getElementById("loginPinError");

      if (entered !== String(cfg.ownerPin || DEFAULT_OWNER_PIN)) {
        pinErr.textContent = "Incorrect PIN! Please try again.";
        pinErr.classList.remove("hidden");
        if (pinInput) {
          pinInput.value = "";
          pinInput.focus();
        }
        return false;
      }
