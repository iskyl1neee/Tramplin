(function () {
    function injectUiHelpers() {
        if (document.getElementById("appToastRoot")) {
            return;
        }

        const style = document.createElement("style");
        style.textContent = `
            .app-toast-root {
                position: fixed;
                top: 88px;
                left: 24px;
                z-index: 5000;
                display: grid;
                gap: 12px;
                width: min(360px, calc(100vw - 32px));
            }

            .app-toast {
                padding: 16px 18px;
                border-radius: 16px;
                border: 1px solid rgba(255, 255, 255, 0.08);
                background: rgba(17, 24, 39, 0.96);
                box-shadow: 0 16px 40px rgba(0, 0, 0, 0.35);
                backdrop-filter: blur(16px);
                color: #F8FAFC;
                line-height: 1.5;
                animation: appToastIn 0.25s ease-out;
            }

            .app-toast.success {
                border-color: rgba(16, 185, 129, 0.35);
            }

            .app-toast.error {
                border-color: rgba(239, 68, 68, 0.35);
            }

            .app-toast.info {
                border-color: rgba(99, 102, 241, 0.35);
            }

            .app-toast-title {
                display: block;
                margin-bottom: 6px;
                font-size: 14px;
                font-weight: 700;
            }

            .app-password-hint {
                margin-top: 12px;
                padding: 14px 16px;
                border-radius: 14px;
                background: rgba(99, 102, 241, 0.08);
                border: 1px solid rgba(99, 102, 241, 0.18);
                color: #CBD5E1;
                font-size: 13px;
                line-height: 1.6;
            }

            .app-password-hint strong {
                display: block;
                margin-bottom: 6px;
                color: #F8FAFC;
            }

            .app-password-hint ul {
                margin: 0;
                padding-left: 18px;
            }

            .app-password-hint.good {
                border-color: rgba(16, 185, 129, 0.3);
                background: rgba(16, 185, 129, 0.1);
            }

            .app-password-hint.floating {
                position: fixed;
                z-index: 4500;
                width: min(320px, calc(100vw - 32px));
                margin-top: 0;
                box-shadow: 0 14px 36px rgba(0, 0, 0, 0.35);
                display: none;
            }

            .app-input-error {
                border-color: rgba(239, 68, 68, 0.9) !important;
                box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.18) !important;
                color: #FCA5A5 !important;
            }

            .app-field-error {
                margin-top: 8px;
                color: #FCA5A5;
                font-size: 13px;
                line-height: 1.45;
            }

            .app-password-panel {
                margin-top: 12px;
                margin-bottom: 4px;
                padding: 14px 16px;
                border-radius: 14px;
                background: rgba(127, 29, 29, 0.35);
                border: 1px solid rgba(248, 113, 113, 0.65);
                color: #FECACA;
                font-size: 13px;
                line-height: 1.55;
            }

            .app-password-panel strong {
                display: block;
                margin-bottom: 8px;
                color: #FEE2E2;
            }

            .app-password-panel ul {
                margin: 0;
                padding-left: 18px;
            }

            .opportunity-card.favorite-active {
                border-color: rgba(236, 72, 153, 0.9) !important;
                box-shadow: 0 0 0 2px rgba(236, 72, 153, 0.2);
            }

            .card-action.favorite-active {
                background: linear-gradient(135deg, #7c3aed 0%, #ec4899 100%);
                color: #ffffff !important;
                border-color: rgba(236, 72, 153, 0.8);
            }

            @keyframes appToastIn {
                from {
                    opacity: 0;
                    transform: translateY(8px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;

        document.head.appendChild(style);

        const toastRoot = document.createElement("div");
        toastRoot.id = "appToastRoot";
        toastRoot.className = "app-toast-root";
        document.body.appendChild(toastRoot);
    }

    if (typeof window.openModal !== "function") {
        window.openModal = function openModal(modalId) {
            const modal = document.getElementById(modalId);
            if (!modal) return;
            modal.classList.add("active");
            document.body.classList.add("modal-open");
        };
    }

    if (typeof window.closeModal !== "function") {
        window.closeModal = function closeModal(modalId) {
            const modal = document.getElementById(modalId);
            if (!modal) return;
            modal.classList.remove("active");
            document.body.classList.remove("modal-open");
        };
    }

    function normalizeToastMessage(message) {
        const text = String(message || "");
        if (text.includes("Could not validate user")) {
            return "Сессия истекла или стала недействительной. Войдите в аккаунт снова.";
        }
        return text;
    }

    function showToast(message, type = "info", title = "") {
        injectUiHelpers();

        const toastRoot = document.getElementById("appToastRoot");
        const toast = document.createElement("div");
        toast.className = `app-toast ${type}`;

        const resolvedTitle =
            title ||
            (type === "success"
                ? "Успешно"
                : type === "error"
                    ? "Ошибка"
                    : "Информация");

        toast.innerHTML = `
            <span class="app-toast-title">${resolvedTitle}</span>
            <div>${normalizeToastMessage(message)}</div>
        `;

        toastRoot.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, 4500);
    }

    function translateFieldName(field) {
        const fieldMap = {
            email: "электронная почта",
            password: "пароль",
            password_confirmation: "подтверждение пароля",
            display_name: "отображаемое имя",
            university: "вуз",
            faculty: "факультет",
            course: "курс или год выпуска",
            skills: "навыки",
            company_name: "название компании",
            company_email: "корпоративная почта",
            website: "сайт компании",
            inn: "ИНН",
        };

        return fieldMap[field] || field;
    }

    function translateServerMessage(message, field) {
        const directMap = new Map([
            ["String should have at least 8 characters", "должен содержать не менее 8 символов."],
            ["String should have at most 128 characters", "не должен быть длиннее 128 символов."],
            ["String should have at least 2 characters", "должен содержать не менее 2 символов."],
            ["String should have at least 1 character", "не может быть пустым."],
            ["String should match pattern '^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$'", "указан в неверном формате."],
            ["Value error, Passwords do not match.", "пароли не совпадают."],
            ["Enter a valid email address.", "Введите корректный адрес электронной почты."],
            ["User with this email was not found.", "Пользователь с таким email не найден."],
            ["Incorrect password.", "Неверный пароль."],
            ["A user with this email already exists.", "Пользователь с таким email уже существует."],
        ]);

        if (directMap.has(message)) {
            const text = directMap.get(message);
            return field ? `${translateFieldName(field)} ${text}` : text;
        }

        if (message.startsWith("Value error, ")) {
            return message.replace("Value error, ", "");
        }

        return field ? `${translateFieldName(field)}: ${message}` : message;
    }

    function normalizeErrorMessage(data) {
        if (!data) {
            return "Не удалось обработать ответ сервера. Попробуйте еще раз.";
        }

        if (typeof data.detail === "string") {
            return translateServerMessage(data.detail);
        }

        if (Array.isArray(data.detail) && data.detail.length > 0) {
            return data.detail
                .map((item) => {
                    const field = Array.isArray(item.loc) ? item.loc[item.loc.length - 1] : "";
                    return translateServerMessage(item.msg, field);
                })
                .join(" ");
        }

        if (typeof data.message === "string") {
            return data.message;
        }

        return "Не удалось обработать ответ сервера. Попробуйте еще раз.";
    }

    function validateStrongPassword(password) {
        const checks = [
            {
                ok: password.length >= 8,
                message: "Пароль должен содержать не менее 8 символов.",
            },
            {
                ok: /[A-ZА-ЯЁ]/.test(password),
                message: "Пароль должен содержать хотя бы одну заглавную букву.",
            },
            {
                ok: /[a-zа-яё]/.test(password),
                message: "Пароль должен содержать хотя бы одну строчную букву.",
            },
            {
                ok: /\d/.test(password),
                message: "Пароль должен содержать хотя бы одну цифру.",
            },
        ];

        return {
            valid: checks.every((item) => item.ok),
            errors: checks.filter((item) => !item.ok).map((item) => item.message),
        };
    }

    function clearFieldErrors() {
        document.querySelectorAll(".app-field-error").forEach((node) => node.remove());
        document.querySelectorAll(".app-input-error").forEach((node) => node.classList.remove("app-input-error"));
        document.getElementById("passwordHint")?.remove();
    }

    function markFieldError(inputId, message) {
        const input = document.getElementById(inputId);
        if (!input) {
            return;
        }

        input.classList.add("app-input-error");
        const existing = input.parentElement.querySelector(".app-field-error");
        if (existing) {
            existing.textContent = message;
            return;
        }

        const error = document.createElement("div");
        error.className = "app-field-error";
        error.textContent = message;
        input.parentElement.appendChild(error);
    }

    function showPasswordHint(errors) {
        const passwordInput = document.getElementById("password");
        if (!passwordInput) {
            return;
        }

        let panel = document.getElementById("passwordHint");
        if (!panel) {
            panel = document.createElement("div");
            panel.id = "passwordHint";
            panel.className = "app-password-panel";

            const formRow = passwordInput.closest(".form-row");
            if (formRow) {
                formRow.insertAdjacentElement("afterend", panel);
            } else {
                passwordInput.parentElement.appendChild(panel);
            }
        }

        panel.innerHTML = `
            <strong>Пароль должен соответствовать требованиям</strong>
            <ul>${errors.map((item) => `<li>${item}</li>`).join("")}</ul>
        `;
    }

    function bindInlineValidationCleanup() {
        const fieldIds = [
            "displayName",
            "email",
            "password",
            "confirmPassword",
            "university",
            "faculty",
            "graduation",
            "skills",
            "companyName",
            "companySite",
            "inn",
            "corpEmail",
            "agreeTerms",
        ];

        fieldIds.forEach((id) => {
            const el = document.getElementById(id);
            if (!el) {
                return;
            }

            const eventName = el.type === "checkbox" ? "change" : "input";
            el.addEventListener(eventName, () => {
                el.classList.remove("app-input-error");
                const error = el.parentElement?.querySelector(".app-field-error");
                if (error) {
                    error.remove();
                }
                if (id === "password") {
                    document.getElementById("passwordHint")?.remove();
                }
            });
        });
    }

    function getStoredToken() {
        return localStorage.getItem("tramplin_token") || sessionStorage.getItem("tramplin_token");
    }

    function emitSessionChanged(user) {
        window.dispatchEvent(
            new CustomEvent("tramplin:session-changed", {
                detail: { user: user || null },
            })
        );
    }

    function saveAuthSession(data, rememberMe) {
        if (rememberMe) {
            localStorage.setItem("tramplin_token", data.access_token);
            localStorage.setItem("tramplin_user", JSON.stringify(data.user));
            sessionStorage.removeItem("tramplin_token");
            sessionStorage.removeItem("tramplin_user");
            emitSessionChanged(data.user);
            return;
        }

        sessionStorage.setItem("tramplin_token", data.access_token);
        sessionStorage.setItem("tramplin_user", JSON.stringify(data.user));
        localStorage.removeItem("tramplin_token");
        localStorage.removeItem("tramplin_user");
        emitSessionChanged(data.user);
    }

    function clearStoredSession() {
        localStorage.removeItem("tramplin_token");
        localStorage.removeItem("tramplin_user");
        sessionStorage.removeItem("tramplin_token");
        sessionStorage.removeItem("tramplin_user");
        emitSessionChanged(null);
    }

    function getSelectedRole() {
        if (document.getElementById("roleSeeker")?.classList.contains("selected")) {
            return "seeker";
        }

        if (document.getElementById("roleEmployer")?.classList.contains("selected")) {
            return "employer";
        }

        return null;
    }

    function getVerificationMethod() {
        if (document.getElementById("methodEmail")?.checked) {
            return "email";
        }

        if (document.getElementById("methodInn")?.checked) {
            return "inn";
        }

        if (document.getElementById("methodLinkedin")?.checked) {
            return "linkedin";
        }

        return null;
    }

    function getVerificationValue(method) {
        if (method === "email") {
            return (
                document.getElementById("verifyEmail")?.value.trim()
                || document.getElementById("corpEmail")?.value.trim()
                || ""
            );
        }

        if (method === "inn") {
            const customInn = document.querySelector("#innUpload input[type='text']")?.value.trim();
            return customInn || document.getElementById("inn")?.value.trim() || "";
        }

        if (method === "linkedin") {
            return document.getElementById("socialUrl")?.value.trim() || "";
        }

        return "";
    }

    function validateEmployerVerificationSelection() {
        const method = getVerificationMethod();
        if (!method) {
            markFieldError("methodEmail", "Выберите способ верификации компании.");
            return null;
        }

        const value = getVerificationValue(method);
        if (method === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            markFieldError("verifyEmail", "Укажите корректную почту для верификации.");
            return null;
        }

        if (method === "inn" && !/^\d{10}$|^\d{12}$/.test(value)) {
            markFieldError("inn", "ИНН для верификации должен содержать 10 или 12 цифр.");
            return null;
        }

        if (method === "linkedin" && (!value || (!value.startsWith("http://") && !value.startsWith("https://")))) {
            markFieldError("socialUrl", "Укажите ссылку на LinkedIn или HH.ru, начиная с http:// или https://.");
            return null;
        }

        return { method, value };
    }

    window.selectVerificationMethod = function selectVerificationMethod(method) {
        const nextMethod = method === "email" || method === "inn" || method === "linkedin" ? method : null;
        if (!nextMethod) {
            return;
        }

        document.querySelectorAll(".verification-method").forEach((item) => item.classList.remove("selected"));

        const targetId = nextMethod === "email" ? "methodEmail" : nextMethod === "inn" ? "methodInn" : "methodLinkedin";
        const radio = document.getElementById(targetId);
        if (radio) {
            radio.checked = true;
            radio.closest(".verification-method")?.classList.add("selected");
        }

        document.querySelectorAll(".method-input").forEach((input) => {
            input.style.display = "none";
        });

        const innUpload = document.getElementById("innUpload");
        if (innUpload) {
            innUpload.style.display = nextMethod === "inn" ? "block" : "none";
        }

        const verifyEmail = document.getElementById("verifyEmail");
        if (verifyEmail) {
            verifyEmail.style.display = nextMethod === "email" ? "block" : "none";
        }

        const socialUrl = document.getElementById("socialUrl");
        if (socialUrl) {
            socialUrl.style.display = nextMethod === "linkedin" ? "block" : "none";
        }
    };

    async function sendJson(url, payload) {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
            const error = new Error(normalizeErrorMessage(data));
            error.status = response.status;
            throw error;
        }

        return data;
    }

    async function sendAuthorizedGet(url) {
        const token = getStoredToken();
        const response = await fetch(url, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
            const error = new Error(normalizeErrorMessage(data));
            error.status = response.status;
            throw error;
        }

        return data;
    }

    async function sendAuthorizedJson(url, method = "POST", payload = null) {
        const token = getStoredToken();
        const response = await fetch(url, {
            method,
            headers: {
                Authorization: `Bearer ${token}`,
                ...(payload ? { "Content-Type": "application/json" } : {}),
            },
            ...(payload ? { body: JSON.stringify(payload) } : {}),
        });

        if (response.status === 204) {
            return null;
        }

        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
            throw new Error(normalizeErrorMessage(data));
        }

        return data;
    }

    const socialState = {
        favoritesByKey: new Map(),
    };
    const forbiddenDemoCompanies = new Set(["Яндекс", "VK", "Ozon", "Wildberries", "SberTech", "Авито", "Тинькофф", "Avito"]);

    function updateAvatarForUser(user) {
        const avatar = document.getElementById("userAvatar");
        const loginBtn = document.getElementById("loginBtn");
        const registerBtn = document.getElementById("registerBtn");
        const initials = (user.display_name || user.email || "U")
            .split(" ")
            .map((part) => part[0])
            .join("")
            .toUpperCase()
            .slice(0, 2);

        avatar.classList.remove("guest");
        avatar.innerHTML = initials;
        avatar.style.background = "var(--accent-gradient)";
        avatar.style.fontSize = "18px";
        avatar.style.fontWeight = "600";
        avatar.style.color = "white";

        if (loginBtn) {
            loginBtn.style.display = "none";
        }
        if (registerBtn) {
            registerBtn.style.display = "none";
        }
        window.isLoggedIn = true;
        try {
            isLoggedIn = true;
        } catch (error) {
        }
    }

    function resetAvatarForGuest() {
        if (typeof window.updateAvatarForGuest === "function") {
            window.updateAvatarForGuest();
        }

        const loginBtn = document.getElementById("loginBtn");
        const registerBtn = document.getElementById("registerBtn");
        if (loginBtn) {
            loginBtn.style.display = "";
        }
        if (registerBtn) {
            registerBtn.style.display = "";
        }
        window.isLoggedIn = false;
        try {
            isLoggedIn = false;
        } catch (error) {
        }
    }

    function getStoredUser() {
        const userRaw = localStorage.getItem("tramplin_user") || sessionStorage.getItem("tramplin_user");
        if (!userRaw) {
            return null;
        }
        try {
            return JSON.parse(userRaw);
        } catch {
            return null;
        }
    }

    function isAuthenticatedUser() {
        return Boolean(getStoredToken() && getStoredUser());
    }

    function isSeekerUser() {
        return getStoredUser()?.role === "seeker";
    }

    function isEmployerUser() {
        return getStoredUser()?.role === "employer";
    }

    function guardEmployerOnlyAction(event) {
        if (isEmployerUser()) {
            return false;
        }

        event.preventDefault();
        event.stopPropagation();

        if (!isAuthenticatedUser()) {
            showToast("Сначала войдите в аккаунт, чтобы использовать этот раздел.", "info");
            if (typeof window.openModal === "function") {
                window.openModal("loginModal");
            }
            return true;
        }

        showToast("Этот раздел доступен только работодателям.", "info");
        return true;
    }

    function installEmployerAccessGuards() {
        const guardedSelectors = [
            "#footerPostJob",
            "#footerSearch",
            "a[href='vacansia.html']",
            "a[href='kandidat.html']",
            "#navCandidates",
        ];

        guardedSelectors.forEach((selector) => {
            document.querySelectorAll(selector).forEach((node) => {
                if (node.dataset.roleGuard === "1") {
                    return;
                }
                node.dataset.roleGuard = "1";
                node.addEventListener("click", (event) => {
                    guardEmployerOnlyAction(event);
                });
            });
        });
    }

    function getBrowserFavoritesStorageKey() {
        const user = getStoredUser();
        if (!user) {
            return "tramplin_browser_favorites:guest";
        }
        const identity = user.id ?? user.email ?? user.display_name ?? "guest";
        return `tramplin_browser_favorites:${identity}`;
    }

    function getBrowserFavorites() {
        try {
            const raw = localStorage.getItem(getBrowserFavoritesStorageKey()) || "[]";
            const parsed = JSON.parse(raw);
            if (!Array.isArray(parsed)) {
                return [];
            }
            return parsed
                .map((item) => {
                    if (typeof item === "string") {
                        return { opportunity_key: item };
                    }
                    if (item && typeof item === "object" && item.opportunity_key) {
                        return item;
                    }
                    return null;
                })
                .filter(Boolean)
                .filter((item) => !forbiddenDemoCompanies.has((item.company_name || "").trim()));
        } catch {
            return [];
        }
    }

    function saveBrowserFavorites(items) {
        localStorage.setItem(getBrowserFavoritesStorageKey(), JSON.stringify(items));
    }

    function opportunityKeyFromCard(card) {
        const id = card?.dataset?.id;
        return id ? `card:${id}` : "";
    }

    function collectCardPayload(card) {
        const title = card.querySelector(".card-title")?.textContent?.trim() || "Возможность";
        const company = card.querySelector(".company-info h4")?.textContent?.trim() || "";
        const location =
            card.querySelector(".company-info span")?.textContent?.trim() ||
            card.querySelector(".meta-item")?.textContent?.trim() ||
            "";
        const typeClass = [...card.classList].find((name) => name.startsWith("type-")) || "type-vacancy";
        const type = typeClass.replace("type-", "") || "vacancy";
        const tags = [...card.querySelectorAll(".tag")].map((tag) => tag.textContent.trim()).filter(Boolean);
        return {
            opportunity_key: opportunityKeyFromCard(card),
            title,
            company_name: company,
            location,
            type,
            tags,
        };
    }

    function applyFavoriteHighlight(card, active) {
        const favoriteButton = card.querySelector(".card-actions .card-action");
        card.classList.toggle("favorite-active", Boolean(active));
        if (favoriteButton) {
            favoriteButton.classList.toggle("favorite-active", Boolean(active));
            favoriteButton.title = active ? "Убрать из избранного" : "Добавить в избранное";
        }
    }

    function applyFavoriteHighlightsOnPage() {
        const cards = document.querySelectorAll(".opportunity-card[data-id]");
        cards.forEach((card) => {
            const key = opportunityKeyFromCard(card);
            applyFavoriteHighlight(card, socialState.favoritesByKey.has(key));
        });
    }

    async function refreshFavoritesFromServer() {
        if (!isAuthenticatedUser()) {
            return;
        }

        if (!isSeekerUser()) {
            socialState.favoritesByKey = new Map();
            applyFavoriteHighlightsOnPage();
            return;
        }

        const favorites = await sendAuthorizedGet("/social/favorites/my");
        socialState.favoritesByKey = new Map(
            (favorites.items || []).map((item) => [item.opportunity_key, item])
        );
        applyFavoriteHighlightsOnPage();
    }

    async function toggleFavorite(card) {
        if (!isAuthenticatedUser()) {
            showToast("Войдите в аккаунт, чтобы можно было добавлять карточки в список избранного.", "info");
            return;
        }

        const payload = collectCardPayload(card);
        if (!payload.opportunity_key) {
            return;
        }

        if (!isSeekerUser()) {
            showToast("Избранное доступно только для соискателей.", "info");
            return;
            const browserFavorites = getBrowserFavorites();
            const existingIndex = browserFavorites.findIndex(
                (item) => item.opportunity_key === payload.opportunity_key
            );
            const exists = existingIndex >= 0;
            const updated = [...browserFavorites];
            if (exists) {
                updated.splice(existingIndex, 1);
            } else {
                updated.push(payload);
            }
            saveBrowserFavorites(updated);

            if (exists) {
                socialState.favoritesByKey.delete(payload.opportunity_key);
                applyFavoriteHighlight(card, false);
                showToast("Удалено из избранного.", "info");
            } else {
                socialState.favoritesByKey.set(payload.opportunity_key, { opportunity_key: payload.opportunity_key });
                applyFavoriteHighlight(card, true);
                showToast("Добавлено в избранное.", "success");
            }
            return;
        }

        const existing = socialState.favoritesByKey.get(payload.opportunity_key);
        if (existing) {
            await sendAuthorizedJson(`/social/favorites/by-key/${encodeURIComponent(payload.opportunity_key)}`, "DELETE");
            socialState.favoritesByKey.delete(payload.opportunity_key);
            applyFavoriteHighlight(card, false);
            showToast("Удалено из избранного.", "info");
            return;
        }

        const created = await sendAuthorizedJson("/social/favorites", "POST", payload);
        socialState.favoritesByKey.set(payload.opportunity_key, created);
        applyFavoriteHighlight(card, true);
        showToast("Добавлено в избранное.", "success");
    }

    async function shareFavorite(card) {
        if (!isAuthenticatedUser()) {
            showToast("Сначала нужно войти, чтобы делиться сохраненными карточками.", "info");
            return;
        }
        if (!isSeekerUser()) {
            showToast("Делиться избранным пока можно только из аккаунта соискателя.", "info");
            return;
        }

        if (typeof window.shareOpportunityViaChat !== "function") {
            showToast("Чат пока недоступен.", "error");
            return;
        }

        const payload = collectCardPayload(card);
        if (!payload.opportunity_key) {
            return;
        }

        await window.shareOpportunityViaChat({
            id: payload.opportunity_key,
            type: payload.type,
            title: payload.title,
            company: payload.company_name,
            location: payload.location,
        });
    }

    async function initFavoritesUi() {
        const cardsContainer = document.getElementById("cardsContainer");
        if (!cardsContainer) {
            return;
        }

        window.addEventListener("tramplin:cards-rendered", () => {
            applyFavoriteHighlightsOnPage();
        });

        cardsContainer.addEventListener("click", async (event) => {
            const actionButton = event.target.closest(".card-actions .card-action");
            if (!actionButton) {
                return;
            }

            const card = actionButton.closest(".opportunity-card");
            if (!card) {
                return;
            }

            event.preventDefault();
            event.stopPropagation();

            if (actionButton.classList.contains("apply-action")) {
                return;
            }

            const hasHeartIcon = Boolean(actionButton.querySelector('[data-lucide="heart"]'));
            const hasShareIcon = Boolean(actionButton.querySelector('[data-lucide="share-2"]'));

            try {
                if (hasHeartIcon) {
                    await toggleFavorite(card);
                } else if (hasShareIcon && !actionButton.classList.contains("share-action")) {
                    await shareFavorite(card);
                }
            } catch (error) {
                showToast(error instanceof Error ? error.message : "Не удалось выполнить действие.", "error");
            }
        });

        try {
            await refreshFavoritesFromServer();
        } catch {
        }
    }

    async function loadProfileSummary() {
        const user = await sendAuthorizedGet("/me");

        if (user.role === "seeker") {
            const dashboard = await sendAuthorizedGet("/seeker/dashboard");
            showToast(
                `Профиль: ${dashboard.user.display_name}. Вуз: ${dashboard.university}. Факультет: ${dashboard.faculty}. Курс: ${dashboard.course}.`,
                "info",
                "Профиль"
            );
            return;
        }

        if (user.role === "employer") {
            const dashboard = await sendAuthorizedGet("/employer/dashboard");
            showToast(
                `Компания: ${dashboard.company_name}. Статус верификации: ${dashboard.verification_status}.`,
                "info",
                "Профиль"
            );
            return;
        }

        showToast(`Вы вошли как ${user.display_name}.`, "info", "Профиль");
    }

    async function restoreSession() {
        const token = getStoredToken();
        if (!token) {
            resetAvatarForGuest();
            return;
        }

        try {
            const user = await sendAuthorizedGet("/me");
            if (localStorage.getItem("tramplin_token")) {
                localStorage.setItem("tramplin_user", JSON.stringify(user));
            } else {
                sessionStorage.setItem("tramplin_user", JSON.stringify(user));
            }
            updateAvatarForUser(user);
        } catch (error) {
            const authFailed = error?.status === 401 || String(error?.message || "").includes("Could not validate user");
            if (authFailed) {
                clearStoredSession();
            }
            resetAvatarForGuest();
        }
    }

    window.validateStep2 = function validateStep2() {
        const displayName = document.getElementById("displayName").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirm = document.getElementById("confirmPassword").value;

        if (!displayName || !email || !password || !confirm) {
            showToast("Пожалуйста, заполните все обязательные поля.", "error");
            return false;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showToast("Введите корректный адрес электронной почты.", "error");
            return false;
        }

        const passwordValidation = validateStrongPassword(password);
        if (!passwordValidation.valid) {
            showToast(passwordValidation.errors[0], "error");
            return false;
        }

        if (password !== confirm) {
            showToast("Пароли не совпадают.", "error");
            return false;
        }

        if (getSelectedRole() === "seeker") {
            const university = document.getElementById("university").value.trim();
            const faculty = document.getElementById("faculty").value.trim();
            const graduation = document.getElementById("graduation").value.trim();
            const skills = document.getElementById("skills").value.trim();

            if (university.length < 2) {
                showToast("Название вуза должно содержать не менее 2 символов.", "error");
                return false;
            }

            if (faculty.length < 2) {
                showToast("Название факультета должно содержать не менее 2 символов.", "error");
                return false;
            }

            if (!graduation) {
                showToast("Укажите курс или год выпуска.", "error");
                return false;
            }

            if (!skills) {
                showToast("Укажите хотя бы один навык.", "error");
                return false;
            }
        }

        if (getSelectedRole() === "employer") {
            const companyName = document.getElementById("companyName").value.trim();
            const companySite = document.getElementById("companySite").value.trim();
            const inn = document.getElementById("inn").value.trim();
            const corpEmail = document.getElementById("corpEmail").value.trim();

            if (companyName.length < 2) {
                showToast("Название компании должно содержать не менее 2 символов.", "error");
                return false;
            }

            if (!companySite.startsWith("http://") && !companySite.startsWith("https://")) {
                showToast("Сайт компании должен начинаться с http:// или https://.", "error");
                return false;
            }

            if (!/^\d{10}$|^\d{12}$/.test(inn)) {
                showToast("ИНН должен содержать 10 или 12 цифр.", "error");
                return false;
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(corpEmail)) {
                showToast("Введите корректную корпоративную почту.", "error");
                return false;
            }
        }

        return true;
    };

    window.validateStep2 = function validateStep2() {
        clearFieldErrors();

        const displayName = document.getElementById("displayName")?.value.trim() || "";
        const email = document.getElementById("email")?.value.trim() || "";
        const password = document.getElementById("password")?.value || "";
        const confirm = document.getElementById("confirmPassword")?.value || "";
        const selectedRole = getSelectedRole();
        let isValid = true;

        if (!displayName) {
            markFieldError("displayName", "Укажите отображаемое имя.");
            isValid = false;
        }

        if (!email) {
            markFieldError("email", "Укажите адрес электронной почты.");
            isValid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            markFieldError("email", "Введите корректный адрес электронной почты.");
            isValid = false;
        }

        const passwordValidation = validateStrongPassword(password);
        if (!password) {
            markFieldError("password", "Укажите пароль.");
            isValid = false;
        } else if (!passwordValidation.valid) {
            markFieldError("password", "Пароль не соответствует требованиям.");
            showPasswordHint(passwordValidation.errors);
            isValid = false;
        }

        if (!confirm) {
            markFieldError("confirmPassword", "Подтвердите пароль.");
            isValid = false;
        } else if (password !== confirm) {
            markFieldError("confirmPassword", "Пароли не совпадают.");
            isValid = false;
        }

        if (selectedRole === "seeker") {
            const university = document.getElementById("university")?.value.trim() || "";
            const faculty = document.getElementById("faculty")?.value.trim() || "";
            const graduation = document.getElementById("graduation")?.value.trim() || "";
            const skills = document.getElementById("skills")?.value.trim() || "";

            if (university.length < 2) {
                markFieldError("university", "Название вуза должно содержать не менее 2 символов.");
                isValid = false;
            }
            if (faculty.length < 2) {
                markFieldError("faculty", "Название факультета должно содержать не менее 2 символов.");
                isValid = false;
            }
            if (!graduation) {
                markFieldError("graduation", "Укажите курс или год выпуска.");
                isValid = false;
            }
            if (!skills) {
                markFieldError("skills", "Укажите хотя бы один навык.");
                isValid = false;
            }
        }

        if (selectedRole === "employer") {
            const companyName = document.getElementById("companyName")?.value.trim() || "";
            const companySite = document.getElementById("companySite")?.value.trim() || "";
            const inn = document.getElementById("inn")?.value.trim() || "";
            const corpEmail = document.getElementById("corpEmail")?.value.trim() || "";

            if (companyName.length < 2) {
                markFieldError("companyName", "Название компании должно содержать не менее 2 символов.");
                isValid = false;
            }
            if (!companySite.startsWith("http://") && !companySite.startsWith("https://")) {
                markFieldError("companySite", "Сайт компании должен начинаться с http:// или https://.");
                isValid = false;
            }
            if (!/^\d{10}$|^\d{12}$/.test(inn)) {
                markFieldError("inn", "ИНН должен содержать 10 или 12 цифр.");
                isValid = false;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(corpEmail)) {
                markFieldError("corpEmail", "Введите корректную корпоративную почту.");
                isValid = false;
            }
        }

        if (selectedRole === "employer" && !validateEmployerVerificationSelection()) {
            isValid = false;
        }
        if (!document.getElementById("agreeTerms")?.checked) {
            markFieldError("agreeTerms", "Необходимо согласиться с условиями использования.");
            isValid = false;
        }

        if (!isValid) {
            const firstError = document.querySelector(".app-input-error");
            firstError?.scrollIntoView({ behavior: "smooth", block: "center" });
        }

        return isValid;
    };

    function validateEmployerVerificationSelection() {
        const method = getVerificationMethod();
        if (!method) {
            const fallbackEmail = document.getElementById("corpEmail")?.value.trim() || "";
            if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fallbackEmail)) {
                if (typeof window.selectVerificationMethod === "function") {
                    window.selectVerificationMethod("email");
                }
                return { method: "email", value: fallbackEmail };
            }
            markFieldError("corpEmail", "Укажите корпоративную почту для верификации компании.");
            return null;
        }

        const value = getVerificationValue(method);
        if (method === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            markFieldError("verifyEmail", "Укажите корректную почту для верификации.");
            return null;
        }

        if (method === "inn" && !/^\d{10}$|^\d{12}$/.test(value)) {
            markFieldError("inn", "ИНН для верификации должен содержать 10 или 12 цифр.");
            return null;
        }

        if (method === "linkedin" && (!value || (!value.startsWith("http://") && !value.startsWith("https://")))) {
            markFieldError("socialUrl", "Укажите ссылку на LinkedIn или HH.ru, начиная с http:// или https://.");
            return null;
        }

        return { method, value };
    }

    window.handleLogin = async function handleLogin() {
        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;
        const rememberMe = document.getElementById("rememberMe")?.checked ?? false;

        if (!email || !password) {
            showToast("Пожалуйста, укажите email и пароль.", "error");
            return;
        }

        try {
            const data = await sendJson("/login/email", { email, password });
            saveAuthSession(data, rememberMe);
            updateAvatarForUser(data.user);
            await refreshFavoritesFromServer().catch(() => {});
            showToast(`Вы вошли в аккаунт как ${data.user.display_name}.`, "success");
            window.closeModal("loginModal");
        } catch (error) {
            showToast(error instanceof Error ? error.message : "Не удалось войти.", "error");
        }
    };

    window.handleCuratorLogin = async function handleCuratorLogin() {
        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;
        const rememberMe = document.getElementById("rememberMe")?.checked ?? false;

        if (!email || !password) {
            showToast("Для входа куратора укажите email и пароль.", "error");
            return;
        }

        try {
            const data = await sendJson("/login/email", { email, password });
            if (data?.user?.role !== "curator") {
                showToast("Этот аккаунт не является куратором платформы.", "error");
                return;
            }

            saveAuthSession(data, rememberMe);
            updateAvatarForUser(data.user);
            await refreshFavoritesFromServer().catch(() => {});
            showToast(`Вход куратора выполнен: ${data.user.display_name}.`, "success");
            window.closeModal("loginModal");
        } catch (error) {
            showToast(error instanceof Error ? error.message : "Не удалось войти как куратор.", "error");
        }
    };

    window.completeRegistration = async function completeRegistration() {
        const selectedRole = getSelectedRole();

        if (!window.validateStep2()) {
            return;
        }

        try {
            let data;

            if (selectedRole === "seeker") {
                data = await sendJson("/register/seeker", {
                    display_name: document.getElementById("displayName").value.trim(),
                    email: document.getElementById("email").value.trim(),
                    password: document.getElementById("password").value,
                    password_confirmation: document.getElementById("confirmPassword").value,
                    university: document.getElementById("university").value.trim(),
                    faculty: document.getElementById("faculty").value.trim(),
                    course: document.getElementById("graduation").value.trim(),
                    skills: document.getElementById("skills").value.trim(),
                });
            } else {
                const verification = validateEmployerVerificationSelection();
                if (!verification) {
                    return;
                }

                data = await sendJson("/register/employer", {
                    display_name: document.getElementById("displayName").value.trim(),
                    email: document.getElementById("email").value.trim(),
                    password: document.getElementById("password").value,
                    password_confirmation: document.getElementById("confirmPassword").value,
                    company_name: document.getElementById("companyName").value.trim(),
                    website: document.getElementById("companySite").value.trim(),
                    inn: document.getElementById("inn").value.trim(),
                    company_email: document.getElementById("corpEmail").value.trim(),
                    verification_method: verification.method,
                    verification_value: verification.value,
                });
            }

            localStorage.setItem("tramplin_token", data.access_token);
            localStorage.setItem("tramplin_user", JSON.stringify(data.user));
            updateAvatarForUser(data.user);
            await refreshFavoritesFromServer().catch(() => {});

            if (selectedRole === "employer") {
                showToast("Регистрация работодателя завершена. Ожидайте проверку верификации.", "success");
            } else {
                showToast("Регистрация аккаунта завершена успешно.", "success");
            }

            window.closeModal("registerModal");
        } catch (error) {
            showToast(
                error instanceof Error ? error.message : "Не удалось завершить регистрацию.",
                "error"
            );
        }
    };

    window.handleLogout = function handleLogout() {
        clearStoredSession();
        resetAvatarForGuest();
        showToast("Вы вышли из аккаунта.", "info");
    };

    window.handleGoogleLogin = function handleGoogleLogin() {
        showToast("Вход через Google пока не подключен к backend.", "info");
    };

    window.handleGithubLogin = function handleGithubLogin() {
        showToast("Вход через GitHub пока не подключен к backend.", "info");
    };

    const chatWidgetState = {
        initialized: false,
        open: false,
        user: null,
        threads: [],
        activeThreadId: null,
        messages: [],
        candidates: [],
        notifications: [],
        pollTimer: null,
        pendingShare: null,
    };

    const SHARE_MESSAGE_PREFIX = "[[TRAMPLIN_SHARE]]";

    function getInterfaceLanguage() {
        if (document.documentElement.lang === "en") {
            return "en";
        }
        return document.getElementById("langEn")?.classList.contains("active") ? "en" : "ru";
    }

    function buildSharedOpportunityMessage(payload = {}) {
        return `${SHARE_MESSAGE_PREFIX}${JSON.stringify({
            title: payload.title || "Карточка",
            type: payload.type || "vacancy",
            company: payload.company || "",
            location: payload.location || "",
            url: payload.url || "",
        })}`;
    }

    function getPendingShareActionLabel() {
        const lang = getInterfaceLanguage();
        return chatWidgetState.pendingShare
            ? (lang === "ru" ? "Отправить карточку" : "Send card")
            : (lang === "ru" ? "Открыть чат" : "Open chat");
    }

    function getChatThreadBasePath() {
        return getStoredUser()?.role === "employer" ? "/chat/threads/employer" : "/chat/threads";
    }

    function getChatMessagesPath(threadId) {
        return `${getChatThreadBasePath()}/${threadId}/messages`;
    }

    function getChatDirectoryPath(query = "") {
        const base = "/chat/directory/seekers";
        const params = new URLSearchParams();
        if (query.trim()) {
            params.set("search", query.trim());
        }
        return `${base}${params.toString() ? `?${params}` : ""}`;
    }

    function injectChatWidgetUi() {
        if (document.getElementById("hireChatWidgetRoot")) {
            return;
        }

        const style = document.createElement("style");
        style.textContent = `
            .hire-chat-launcher { position: fixed; right: 22px; bottom: 22px; z-index: 4200; width: 58px; height: 58px; border: none; border-radius: 18px; background: linear-gradient(135deg, #7C3AED 0%, #EC4899 55%, #F97316 100%); color: #fff; box-shadow: 0 16px 34px rgba(76, 29, 149, 0.28); cursor: pointer; }
            .hire-chat-launcher::before { content: ""; position: absolute; inset: -8px; border-radius: 24px; background: radial-gradient(circle, rgba(244, 114, 182, 0.22), transparent 70%); z-index: -1; }
            .hire-chat-launcher i { margin: 0 auto; }
            .hire-chat-badge { position: absolute; top: -5px; right: -5px; min-width: 22px; height: 22px; padding: 0 6px; border-radius: 999px; background: #F97316; color: #fff; font-size: 11px; font-weight: 700; display: none; align-items: center; justify-content: center; }
            .hire-chat-overlay { position: fixed; inset: 0; z-index: 4190; display: none; background: rgba(15, 23, 42, 0.34); backdrop-filter: blur(6px); padding: 24px; align-items: center; justify-content: center; }
            .hire-chat-overlay.open { display: flex; }
            .hire-chat-modal { width: min(860px, calc(100vw - 48px)); height: min(620px, calc(100vh - 64px)); border-radius: 24px; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.1); background: radial-gradient(circle at top left, rgba(99, 102, 241, 0.14), transparent 30%), linear-gradient(160deg, rgba(15, 23, 42, 0.96), rgba(30, 41, 59, 0.94)); box-shadow: 0 24px 70px rgba(15, 23, 42, 0.36); display: grid; grid-template-columns: 260px 1fr; }
            .hire-chat-sidebar, .hire-chat-main { min-height: 0; }
            .hire-chat-sidebar { display: flex; flex-direction: column; gap: 14px; padding: 16px; background: rgba(15, 23, 42, 0.72); border-right: 1px solid rgba(255, 255, 255, 0.06); }
            .hire-chat-main { display: grid; grid-template-rows: auto auto 1fr auto; background: rgba(15, 23, 42, 0.34); }
            .hire-chat-head, .hire-chat-topbar, .hire-chat-composer { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
            .hire-chat-title, .hire-chat-subtitle, .hire-chat-empty, .hire-chat-thread-meta, .hire-chat-note { margin: 0; }
            .hire-chat-title { font-size: 18px; font-weight: 800; color: #F8FAFC; }
            .hire-chat-subtitle, .hire-chat-thread-meta, .hire-chat-note { color: #94A3B8; font-size: 13px; }
            .hire-chat-add-btn { padding: 10px 12px; background: rgba(99, 102, 241, 0.14); border: 1px solid rgba(129, 140, 248, 0.28); border-radius: 14px; color: #F8FAFC; font-weight: 700; cursor: pointer; text-align: left; }
            .hire-chat-add-btn.active { background: rgba(236, 72, 153, 0.14); border-color: rgba(244, 114, 182, 0.34); color: #FCE7F3; }
            .hire-chat-icon-btn { width: 38px; height: 38px; border: 1px solid rgba(255, 255, 255, 0.08); background: rgba(255, 255, 255, 0.05); color: #F8FAFC; border-radius: 14px; cursor: pointer; }
            .hire-chat-search { width: 100%; border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 14px; background: rgba(255, 255, 255, 0.04); color: #F8FAFC; padding: 12px 14px; }
            .hire-chat-list, .hire-chat-candidates, .hire-chat-messages { min-height: 0; overflow: auto; display: flex; flex-direction: column; gap: 10px; }
            .hire-chat-card, .hire-chat-candidate { padding: 12px; border-radius: 16px; background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.05); cursor: pointer; }
            .hire-chat-card.active, .hire-chat-card:hover, .hire-chat-candidate:hover { border-color: rgba(129, 140, 248, 0.4); background: rgba(99, 102, 241, 0.1); }
            .hire-chat-card-top, .hire-chat-candidate-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 8px; }
            .hire-chat-name { color: #F8FAFC; font-weight: 700; }
            .hire-chat-preview { margin: 0; color: #CBD5E1; font-size: 13px; line-height: 1.45; }
            .hire-chat-system { border-color: rgba(125, 211, 252, 0.12); background: rgba(14, 165, 233, 0.06); }
            .hire-chat-topbar, .hire-chat-composer { padding: 14px 16px; border-bottom: 1px solid rgba(255, 255, 255, 0.06); }
            .hire-chat-directory { display: none; padding: 18px 22px; border-bottom: 1px solid rgba(255, 255, 255, 0.08); background: rgba(15, 23, 42, 0.42); }
            .hire-chat-directory.open { display: grid; gap: 12px; }
            .hire-chat-messages { padding: 22px; }
            .hire-chat-msg-row { display: flex; }
            .hire-chat-msg-row.own { justify-content: flex-end; }
            .hire-chat-msg { max-width: min(72%, 500px); padding: 12px 14px; border-radius: 18px; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.06); }
            .hire-chat-msg-row.own .hire-chat-msg { background: linear-gradient(135deg, rgba(99, 102, 241, 0.92) 0%, rgba(236, 72, 153, 0.9) 100%); border-color: transparent; }
            .hire-chat-msg strong { color: #F8FAFC; display: block; margin-bottom: 8px; }
            .hire-chat-msg p { margin: 0; line-height: 1.55; color: #F8FAFC; white-space: pre-wrap; }
            .hire-chat-msg small { display: block; margin-top: 10px; color: rgba(248, 250, 252, 0.72); }
            .shared-opportunity-card { margin-top: 8px; padding: 14px; border-radius: 16px; background: rgba(15, 23, 42, 0.72); border: 1px solid rgba(148, 163, 184, 0.2); display: grid; gap: 8px; text-decoration: none; }
            .shared-opportunity-type { font-size: 11px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: #93C5FD; }
            .shared-opportunity-title { font-size: 15px; font-weight: 700; color: #F8FAFC; }
            .shared-opportunity-meta { font-size: 13px; color: #CBD5E1; }
            .shared-opportunity-link { display: inline-flex; width: fit-content; align-items: center; justify-content: center; margin-top: 4px; padding: 10px 12px; border-radius: 12px; font-weight: 700; background: linear-gradient(135deg, #7C3AED 0%, #EC4899 100%); color: #fff; }
            .shared-opportunity-card:hover { border-color: rgba(129, 140, 248, 0.44); background: rgba(30, 41, 59, 0.92); }
            .hire-chat-empty { padding: 22px; color: #94A3B8; }
            .hire-chat-composer { border-bottom: none; border-top: 1px solid rgba(255, 255, 255, 0.08); }
            .hire-chat-composer textarea { flex: 1; min-height: 48px; max-height: 120px; resize: vertical; border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 14px; background: rgba(255, 255, 255, 0.04); color: #F8FAFC; padding: 12px 14px; }
            .hire-chat-send-btn { border: none; border-radius: 14px; padding: 12px 14px; background: linear-gradient(135deg, #7C3AED 0%, #EC4899 100%); color: #fff; font-weight: 700; cursor: pointer; }
            .hire-chat-secondary { color: #CBD5E1; font-size: 13px; }
            .hire-chat-card-actions { display: flex; gap: 8px; margin-top: 12px; }
            .hire-chat-mini-btn { border: 1px solid rgba(255, 255, 255, 0.12); border-radius: 12px; background: rgba(255, 255, 255, 0.05); color: #F8FAFC; padding: 8px 10px; cursor: pointer; font-size: 12px; }
            .hire-chat-hidden { display: none !important; }
            .hire-chat-menu-wrap { position: relative; }
            .hire-chat-menu { position: absolute; top: calc(100% + 8px); right: 0; min-width: 160px; padding: 8px; border-radius: 14px; background: rgba(15, 23, 42, 0.96); border: 1px solid rgba(255, 255, 255, 0.08); box-shadow: 0 18px 36px rgba(15, 23, 42, 0.35); display: none; z-index: 3; }
            .hire-chat-menu.open { display: block; }
            .hire-chat-menu-item { width: 100%; border: none; background: transparent; color: #F8FAFC; border-radius: 10px; padding: 10px 12px; text-align: left; cursor: pointer; }
            .hire-chat-menu-item:hover { background: rgba(244, 63, 94, 0.12); color: #FFE4E6; }
            @media (max-width: 980px) { .hire-chat-modal { grid-template-columns: 1fr; width: min(92vw, 720px); height: min(80vh, 760px); } .hire-chat-sidebar { border-right: none; border-bottom: 1px solid rgba(255, 255, 255, 0.08); max-height: 34vh; } }
        `;
        document.head.appendChild(style);

        const root = document.createElement("div");
        root.id = "hireChatWidgetRoot";
        root.innerHTML = `
            <button class="hire-chat-launcher" id="hireChatLauncher" type="button"><span class="hire-chat-badge" id="hireChatBadge">0</span><i data-lucide="message-circle"></i></button>
            <div class="hire-chat-overlay" id="hireChatOverlay">
                <div class="hire-chat-modal" role="dialog" aria-modal="true" aria-label="HireChat">
                    <aside class="hire-chat-sidebar">
                        <div class="hire-chat-head"><button class="hire-chat-icon-btn" id="hireChatCloseBtn" type="button">×</button><div style="flex:1;"><p class="hire-chat-subtitle" id="hireChatUserMeta">Войдите, чтобы общаться</p></div></div>
                        <button class="hire-chat-add-btn" id="hireChatAddBtn" type="button">Добавить по email или никнейму</button>
                        <input class="hire-chat-search" id="hireChatThreadSearch" type="search" placeholder="Поиск по чатам">
                        <div class="hire-chat-list" id="hireChatThreadList"></div>
                    </aside>
                    <section class="hire-chat-main">
                        <div class="hire-chat-topbar"><div><h3 class="hire-chat-title" id="hireChatActiveTitle">Чат</h3><p class="hire-chat-subtitle" id="hireChatActiveMeta"></p></div><div style="display:flex; gap:8px;"><button class="hire-chat-icon-btn" id="hireChatRefreshBtn" type="button">↻</button><div class="hire-chat-menu-wrap"><button class="hire-chat-icon-btn" id="hireChatMenuBtn" type="button">⋯</button><div class="hire-chat-menu" id="hireChatMenu"><button class="hire-chat-menu-item" id="hireChatClearBtn" type="button">Очистить чат</button></div></div></div></div>
                        <div class="hire-chat-directory" id="hireChatDirectory"><div class="hire-chat-directory-head"><div><div class="hire-chat-title" style="font-size:16px;">Добавить контакт</div><p class="hire-chat-note">Введите email или никнейм, чтобы найти собеседника.</p></div><button class="hire-chat-mini-btn hire-chat-hidden" id="hireChatDirectoryClose" type="button">Назад</button></div><input class="hire-chat-search" id="hireChatCandidateSearch" type="search" placeholder="Например, anna.seeker@hirechat.local или Анна"><div class="hire-chat-candidates" id="hireChatCandidateList"></div></div>
                        <div class="hire-chat-messages" id="hireChatMessages"></div>
                        <form class="hire-chat-composer" id="hireChatComposer"><textarea id="hireChatMessageInput" maxlength="4000" placeholder="Напишите сообщение"></textarea><button class="hire-chat-send-btn" type="submit">Отправить</button></form>
                    </section>
                </div>
            </div>
        `;
        document.body.appendChild(root);
        window.lucide?.createIcons();
    }

    function getChatNodes() {
        return { launcher: document.getElementById("hireChatLauncher"), badge: document.getElementById("hireChatBadge"), overlay: document.getElementById("hireChatOverlay"), close: document.getElementById("hireChatCloseBtn"), add: document.getElementById("hireChatAddBtn"), userMeta: document.getElementById("hireChatUserMeta"), threadSearch: document.getElementById("hireChatThreadSearch"), threadList: document.getElementById("hireChatThreadList"), activeTitle: document.getElementById("hireChatActiveTitle"), activeMeta: document.getElementById("hireChatActiveMeta"), refresh: document.getElementById("hireChatRefreshBtn"), menuBtn: document.getElementById("hireChatMenuBtn"), menu: document.getElementById("hireChatMenu"), clear: document.getElementById("hireChatClearBtn"), directory: document.getElementById("hireChatDirectory"), directoryClose: document.getElementById("hireChatDirectoryClose"), candidateSearch: document.getElementById("hireChatCandidateSearch"), candidateList: document.getElementById("hireChatCandidateList"), messages: document.getElementById("hireChatMessages"), composer: document.getElementById("hireChatComposer"), input: document.getElementById("hireChatMessageInput") };
    }

    function formatChatDate(value) {
        try { return new Intl.DateTimeFormat("ru-RU", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(value)); } catch { return value || ""; }
    }

    function escapeChatHtml(value) {
        return String(value || "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
    }

    function parseSharedMessage(body) {
        const raw = String(body || "");
        if (!raw.startsWith(SHARE_MESSAGE_PREFIX)) {
            return null;
        }
        try {
            const payload = JSON.parse(raw.slice(SHARE_MESSAGE_PREFIX.length));
            if (!payload || typeof payload !== "object" || !payload.title) {
                return null;
            }
            return payload;
        } catch {
            return null;
        }
    }

    function getShareTypeLabel(type) {
        const lang = getInterfaceLanguage();
        const labels = {
            vacancy: lang === "ru" ? "Вакансия" : "Vacancy",
            internship: lang === "ru" ? "Стажировка" : "Internship",
            mentorship: lang === "ru" ? "Менторство" : "Mentorship",
        };
        return labels[type] || (lang === "ru" ? "Возможность" : "Opportunity");
    }

    function renderSharedMessageCard(body, scopeClass = "widget") {
        const payload = parseSharedMessage(body);
        if (!payload) {
            return `<p>${escapeChatHtml(body)}</p>`;
        }

        const buttonLabel = getInterfaceLanguage() === "ru" ? "Открыть карточку" : "Open card";
        const cardInner = `
            <div class="shared-opportunity-type">${escapeChatHtml(getShareTypeLabel(payload.type))}</div>
            <div class="shared-opportunity-title">${escapeChatHtml(payload.title)}</div>
            ${payload.company ? `<div class="shared-opportunity-meta">${escapeChatHtml(payload.company)}</div>` : ""}
            ${payload.location ? `<div class="shared-opportunity-meta">${escapeChatHtml(payload.location)}</div>` : ""}
            ${payload.url ? `<span class="shared-opportunity-link">${buttonLabel}</span>` : ""}
        `;
        if (payload.url) {
            return `<a class="shared-opportunity-card shared-opportunity-card-${scopeClass}" href="${escapeChatHtml(payload.url)}">${cardInner}</a>`;
        }
        return `
            <div class="shared-opportunity-card shared-opportunity-card-${scopeClass}">
                ${cardInner}
            </div>
        `;
    }

    function getSharedMessagePreview(body) {
        const payload = parseSharedMessage(body);
        if (!payload) {
            return String(body || "");
        }
        return `${getInterfaceLanguage() === "ru" ? "Карточка" : "Card"}: ${payload.title}`;
    }

    async function buildSystemNotifications() {
        const me = getStoredUser();
        if (!me) return [];
        const notifications = [{ id: "intro", sender_display_name: "HireChat", body: "Это системный канал платформы. Здесь отображаются статусы аккаунта и важные уведомления с сайта.", created_at: new Date().toISOString(), is_own: false }];
        try {
            if (me.role === "seeker") {
                const dashboard = await sendAuthorizedGet("/seeker/dashboard");
                notifications.push({ id: "seeker-dashboard", sender_display_name: "HireChat", body: `Профиль заполнен на ${dashboard.profile_completion}%. Откликов: ${dashboard.applications_count}. Избранного: ${dashboard.favorites_count}. Контактов: ${dashboard.contacts_count}.`, created_at: new Date().toISOString(), is_own: false });
            } else if (me.role === "employer") {
                const dashboard = await sendAuthorizedGet("/employer/dashboard");
                notifications.push({ id: "employer-dashboard", sender_display_name: "HireChat", body: `Статус верификации: ${dashboard.verification_status}. Активных позиций: ${dashboard.active_opportunities}. Откликов: ${dashboard.response_count}.`, created_at: new Date().toISOString(), is_own: false });
            }
        } catch {
            notifications.push({ id: "fallback", sender_display_name: "HireChat", body: "Часть системных уведомлений временно недоступна. Попробуйте обновить виджет позже.", created_at: new Date().toISOString(), is_own: false });
        }
        return notifications;
    }

    function getSystemThread() {
        const latest = chatWidgetState.notifications[chatWidgetState.notifications.length - 1];
        return { id: "system", subject: "Уведомления платформы", updated_at: latest?.created_at || new Date().toISOString(), participant: { display_name: "HireChat Assistant", headline: "Уведомления от сайта, статусы аккаунта и краткие сводки", email: "system@hirechat.local" }, last_message: latest || null, message_count: chatWidgetState.notifications.length, system: true };
    }

    function updateChatBadge(nodes) {
        const count = chatWidgetState.threads.reduce((sum, thread) => sum + Number(thread?.unread_count || 0), 0);
        if (count > 0) {
            nodes.badge.textContent = String(count);
            nodes.badge.style.display = "flex";
        } else {
            nodes.badge.style.display = "none";
        }
    }

    function getAllWidgetThreads() { return [...(chatWidgetState.user ? [getSystemThread()] : []), ...chatWidgetState.threads]; }

    function filterWidgetThreads(term) {
        const normalized = term.trim().toLowerCase();
        const items = getAllWidgetThreads();
        if (!normalized) return items;
        return items.filter((thread) => [thread.subject, thread.participant?.display_name, thread.participant?.headline, thread.last_message?.body].join(" ").toLowerCase().includes(normalized));
    }

    function renderWidgetThreadList() {
        const nodes = getChatNodes();
        const items = filterWidgetThreads(nodes.threadSearch.value || "");
        if (!chatWidgetState.user) { nodes.threadList.innerHTML = `<div class="hire-chat-empty">Войдите в аккаунт, чтобы открыть чаты, добавить контакты по email или никнейму и получать уведомления платформы прямо здесь.</div>`; return; }
        if (!items.length) { nodes.threadList.innerHTML = `<div class="hire-chat-empty">Чаты пока не найдены. Нажмите "Новый чат" и найдите собеседника.</div>`; return; }
        nodes.threadList.innerHTML = items.map((thread) => `<article class="hire-chat-card ${thread.id === chatWidgetState.activeThreadId ? "active" : ""} ${thread.system ? "hire-chat-system" : ""}" data-thread-id="${thread.id}"><div class="hire-chat-card-top"><div class="hire-chat-name">${escapeChatHtml(thread.participant.display_name)}</div><div class="hire-chat-thread-meta">${formatChatDate(thread.updated_at)}</div></div><p class="hire-chat-thread-meta">${escapeChatHtml(thread.subject)}</p><p class="hire-chat-preview">${escapeChatHtml(getSharedMessagePreview(thread.last_message?.body || "Без сообщений").slice(0, 120))}</p></article>`).join("");
    }

    function renderWidgetMessages() {
        const nodes = getChatNodes();
        const activeThread = getAllWidgetThreads().find((thread) => String(thread.id) === String(chatWidgetState.activeThreadId));
        if (!activeThread) { nodes.activeTitle.textContent = "Выберите диалог"; nodes.activeMeta.textContent = "Слева будут личные чаты и уведомления платформы"; nodes.messages.innerHTML = `<div class="hire-chat-empty">Откройте чат слева или создайте новый контакт через email/никнейм.</div>`; nodes.del.style.visibility = "hidden"; return; }
        nodes.activeTitle.textContent = activeThread.participant.display_name;
        nodes.activeMeta.textContent = activeThread.subject;
        nodes.del.style.visibility = activeThread.system ? "hidden" : "visible";
        const messages = activeThread.system ? chatWidgetState.notifications : chatWidgetState.messages;
        if (!messages.length) { nodes.messages.innerHTML = `<div class="hire-chat-empty">Сообщений пока нет. Начните разговор первым.</div>`; return; }
        nodes.messages.innerHTML = messages.map((message) => `<div class="hire-chat-msg-row ${message.is_own ? "own" : ""}"><article class="hire-chat-msg"><strong>${escapeChatHtml(message.sender_display_name)}</strong>${renderSharedMessageCard(message.body, "widget")}<small>${formatChatDate(message.created_at)}</small></article></div>`).join("");
        nodes.messages.scrollTop = nodes.messages.scrollHeight;
    }

    async function loadActiveChatMessages() {
        const activeThread = getAllWidgetThreads().find((thread) => String(thread.id) === String(chatWidgetState.activeThreadId));
        if (!activeThread || activeThread.system || !chatWidgetState.user) { chatWidgetState.messages = []; renderWidgetMessages(); return; }
        const items = await sendAuthorizedGet(getChatMessagesPath(activeThread.id));
        chatWidgetState.messages = Array.isArray(items) ? items : [];
        renderWidgetMessages();
    }

    async function refreshChatThreads() {
        const nodes = getChatNodes();
        chatWidgetState.user = getStoredUser();
        if (!chatWidgetState.user || !getStoredToken()) {
            chatWidgetState.threads = [];
            chatWidgetState.notifications = [];
            chatWidgetState.activeThreadId = null;
            nodes.userMeta.textContent = "Войдите, чтобы общаться";
            renderWidgetThreadList();
            renderWidgetMessages();
            updateChatBadge(nodes);
            return;
        }
        nodes.userMeta.textContent = `${chatWidgetState.user.display_name} • ${chatWidgetState.user.role === "employer" ? "работодатель" : "соискатель"}`;
        const [threadResponse, notifications] = await Promise.all([sendAuthorizedGet(getChatThreadBasePath()), buildSystemNotifications()]);
        chatWidgetState.threads = Array.isArray(threadResponse.items) ? threadResponse.items : [];
        chatWidgetState.notifications = notifications;
        const allThreads = getAllWidgetThreads();
        if (!allThreads.some((thread) => String(thread.id) === String(chatWidgetState.activeThreadId))) chatWidgetState.activeThreadId = allThreads[0]?.id || null;
        renderWidgetThreadList();
        updateChatBadge(nodes);
        await loadActiveChatMessages();
    }

    async function refreshChatCandidates(query = "") {
        const nodes = getChatNodes();
        if (!chatWidgetState.user) { nodes.candidateList.innerHTML = `<div class="hire-chat-empty">Сначала войдите в аккаунт.</div>`; return; }
        const response = await sendAuthorizedGet(getChatDirectoryPath(query));
        chatWidgetState.candidates = Array.isArray(response.items) ? response.items : [];
        if (!chatWidgetState.candidates.length) { nodes.candidateList.innerHTML = `<div class="hire-chat-empty">По этому запросу никого не найдено.</div>`; return; }
        nodes.candidateList.innerHTML = chatWidgetState.candidates.map((item) => `<article class="hire-chat-candidate"><div class="hire-chat-candidate-top"><div class="hire-chat-name">${escapeChatHtml(item.display_name)}</div><div class="hire-chat-secondary">${escapeChatHtml(item.email)}</div></div><p class="hire-chat-preview">${escapeChatHtml(item.headline || item.company_name || item.university || "")}</p><div class="hire-chat-card-actions"><button class="hire-chat-mini-btn" type="button" data-chat-start="${item.user_id}">Начать чат</button></div></article>`).join("");
    }

    async function createChatFromWidget(participantUserId) {
        const pendingShare = chatWidgetState.pendingShare;
        const thread = await sendAuthorizedJson(getChatThreadBasePath(), "POST", {
            participant_user_id: participantUserId,
            opening_message: pendingShare?.message || "Здравствуйте!",
        });
        chatWidgetState.activeThreadId = thread.id;
        showToast(pendingShare ? "Карточка отправлена в чат." : "Диалог создан.", "success");
        chatWidgetState.pendingShare = null;
        setChatDirectoryMode(false);
        await refreshChatThreads();
    }

    async function sendPendingShareToThread(threadId) {
        const pendingShare = chatWidgetState.pendingShare;
        if (!pendingShare) {
            return false;
        }

        await sendAuthorizedJson(getChatMessagesPath(threadId), "POST", {
            body: pendingShare.message,
        });
        chatWidgetState.pendingShare = null;
        chatWidgetState.activeThreadId = String(threadId);
        setChatDirectoryMode(false);
        showToast("Карточка отправлена в чат.", "success");
        await refreshChatThreads();
        return true;
    }

    async function deleteActiveChatThread() {
        const activeThread = getAllWidgetThreads().find((thread) => String(thread.id) === String(chatWidgetState.activeThreadId));
        if (!activeThread || activeThread.system) return;
        if (!window.confirm("Удалить этот чат?")) return;
        await sendAuthorizedJson(`${getChatThreadBasePath()}/${activeThread.id}`, "DELETE");
        chatWidgetState.activeThreadId = "system";
        chatWidgetState.messages = [];
        showToast("Чат удален.", "info");
        await refreshChatThreads();
    }

    async function clearActiveChatMessages() {
        const activeThread = getAllWidgetThreads().find((thread) => String(thread.id) === String(chatWidgetState.activeThreadId));
        if (!activeThread || activeThread.system) return;
        if (!window.confirm("Очистить переписку в этом чате?")) return;
        await sendAuthorizedJson(getChatMessagesPath(activeThread.id), "DELETE");
        chatWidgetState.messages = [];
        showToast("Чат очищен.", "info");
        await refreshChatThreads();
    }

    async function sendMessageFromWidget(event) {
        event.preventDefault();
        const nodes = getChatNodes();
        const activeThread = getAllWidgetThreads().find((thread) => String(thread.id) === String(chatWidgetState.activeThreadId));
        if (!activeThread || activeThread.system) { showToast("Системный канал только для чтения. Выберите обычный чат.", "info"); return; }
        const body = nodes.input.value.trim();
        if (!body) return;
        await sendAuthorizedJson(getChatMessagesPath(activeThread.id), "POST", { body });
        nodes.input.value = "";
        await refreshChatThreads();
    }

    function toggleChatDirectory(forceOpen = null) {
        const nodes = getChatNodes();
        const nextState = typeof forceOpen === "boolean" ? forceOpen : !nodes.directory.classList.contains("open");
        nodes.directory.classList.toggle("open", nextState);
    }

    async function openHireChatWidget() {
        injectChatWidgetUi();
        const nodes = getChatNodes();
        if (!getStoredToken()) {
            showToast("Сначала войдите в аккаунт, чтобы пользоваться HireChat.", "info");
            if (typeof window.openModal === "function") window.openModal("loginModal");
            return;
        }
        nodes.overlay.classList.add("open");
        chatWidgetState.open = true;
        await refreshChatThreads();
        if (chatWidgetState.pollTimer) window.clearInterval(chatWidgetState.pollTimer);
        chatWidgetState.pollTimer = window.setInterval(() => { if (chatWidgetState.open) refreshChatThreads().catch(() => {}); }, 15000);
    }

    function closeHireChatWidget() {
        const nodes = getChatNodes();
        nodes?.overlay?.classList.remove("open");
        chatWidgetState.open = false;
    }

    function initChatWidget() {
        if (chatWidgetState.initialized) return;
        injectChatWidgetUi();
        const nodes = getChatNodes();
        nodes.launcher.addEventListener("click", () => { openHireChatWidget().catch((error) => showToast(error instanceof Error ? error.message : "Не удалось открыть чат.", "error")); });
        nodes.close.addEventListener("click", closeHireChatWidget);
        nodes.overlay.addEventListener("click", (event) => { if (event.target === nodes.overlay) closeHireChatWidget(); });
        nodes.add.addEventListener("click", () => { toggleChatDirectory(); refreshChatCandidates(nodes.candidateSearch.value || "").catch(() => {}); });
        nodes.directoryClose.addEventListener("click", () => toggleChatDirectory(false));
        nodes.threadSearch.addEventListener("input", renderWidgetThreadList);
        nodes.refresh.addEventListener("click", () => { refreshChatThreads().catch((error) => showToast(error instanceof Error ? error.message : "Не удалось обновить чаты.", "error")); });
        nodes.menuBtn.addEventListener("click", (event) => {
            event.stopPropagation();
            nodes.menu.classList.toggle("open");
        });
        nodes.clear.addEventListener("click", () => {
            nodes.menu.classList.remove("open");
            clearActiveChatMessages().catch((error) => showToast(error instanceof Error ? error.message : "Не удалось очистить чат.", "error"));
        });
        document.addEventListener("click", () => {
            nodes.menu.classList.remove("open");
        });
        nodes.candidateSearch.addEventListener("input", () => { refreshChatCandidates(nodes.candidateSearch.value || "").catch(() => {}); });
        nodes.threadList.addEventListener("click", (event) => { const card = event.target.closest("[data-thread-id]"); if (!card) return; nodes.menu.classList.remove("open"); setChatDirectoryMode(false); chatWidgetState.activeThreadId = card.dataset.threadId; renderWidgetThreadList(); loadActiveChatMessages().catch((error) => showToast(error instanceof Error ? error.message : "Не удалось загрузить сообщения.", "error")); });
        nodes.candidateList.addEventListener("click", (event) => { const target = event.target.closest("[data-chat-start]"); if (!target) return; createChatFromWidget(Number(target.dataset.chatStart)).catch((error) => showToast(error instanceof Error ? error.message : "Не удалось создать чат.", "error")); });
        nodes.composer.addEventListener("submit", (event) => { sendMessageFromWidget(event).catch((error) => showToast(error instanceof Error ? error.message : "Не удалось отправить сообщение.", "error")); });
        window.addEventListener("tramplin:open-chat-widget", () => { openHireChatWidget().catch((error) => showToast(error instanceof Error ? error.message : "Не удалось открыть чат.", "error")); });
        window.addEventListener("tramplin:session-changed", () => { refreshChatThreads().catch(() => {}); });
        window.openHireChatWidget = openHireChatWidget;
        chatWidgetState.initialized = true;
        refreshChatThreads().catch(() => {});
    }

    function setChatDirectoryMode(isOpen) {
        const nodes = getChatNodes();
        nodes.directory.classList.toggle("open", isOpen);
        nodes.directoryClose.classList.toggle("hire-chat-hidden", !isOpen);
        nodes.add.classList.toggle("active", isOpen);
        if (nodes.menu) nodes.menu.classList.remove("open");
        if (chatWidgetState.pendingShare && isOpen) {
            nodes.add.textContent = "Отмена отправки";
        } else {
            nodes.add.textContent = isOpen ? "Вернуться назад" : "Добавить по email или никнейму";
        }
        if (isOpen) {
            chatWidgetState.activeThreadId = null;
            chatWidgetState.messages = [];
            renderWidgetThreadList();
            renderWidgetMessages();
        }
        if (!isOpen) {
            nodes.candidateSearch.value = "";
            chatWidgetState.pendingShare = null;
        }
    }

    async function refreshChatCandidates(query = "") {
        const nodes = getChatNodes();
        if (!chatWidgetState.user) {
            nodes.candidateList.innerHTML = `<div class="hire-chat-empty">Сначала войдите в аккаунт.</div>`;
            return;
        }
        if (!query.trim()) {
            nodes.candidateList.innerHTML = `<div class="hire-chat-empty">Введите email или никнейм, чтобы найти собеседника.</div>`;
            return;
        }
        const response = await sendAuthorizedGet(getChatDirectoryPath(query));
        chatWidgetState.candidates = Array.isArray(response.items) ? response.items : [];
        if (!chatWidgetState.candidates.length) {
            nodes.candidateList.innerHTML = `<div class="hire-chat-empty">По этому запросу никого не найдено.</div>`;
            return;
        }
        const actionLabel = getPendingShareActionLabel();
        nodes.candidateList.innerHTML = chatWidgetState.candidates.map((item) => `<article class="hire-chat-candidate"><div class="hire-chat-candidate-top"><div class="hire-chat-name">${escapeChatHtml(item.display_name)}</div><div class="hire-chat-secondary">${escapeChatHtml(item.email)}</div></div><p class="hire-chat-preview">${escapeChatHtml(item.headline || item.company_name || item.university || "")}</p><div class="hire-chat-card-actions"><button class="hire-chat-mini-btn" type="button" data-chat-start="${item.user_id}">${escapeChatHtml(actionLabel)}</button></div></article>`).join("");
    }

    async function refreshChatThreads() {
        const nodes = getChatNodes();
        chatWidgetState.user = getStoredUser();
        if (!chatWidgetState.user || !getStoredToken()) {
            chatWidgetState.threads = [];
            chatWidgetState.notifications = [];
            chatWidgetState.activeThreadId = null;
            nodes.userMeta.textContent = "Войдите, чтобы общаться";
            renderWidgetThreadList();
            renderWidgetMessages();
            updateChatBadge(nodes);
            return;
        }
        nodes.userMeta.textContent = `${chatWidgetState.user.display_name} • ${chatWidgetState.user.role === "employer" ? "работодатель" : "соискатель"}`;
        const [threadResponse, notifications] = await Promise.all([sendAuthorizedGet(getChatThreadBasePath()), buildSystemNotifications()]);
        chatWidgetState.threads = Array.isArray(threadResponse.items) ? threadResponse.items : [];
        chatWidgetState.notifications = notifications;
        const allThreads = getAllWidgetThreads();
        if (!allThreads.some((thread) => String(thread.id) === String(chatWidgetState.activeThreadId))) {
            chatWidgetState.activeThreadId = allThreads[0]?.id || null;
        }
        renderWidgetThreadList();
        renderWidgetMessages();
        updateChatBadge(nodes);
        await loadActiveChatMessages();
    }

    function renderWidgetThreadList() {
        const nodes = getChatNodes();
        const items = filterWidgetThreads(nodes.threadSearch.value || "");
        if (!chatWidgetState.user) {
            nodes.threadList.innerHTML = `<div class="hire-chat-empty">Войдите в аккаунт, чтобы открыть чаты и получать уведомления платформы.</div>`;
            return;
        }
        if (!items.length) {
            nodes.threadList.innerHTML = `<div class="hire-chat-empty">Чатов пока нет. Используйте кнопку добавления контакта.</div>`;
            return;
        }
        nodes.threadList.innerHTML = items.map((thread) => `<article class="hire-chat-card ${thread.id === chatWidgetState.activeThreadId ? "active" : ""} ${thread.system ? "hire-chat-system" : ""}" data-thread-id="${thread.id}"><div class="hire-chat-card-top"><div class="hire-chat-name">${escapeChatHtml(thread.participant.display_name)}</div><div class="hire-chat-thread-meta">${formatChatDate(thread.updated_at)}</div></div><p class="hire-chat-thread-meta">${escapeChatHtml(thread.subject)}</p><p class="hire-chat-preview">${escapeChatHtml((thread.last_message?.body || "Без сообщений").slice(0, 120))}</p></article>`).join("");
    }

    function renderWidgetMessages() {
        const nodes = getChatNodes();
        nodes.activeTitle.textContent = "Чат";
        if (nodes.directory.classList.contains("open")) {
            nodes.activeMeta.textContent = "";
            nodes.messages.innerHTML = `<div class="hire-chat-empty">${chatWidgetState.pendingShare ? "Введите email или никнейм в поиске выше и выберите, кому отправить карточку." : "Введите email или никнейм в поиске выше, чтобы найти собеседника."}</div>`;
            nodes.composer.classList.add("hire-chat-hidden");
            if (nodes.menu) nodes.menu.classList.remove("open");
            if (nodes.menuBtn) nodes.menuBtn.style.visibility = "hidden";
            return;
        }
        nodes.composer.classList.remove("hire-chat-hidden");
        const activeThread = getAllWidgetThreads().find((thread) => String(thread.id) === String(chatWidgetState.activeThreadId));
        if (!activeThread) {
            nodes.activeMeta.textContent = "";
            nodes.messages.innerHTML = `<div class="hire-chat-empty">Откройте чат слева или добавьте контакт по email или никнейму.</div>`;
            if (nodes.menu) nodes.menu.classList.remove("open");
            if (nodes.menuBtn) nodes.menuBtn.style.visibility = "hidden";
            return;
        }
        nodes.activeMeta.textContent = "";
        if (nodes.menuBtn) nodes.menuBtn.style.visibility = activeThread.system ? "hidden" : "visible";
        const messages = activeThread.system ? chatWidgetState.notifications : chatWidgetState.messages;
        if (!messages.length) {
            nodes.messages.innerHTML = `<div class="hire-chat-empty">Сообщений пока нет. Начните разговор первым.</div>`;
            return;
        }
        nodes.messages.innerHTML = messages.map((message) => `<div class="hire-chat-msg-row ${message.is_own ? "own" : ""}"><article class="hire-chat-msg"><strong>${escapeChatHtml(message.sender_display_name)}</strong>${renderSharedMessageCard(message.body, "widget")}<small>${formatChatDate(message.created_at)}</small></article></div>`).join("");
        nodes.messages.scrollTop = nodes.messages.scrollHeight;
    }

    async function openHireChatWidget(options = {}) {
        injectChatWidgetUi();
        const nodes = getChatNodes();
        if (chatWidgetState.open && !options.force) {
            closeHireChatWidget();
            return;
        }
        if (!getStoredToken()) {
            showToast("Сначала войдите в аккаунт, чтобы пользоваться чатом.", "info");
            if (typeof window.openModal === "function") window.openModal("loginModal");
            return;
        }
        nodes.overlay.classList.add("open");
        chatWidgetState.open = true;
        await refreshChatThreads();
        setChatDirectoryMode(Boolean(options.openDirectory));
        if (options.search) {
            nodes.candidateSearch.value = options.search;
            await refreshChatCandidates(options.search);
        }
        if (chatWidgetState.pollTimer) window.clearInterval(chatWidgetState.pollTimer);
        chatWidgetState.pollTimer = window.setInterval(() => { if (chatWidgetState.open) refreshChatThreads().catch(() => {}); }, 15000);
    }

    function closeHireChatWidget() {
        const nodes = getChatNodes();
        nodes?.overlay?.classList.remove("open");
        setChatDirectoryMode(false);
        chatWidgetState.open = false;
    }

    async function startChatWithIdentity(identity, openingMessage = "Здравствуйте! Хочу обсудить вакансию.") {
        if (!identity) return;
        await openHireChatWidget({ force: true });
        await refreshChatThreads();

        const normalized = identity.trim().toLowerCase();
        const existingThread = chatWidgetState.threads.find((thread) =>
            [thread.participant?.email, thread.participant?.display_name].some((value) =>
                String(value || "").trim().toLowerCase() === normalized
            )
        );

        if (existingThread) {
            chatWidgetState.activeThreadId = existingThread.id;
            renderWidgetThreadList();
            await loadActiveChatMessages();
            return;
        }

        const response = await sendAuthorizedGet(getChatDirectoryPath(identity));
        const candidates = Array.isArray(response.items) ? response.items : [];
        const candidate = candidates.find((item) =>
            [item.email, item.display_name].some((value) =>
                String(value || "").trim().toLowerCase() === normalized
            )
        ) || candidates[0];

        if (!candidate) {
            showToast("Собеседник не найден. Проверьте email или никнейм.", "error");
            return;
        }

        const thread = await sendAuthorizedJson(getChatThreadBasePath(), "POST", {
            participant_user_id: candidate.user_id,
            opening_message: openingMessage,
        });
        chatWidgetState.activeThreadId = thread.id;
        await refreshChatThreads();
    }

    async function shareOpportunityViaChat(payload = {}) {
        if (!getStoredToken()) {
            showToast("Сначала войдите в аккаунт, чтобы отправлять карточки через чат.", "info");
            if (typeof window.openModal === "function") window.openModal("loginModal");
            return;
        }

        chatWidgetState.pendingShare = {
            title: payload.title || "Карточка",
            message: buildSharedOpportunityMessage(payload),
        };

        await openHireChatWidget({ force: true, openDirectory: true });
        const nodes = getChatNodes();
        if (nodes.candidateSearch) {
            nodes.candidateSearch.value = "";
        }
        nodes.candidateList.innerHTML = `<div class="hire-chat-empty">Введите email или имя контакта и выберите, кому отправить карточку.</div>`;
        renderWidgetMessages();
        showToast("Выберите получателя в чате, и карточка отправится сообщением.", "info");
    }

    function initChatWidget() {
        if (chatWidgetState.initialized) return;
        injectChatWidgetUi();
        const nodes = getChatNodes();
        const topChatButton = document.getElementById("chatButton");
        if (topChatButton) {
            topChatButton.style.display = "none";
        }
        nodes.launcher.addEventListener("click", () => { openHireChatWidget().catch((error) => showToast(error instanceof Error ? error.message : "Не удалось открыть чат.", "error")); });
        nodes.close.addEventListener("click", closeHireChatWidget);
        nodes.overlay.addEventListener("click", (event) => { if (event.target === nodes.overlay) closeHireChatWidget(); });
        nodes.add.addEventListener("click", () => {
            const shouldOpen = !nodes.directory.classList.contains("open");
            setChatDirectoryMode(shouldOpen);
            if (shouldOpen) {
                refreshChatCandidates(nodes.candidateSearch.value || "").catch(() => {});
            }
        });
        nodes.directoryClose.addEventListener("click", () => setChatDirectoryMode(false));
        nodes.threadSearch.addEventListener("input", renderWidgetThreadList);
        nodes.refresh.addEventListener("click", () => { refreshChatThreads().catch((error) => showToast(error instanceof Error ? error.message : "Не удалось обновить чаты.", "error")); });
        if (nodes.menuBtn) {
            nodes.menuBtn.addEventListener("click", (event) => {
                event.stopPropagation();
                nodes.menu.classList.toggle("open");
            });
        }
        if (nodes.clear) {
            nodes.clear.addEventListener("click", () => {
                nodes.menu.classList.remove("open");
                clearActiveChatMessages().catch((error) => showToast(error instanceof Error ? error.message : "Не удалось очистить чат.", "error"));
            });
        }
        nodes.candidateSearch.addEventListener("input", () => { refreshChatCandidates(nodes.candidateSearch.value || "").catch(() => {}); });
        nodes.threadList.addEventListener("click", (event) => {
            const card = event.target.closest("[data-thread-id]");
            if (!card) return;
            nodes.menu.classList.remove("open");
            const threadId = card.dataset.threadId;
            if (chatWidgetState.pendingShare) {
                sendPendingShareToThread(threadId).catch((error) => {
                    showToast(error instanceof Error ? error.message : "Не удалось отправить карточку.", "error");
                });
                return;
            }
            setChatDirectoryMode(false);
            chatWidgetState.activeThreadId = threadId;
            renderWidgetThreadList();
            loadActiveChatMessages().catch((error) => showToast(error instanceof Error ? error.message : "Не удалось загрузить сообщения.", "error"));
        });
        nodes.candidateList.addEventListener("click", (event) => { const target = event.target.closest("[data-chat-start]"); if (!target) return; createChatFromWidget(Number(target.dataset.chatStart)).catch((error) => showToast(error instanceof Error ? error.message : "Не удалось создать чат.", "error")); });
        nodes.composer.addEventListener("submit", (event) => { sendMessageFromWidget(event).catch((error) => showToast(error instanceof Error ? error.message : "Не удалось отправить сообщение.", "error")); });
        document.addEventListener("click", (event) => {
            if (!nodes.menu?.classList.contains("open")) return;
            if (event.target === nodes.menuBtn || nodes.menu.contains(event.target)) return;
            nodes.menu.classList.remove("open");
        });
        window.addEventListener("tramplin:open-chat-widget", () => { openHireChatWidget({ force: true }).catch((error) => showToast(error instanceof Error ? error.message : "Не удалось открыть чат.", "error")); });
        window.addEventListener("tramplin:session-changed", () => { refreshChatThreads().catch(() => {}); });
        window.openHireChatWidget = openHireChatWidget;
        window.startHireChatWithIdentity = startChatWithIdentity;
        window.shareOpportunityViaChat = shareOpportunityViaChat;
        chatWidgetState.initialized = true;
        refreshChatThreads().catch(() => {});
    }

    document.addEventListener("DOMContentLoaded", () => {
        injectUiHelpers();
        bindInlineValidationCleanup();
        installEmployerAccessGuards();

        const oldProfileMenuItem = document.getElementById("profileMenuItem");
        const oldSettingsMenuItem = document.getElementById("settingsMenuItem");
        const profileMenuItem = oldProfileMenuItem ? oldProfileMenuItem.cloneNode(true) : null;
        const settingsMenuItem = oldSettingsMenuItem ? oldSettingsMenuItem.cloneNode(true) : null;

        if (oldProfileMenuItem && profileMenuItem) oldProfileMenuItem.replaceWith(profileMenuItem);
        if (oldSettingsMenuItem && settingsMenuItem) oldSettingsMenuItem.replaceWith(settingsMenuItem);

        profileMenuItem?.addEventListener("click", async () => {
            try {
                const user = await sendAuthorizedGet("/me");
                const storage = localStorage.getItem("tramplin_token") ? localStorage : sessionStorage;
                storage.setItem("tramplin_user", JSON.stringify(user));
                window.location.href = "profile.html";
                return;
            } catch (error) {
                showToast(
                    error instanceof Error ? error.message : "Не удалось загрузить профиль.",
                    "error"
                );
            }
        });

        settingsMenuItem?.addEventListener("click", () => {
            window.location.href = "profile.html?tab=settings";
        });

        initFavoritesUi();
        restoreSession();
        initChatWidget();
    });
})();
