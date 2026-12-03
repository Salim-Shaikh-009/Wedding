/* =========================================================
   SAHIL & Nagma — WEDDING WEBSITE
   COMPLETE JAVASCRIPT
========================================================= */


/* =========================================================
   WEDDING DATA
========================================================= */

const weddingData = {

    bride: "Nagma",

    groom: "Sahil",

    date: "2026-12-28T12:00:00",

    location: "Latur, Maharashtra",

    map:
        "https://maps.app.goo.gl/466nPfsaGxfm8nER8"

};


/* =========================================================
   STORAGE
========================================================= */

const STORAGE_KEY =
    "sahilNagmaComingMembers";


/*
    Password for deleting a guest.

    Change this if you want.
*/

const DELETE_PASSWORD =
    "Salim@9370";


let memberToDelete = null;



/* =====================================================
   GUEST STORAGE
===================================================== */

function getMembers() {

    try {

        const saved =
            localStorage.getItem(
                STORAGE_KEY
            );

        if (!saved) {
            return [];
        }

        const parsed =
            JSON.parse(saved);

        return Array.isArray(parsed)
            ? parsed
            : [];

    } catch (error) {

        console.error(
            "Could not read guest data:",
            error
        );

        return [];

    }

}


/* =====================================================
   SAVE MEMBERS
===================================================== */

function saveMembers(members) {

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(members)
        );

        return true;

    } catch (error) {

        console.error(
            "Could not save guest data:",
            error
        );

        return false;

    }

}


/* =====================================================
   RENDER MEMBERS
===================================================== */

function renderMembers() {

    const container =
        document.getElementById(
            "membersList"
        );


    const selectAll =
        document.getElementById(
            "selectAllGuests"
        );


    if (!container) {
        return;
    }


    const members =
        getMembers();


    const validIds =
        new Set(
            members.map(
                member =>
                    member.memberId
            )
        );


    selectedMemberIds =
        new Set(
            [...selectedMemberIds]
                .filter(
                    id =>
                        validIds.has(id)
                )
        );


    container.innerHTML =
        "";


    container.classList.toggle(
        "selection-mode",
        guestAdminOpen
    );


    /* =================================================
       NO GUEST
    ================================================= */

    if (!members.length) {

        selectedMemberIds.clear();


        container.innerHTML = `

            <div class="no-members">

                <span>
                    ♡
                </span>

                <strong>
                    No guests added yet
                </strong>

                <small>
                    Be the first to join our celebration.
                </small>

            </div>

        `;


        updateGuestSelectionUI();

        return;

    }


    /* =================================================
       CREATE CARDS
    ================================================= */

    [...members]
        .reverse()
        .forEach(
            member => {

                const card =
                    document.createElement(
                        "article"
                    );


                card.className =
                    "member-card";


                card.dataset.memberId =
                    member.memberId;


                /* Selected */

                if (
                    selectedMemberIds
                        .has(
                            member.memberId
                        )
                ) {

                    card.classList.add(
                        "selected"
                    );

                }


                /* INFO */

                const info =
                    document.createElement(
                        "div"
                    );


                info.className =
                    "member-info";


                /* NAME */

                const name =
                    document.createElement(
                        "div"
                    );


                name.className =
                    "member-name";


                name.textContent =
                    [
                        member.firstName,
                        member.lastName
                    ]
                    .filter(Boolean)
                    .join(" ");


                /* VILLAGE */

                const village =
                    document.createElement(
                        "div"
                    );


                village.className =
                    "member-village";


                village.textContent =
                    member.village;


                /* CHECK */

                const check =
                    document.createElement(
                        "span"
                    );


                check.className =
                    "member-check";


                check.textContent =
                    "✓";


                check.setAttribute(
                    "aria-hidden",
                    "true"
                );


                info.appendChild(
                    name
                );


                info.appendChild(
                    village
                );


                card.appendChild(
                    info
                );


                card.appendChild(
                    check
                );


                /* =================================================
                   SELECT CARD
                ================================================= */

                card.addEventListener(
                    "click",
                    () => {

                        if (
                            !guestAdminOpen
                        ) {

                            return;

                        }


                        toggleMemberSelection(
                            member.memberId
                        );

                    }
                );


                container.appendChild(
                    card
                );

            }
        );


    if (selectAll) {

        selectAll.checked =
            members.length > 0 &&
            selectedMemberIds.size ===
                members.length;

    }


    updateGuestSelectionUI();

}


/* =====================================================
   OPEN / CLOSE THREE DOT MENU
===================================================== */

function toggleGuestAdminMenu() {

    const panel =
        document.getElementById(
            "guestAdminPanel"
        );


    const button =
        document.getElementById(
            "guestAdminButton"
        );


    guestAdminOpen =
        !guestAdminOpen;


    panel?.classList.toggle(
        "show",
        guestAdminOpen
    );


    button?.classList.toggle(
        "active",
        guestAdminOpen
    );


    button?.setAttribute(
        "aria-expanded",
        String(
            guestAdminOpen
        )
    );


    document
        .getElementById(
            "membersList"
        )
        ?.classList.toggle(
            "selection-mode",
            guestAdminOpen
        );


    if (!guestAdminOpen) {

        selectedMemberIds.clear();

        renderMembers();

    } else {

        updateGuestSelectionUI();

    }

}


/* =====================================================
   SELECT / UNSELECT ONE GUEST
===================================================== */

function toggleMemberSelection(
    memberId
) {

    if (
        selectedMemberIds.has(
            memberId
        )
    ) {

        selectedMemberIds.delete(
            memberId
        );

    } else {

        selectedMemberIds.add(
            memberId
        );

    }


    renderMembers();

}


/* =====================================================
   SELECT ALL
===================================================== */

function toggleSelectAllGuests(
    checked
) {

    const members =
        getMembers();


    if (checked) {

        selectedMemberIds =
            new Set(
                members.map(
                    member =>
                        member.memberId
                )
            );

    } else {

        selectedMemberIds.clear();

    }


    renderMembers();

}


