
/* =========================================================
   FARM DIRECT ROSES
   USA ROSE INQUIRY FORM
   Independent form behavior
   Does not modify product quote form
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("fd-inquiry-form");

    if (!form) {
        return;
    }


    /* =====================================================
       DATE ELEMENTS
    ===================================================== */

    const dateInput = document.getElementById("delivery-date");
    const dateError = document.getElementById("fd-date-error");


    /* =====================================================
       DATE HELPERS
    ===================================================== */

    function formatDate(date) {

        const year = date.getFullYear();

        const month = String(date.getMonth() + 1).padStart(2, "0");

        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }


    function addBusinessDays(date, days) {

        const result = new Date(date);

        let addedDays = 0;

        while (addedDays < days) {

            result.setDate(result.getDate() + 1);

            const day = result.getDay();

            if (day !== 0 && day !== 6) {
                addedDays++;
            }

        }

        return result;
    }


    function addMonths(date, months) {

        const result = new Date(date);

        result.setMonth(result.getMonth() + months);

        return result;
    }


    /* =====================================================
       DATE LIMITS
       Same rules as the product quote form
    ===================================================== */

    let minimumDate = null;
    let maximumDate = null;

    if (dateInput) {

        const today = new Date();

        today.setHours(0, 0, 0, 0);

        minimumDate = addBusinessDays(today, 15);

        maximumDate = addMonths(today, 4);

        dateInput.min = formatDate(minimumDate);

        dateInput.max = formatDate(maximumDate);

    }


    /* =====================================================
       DATE VALIDATION
    ===================================================== */

    function validateDeliveryDate() {

        if (!dateInput || !dateInput.value) {

            if (dateInput) {
                dateInput.setCustomValidity("");
            }

            if (dateError) {
                dateError.textContent = "";
            }

            return false;
        }


        const selectedDate = new Date(`${dateInput.value}T00:00:00`);

        const day = selectedDate.getDay();


        if (day === 0 || day === 6) {

            dateInput.setCustomValidity(
                "Please select a weekday. Saturdays and Sundays are unavailable."
            );

            if (dateError) {
                dateError.textContent =
                    "Please select a weekday. Saturdays and Sundays are unavailable.";
            }

            return false;
        }


        if (selectedDate < minimumDate) {

            dateInput.setCustomValidity(
                "Please select a date at least 15 business days from today."
            );

            if (dateError) {
                dateError.textContent =
                    "Please allow at least 15 business days for preparation and shipping.";
            }

            return false;
        }


        if (selectedDate > maximumDate) {

            dateInput.setCustomValidity(
                "For delivery dates beyond four months, please contact us directly."
            );

            if (dateError) {
                dateError.textContent =
                    "For planning beyond four months, please contact us directly.";
            }

            return false;
        }


        dateInput.setCustomValidity("");

        if (dateError) {
            dateError.textContent = "";
        }

        return true;

    }


    if (dateInput) {

        dateInput.addEventListener("change", validateDeliveryDate);

        dateInput.addEventListener("input", validateDeliveryDate);

    }


    /* =====================================================
       CONDITIONAL FIELD HELPERS
    ===================================================== */

    function toggleConditionalField(trigger, wrapper, field, shouldShow) {

        if (!trigger || !wrapper || !field) {
            return;
        }

        wrapper.hidden = !shouldShow;

        field.required = shouldShow;

        if (!shouldShow) {
            field.value = "";
            field.setCustomValidity("");
        }

    }


    /* =====================================================
       OTHER SOURCING METHOD
    ===================================================== */

    const buyingExperience = document.getElementById("buying-experience");

    const otherSourcingWrap = document.getElementById("other-sourcing-wrap");

    const otherSourcing = document.getElementById("other-sourcing");


    function updateSourcingField() {

        const showOther =
            buyingExperience &&
            buyingExperience.value === "Other sourcing method";

        toggleConditionalField(
            buyingExperience,
            otherSourcingWrap,
            otherSourcing,
            showOther
        );

    }


    if (buyingExperience) {

        buyingExperience.addEventListener("change", updateSourcingField);

        updateSourcingField();

    }


    /* =====================================================
       OTHER PREPARATION REQUIREMENTS
    ===================================================== */

    const otherPreparationCheck =
        document.getElementById("other-preparation-check");

    const otherPreparationWrap =
        document.getElementById("other-preparation-wrap");

    const otherPreparation =
        document.getElementById("other-preparation");


    function updatePreparationField() {

        const showOther =
            otherPreparationCheck &&
            otherPreparationCheck.checked;

        toggleConditionalField(
            otherPreparationCheck,
            otherPreparationWrap,
            otherPreparation,
            showOther
        );

    }


    if (otherPreparationCheck) {

        otherPreparationCheck.addEventListener(
            "change",
            updatePreparationField
        );

        updatePreparationField();

    }


    /* =====================================================
       QUANTITY VALIDATION
    ===================================================== */

    const quantityInput = document.getElementById("quantity");

    if (quantityInput) {

        quantityInput.addEventListener("input", () => {

            if (
                quantityInput.value &&
                Number(quantityInput.value) < 1
            ) {

                quantityInput.setCustomValidity(
                    "Please enter a quantity greater than zero."
                );

            } else {

                quantityInput.setCustomValidity("");

            }

        });

    }


    /* =====================================================
       FORM SUBMISSION VALIDATION
    ===================================================== */

    form.addEventListener("submit", (event) => {

        const dateIsValid = validateDeliveryDate();

        if (!dateIsValid) {

            event.preventDefault();

            if (dateInput) {
                dateInput.reportValidity();

                dateInput.focus();
            }

            return;
        }


        if (!form.checkValidity()) {

            event.preventDefault();

            form.reportValidity();

        }

    });


});
