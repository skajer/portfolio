(function () {
    function initPage() {
        var toggle = document.querySelector(".menu-toggle");
        var menu = document.querySelector(".nav-menu");
        if (!toggle || !menu) return;
        toggle.addEventListener("click", function () {
            var open = menu.classList.toggle("active");
            toggle.setAttribute("aria-expanded", open ? "true" : "false");
        });
        document.querySelectorAll(".nav-link").forEach(function (link) {
            link.addEventListener("click", function () {
                menu.classList.remove("active");
                toggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initPage);
    else initPage();
})();