/* =====================================================
   UPDATE SELECTION UI
===================================================== */

function updateGuestSelectionUI() {

    const count =
        selectedMemberIds.size;


    const countLabel =
        document.getElementById(
            "selectedGuestCount"
        );


    const deleteButton =
        document.getElementById(
            "deleteSelectedGuests"
        );


    const selectAll =
        document.getElementById(
            "selectAllGuests"
        );


    const total =
        getMembers().length;


    if (countLabel) {

        countLabel.textContent =
            `${count} selected`;

    }


    if (deleteButton) {

        deleteButton.disabled =
            count === 0;


        deleteButton.classList.toggle(
            "ready",
            count > 0
        );

    }


    if (selectAll) {

        selectAll.checked =
            total > 0 &&
            count === total;


        selectAll.indeterminate =
            count > 0 &&
            count < total;

    }

}


/* =====================================================
   OPEN DELETE PASSWORD
===================================================== */

function requestDeleteSelected() {

    if (
        !selectedMemberIds.size
    ) {

        showToast(
            "Select at least one guest first"
        );

        return;

    }


    const modal =
        document.getElementById(
            "deletePasswordModal"
        );


    const input =
        document.getElementById(
            "deletePassword"
        );


    const error =
        document.getElementById(
            "deletePasswordError"
        );


    const selectedCount =
        document.getElementById(
            "deleteSelectedCount"
        );


    if (!modal) {
        return;
    }


    if (selectedCount) {

        selectedCount.textContent =
            `${selectedMemberIds.size} guest${
                selectedMemberIds.size === 1
                    ? ""
                    : "s"
            } selected`;

    }


    input.value =
        "";


    error.textContent =
        "";


    modal.classList.add(
        "show"
    );


    modal.setAttribute(
        "aria-hidden",
        "false"
    );


    document.body.classList.add(
        "delete-modal-open"
    );


    setTimeout(
        () => {

            input?.focus();

        },
        120
    );

}


/* =====================================================
   CONFIRM DELETE
===================================================== */

function confirmDeleteMember() {

    const input =
        document.getElementById(
            "deletePassword"
        );


    const error =
        document.getElementById(
            "deletePasswordError"
        );


    if (
        !input ||
        !error
    ) {

        return;

    }


    /* Empty */

    if (
        !input.value
    ) {

        error.textContent =
            "Please enter the password.";

        input.focus();

        return;

    }


    /* Wrong password */

    if (
        input.value !==
        DELETE_PASSWORD
    ) {

        error.textContent =
            "Incorrect password.";

        input.value =
            "";

        input.focus();

        return;

    }


    /* IDs to delete */

    const idsToDelete =
        new Set(
            selectedMemberIds
        );


    if (
        !idsToDelete.size
    ) {

        closeDeleteModal();

        return;

    }


    const members =
        getMembers();


    const deletedCount =
        members.filter(
            member =>
                idsToDelete.has(
                    member.memberId
                )
        ).length;


    const updated =
        members.filter(
            member =>
                !idsToDelete.has(
                    member.memberId
                )
        );


    if (
        saveMembers(
            updated
        )
    ) {

        selectedMemberIds.clear();


        guestAdminOpen =
            false;


        document
            .getElementById(
                "guestAdminPanel"
            )
            ?.classList.remove(
                "show"
            );


        document
            .getElementById(
                "guestAdminButton"
            )
            ?.classList.remove(
                "active"
            );


        document
            .getElementById(
                "guestAdminButton"
            )
            ?.setAttribute(
                "aria-expanded",
                "false"
            );


        closeDeleteModal();


        renderMembers();


        showToast(
            `${deletedCount} guest${
                deletedCount === 1
                    ? ""
                    : "s"
            } removed ✦`
        );

    }

}


/* =====================================================
   CLOSE DELETE MODAL
===================================================== */

function closeDeleteModal() {

    const modal =
        document.getElementById(
            "deletePasswordModal"
        );


    const input =
        document.getElementById(
            "deletePassword"
        );


    const error =
        document.getElementById(
            "deletePasswordError"
        );


    modal?.classList.remove(
        "show"
    );


    modal?.setAttribute(
        "aria-hidden",
        "true"
    );


    if (input) {

        input.value =
            "";

    }


    if (error) {

        error.textContent =
            "";

    }


    document.body.classList.remove(
        "delete-modal-open"
    );


    selectedMemberIds.clear();

}


/* =====================================================
   DELETE MODAL EVENTS
===================================================== */

function initDeleteModal() {

    const modal =
        document.getElementById(
            "deletePasswordModal"
        );


    const input =
        document.getElementById(
            "deletePassword"
        );


    if (!modal) {
        return;
    }


    /* Click outside */

    modal.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                modal
            ) {

                closeDeleteModal();

            }

        }
    );


    /* Keyboard */

    input?.addEventListener(
        "keydown",
        event => {

            if (
                event.key ===
                "Enter"
            ) {

                event.preventDefault();

                confirmDeleteMember();

            }


            if (
                event.key ===
                "Escape"
            ) {

                closeDeleteModal();

            }

        }
    );


    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key ===
                    "Escape" &&
                modal.classList.contains(
                    "show"
                )
            ) {

                closeDeleteModal();

            }

        }
    );

}


/* =========================================================
   DOM READY
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        initLoader();

        initHeader();

        initMobileMenu();

        initSmoothNavigation();

        initRevealAnimation();

        initParticles();

        initStars();

        initHearts();

        initPetals();

        initWeddingMaterialFall();

        initCountdown();

        initEventModal();

        initGuestForm();

        initDeleteModal();

        renderMembers();

        initWeddingGame();

    }
);


/* =========================================================
   PAGE LOADER
========================================================= */

