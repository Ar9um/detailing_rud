const compare =
    document.querySelector(".compare");

const afterWrapper =
    document.querySelector(".compare-after-wrapper");

const afterImage =
    document.querySelector(".compare-after");

const divider =
    document.querySelector(".compare-divider");


if (
    compare &&
    afterWrapper &&
    afterImage &&
    divider
) {

    let isDragging = false;


    const updateAfterImageSize = () => {

        afterImage.style.width =
            `${compare.offsetWidth}px`;

        afterImage.style.height =
            `${compare.offsetHeight}px`;

    };


    updateAfterImageSize();


    window.addEventListener(
        "resize",
        updateAfterImageSize
    );


    const updatePosition = (clientX) => {

        const rect =
            compare.getBoundingClientRect();

        let position =
            clientX - rect.left;


        if (position < 0) {
            position = 0;
        }


        if (position > rect.width) {
            position = rect.width;
        }


        const percentage =
            (position / rect.width) * 100;


        afterWrapper.style.width =
            `${percentage}%`;

        divider.style.left =
            `${percentage}%`;

    };


    compare.addEventListener(
        "mousedown",
        (event) => {

            isDragging = true;

            updatePosition(
                event.clientX
            );

        }
    );


    window.addEventListener(
        "mousemove",
        (event) => {

            if (!isDragging) {
                return;
            }

            updatePosition(
                event.clientX
            );

        }
    );


    window.addEventListener(
        "mouseup",
        () => {

            isDragging = false;

        }
    );


    compare.addEventListener(
        "touchstart",
        (event) => {

            updatePosition(
                event.touches[0].clientX
            );

        },
        {
            passive: true
        }
    );


    compare.addEventListener(
        "touchmove",
        (event) => {

            updatePosition(
                event.touches[0].clientX
            );

        },
        {
            passive: true
        }
    );

}
const calculateModal =
    document.querySelector("#calculateModal");

const calculateButtons =
    document.querySelectorAll(".calculate-button");

const calculateClose =
    document.querySelector(".calculate-close");

const calculateBackdrop =
    document.querySelector(".calculate-backdrop");


const openCalculateModal = () => {

    if (!calculateModal) {
        return;
    }

    calculateModal.classList.add("active");

    document.body.style.overflow = "hidden";

};


const closeCalculateModal = () => {

    if (!calculateModal) {
        return;
    }

    calculateModal.classList.remove("active");

    const menuIsOpen =
        typeof mobileMenu !== "undefined" &&
        mobileMenu &&
        mobileMenu.classList.contains("active");

    if (!menuIsOpen) {
        document.body.style.overflow = "";
    }

};


calculateButtons.forEach((button) => {

    button.addEventListener(
        "click",
        openCalculateModal
    );

});


if (calculateClose) {
    calculateClose.addEventListener(
        "click",
        closeCalculateModal
    );
}


if (calculateBackdrop) {
    calculateBackdrop.addEventListener(
        "click",
        closeCalculateModal
    );
}
document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Escape" &&
            calculateModal &&
            calculateModal.classList.contains("active")
        ) {

            closeCalculateModal();

        }

    }
);
const header =
    document.querySelector(".header");


const updateHeader = () => {

    if (!header) {
        return;
    }

    if (window.scrollY > 120) {

        header.classList.add("header-scrolled");

    } else {

        header.classList.remove("header-scrolled");

    }

};


window.addEventListener(
    "scroll",
    updateHeader
);


updateHeader();

// =========================
// MOBILE MENU
// =========================

const menuToggle =
    document.querySelector(".menu-toggle");

const mobileMenu =
    document.querySelector(".mobile-menu");

const mobileLinks =
    document.querySelectorAll(".mobile-navigation a");


const lockBody = () => {
    document.body.style.overflow = "hidden";
};


const unlockBodyIfPossible = () => {
    const modalIsOpen =
        calculateModal &&
        calculateModal.classList.contains("active");

    const menuIsOpen =
        mobileMenu &&
        mobileMenu.classList.contains("active");

    if (!modalIsOpen && !menuIsOpen) {
        document.body.style.overflow = "";
    }
};


const openMobileMenu = () => {
    if (!mobileMenu || !menuToggle) {
        return;
    }

    mobileMenu.classList.add("active");
    menuToggle.classList.add("active");

    mobileMenu.setAttribute("aria-hidden", "false");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Закрыть меню");

    if (header) {
        header.classList.add("menu-open");
    }

    lockBody();
};


const closeMobileMenu = () => {
    if (!mobileMenu || !menuToggle) {
        return;
    }

    mobileMenu.classList.remove("active");
    menuToggle.classList.remove("active");

    mobileMenu.setAttribute("aria-hidden", "true");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Открыть меню");

    if (header) {
        header.classList.remove("menu-open");
    }

    unlockBodyIfPossible();
};


if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
        if (mobileMenu.classList.contains("active")) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    });

    mobileLinks.forEach((link) => {
        link.addEventListener("click", closeMobileMenu);
    });

    window.addEventListener("resize", () => {
        if (
            window.innerWidth > 900 &&
            mobileMenu.classList.contains("active")
        ) {
            closeMobileMenu();
        }
    });
}


document.addEventListener("keydown", (event) => {
    if (
        event.key === "Escape" &&
        mobileMenu &&
        mobileMenu.classList.contains("active")
    ) {
        closeMobileMenu();
    }
});


// =========================
// DEMO FORM
// =========================

const calculateForm =
    document.querySelector(".calculate-form");

if (calculateForm) {
    calculateForm.addEventListener("submit", (event) => {
        event.preventDefault();
    });
}