function initLoader() {

    const loader =
        document.getElementById(
            "pageLoader"
        );

    if (!loader) return;


    window.addEventListener(
        "load",
        () => {

            setTimeout(
                () => {

                    loader.classList.add(
                        "loaded"
                    );

                },
                700
            );

        }
    );

}


/* =========================================================
   HEADER
========================================================= */

function initHeader() {

    const header =
        document.getElementById(
            "siteHeader"
        );

    if (!header) return;


    function updateHeader() {

        if (window.scrollY > 40) {

            header.classList.add(
                "scrolled"
            );

        } else {

            header.classList.remove(
                "scrolled"
            );

        }

    }


    updateHeader();


    window.addEventListener(
        "scroll",
        updateHeader,
        {
            passive: true
        }
    );

}


/* =========================================================
   MOBILE MENU
========================================================= */

function initMobileMenu() {

    const toggle =
        document.getElementById(
            "menuToggle"
        );

    const nav =
        document.getElementById(
            "mainNav"
        );


    if (!toggle || !nav) return;


    toggle.addEventListener(
        "click",
        () => {

            const isOpen =
                nav.classList.toggle(
                    "active"
                );


            toggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );


            toggle.setAttribute(
                "aria-label",
                isOpen
                    ? "Close menu"
                    : "Open menu"
            );

        }
    );


    nav.querySelectorAll("a")
        .forEach(
            link => {

                link.addEventListener(
                    "click",
                    () => {

                        nav.classList.remove(
                            "active"
                        );


                        toggle.setAttribute(
                            "aria-expanded",
                            "false"
                        );


                        toggle.setAttribute(
                            "aria-label",
                            "Open menu"
                        );

                    }
                );

            }
        );

}


/* =========================================================
   SMOOTH NAVIGATION
========================================================= */

function initSmoothNavigation() {

    document
        .querySelectorAll(
            'a[href^="#"]'
        )
        .forEach(
            link => {

                link.addEventListener(
                    "click",
                    event => {

                        const targetId =
                            link.getAttribute(
                                "href"
                            );


                        if (
                            !targetId ||
                            targetId === "#"
                        ) {

                            return;

                        }


                        const target =
                            document.querySelector(
                                targetId
                            );


                        if (!target) return;


                        event.preventDefault();


                        const header =
                            document.getElementById(
                                "siteHeader"
                            );


                        const headerHeight =
                            header
                                ? header.offsetHeight
                                : 0;


                        const position =
                            target.getBoundingClientRect()
                                .top
                            +
                            window.scrollY
                            -
                            headerHeight
                            -
                            10;


                        window.scrollTo({

                            top:
                                position,

                            behavior:
                                "smooth"

                        });

                    }
                );

            }
        );

}


/* =========================================================
   REVEAL ANIMATION
========================================================= */

function initRevealAnimation() {

    const elements =
        document.querySelectorAll(
            ".reveal"
        );


    if (!elements.length) return;


    if (
        !(
            "IntersectionObserver"
            in window
        )
    ) {

        elements.forEach(
            element => {

                element.classList.add(
                    "visible"
                );

            }
        );

        return;

    }


    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(
                    entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "visible"
                            );


                            observer.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },
            {
                threshold: 0.12
            }
        );


    elements.forEach(
        element =>
            observer.observe(
                element
            )
    );

}


/* =========================================================
   FLOATING PARTICLES
========================================================= */

function initParticles() {

    const container =
        document.getElementById(
            "floatingParticles"
        );


    if (!container) return;


    container.innerHTML = "";


    const count =
        window.innerWidth < 600
            ? 18
            : 34;


    for (
        let i = 0;
        i < count;
        i++
    ) {

        const particle =
            document.createElement(
                "span"
            );


        particle.className =
            "floating-particle";


        particle.style.left =
            `${Math.random() * 100}%`;


        particle.style.animationDuration =
            `${8 + Math.random() * 12}s`;


        particle.style.animationDelay =
            `${Math.random() * 8}s`;


        const size =
            2 +
            Math.random() * 4;


        particle.style.width =
            `${size}px`;


        particle.style.height =
            `${size}px`;


        container.appendChild(
            particle
        );

    }

}


/* =========================================================
   FALLING STARS
========================================================= */

function initStars() {

    const container =
        document.getElementById(
            "starContainer"
        );


    if (!container) return;


    container.innerHTML = "";


    const count =
        window.innerWidth < 600
            ? 16
            : 28;


    for (
        let i = 0;
        i < count;
        i++
    ) {

        const star =
            document.createElement(
                "span"
            );


        star.className =
            "vfx-star";


        star.textContent =
            Math.random() > 0.5
                ? "✦"
                : "✧";


        star.style.left =
            `${Math.random() * 100}%`;


        star.style.top =
            `${Math.random() * 100}%`;


        star.style.animationDuration =
            `${2 + Math.random() * 4}s`;


        star.style.animationDelay =
            `${Math.random() * 5}s`;


        star.style.fontSize =
            `${7 + Math.random() * 10}px`;


        container.appendChild(
            star
        );

    }

}


/* =========================================================
   FLOATING HEARTS
========================================================= */

function initHearts() {

    const container =
        document.getElementById(
            "heartContainer"
        );


    if (!container) return;


    container.innerHTML = "";


    const count =
        window.innerWidth < 600
            ? 7
            : 12;


    for (
        let i = 0;
        i < count;
        i++
    ) {

        const heart =
            document.createElement(
                "span"
            );


        heart.className =
            "vfx-heart";


        heart.textContent =
            Math.random() > 0.5
                ? "♡"
                : "♥";


        heart.style.left =
            `${Math.random() * 100}%`;


        heart.style.animationDuration =
            `${10 + Math.random() * 12}s`;


        heart.style.animationDelay =
            `${Math.random() * 10}s`;


        heart.style.fontSize =
            `${10 + Math.random() * 13}px`;


        container.appendChild(
            heart
        );

    }

}


/* =========================================================
   FALLING PETALS
========================================================= */

function initPetals() {

    const container =
        document.getElementById(
            "petalContainer"
        );


    if (!container) return;


    container.innerHTML = "";


    const count =
        window.innerWidth < 600
            ? 8
            : 16;


    for (
        let i = 0;
        i < count;
        i++
    ) {

        const petal =
            document.createElement(
                "span"
            );


        petal.className =
            "petal";


        petal.style.left =
            `${Math.random() * 100}%`;


        petal.style.animationDuration =
            `${8 + Math.random() * 12}s`;


        petal.style.animationDelay =
            `${Math.random() * 10}s`;


        const scale =
            0.6 +
            Math.random() * 0.8;


        petal.style.transform =
            `scale(${scale})`;


        container.appendChild(
            petal
        );

    }

}


/* =========================================================
   COUNTDOWN
========================================================= */

function initCountdown() {

    const daysElement =
        document.getElementById(
            "countDays"
        );

    const hoursElement =
        document.getElementById(
            "countHours"
        );

    const minutesElement =
        document.getElementById(
            "countMinutes"
        );

    const secondsElement =
        document.getElementById(
            "countSeconds"
        );


    if (
        !daysElement ||
        !hoursElement ||
        !minutesElement ||
        !secondsElement
    ) {

        return;

    }


    const targetDate =
        new Date(
            weddingData.date
        ).getTime();


    function updateCountdown() {

        const now =
            Date.now();


        let difference =
            targetDate - now;


        if (difference <= 0) {

            difference = 0;

        }


        const days =
            Math.floor(
                difference /
                (1000 * 60 * 60 * 24)
            );


        const hours =
            Math.floor(
                (
                    difference %
                    (1000 * 60 * 60 * 24)
                ) /
                (1000 * 60 * 60)
            );


        const minutes =
            Math.floor(
                (
                    difference %
                    (1000 * 60 * 60)
                ) /
                (1000 * 60)
            );


        const seconds =
            Math.floor(
                (
                    difference %
                    (1000 * 60)
                ) /
                1000
            );


        daysElement.textContent =
            String(days)
                .padStart(2, "0");


        hoursElement.textContent =
            String(hours)
                .padStart(2, "0");


        minutesElement.textContent =
            String(minutes)
                .padStart(2, "0");


        secondsElement.textContent =
            String(seconds)
                .padStart(2, "0");

    }


    updateCountdown();


    setInterval(
        updateCountdown,
        1000
    );

}


/* =========================================================
   EVENT MODAL
========================================================= */

function initEventModal() {

    const modal =
        document.getElementById(
            "eventModal"
        );


    const modalClose =
        document.getElementById(
            "modalClose"
        );


    const backdrop =
        modal?.querySelector(
            ".modal-backdrop"
        );


    const cards =
        document.querySelectorAll(
            ".event-card"
        );


    if (!modal || !cards.length) {
        return;
    }


    const modalIcon =
        document.getElementById(
            "modalIcon"
        );


    const modalEyebrow =
        document.getElementById(
            "modalEyebrow"
        );


    const modalTitle =
        document.getElementById(
            "modalTitle"
        );


    const modalDate =
        document.getElementById(
            "modalDate"
        );


    const modalDescription =
        document.getElementById(
            "modalDescription"
        );


    const eventDetails = {

        mehndi: {

            icon:
                "❋",

            eyebrow:
                "CELEBRATION ONE",

            title:
                "Mehndi",

            date:
                "27 December 2026",

            description:
                "An evening filled with colors, music, laughter, mehndi and beautiful family moments."

        },


        wedding: {

            icon:
                "♡",

            eyebrow:
                "THE MAIN CELEBRATION",

            title:
                "Wedding",

            date:
                "28 December 2026 · 12:00 PM",

            description:
                "The day when Sahil & Nagma begin a beautiful new chapter surrounded by family, friends and blessings."

        }

    };


    function openModal(type) {

        const data =
            eventDetails[type];


        if (!data) return;


        modalIcon.textContent =
            data.icon;


        modalEyebrow.textContent =
            data.eyebrow;


        modalTitle.textContent =
            data.title;


        modalDate.textContent =
            data.date;


        modalDescription.textContent =
            data.description;


        modal.classList.add(
            "active"
        );


        modal.setAttribute(
            "aria-hidden",
            "false"
        );


        document.body.classList.add(
            "modal-open"
        );

    }


    function closeModal() {

        modal.classList.remove(
            "active"
        );


        modal.setAttribute(
            "aria-hidden",
            "true"
        );


        document.body.classList.remove(
            "modal-open"
        );

    }


    cards.forEach(
        card => {

            card.addEventListener(
                "click",
                event => {

                    if (
                        event.target.closest(
                            ".event-more"
                        ) ||
                        event.currentTarget
                    ) {

                        openModal(
                            card.dataset.event
                        );

                    }

                }
            );

        }
    );


    modalClose?.addEventListener(
        "click",
        closeModal
    );


    backdrop?.addEventListener(
        "click",
        closeModal
    );


    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape" &&
                modal.classList.contains(
                    "active"
                )
            ) {

                closeModal();

            }

        }
    );

}


/* =========================================================
   GUEST STORAGE
========================================================= */

function getMembers() {

    try {

        const saved =
            localStorage.getItem(
                STORAGE_KEY
            );


        if (!saved) {

            return [];

        }


        const parsed =
            JSON.parse(
                saved
            );


        if (
            !Array.isArray(parsed)
        ) {

            return [];

        }


        return parsed;

    } catch (error) {

        console.error(
            "Could not read guest data:",
            error
        );


        return [];

    }

}


/* =========================================================
   SAVE GUESTS
========================================================= */

function saveMembers(
    members
) {

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(
                members
            )
        );


        return true;

    } catch (error) {

        console.error(
            "Could not save guest data:",
            error
        );


        return false;

    }

}


/* =========================================================
   NORMALIZE TEXT
========================================================= */

function normalizeText(
    value
) {

    return String(
        value || ""
    )
        .trim()
        .replace(
            /\s+/g,
            " "
        )
        .toLowerCase();

}


/* =========================================================
   ESCAPE HTML
========================================================= */

function escapeHTML(
    value
) {

    return String(
        value || ""
    )
        .replace(
            /&/g,
            "&amp;"
        )
        .replace(
            /</g,
            "&lt;"
        )
        .replace(
            />/g,
            "&gt;"
        )
        .replace(
            /"/g,
            "&quot;"
        )
        .replace(
            /'/g,
            "&#039;"
        );

}


/* =========================================================
   DUPLICATE CHECK
========================================================= */

function isDuplicateMember(
    firstName,
    lastName
) {

    const first =
        normalizeText(
            firstName
        );


    const last =
        normalizeText(
            lastName
        );


    return getMembers()
        .some(
            member => {

                return (
                    normalizeText(
                        member.firstName
                    ) === first
                    &&
                    normalizeText(
                        member.lastName
                    ) === last
                );

            }
        );

}


/* =========================================================
   CREATE MEMBER ID
========================================================= */

function createMemberId(
    members
) {

    let highest =
        0;


    members.forEach(
        member => {

            const match =
                String(
                    member.memberId || ""
                )
                    .match(
                        /SN-(\d+)/
                    );


            if (match) {

                highest =
                    Math.max(
                        highest,
                        Number(
                            match[1]
                        )
                    );

            }

        }
    );


    return (
        "SN-" +
        String(
            highest + 1
        ).padStart(
            3,
            "0"
        )
    );

}


/* =========================================================
   GUEST FORM
========================================================= */

function initGuestForm() {

    const form =
        document.getElementById(
            "guestForm"
        );


    if (!form) return;


    const firstName =
        document.getElementById(
            "firstName"
        );


    const lastName =
        document.getElementById(
            "lastName"
        );


    const village =
        document.getElementById(
            "village"
        );


    const submitArea =
        document.getElementById(
            "submitArea"
        );


    const status =
        document.getElementById(
            "formStatus"
        );


    const submitButton =
        document.getElementById(
            "submitGuest"
        );


    if (
        !firstName ||
        !lastName ||
        !village ||
        !submitArea
    ) {

        return;

    }


    /*
        Submit button appears only
        after required fields are filled.
    */

    function updateSubmitButton() {

        const first =
            firstName.value.trim();


        const villageValue =
            village.value.trim();


        const valid =
            first.length >= 2 &&
            villageValue.length >= 2;


        submitArea.hidden =
            !valid;


        if (
            !valid &&
            status
        ) {

            status.textContent =
                "";

            status.className =
                "form-status";

        }

    }


    [
        firstName,
        lastName,
        village
    ]
        .forEach(
            field => {

                field.addEventListener(
                    "input",
                    updateSubmitButton
                );

            }
        );


    updateSubmitButton();


    form.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const first =
                firstName.value.trim();


            const last =
                lastName.value.trim();


            const villageValue =
                village.value.trim();


            /*
                Required validation
            */

            if (
                first.length < 2 ||
                villageValue.length < 2
            ) {

                showFormStatus(
                    "Please fill your first name and village.",
                    "error"
                );


                updateSubmitButton();

                return;

            }


            /*
                Duplicate validation
            */

            if (
                isDuplicateMember(
                    first,
                    last
                )
            ) {

                showFormStatus(
                    "This guest is already added.",
                    "error"
                );


                showToast(
                    "Guest already exists",
                    "⚠"
                );


                return;

            }


            const members =
                getMembers();


            const member = {

                memberId:
                    createMemberId(
                        members
                    ),

                firstName:
                    first,

                lastName:
                    last,

                village:
                    villageValue,

                createdAt:
                    new Date()
                        .toISOString()

            };


            members.push(
                member
            );


            const saved =
                saveMembers(
                    members
                );


            if (!saved) {

                showFormStatus(
                    "Could not save the guest. Please try again.",
                    "error"
                );

                return;

            }


            renderMembers();


            form.reset();


            submitArea.hidden =
                true;


            showFormStatus(
                `Welcome ${first}! You have been added to our Coming Guests.`,
                "success"
            );


            showToast(
                `Welcome ${first} ✦`,
                "♡"
            );


            /*
                Scroll to Coming Guests
            */

            setTimeout(
                () => {

                    const membersSection =
                        document.getElementById(
                            "comingGuests"
                        );


                    if (
                        membersSection
                    ) {

                        membersSection.scrollIntoView({
                            behavior:
                                "smooth",
                            block:
                                "start"
                        });

                    }

                },
                500
            );

        }
    );


    submitButton?.addEventListener(
        "click",
        () => {

            if (
                firstName.value.trim()
                    .length < 2
                ||
                village.value.trim()
                    .length < 2
            ) {

                updateSubmitButton();

            }

        }
    );

}


/* =========================================================
   FORM STATUS
========================================================= */

function showFormStatus(
    message,
    type
) {

    const status =
        document.getElementById(
            "formStatus"
        );


    if (!status) return;


    status.textContent =
        message;


    status.className =
        `form-status ${type}`;

}


/* =========================================================
   RENDER GUESTS
========================================================= */

function renderMembers() {

    const container =
        document.getElementById(
            "membersList"
        );


    if (!container) return;


    const members =
        getMembers();


    container.innerHTML =
        "";


    if (!members.length) {

        container.innerHTML = `

            <div class="no-members">

                <span>♡</span>

                <p>
                    Be the first beautiful
                    person to join us.
                </p>

            </div>

        `;

        return;

    }


    /*
        Newest guest first.
    */

    const sortedMembers =
        [...members]
            .reverse();


    sortedMembers.forEach(
        member => {

            const card =
                document.createElement(
                    "article"
                );


            card.className =
                "member-card";


            const fullName =
                [
                    member.firstName,
                    member.lastName
                ]
                    .filter(Boolean)
                    .join(" ");


            const village =
                member.village ||
                "";


            card.innerHTML = `

                <div class="member-info">

                    <div class="member-name">
                        ${escapeHTML(fullName)}
                    </div>

                    <div class="member-village">
                        ${escapeHTML(village)}
                    </div>

                </div>

                <button
                    type="button"
                    class="member-delete"
                    title="Delete guest"
                    aria-label="Delete ${escapeHTML(fullName)}"
                    
                >
                    <span style="color: #39e878;">✔</span>
                </button>

            `;


            const deleteButton =
                card.querySelector(
                    ".member-delete"
                );


            deleteButton?.addEventListener(
                "click",
                event => {

                    event.preventDefault();

                    event.stopPropagation();


                    requestDeleteMember(
                        member.memberId
                    );

                }
            );


            container.appendChild(
                card
            );

        }
    );

}


/* =========================================================
   DELETE MODAL
========================================================= */

function initDeleteModal() {

    const modal =
        document.getElementById(
            "deletePasswordModal"
        );


    const passwordInput =
        document.getElementById(
            "deletePassword"
        );


    if (!modal) return;


    /*
        Enter key = confirm
    */

    passwordInput?.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Enter"
            ) {

                event.preventDefault();

                confirmDeleteMember();

            }


            if (
                event.key === "Escape"
            ) {

                closeDeleteModal();

            }

        }
    );


    /*
        Escape closes modal.
    */

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape" &&
                modal.classList.contains(
                    "active"
                )
            ) {

                closeDeleteModal();

            }

        }
    );


    /*
        Click outside box closes modal.
    */

    modal.addEventListener(
        "click",
        event => {

            if (
                event.target === modal
            ) {

                closeDeleteModal();

            }

        }
    );

}


/* =========================================================
   REQUEST DELETE
========================================================= */

function requestDeleteMember(
    memberId
) {

    const members =
        getMembers();


    const member =
        members.find(
            item =>
                item.memberId ===
                memberId
        );


    if (!member) return;


    memberToDelete =
        memberId;


    const modal =
        document.getElementById(
            "deletePasswordModal"
        );


    const input =
        document.getElementById(
            "deletePassword"
        );


    const error =
        document.getElementById(
            "deletePasswordError"
        );


    if (!modal) return;


    if (input) {

        input.value =
            "";

    }


    if (error) {

        error.textContent =
            "";

    }


    modal.classList.add(
        "active"
    );


    modal.setAttribute(
        "aria-hidden",
        "false"
    );


    document.body.classList.add(
        "modal-open"
    );


    setTimeout(
        () => {

            input?.focus();

        },
        150
    );

}


/* =========================================================
   CONFIRM DELETE
========================================================= */

function confirmDeleteMember() {

    if (!memberToDelete) {

        closeDeleteModal();

        return;

    }


    const input =
        document.getElementById(
            "deletePassword"
        );


    const error =
        document.getElementById(
            "deletePasswordError"
        );


    const enteredPassword =
        input
            ? input.value
            : "";


    /*
        Wrong password
    */

    if (
        enteredPassword !==
        DELETE_PASSWORD
    ) {

        if (error) {

            error.textContent =
                "Incorrect password. Please try again.";

        }


        if (input) {

            input.value =
                "";

            input.focus();

        }


        return;

    }


    /*
        Correct password
    */

    const members =
        getMembers();


    const deletedMember =
        members.find(
            member =>
                member.memberId ===
                memberToDelete
        );


    const updatedMembers =
        members.filter(
            member =>
                member.memberId !==
                memberToDelete
        );


    const saved =
        saveMembers(
            updatedMembers
        );


    if (!saved) {

        if (error) {

            error.textContent =
                "Could not delete this guest.";

        }

        return;

    }


    renderMembers();


    closeDeleteModal();


    if (
        deletedMember
    ) {

        showToast(
            `${deletedMember.firstName} removed`,
            "✓"
        );

    }

}


/* =========================================================
   CLOSE DELETE MODAL
========================================================= */

function closeDeleteModal() {

    const modal =
        document.getElementById(
            "deletePasswordModal"
        );


    const input =
        document.getElementById(
            "deletePassword"
        );


    const error =
        document.getElementById(
            "deletePasswordError"
        );


    memberToDelete =
        null;


    if (!modal) return;


    modal.classList.remove(
        "active"
    );


    modal.setAttribute(
        "aria-hidden",
        "true"
    );


    document.body.classList.remove(
        "modal-open"
    );


    if (input) {

        input.value =
            "";

    }


    if (error) {

        error.textContent =
            "";

    }

}


/* =========================================================
   TOAST
========================================================= */

function showToast(
    message,
    icon = "✦"
) {

    let toast =
        document.getElementById(
            "weddingToast"
        );


    /*
        Create toast automatically
        if HTML does not contain one.
    */

    if (!toast) {

        toast =
            document.createElement(
                "div"
            );


        toast.id =
            "weddingToast";


        toast.innerHTML = `

            <span class="toast-icon">
                ✦
            </span>

            <span class="toast-message">
                Welcome!
            </span>

        `;


        Object.assign(
            toast.style,
            {

                position:
                    "fixed",

                left:
                    "50%",

                bottom:
                    "30px",

                transform:
                    "translate(-50%, 20px)",

                zIndex:
                    "100000",

                display:
                    "flex",

                alignItems:
                    "center",

                gap:
                    "10px",

                padding:
                    "13px 20px",

                border:
                    "1px solid rgba(234,211,155,0.3)",

                borderRadius:
                    "100px",

                background:
                    "rgba(36,21,29,0.95)",

                color:
                    "#fff",

                boxShadow:
                    "0 20px 50px rgba(0,0,0,0.25)",

                opacity:
                    "0",

                pointerEvents:
                    "none",

                transition:
                    "0.35s ease",

                fontSize:
                    "12px"

            }
        );


        document.body.appendChild(
            toast
        );

    }


    const iconElement =
        toast.querySelector(
            ".toast-icon"
        );


    const messageElement =
        toast.querySelector(
            ".toast-message"
        );


    if (iconElement) {

        iconElement.textContent =
            icon;

    }


    if (messageElement) {

        messageElement.textContent =
            message;

    }


    toast.style.opacity =
        "1";


    toast.style.transform =
        "translate(-50%, 0)";


    clearTimeout(
        toast._timer
    );


    toast._timer =
        setTimeout(
            () => {

                toast.style.opacity =
                    "0";


                toast.style.transform =
                    "translate(-50%, 20px)";

            },
            3000
        );

}


/* =========================================================
   WEDDING QUIZ
========================================================= */

function initWeddingGame() {

    const questionElement =
        document.getElementById(
            "gameQuestion"
        );


    const optionsElement =
        document.getElementById(
            "gameOptions"
        );


    const progressElement =
        document.getElementById(
            "gameProgress"
        );


    const scoreElement =
        document.getElementById(
            "gameScore"
        );


    const numberElement =
        document.getElementById(
            "gameQuestionNumber"
        );


    const resultElement =
        document.getElementById(
            "gameResult"
        );


    const resultTitle =
        document.getElementById(
            "gameResultTitle"
        );


    const resultText =
        document.getElementById(
            "gameResultText"
        );


    const restartButton =
        document.getElementById(
            "gameRestart"
        );


    if (
        !questionElement ||
        !optionsElement
    ) {

        return;

    }


    const questions = [

        {

            question:
                "Who are celebrating their wedding?",

            options: [

                "Sahil & Nagma",

                "Rahul & Priya",

                "Ayaan & Sara",

                "Dhiraj & Neha"

            ],

            answer:
                0

        },


        {

            question:
                "When is the wedding?" ,

            options: [

                "25 December 2026",

                "27 December 2026",

                "28 December 2026",

                "31 December 2026"

            ],

            answer:
                2

        },


        {

            question:
                "Where will the wedding take place?",

            options: [

                "Pune",

                "Mumbai",

                "Latur",

                "Nashik"

            ],

            answer:
                2

        },


        {

            question:
                "What time does the wedding begin?",

            options: [

                "12:00 AM",

                "2:00 PM",

                "12:00 PM",

                "7:00 PM"

            ],

            answer:
                2

        },


        {

            question:
                "What makes this celebration special?",

            options: [

                "Only the decorations",

                "Family, friends, love and blessings",

                "Only the food",

                "Only the music"

            ],

            answer:
                1

        },



    ];


    let currentQuestion =
        0;


    let score =
        0;


    let answered =
        false;


    function updateGame() {

        const question =
            questions[
                currentQuestion
            ];


        answered =
            false;


        if (resultElement) {

            resultElement.hidden =
                true;

        }


        if (optionsElement) {

            optionsElement.innerHTML =
                "";

        }


        questionElement.textContent =
            question.question;


        if (numberElement) {

            numberElement.textContent =
                String(
                    currentQuestion + 1
                ).padStart(
                    2,
                    "0"
                );

        }


        if (progressElement) {

            progressElement.textContent =
                `Question ${
                    currentQuestion + 1
                } of ${
                    questions.length
                }`;

        }


        if (scoreElement) {

            scoreElement.textContent =
                `Score: ${score}`;

        }


        question.options.forEach(
            (
                option,
                index
            ) => {

                const button =
                    document.createElement(
                        "button"
                    );


                button.type =
                    "button";


                button.className =
                    "game-option";


                button.textContent =
                    option;


                button.addEventListener(
                    "click",
                    () => {

                        answerQuestion(
                            index,
                            button
                        );

                    }
                );


                optionsElement.appendChild(
                    button
                );

            }
        );

    }


    function answerQuestion(
        selectedIndex,
        selectedButton
    ) {

        if (answered) return;


        answered =
            true;


        const question =
            questions[
                currentQuestion
            ];


        const buttons =
            optionsElement.querySelectorAll(
                ".game-option"
            );


        buttons.forEach(
            (
                button,
                index
            ) => {

                button.disabled =
                    true;


                if (
                    index ===
                    question.answer
                ) {

                    button.classList.add(
                        "correct"
                    );

                }

            }
        );


        if (
            selectedIndex ===
            question.answer
        ) {

            score++;


            selectedButton.classList.add(
                "correct"
            );

        } else {

            selectedButton.classList.add(
                "wrong"
            );

        }


        if (scoreElement) {

            scoreElement.textContent =
                `Score: ${score}`;

        }


        setTimeout(
            () => {

                if (
                    currentQuestion <
                    questions.length - 1
                ) {

                    currentQuestion++;

                    updateGame();

                } else {

                    finishGame();

                }

            },
            900
        );

    }


    function finishGame() {

        optionsElement.innerHTML =
            "";


        questionElement.style.display =
            "none";


        if (numberElement) {

            numberElement.style.display =
                "none";

        }


        if (resultElement) {

            resultElement.hidden =
                false;

        }


        if (resultTitle) {

            if (score === 5) {

                resultTitle.textContent =
                    "Perfect! ♥";

            } else if (score >= 3) {

                resultTitle.textContent =
                    "Beautiful! ✦";

            } else {

                resultTitle.textContent =
                    "Thank You! ♡";

            }

        }


        if (resultText) {

            resultText.textContent =
                `You scored ${score} out of ${questions.length}. Thank you for playing our little wedding quiz.`;

        }


        if (progressElement) {

            progressElement.textContent =
                "Quiz Completed";

        }


        if (scoreElement) {

            scoreElement.textContent =
                `Final Score: ${score}`;

        }

    }


    function restartGame() {

        currentQuestion =
            0;


        score =
            0;


        questionElement.style.display =
            "";


        if (numberElement) {

            numberElement.style.display =
                "";

        }


        updateGame();

    }


    restartButton?.addEventListener(
        "click",
        restartGame
    );


    updateGame();

}


/* =========================================================
   WINDOW RESIZE
========================================================= */

let resizeTimer;


window.addEventListener(
    "resize",
    () => {

        clearTimeout(
            resizeTimer
        );


        resizeTimer =
            setTimeout(
                () => {

                    /*
                        Recreate VFX only when
                        screen size changes significantly.
                    */

                    initParticles();

                    initStars();

                    initHearts();

                    initPetals();

                },
                350
            );

    }
);


/* =========================================================
   LOCAL STORAGE DEBUG HELPERS
========================================================= */

/*
    Open browser console and use:

    getWeddingMembers()

    deleteAllWeddingMembers()

    deleteWeddingMember("SN-001")
*/


window.getWeddingMembers =
    function () {

        return getMembers();

    };


window.deleteAllWeddingMembers =
    function () {

        localStorage.removeItem(
            STORAGE_KEY
        );


        renderMembers();


        console.log(
            "All Nagma & Sahil guest data deleted."
        );

    };


window.deleteWeddingMember =
    function (
        memberId
    ) {

        const members =
            getMembers();


        const filtered =
            members.filter(
                member =>
                    member.memberId !==
                    memberId
            );


        saveMembers(
            filtered
        );


        renderMembers();


        console.log(
            `${memberId} deleted.`
        );

    };


/* =========================================================
   FINAL MESSAGE
========================================================= */

console.log(
    "%c Nagma & Sahil Wedding Website ♡ ",
    `
        background:#351D29;
        color:#F4DFA8;
        padding:8px 14px;
        border-radius:20px;
        font-weight:bold;
    `
);
/* =========================================================
   WEDDING MATERIAL FALL
========================================================= */

function initWeddingMaterialFall() {

    const trigger =
        document.getElementById(
            "heroCelebrationTrigger"
        );

    if (!trigger) return;


    trigger.addEventListener(
        "click",
        () => {

            const symbols = [
               
                "❤️❤️❤️",
                "💖",
                "💕💕💕",
                "🌸",
                "🌹",
                "🌷",
                "🌺",
                "✨",
                "⭐",
                "💫",
                "🎉",
                "🎊",
                "💐",
                "🩷",
                "🤍",
                "🌼",
                "✨💫"
            ];


            const count =
                window.innerWidth < 600
                    ? 45
                    : 80;


            for (
                let i = 0;
                i < count;
                i++
            ) {

                const particle =
                    document.createElement(
                        "span"
                    );


                particle.className =
                    "wedding-fall-particle";


                particle.textContent =
                    symbols[
                        Math.floor(
                            Math.random() *
                            symbols.length
                        )
                    ];


              const startX =
    Math.random() * window.innerWidth;


                const startY =
    55 +
    Math.random() * 35;


                particle.style.setProperty(
                    "--start-x",
                    `${startX}px`
                );


                particle.style.setProperty(
                    "--start-y",
                    `${startY}px`
                );


                particle.style.setProperty(
                    "--rotation-start",
                    `${Math.random() * 360}deg`
                );


                particle.style.setProperty(
                    "--fall-duration",
                    `${6 + Math.random() * 5}s`
                );


                particle.style.setProperty(
                    "--drift-x",
                    `${-180 + Math.random() * 360}px`
                );


                particle.style.setProperty(
                    "--rotation-end",
                    `${360 + Math.random() * 720}deg`
                );


                particle.style.fontSize =
                    `${16 + Math.random() * 20}px`;


                particle.style.animationDelay =
                    `${Math.random() * 0.15}s`;


                document.body.appendChild(
                    particle
                );


                setTimeout(
                    () => {
                        particle.remove();
                    },
                    13000
                );

            }

        }
    );

}


/* =====================================
   WEDDING BACKGROUND MUSIC SYSTEM
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const bgmAudio = document.getElementById("bgmAudio");
    const musicPlay = document.getElementById("musicPlay");

    if (!bgmAudio || !musicPlay) return;

    // MUSIC SETTINGS

    bgmAudio.volume = 0.45;

    // UPDATE PLAY BUTTON

    function updateMusicButton() {

        if (bgmAudio.paused) {

            musicPlay.textContent = "▶";
            musicPlay.setAttribute("aria-label", "Play music");

        } else {

            musicPlay.textContent = "Ⅱ";
            musicPlay.setAttribute("aria-label", "Pause music");

        }

    }

    // PLAY MUSIC

    async function playWeddingMusic() {

        try {

            await bgmAudio.play();

            updateMusicButton();

        } catch (error) {

            console.log("Autoplay blocked. Press Play button.");

            updateMusicButton();

        }

    }

    // PAUSE MUSIC

    function pauseWeddingMusic() {

        bgmAudio.pause();

        updateMusicButton();

    }

    // PLAY / PAUSE BUTTON

    musicPlay.addEventListener("click", function () {

        if (bgmAudio.paused) {

            playWeddingMusic();

        } else {

            pauseWeddingMusic();

        }

    });

    // UPDATE BUTTON AUTOMATICALLY

    bgmAudio.addEventListener("play", updateMusicButton);
    bgmAudio.addEventListener("pause", updateMusicButton);
    bgmAudio.addEventListener("ended", updateMusicButton);

    // RESET TO BEGINNING ON EVERY REFRESH

    function startFromBeginning() {

        bgmAudio.currentTime = 0;

        playWeddingMusic();

    }

    if (bgmAudio.readyState >= 1) {

        startFromBeginning();

    } else {

        bgmAudio.addEventListener(
            "loadedmetadata",
            startFromBeginning,
            { once: true }
        );

    }

});
