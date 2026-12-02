// 
// MOBILE NAVIGATION
// 

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const icon = menuBtn.querySelector("i");

        if (navLinks.classList.contains("active")) {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");
        } else {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }

    });


    // Close menu after clicking a link

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            const icon = menuBtn.querySelector("i");

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");

        });

    });

}


// 
// CURRENT YEAR
// 

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// 
// AI TUTOR DEMO
// 

const aiInput = document.querySelector(".ai-input input");
const aiButton = document.querySelector(".ai-input button");
const aiCard = document.querySelector(".ai-card");

function askAITutor() {

    if (!aiInput || !aiCard) {
        return;
    }

    const question = aiInput.value.trim();

    if (question === "") {
        alert("Please enter your question.");
        return;
    }


    const userMessage = document.createElement("div");

    userMessage.className = "chat-message user";

    userMessage.textContent = question;

    const inputBox = aiCard.querySelector(".ai-input");

    aiCard.insertBefore(userMessage, inputBox);


    aiInput.value = "";


    setTimeout(function () {

        const botMessage = document.createElement("div");

        botMessage.className = "chat-message bot";

        botMessage.textContent =
            "Great question! EduSmart AI Tutor can provide step-by-step explanations for this topic.";

        aiCard.insertBefore(botMessage, inputBox);

    }, 700);
}


if (aiButton) {
    aiButton.addEventListener("click", askAITutor);
}


if (aiInput) {

    aiInput.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {
            askAITutor();
        }

    });

}


// 
// BUTTON CLICK FEEDBACK
// 

document.querySelectorAll(".primary-btn").forEach(function (button) {

    button.addEventListener("click", function () {

        button.style.transform = "scale(.98)";

        setTimeout(function () {
            button.style.transform = "";
        }, 120);

    });

});


// 
// ESCAPE KEY
// 

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && navLinks) {

        navLinks.classList.remove("active");

        if (menuBtn) {

            const icon = menuBtn.querySelector("i");

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");

        }

    }

});

// 
// LOGIN FORM
// 

const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const role = document.getElementById("role").value;
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        if (role === "" || email === "" || password === "") {

            loginMessage.style.display = "block";
            loginMessage.textContent =
                "Please fill all required fields.";

            return;
        }

        loginMessage.style.display = "block";

        loginMessage.textContent =
            "Login successful! Redirecting to dashboard...";

        setTimeout(function () {
            window.location.href = "dashboard.html";
        }, 1000);

    });
}


// 
// SHOW / HIDE PASSWORD
// 

const passwordToggle =
    document.getElementById("passwordToggle");

const passwordInput =
    document.getElementById("password");

if (passwordToggle && passwordInput) {

    passwordToggle.addEventListener("click", function () {

        if (passwordInput.type === "password") {

            passwordInput.type = "text";

            passwordToggle.innerHTML =
                '<i class="fa-solid fa-eye-slash"></i>';

        } else {

            passwordInput.type = "password";

            passwordToggle.innerHTML =
                '<i class="fa-solid fa-eye"></i>';
        }

    });
}
// 
// DASHBOARD SIDEBAR
// 

const sidebarToggle =
    document.getElementById("sidebarToggle");

const sidebar =
    document.getElementById("sidebar");

if (sidebarToggle && sidebar) {

    sidebarToggle.addEventListener("click", function () {

        sidebar.classList.toggle("mobile-open");

    });

}


// 
// CURRENT DATE
//

const currentDate =
    document.getElementById("currentDate");

if (currentDate) {

    const today = new Date();

    const options = {
        day: "2-digit",
        month: "short",
        year: "numeric"
    };

    currentDate.textContent =
        today.toLocaleDateString("en-IN", options);
}


// 
// DASHBOARD SEARCH
// 

const dashboardSearch =
    document.getElementById("dashboardSearch");

if (dashboardSearch) {

    dashboardSearch.addEventListener("input", function () {

        const value =
            dashboardSearch.value.toLowerCase();

        const rows =
            document.querySelectorAll(".table-row");

        rows.forEach(function (row) {

            const text =
                row.textContent.toLowerCase();

            if (text.includes(value)) {
                row.style.display = "grid";
            } else {
                row.style.display = "none";
            }

        });

    });

}
// 
// STUDENT PAGE
// 

const addStudentBtn =
    document.getElementById("addStudentBtn");

const studentModal =
    document.getElementById("studentModal");

const closeStudentModal =
    document.getElementById("closeStudentModal");

const cancelStudent =
    document.getElementById("cancelStudent");

function openStudentModal() {

    if (studentModal) {
        studentModal.classList.add("show");
    }

}

function closeStudentModalBox() {

    if (studentModal) {
        studentModal.classList.remove("show");
    }

}

if (addStudentBtn) {
    addStudentBtn.addEventListener(
        "click",
        openStudentModal
    );
}

if (closeStudentModal) {
    closeStudentModal.addEventListener(
        "click",
        closeStudentModalBox
    );
}

if (cancelStudent) {
    cancelStudent.addEventListener(
        "click",
        closeStudentModalBox
    );
}


// Close modal when clicking outside

if (studentModal) {

    studentModal.addEventListener(
        "click",
        function (event) {

            if (event.target === studentModal) {
                closeStudentModalBox();
            }

        }
    );

}


// 
// STUDENT SEARCH
// 

const studentSearch =
    document.getElementById("studentSearch");

const studentRows =
    document.querySelectorAll(
        "#studentTableBody tr"
    );

function filterStudents() {

    if (!studentSearch) {
        return;
    }

    const searchValue =
        studentSearch.value.toLowerCase();

    const courseValue =
        document.getElementById("courseFilter")?.value
        || "all";

    const statusValue =
        document.getElementById("statusFilter")?.value
        || "all";

    let visibleCount = 0;

    studentRows.forEach(function (row) {

        const rowText =
            row.textContent.toLowerCase();

        const rowCourse =
            row.dataset.course;

        const rowStatus =
            row.dataset.status;

        const matchesSearch =
            rowText.includes(searchValue);

        const matchesCourse =
            courseValue === "all" ||
            rowCourse === courseValue;

        const matchesStatus =
            statusValue === "all" ||
            rowStatus === statusValue;

        if (
            matchesSearch &&
            matchesCourse &&
            matchesStatus
        ) {

            row.style.display = "";

            visibleCount++;

        } else {

            row.style.display = "none";

        }

    });


    const studentCount =
        document.getElementById("studentCount");

    if (studentCount) {
        studentCount.textContent =
            visibleCount;
    }

}


if (studentSearch) {
    studentSearch.addEventListener(
        "input",
        filterStudents
    );
}


const courseFilter =
    document.getElementById("courseFilter");

if (courseFilter) {
    courseFilter.addEventListener(
        "change",
        filterStudents
    );
}


const statusFilter =
    document.getElementById("statusFilter");

if (statusFilter) {
    statusFilter.addEventListener(
        "change",
        filterStudents
    );
}


// 
// SELECT ALL
// 

const selectAll =
    document.getElementById("selectAll");

if (selectAll) {

    selectAll.addEventListener(
        "change",
        function () {

            const checkboxes =
                document.querySelectorAll(
                    "#studentTableBody input[type='checkbox']"
                );

            checkboxes.forEach(function (checkbox) {

                checkbox.checked =
                    selectAll.checked;

            });

        }
    );

}


//
// ADD STUDENT FORM
// 

const studentForm =
    document.getElementById("studentForm");

if (studentForm) {

    studentForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            const firstName =
                document.getElementById(
                    "firstName"
                ).value.trim();

            const lastName =
                document.getElementById(
                    "lastName"
                ).value.trim();

            const course =
                document.getElementById(
                    "studentCourse"
                ).value;

            const batch =
                document.getElementById(
                    "studentBatch"
                ).value;

            if (
                firstName === "" ||
                lastName === "" ||
                course === "" ||
                batch === ""
            ) {

                alert(
                    "Please fill all required fields."
                );

                return;

            }


            alert(
                `${firstName} ${lastName} has been added successfully.`
            );


            studentForm.reset();

            closeStudentModalBox();

        }
    );

}
document.addEventListener("DOMContentLoaded", function () {

    /*  MOBILE MENU*/

    const menuBtn = document.getElementById("menuBtn");
    const sidebar = document.querySelector(".sidebar");

    if (menuBtn && sidebar) {

        menuBtn.addEventListener("click", function () {

            sidebar.classList.toggle("open");

        });

    }


    /* SEARCH*/

    const searchInput =
        document.getElementById("teacherSearch");

    const rows =
        document.querySelectorAll("#teachersTable tbody tr");

    function filterTeachers() {

        const searchValue =
            searchInput.value.toLowerCase();

        const subjectValue =
            document.getElementById("subjectFilter").value;

        const statusValue =
            document.getElementById("teacherStatusFilter").value;


        rows.forEach(function (row) {

            const rowText =
                row.textContent.toLowerCase();

            const rowSubject =
                row.dataset.subject;

            const rowStatus =
                row.dataset.status;


            const searchMatch =
                rowText.includes(searchValue);

            const subjectMatch =
                subjectValue === "all" ||
                rowSubject === subjectValue;

            const statusMatch =
                statusValue === "all" ||
                rowStatus === statusValue;


            if (
                searchMatch &&
                subjectMatch &&
                statusMatch
            ) {

                row.style.display = "";

            } else {

                row.style.display = "none";

            }

        });

    }


    if (searchInput) {

        searchInput.addEventListener(
            "input",
            filterTeachers
        );

    }


    document
        .getElementById("subjectFilter")
        .addEventListener(
            "change",
            filterTeachers
        );


    document
        .getElementById("teacherStatusFilter")
        .addEventListener(
            "change",
            filterTeachers
        );


    /* SELECT ALL */

    const selectAll =
        document.getElementById(
            "selectAllTeachers"
        );

    if (selectAll) {

        selectAll.addEventListener(
            "change",
            function () {

                const checkboxes =
                    document.querySelectorAll(
                        "#teachersTable tbody input[type='checkbox']"
                    );

                checkboxes.forEach(function (checkbox) {

                    checkbox.checked =
                        selectAll.checked;

                });

            }
        );

    }


    /* MODAL */

    const modal =
        document.getElementById(
            "teacherModal"
        );

    const openModal =
        document.getElementById(
            "openTeacherModal"
        );

    const closeModal =
        document.getElementById(
            "closeTeacherModal"
        );

    const cancelModal =
        document.getElementById(
            "cancelTeacherModal"
        );


    function showModal() {

        modal.classList.add("show");

    }


    function hideModal() {

        modal.classList.remove("show");

    }


    if (openModal) {

        openModal.addEventListener(
            "click",
            showModal
        );

    }


    if (closeModal) {

        closeModal.addEventListener(
            "click",
            hideModal
        );

    }


    if (cancelModal) {

        cancelModal.addEventListener(
            "click",
            hideModal
        );

    }


    /* Close modal when clicking outside */

    if (modal) {

        modal.addEventListener(
            "click",
            function (event) {

                if (event.target === modal) {

                    hideModal();

                }

            }
        );

    }


    /*  ADD TEACHER */

    const teacherForm =
        document.getElementById(
            "teacherForm"
        );

    if (teacherForm) {

        teacherForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                const firstName =
                    document.getElementById(
                        "teacherFirstName"
                    ).value.trim();

                const lastName =
                    document.getElementById(
                        "teacherLastName"
                    ).value.trim();

                const email =
                    document.getElementById(
                        "teacherEmail"
                    ).value.trim();

                const subject =
                    document.getElementById(
                        "teacherSubject"
                    ).value;

                const batch =
                    document.getElementById(
                        "teacherBatch"
                    ).value;


                if (
                    firstName === "" ||
                    lastName === "" ||
                    email === "" ||
                    subject === "" ||
                    batch === ""
                ) {

                    alert(
                        "Please fill all required fields."
                    );

                    return;

                }


                alert(
                    `Teacher ${firstName} ${lastName} added successfully!`
                );


                teacherForm.reset();

                hideModal();

            }
        );

    }


    /*  VIEW TEACHER */

    const viewButtons =
        document.querySelectorAll(
            ".view-btn"
        );

    viewButtons.forEach(function (button) {

        button.addEventListener(
            "click",
            function () {

                const teacherName =
                    button.dataset.name;

                alert(
                    `Teacher Profile\n\nName: ${teacherName}`
                );

            }
        );

    });


    /* EXPORT*/

    const exportBtn =
        document.getElementById(
            "exportBtn"
        );

    if (exportBtn) {

        exportBtn.addEventListener(
            "click",
            function () {

                const table =
                    document.getElementById(
                        "teachersTable"
                    );

                let csv = "";


                const headers =
                    table.querySelectorAll(
                        "thead th"
                    );

                const headerArray = [];


                headers.forEach(function (header) {

                    headerArray.push(
                        header.innerText.trim()
                    );

                });


                csv +=
                    headerArray.join(",") +
                    "\n";


                const tableRows =
                    table.querySelectorAll(
                        "tbody tr"
                    );


                tableRows.forEach(function (row) {

                    if (
                        row.style.display === "none"
                    ) {
                        return;
                    }


                    const cells =
                        row.querySelectorAll("td");

                    const rowData = [];


                    cells.forEach(function (cell) {

                        let value =
                            cell.innerText
                                .replace(/\n/g, " ")
                                .trim();

                        value =
                            value.replace(/,/g, "");

                        rowData.push(value);

                    });


                    csv +=
                        rowData.join(",") +
                        "\n";

                });


                const blob =
                    new Blob(
                        [csv],
                        {
                            type:
                                "text/csv;charset=utf-8;"
                        }
                    );


                const url =
                    URL.createObjectURL(blob);


                const link =
                    document.createElement("a");

                link.href = url;

                link.download =
                    "teachers.csv";

                link.click();

                URL.revokeObjectURL(url);

            }
        );

    }

});
document.addEventListener("DOMContentLoaded", function () {

    const menuBtn = document.getElementById("menuBtn");
    const sidebar = document.querySelector(".sidebar");

    const addCourseBtn = document.getElementById("addCourseBtn");
    const courseModal = document.getElementById("courseModal");

    const closeModal = document.getElementById("closeModal");
    const cancelModal = document.getElementById("cancelModal");

    const courseForm = document.getElementById("courseForm");

    const searchCourse = document.getElementById("searchCourse");
    const categoryFilter = document.getElementById("categoryFilter");
    const statusFilter = document.getElementById("statusFilter");

    const selectAll = document.getElementById("selectAll");


    /* MOBILE MENU */

    if (menuBtn) {
        menuBtn.addEventListener("click", function () {
            sidebar.classList.toggle("open");
        });
    }


    /* OPEN MODAL */

    addCourseBtn.addEventListener("click", function () {
        courseModal.classList.add("show");
    });


    /* CLOSE MODAL */

    function closeCourseModal() {
        courseModal.classList.remove("show");
        courseForm.reset();
    }

    closeModal.addEventListener("click", closeCourseModal);
    cancelModal.addEventListener("click", closeCourseModal);


    /* CLICK OUTSIDE MODAL */

    courseModal.addEventListener("click", function (event) {

        if (event.target === courseModal) {
            closeCourseModal();
        }

    });


    /* ADD COURSE */

    courseForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("courseName").value;
        const code = document.getElementById("courseCode").value;

        alert(
            `Course added successfully!\n\nCourse: ${name}\nCode: ${code}`
        );

        closeCourseModal();

    });


    /* SEARCH + FILTER */

    function filterCourses() {

        const searchValue = searchCourse.value.toLowerCase();
        const categoryValue = categoryFilter.value;
        const statusValue = statusFilter.value;

        const rows = document.querySelectorAll("#courseTable tbody tr");

        rows.forEach(function (row) {

            const text = row.innerText.toLowerCase();

            const category = row.children[3].innerText;
            const status = row.children[7].innerText;

            const searchMatch = text.includes(searchValue);

            const categoryMatch =
                categoryValue === "all" ||
                category === categoryValue;

            const statusMatch =
                statusValue === "all" ||
                status === statusValue;

            if (
                searchMatch &&
                categoryMatch &&
                statusMatch
            ) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }

        });

    }


    searchCourse.addEventListener("input", filterCourses);
    categoryFilter.addEventListener("change", filterCourses);
    statusFilter.addEventListener("change", filterCourses);


    /* SELECT ALL */

    selectAll.addEventListener("change", function () {

        const checkboxes =
            document.querySelectorAll(".course-check");

        checkboxes.forEach(function (checkbox) {
            checkbox.checked = selectAll.checked;
        });

    });


    /* VIEW BUTTON */

    document.querySelectorAll(".view-btn").forEach(function (button) {

        button.addEventListener("click", function () {

            const row = this.closest("tr");
            const courseName =
                row.querySelector(".course-name strong").innerText;

            alert(`Course: ${courseName}\n\nCourse details opened.`);

        });

    });


    /* EDIT BUTTON */

    document.querySelectorAll(".edit-btn").forEach(function (button) {

        button.addEventListener("click", function () {

            const row = this.closest("tr");

            const courseName =
                row.querySelector(".course-name strong").innerText;

            alert(`Edit Course: ${courseName}`);

        });

    });


    /* EXPORT CSV */

    document.getElementById("exportBtn").addEventListener("click", function () {

        const rows = document.querySelectorAll("#courseTable tr");

        let csv = [];

        rows.forEach(function (row) {

            const cols = row.querySelectorAll("th, td");

            let rowData = [];

            cols.forEach(function (col, index) {

                if (index !== 0 && index !== cols.length - 1) {
                    rowData.push(
                        `"${col.innerText.replace(/"/g, '""')}"`
                    );
                }

            });

            csv.push(rowData.join(","));

        });


        const blob = new Blob(
            [csv.join("\n")],
            { type: "text/csv" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "edusmart-courses.csv";

        link.click();

        URL.revokeObjectURL(url);

    });

});
document.addEventListener("DOMContentLoaded", function () {

    const menuBtn = document.getElementById("menuBtn");
    const sidebar = document.querySelector(".sidebar");

    const addBatchBtn = document.getElementById("addBatchBtn");
    const batchModal = document.getElementById("batchModal");

    const closeModal = document.getElementById("closeModal");
    const cancelModal = document.getElementById("cancelModal");

    const batchForm = document.getElementById("batchForm");

    const searchBatch = document.getElementById("searchBatch");
    const courseFilter = document.getElementById("courseFilter");
    const statusFilter = document.getElementById("statusFilter");

    const selectAll = document.getElementById("selectAll");


    /* MOBILE MENU*/

    menuBtn.addEventListener("click", function () {

        sidebar.classList.toggle("open");

    });


    /*  OPEN MODAL */

    addBatchBtn.addEventListener("click", function () {

        batchModal.classList.add("show");

    });


    /*  CLOSE MODAL*/

    function closeBatchModal() {

        batchModal.classList.remove("show");

        batchForm.reset();

    }


    closeModal.addEventListener("click", closeBatchModal);

    cancelModal.addEventListener("click", closeBatchModal);


    /*  OUTSIDE CLICK */

    batchModal.addEventListener("click", function (event) {

        if (event.target === batchModal) {
            closeBatchModal();
        }

    });


    /*  ADD BATCH */

    batchForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name =
            document.getElementById("batchName").value;

        const course =
            document.getElementById("batchCourse").value;

        alert(
            `Batch added successfully!\n\nBatch: ${name}\nCourse: ${course}`
        );

        closeBatchModal();

    });


    /* SEARCH + FILTER */

    function filterBatches() {

        const searchValue =
            searchBatch.value.toLowerCase();

        const courseValue =
            courseFilter.value;

        const statusValue =
            statusFilter.value;


        const rows =
            document.querySelectorAll("#batchTable tbody tr");


        rows.forEach(function (row) {

            const text =
                row.innerText.toLowerCase();

            const course =
                row.children[2].innerText;

            const status =
                row.children[7].innerText;


            const searchMatch =
                text.includes(searchValue);


            const courseMatch =
                courseValue === "all" ||
                course === courseValue;


            const statusMatch =
                statusValue === "all" ||
                status === statusValue;


            if (
                searchMatch &&
                courseMatch &&
                statusMatch
            ) {

                row.style.display = "";

            } else {

                row.style.display = "none";

            }

        });

    }


    searchBatch.addEventListener(
        "input",
        filterBatches
    );

    courseFilter.addEventListener(
        "change",
        filterBatches
    );

    statusFilter.addEventListener(
        "change",
        filterBatches
    );


    /* SELECT ALL */

    selectAll.addEventListener("change", function () {

        const checkboxes =
            document.querySelectorAll(".batch-check");

        checkboxes.forEach(function (checkbox) {

            checkbox.checked =
                selectAll.checked;

        });

    });


    /*  VIEW BUTTON */

    document.querySelectorAll(".view-btn")
        .forEach(function (button) {

            button.addEventListener("click", function () {

                const row =
                    this.closest("tr");

                const batch =
                    row.querySelector(
                        ".batch-name strong"
                    ).innerText;

                const course =
                    row.children[2].innerText;

                const teacher =
                    row.children[3].innerText;

                alert(
                    `Batch: ${batch}\n` +
                    `Course: ${course}\n` +
                    `Teacher: ${teacher}`
                );

            });

        });


    /* EDIT BUTTON */

    document.querySelectorAll(".edit-btn")
        .forEach(function (button) {

            button.addEventListener("click", function () {

                const row =
                    this.closest("tr");

                const batch =
                    row.querySelector(
                        ".batch-name strong"
                    ).innerText;

                alert(`Edit Batch: ${batch}`);

            });

        });


    /* EXPORT CSV*/

    document.getElementById("exportBtn")
        .addEventListener("click", function () {

            const rows =
                document.querySelectorAll("#batchTable tr");

            let csv = [];


            rows.forEach(function (row) {

                const cols =
                    row.querySelectorAll("th, td");

                let data = [];


                cols.forEach(function (col, index) {

                    if (
                        index !== 0 &&
                        index !== cols.length - 1
                    ) {

                        data.push(
                            `"${col.innerText.replace(/"/g, '""')}"`
                        );

                    }

                });


                csv.push(data.join(","));

            });


            const blob = new Blob(
                [csv.join("\n")],
                {
                    type: "text/csv"
                }
            );


            const url =
                URL.createObjectURL(blob);


            const link =
                document.createElement("a");

            link.href = url;

            link.download =
                "edusmart-batches.csv";

            link.click();


            URL.revokeObjectURL(url);

        });

});
/*EDUSMART - ACADEMICS JAVASCRIPT*/

document.addEventListener("DOMContentLoaded", function () {

    /*  MOBILE SIDEBAR*/

    const menuToggle = document.querySelector(".menu-toggle");
    const sidebar = document.querySelector(".sidebar");

    if (menuToggle && sidebar) {
        menuToggle.addEventListener("click", function () {
            sidebar.classList.toggle("show");
        });
    }


    /* TABS */

    const tabButtons = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");

    tabButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const target = this.getAttribute("data-tab");

            // Remove active from buttons
            tabButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            // Remove active from content
            tabContents.forEach(function (content) {
                content.classList.remove("active");
            });

            // Add active
            this.classList.add("active");

            const targetContent = document.getElementById(target);

            if (targetContent) {
                targetContent.classList.add("active");
            }

        });

    });


    /*  ACADEMIC SEARCH */

    const searchInput = document.querySelector("#academicSearch");

    if (searchInput) {

        searchInput.addEventListener("input", function () {

            const searchValue = this.value.toLowerCase();

            const rows = document.querySelectorAll(
                ".timetable-table tbody tr"
            );

            rows.forEach(function (row) {

                const rowText = row.textContent.toLowerCase();

                if (rowText.includes(searchValue)) {
                    row.style.display = "";
                } else {
                    row.style.display = "none";
                }

            });

        });

    }


    /* DAY FILTER */

    const dayFilter = document.querySelector("#dayFilter");

    if (dayFilter) {

        dayFilter.addEventListener("change", function () {

            const selectedDay = this.value.toLowerCase();

            const rows = document.querySelectorAll(
                ".timetable-table tbody tr"
            );

            rows.forEach(function (row) {

                const dayCell = row.querySelector(".day");

                if (!dayCell) {
                    return;
                }

                const day = dayCell.textContent
                    .trim()
                    .toLowerCase();

                if (
                    selectedDay === "all" ||
                    day === selectedDay
                ) {
                    row.style.display = "";
                } else {
                    row.style.display = "none";
                }

            });

        });

    }


    /* MODAL */

    const modal = document.querySelector("#scheduleModal");
    const addScheduleBtn = document.querySelector("#addScheduleBtn");
    const closeModalBtn = document.querySelector(".close-modal");
    const cancelBtn = document.querySelector("#cancelBtn");

    function openModal() {
        if (modal) {
            modal.classList.add("show");
        }
    }

    function closeModal() {
        if (modal) {
            modal.classList.remove("show");
        }
    }

    if (addScheduleBtn) {
        addScheduleBtn.addEventListener("click", openModal);
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener("click", closeModal);
    }

    if (cancelBtn) {
        cancelBtn.addEventListener("click", closeModal);
    }


    /* CLOSE MODAL WHEN CLICKING OUTSIDE */

    if (modal) {

        modal.addEventListener("click", function (event) {

            if (event.target === modal) {
                closeModal();
            }

        });

    }


    /*  ESC KEY - CLOSE MODAL*/

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeModal();
        }

    });


    /* ADD SCHEDULE FORM */

    const scheduleForm = document.querySelector("#scheduleForm");

    if (scheduleForm) {

        scheduleForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const className =
                document.querySelector("#className")?.value;

            const subject =
                document.querySelector("#subject")?.value;

            const teacher =
                document.querySelector("#teacher")?.value;

            const day =
                document.querySelector("#day")?.value;

            const time =
                document.querySelector("#time")?.value;

            if (
                !className ||
                !subject ||
                !teacher ||
                !day ||
                !time
            ) {
                alert("Please fill all fields.");
                return;
            }

            alert(
                "Schedule added successfully!\n\n" +
                "Class: " + className + "\n" +
                "Subject: " + subject + "\n" +
                "Teacher: " + teacher + "\n" +
                "Day: " + day + "\n" +
                "Time: " + time
            );

            scheduleForm.reset();
            closeModal();

        });

    }


    /* EXAM BUTTONS */

    const addExamBtn = document.querySelector("#addExamBtn");

    if (addExamBtn) {

        addExamBtn.addEventListener("click", function () {

            alert("Add Examination feature opened.");

        });

    }


    /* SESSION BUTTON */

    const addSessionBtn = document.querySelector("#addSessionBtn");

    if (addSessionBtn) {

        addSessionBtn.addEventListener("click", function () {

            alert("Add Academic Session feature opened.");

        });

    }


    /*  EXPORT ATTENDANCE */

    const exportBtn = document.querySelector("#exportAttendance");

    if (exportBtn) {

        exportBtn.addEventListener("click", function () {

            alert("Attendance report exported successfully.");

        });

    }


    /* VIEW BUTTONS */

    const viewButtons = document.querySelectorAll(".view-btn");

    viewButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const row = this.closest("tr");

            if (row) {

                const information = row.textContent
                    .replace(/\s+/g, " ")
                    .trim();

                alert("Academic Information:\n\n" + information);

            }

        });

    });


    /* EDIT BUTTONS */

    const editButtons = document.querySelectorAll(".edit-btn");

    editButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            alert("Edit academic information.");

        });

    });


    /*  DELETE BUTTONS*/

    const deleteButtons = document.querySelectorAll(".delete-btn");

    deleteButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const confirmDelete = confirm(
                "Are you sure you want to delete this record?"
            );

            if (confirmDelete) {

                const row = this.closest("tr");

                if (row) {
                    row.remove();
                }

            }

        });

    });


    /* NOTIFICATION CLICK */

    const notification = document.querySelector(".notification");

    if (notification) {

        notification.addEventListener("click", function () {

            alert("You have 3 new academic notifications.");

        });

    }


    /* CLOSE SIDEBAR ON MOBILE LINK CLICK */

    const sidebarLinks =
        document.querySelectorAll(".sidebar-menu a");

    sidebarLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (
                window.innerWidth <= 900 &&
                sidebar
            ) {
                sidebar.classList.remove("show");
            }

        });

    });


    /* CURRENT YEAR */

    const currentYear =
        document.querySelector("#currentYear");

    if (currentYear) {
        currentYear.textContent =
            new Date().getFullYear();
    }

});

    /* EDUSMART - MANAGEMENT JAVASCRIPT */

document.addEventListener("DOMContentLoaded", function () {

    /*  MOBILE SIDEBAR*/

    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.querySelector(".sidebar");

    if (menuToggle && sidebar) {
        menuToggle.addEventListener("click", function () {
            sidebar.classList.toggle("show");
        });
    }


    /* TABS*/

    const tabButtons = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");

    tabButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const target = this.getAttribute("data-tab");

            // Remove active from all buttons
            tabButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            // Hide all tab contents
            tabContents.forEach(function (content) {
                content.classList.remove("active");
            });

            // Activate selected tab
            this.classList.add("active");

            const targetContent =
                document.getElementById(target);

            if (targetContent) {
                targetContent.classList.add("active");
            }

        });

    });


    /* USER SEARCH */

    const userSearch = document.getElementById("userSearch");

    if (userSearch) {

        userSearch.addEventListener("input", function () {

            const searchValue =
                this.value.toLowerCase().trim();

            const rows =
                document.querySelectorAll("#userTable tbody tr");

            rows.forEach(function (row) {

                const rowText =
                    row.textContent.toLowerCase();

                if (rowText.includes(searchValue)) {
                    row.style.display = "";
                } else {
                    row.style.display = "none";
                }

            });

        });

    }


    /*   ROLE FILTER*/

    const roleFilter =
        document.getElementById("roleFilter");

    if (roleFilter) {

        roleFilter.addEventListener("change", function () {

            const selectedRole =
                this.value.toLowerCase();

            const rows =
                document.querySelectorAll("#userTable tbody tr");

            rows.forEach(function (row) {

                const roleElement =
                    row.querySelector(".role");

                if (!roleElement) {
                    return;
                }

                const role =
                    roleElement.textContent
                    .trim()
                    .toLowerCase();

                if (
                    selectedRole === "all" ||
                    role === selectedRole
                ) {
                    row.style.display = "";
                } else {
                    row.style.display = "none";
                }

            });

        });

    }


    /* ADD USER MODAL */

    const userModal =
        document.getElementById("userModal");

    const addUserBtn =
        document.getElementById("addUserBtn");

    const closeModal =
        document.getElementById("closeModal");

    const cancelBtn =
        document.getElementById("cancelBtn");


    function openUserModal() {

        if (userModal) {
            userModal.classList.add("show");
        }

    }


    function closeUserModal() {

        if (userModal) {
            userModal.classList.remove("show");
        }

    }


    if (addUserBtn) {
        addUserBtn.addEventListener(
            "click",
            openUserModal
        );
    }


    if (closeModal) {
        closeModal.addEventListener(
            "click",
            closeUserModal
        );
    }


    if (cancelBtn) {
        cancelBtn.addEventListener(
            "click",
            closeUserModal
        );
    }


    /* CLOSE MODAL OUTSIDE CLICK */

    if (userModal) {

        userModal.addEventListener(
            "click",
            function (event) {

                if (event.target === userModal) {
                    closeUserModal();
                }

            }
        );

    }


    /* ESC KEY*/

    document.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Escape") {
                closeUserModal();
            }

        }
    );


    /* ADD USER FORM */

    const userForm =
        document.getElementById("userForm");

    if (userForm) {

        userForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();

                const fullName =
                    document.getElementById("fullName").value.trim();

                const email =
                    document.getElementById("email").value.trim();

                const role =
                    document.getElementById("userRole").value;

                if (
                    fullName === "" ||
                    email === "" ||
                    role === ""
                ) {

                    alert(
                        "Please fill all required fields."
                    );

                    return;

                }


                alert(
                    "User added successfully!\n\n" +
                    "Name: " + fullName + "\n" +
                    "Email: " + email + "\n" +
                    "Role: " + role
                );


                userForm.reset();

                closeUserModal();

            }
        );

    }


    /* VIEW USER*/

    const viewButtons =
        document.querySelectorAll(".view-btn");

    viewButtons.forEach(function (button) {

        button.addEventListener(
            "click",
            function () {

                const row =
                    this.closest("tr");

                if (!row) {
                    return;
                }

                const userName =
                    row.querySelector(".user-info strong")
                    ?.textContent;

                const email =
                    row.children[1]?.textContent.trim();

                const role =
                    row.querySelector(".role")
                    ?.textContent.trim();

                const status =
                    row.querySelector(".status")
                    ?.textContent.trim();

                alert(
                    "User Details\n\n" +
                    "Name: " + userName + "\n" +
                    "Email: " + email + "\n" +
                    "Role: " + role + "\n" +
                    "Status: " + status
                );

            }
        );

    });


    /* EDIT USER*/

    const editButtons =
        document.querySelectorAll(".edit-btn");

    editButtons.forEach(function (button) {

        button.addEventListener(
            "click",
            function () {

                const row =
                    this.closest("tr");

                const userName =
                    row?.querySelector(
                        ".user-info strong"
                    )?.textContent;

                alert(
                    "Edit user: " +
                    (userName || "User")
                );

            }
        );

    });


    /* EXPORT USERS */

    const exportBtn =
        document.getElementById("exportUsers");

    if (exportBtn) {

        exportBtn.addEventListener(
            "click",
            function () {

                const rows =
                    document.querySelectorAll(
                        "#userTable tr"
                    );

                let csv = [];

                rows.forEach(function (row) {

                    const cells =
                        row.querySelectorAll("th, td");

                    let rowData = [];

                    cells.forEach(function (cell) {

                        let text =
                            cell.innerText
                            .replace(/\n/g, " ")
                            .trim();

                        text =
                            '"' +
                            text.replace(/"/g, '""') +
                            '"';

                        rowData.push(text);

                    });

                    csv.push(rowData.join(","));

                });


                const blob =
                    new Blob(
                        [csv.join("\n")],
                        {
                            type: "text/csv;charset=utf-8;"
                        }
                    );


                const url =
                    URL.createObjectURL(blob);


                const link =
                    document.createElement("a");

                link.href = url;

                link.download =
                    "EduSmart-Users.csv";

                document.body.appendChild(link);

                link.click();

                document.body.removeChild(link);

                URL.revokeObjectURL(url);

            }
        );

    }


    /*  SETTINGS BUTTONS */

    const settingButtons =
        document.querySelectorAll(".setting-btn");

    settingButtons.forEach(function (button) {

        button.addEventListener(
            "click",
            function () {

                const settingName =
                    this.closest(".setting-item")
                    ?.querySelector("h3")
                    ?.textContent;

                alert(
                    "Opening settings: " +
                    (settingName || "Settings")
                );

            }
        );

    });


    /*  NOTIFICATION */

    const notification =
        document.getElementById("notification");

    if (notification) {

        notification.addEventListener(
            "click",
            function () {

                alert(
                    "You have 3 new notifications."
                );

            }
        );

    }


    /*  CLOSE SIDEBAR ON MOBILE */

    const sidebarLinks =
        document.querySelectorAll(
            ".sidebar-menu a"
        );

    sidebarLinks.forEach(function (link) {

        link.addEventListener(
            "click",
            function () {

                if (
                    window.innerWidth <= 900 &&
                    sidebar
                ) {

                    sidebar.classList.remove(
                        "show"
                    );

                }

            }
        );

    });

});
document.addEventListener("DOMContentLoaded", function () {

    /*  MOBILE SIDEBAR */

    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.querySelector(".sidebar");

    if (menuToggle) {
        menuToggle.addEventListener("click", function () {
            sidebar.classList.toggle("open");
        });
    }


    /*  TABS  */

    const tabButtons = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");

    tabButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const target = this.dataset.tab;

            tabButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            tabContents.forEach(function (content) {
                content.classList.remove("active");
            });

            this.classList.add("active");

            const targetContent = document.getElementById(target);

            if (targetContent) {
                targetContent.classList.add("active");
            }

        });

    });


    /*  SEARCH  */

    const searchInput = document.getElementById("reportSearch");

    if (searchInput) {

        searchInput.addEventListener("input", function () {

            const value = this.value.toLowerCase();

            document.querySelectorAll(".report-card").forEach(function (card) {

                const text = card.innerText.toLowerCase();

                if (text.includes(value)) {
                    card.style.display = "flex";
                } else {
                    card.style.display = "none";
                }

            });

        });

    }


    /*  EXPORT  */

    const exportButton = document.getElementById("exportReport");

    if (exportButton) {

        exportButton.addEventListener("click", function () {

            alert("Report export started successfully.");

        });

    }


    /*  PERIOD  */

    const period = document.getElementById("performancePeriod");

    if (period) {

        period.addEventListener("change", function () {

            alert(
                "Performance data updated for academic session: " +
                this.value
            );

        });

    }


    /* NOTIFICATION  */

    const notification = document.getElementById("notification");

    if (notification) {

        notification.addEventListener("click", function () {
            alert("You have 3 new notifications.");
        });

    }


    /* CLOSE SIDEBAR  */

    document.querySelectorAll(".sidebar-menu a").forEach(function (link) {

        link.addEventListener("click", function () {

            if (window.innerWidth <= 900) {
                sidebar.classList.remove("open");
            }

        });

    });

});


/*  GENERATE REPORT */

function generateReport(reportName) {

    alert(reportName + " report is being generated.");

}


/*  VIEW REPORT  */

function viewReport(studentName) {

    alert("Opening report for " + studentName);

}
document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.querySelector(".sidebar");

    /* MOBILE MENU */
    if (menuToggle) {
        menuToggle.addEventListener("click", function () {
            sidebar.classList.toggle("open");
        });
    }


    /* SEARCH */
    const searchInput = document.getElementById("feeSearch");

    if (searchInput) {

        searchInput.addEventListener("input", function () {

            const searchValue = this.value.toLowerCase();

            document.querySelectorAll("#feeTable tbody tr")
                .forEach(function (row) {

                    const text = row.innerText.toLowerCase();

                    row.style.display =
                        text.includes(searchValue)
                            ? ""
                            : "none";

                });

        });

    }


    /* STATUS FILTER */
    const statusFilter = document.getElementById("statusFilter");

    if (statusFilter) {

        statusFilter.addEventListener("change", function () {

            const selected = this.value;

            document.querySelectorAll("#feeTable tbody tr")
                .forEach(function (row) {

                    const status = row.dataset.status;

                    if (selected === "all" || status === selected) {
                        row.style.display = "";
                    } else {
                        row.style.display = "none";
                    }

                });

        });

    }


    /* COURSE FILTER */
    const courseFilter = document.getElementById("courseFilter");

    if (courseFilter) {

        courseFilter.addEventListener("change", function () {

            const selected = this.value;

            document.querySelectorAll("#feeTable tbody tr")
                .forEach(function (row) {

                    const course = row.children[1].innerText;

                    if (
                        selected === "all" ||
                        course === selected
                    ) {
                        row.style.display = "";
                    } else {
                        row.style.display = "none";
                    }

                });

        });

    }


    /* MODAL */
    const modal = document.getElementById("feeModal");
    const collectBtn = document.getElementById("collectFeeBtn");
    const closeModal = document.getElementById("closeModal");
    const cancelBtn = document.getElementById("cancelBtn");

    function openModal() {
        modal.classList.add("show");
    }

    function closeFeeModal() {
        modal.classList.remove("show");
    }

    if (collectBtn) {
        collectBtn.addEventListener("click", openModal);
    }

    if (closeModal) {
        closeModal.addEventListener("click", closeFeeModal);
    }

    if (cancelBtn) {
        cancelBtn.addEventListener("click", closeFeeModal);
    }


    /* FORM */
    const feeForm = document.getElementById("feeForm");

    if (feeForm) {

        feeForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const student =
                document.getElementById("studentName").value;

            const amount =
                document.getElementById("amount").value;

            alert(
                "Payment of ₹" +
                amount +
                " recorded for " +
                student
            );

            feeForm.reset();
            closeFeeModal();

        });

    }


    /* EXPORT */
    const exportFees = document.getElementById("exportFees");

    if (exportFees) {

        exportFees.addEventListener("click", function () {

            alert("Fee report exported successfully.");

        });

    }


    /* NOTIFICATION */
    const notification =
        document.getElementById("notification");

    if (notification) {

        notification.addEventListener("click", function () {

            alert("You have 3 new notifications.");

        });

    }


    /* CLOSE SIDEBAR */
    document.querySelectorAll(".sidebar-menu a")
        .forEach(function (link) {

            link.addEventListener("click", function () {

                if (window.innerWidth <= 900) {
                    sidebar.classList.remove("open");
                }

            });

        });

});


/* VIEW RECEIPT */
function viewReceipt(studentName) {

    alert(
        "Opening payment receipt for " +
        studentName
    );

}


/* COLLECT STUDENT FEE */
function collectStudentFee(studentName) {

    alert(
        "Fee collection started for " +
        studentName
    );

}
document.addEventListener("DOMContentLoaded", function () {

    /*  MOBILE SIDEBAR  */

    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.querySelector(".sidebar");

    if (menuToggle) {
        menuToggle.addEventListener("click", function () {
            sidebar.classList.toggle("open");
        });
    }


    /*  SEARCH  */

    const searchInput =
        document.getElementById("notificationSearch");

    if (searchInput) {

        searchInput.addEventListener("input", function () {

            const value = this.value.toLowerCase();

            document
                .querySelectorAll(".notification-item")
                .forEach(function (item) {

                    const text =
                        item.innerText.toLowerCase();

                    item.style.display =
                        text.includes(value)
                            ? "flex"
                            : "none";

                });

        });

    }


    /*  FILTER  */

    const filterButtons =
        document.querySelectorAll(".filter-btn");

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            this.classList.add("active");

            const filter =
                this.dataset.filter;

            document
                .querySelectorAll(".notification-item")
                .forEach(function (item) {

                    const category =
                        item.dataset.category;

                    const unread =
                        item.classList.contains("unread");

                    if (
                        filter === "all" ||
                        category === filter ||
                        (filter === "unread" && unread)
                    ) {
                        item.style.display = "flex";
                    } else {
                        item.style.display = "none";
                    }

                });

        });

    });


    /*  MARK ALL READ  */

    const markAllRead =
        document.getElementById("markAllRead");

    if (markAllRead) {

        markAllRead.addEventListener("click", function () {

            document
                .querySelectorAll(".notification-item.unread")
                .forEach(function (item) {

                    item.classList.remove("unread");

                    const dot =
                        item.querySelector(".unread-dot");

                    if (dot) {
                        dot.remove();
                    }

                });

            document.getElementById("unreadCount").textContent = "0";

            alert("All notifications marked as read.");

        });

    }


    /*  SORT */

    const sortSelect =
        document.getElementById("sortNotifications");

    if (sortSelect) {

        sortSelect.addEventListener("change", function () {

            alert(
                "Notifications sorted: " +
                this.value
            );

        });

    }


    /* ANNOUNCEMENT MODAL  */

    const modal =
        document.getElementById("announcementModal");

    const announcementBtn =
        document.getElementById("announcementBtn");

    const closeModal =
        document.getElementById("closeModal");

    const cancelBtn =
        document.getElementById("cancelBtn");


    function openModal() {
        modal.classList.add("show");
    }


    function closeAnnouncementModal() {
        modal.classList.remove("show");
    }


    if (announcementBtn) {
        announcementBtn.addEventListener(
            "click",
            openModal
        );
    }


    if (closeModal) {
        closeModal.addEventListener(
            "click",
            closeAnnouncementModal
        );
    }


    if (cancelBtn) {
        cancelBtn.addEventListener(
            "click",
            closeAnnouncementModal
        );
    }


    /*  FORM */

    const form =
        document.getElementById("announcementForm");

    if (form) {

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            const title =
                document.getElementById(
                    "announcementTitle"
                ).value;

            alert(
                "Announcement sent successfully:\n\n" +
                title
            );

            form.reset();
            closeAnnouncementModal();

        });

    }


    /*  ESCAPE */

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeAnnouncementModal();
        }

    });


    /* CLOSE SIDEBAR  */

    document
        .querySelectorAll(".sidebar-menu a")
        .forEach(function (link) {

            link.addEventListener("click", function () {

                if (window.innerWidth <= 900) {
                    sidebar.classList.remove("open");
                }

            });

        });

});
document.addEventListener("DOMContentLoaded", function () {

    // 
    // MOBILE SIDEBAR
    // 

    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.querySelector(".sidebar");

    if (menuToggle) {
        menuToggle.addEventListener("click", function () {
            sidebar.classList.toggle("open");
        });
    }


    //
    // SETTINGS TABS
    //

    const settingTabs = document.querySelectorAll(".setting-tab");
    const settingSections = document.querySelectorAll(".settings-section");

    settingTabs.forEach(function (tab) {

        tab.addEventListener("click", function () {

            const target = this.dataset.section;

            settingTabs.forEach(function (item) {
                item.classList.remove("active");
            });

            settingSections.forEach(function (section) {
                section.classList.remove("active");
            });

            this.classList.add("active");

            const targetSection = document.getElementById(target);

            if (targetSection) {
                targetSection.classList.add("active");
            }
        });

    });


    // 
    // SEARCH
    // 

    const searchInput = document.getElementById("settingsSearch");

    if (searchInput) {

        searchInput.addEventListener("input", function () {

            const searchValue = this.value.toLowerCase();

            settingTabs.forEach(function (tab) {

                const text = tab.textContent.toLowerCase();

                if (text.includes(searchValue)) {
                    tab.style.display = "flex";
                } else {
                    tab.style.display = "none";
                }

            });

        });

    }


    // 
    // SAVE CHANGES
    // 

    const saveAllBtn = document.getElementById("saveAllBtn");

    if (saveAllBtn) {

        saveAllBtn.addEventListener("click", function () {

            alert("Settings changes saved successfully.");

        });

    }


    // 
    // INSTITUTE FORM
    // 

    const instituteForm = document.getElementById("instituteForm");

    if (instituteForm) {

        instituteForm.addEventListener("submit", function (event) {

            event.preventDefault();

            alert("Institute information updated successfully.");

        });

    }


    // 
    // PASSWORD UPDATE
    //

    const passwordForm = document.getElementById("passwordForm");

    if (passwordForm) {

        passwordForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const newPassword =
                document.getElementById("newPassword").value;

            const confirmPassword =
                document.getElementById("confirmPassword").value;

            if (!newPassword || !confirmPassword) {

                alert("Please enter the new password.");

                return;
            }

            if (newPassword !== confirmPassword) {

                alert("New password and confirm password do not match.");

                return;
            }

            alert("Password updated successfully.");

            passwordForm.reset();

        });

    }


    // 
    // APPEARANCE
    // 

    const appearanceCards =
        document.querySelectorAll(".appearance-card");

    appearanceCards.forEach(function (card) {

        card.addEventListener("click", function () {

            appearanceCards.forEach(function (item) {
                item.classList.remove("selected");
            });

            this.classList.add("selected");

            const mode = this.querySelector("strong").textContent;

            alert(mode + " selected.");

        });

    });


    // 
    // NOTIFICATION
    // 

    const notification =
        document.getElementById("notification");

    if (notification) {

        notification.addEventListener("click", function () {

            alert("You have 3 new notifications.");

        });

    }


    //
    // LOGOUT
    //

    const logoutBtn =
        document.getElementById("logoutBtn");

    if (logoutBtn) {

        logoutBtn.addEventListener("click", function (event) {

            const confirmLogout =
                confirm("Are you sure you want to logout?");

            if (!confirmLogout) {
                event.preventDefault();
            }

        });

    }


    // 
    // CLOSE SIDEBAR ON MOBILE
    // 

    document.addEventListener("click", function (event) {

        if (
            window.innerWidth <= 900 &&
            sidebar &&
            sidebar.classList.contains("open") &&
            !sidebar.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            sidebar.classList.remove("open");
        }

    });

});
document.addEventListener("DOMContentLoaded", function () {

    // MOBILE SIDEBAR
    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.querySelector(".sidebar");

    if (menuToggle) {
        menuToggle.addEventListener("click", function () {
            sidebar.classList.toggle("open");
        });
    }


    // EDIT PROFILE
    const editProfileBtn =
        document.getElementById("editProfileBtn");

    if (editProfileBtn) {

        editProfileBtn.addEventListener("click", function () {

            alert(
                "Profile editing option will be available here."
            );

        });

    }


    // NOTIFICATION
    const notification =
        document.getElementById("notification");

    if (notification) {

        notification.addEventListener("click", function () {

            alert("You have 3 new notifications.");

        });

    }


    // SEARCH
    const searchInput =
        document.getElementById("profileSearch");

    if (searchInput) {

        searchInput.addEventListener("input", function () {

            const value =
                this.value.toLowerCase();

            const cards =
                document.querySelectorAll(".card");

            cards.forEach(function (card) {

                const text =
                    card.textContent.toLowerCase();

                card.style.display =
                    text.includes(value)
                        ? ""
                        : "none";

            });

        });

    }


    // LOGOUT
    const logoutBtn =
        document.getElementById("logoutBtn");

    if (logoutBtn) {

        logoutBtn.addEventListener("click", function (event) {

            const confirmLogout =
                confirm("Are you sure you want to logout?");

            if (!confirmLogout) {
                event.preventDefault();
            }

        });

    }


    // CLOSE SIDEBAR
    document.addEventListener("click", function (event) {

        if (
            window.innerWidth <= 900 &&
            sidebar &&
            sidebar.classList.contains("open") &&
            !sidebar.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            sidebar.classList.remove("open");
        }

    });

});
document.addEventListener("DOMContentLoaded", function () {

    const mobileMenu =
        document.getElementById("mobileMenu");

    const sidebar =
        document.querySelector(".sidebar");


    /* MOBILE SIDEBAR */

    mobileMenu.addEventListener("click", function () {
        sidebar.classList.toggle("open");
    });


    /* NOTIFICATION */

    const notificationBtn =
        document.getElementById("notificationBtn");

    notificationBtn.addEventListener("click", function () {
        window.location.href = "notifications.html";
    });


    /* FAQ */

    const faqQuestions =
        document.querySelectorAll(".faq-question");

    faqQuestions.forEach(function (question) {

        question.addEventListener("click", function () {

            const currentItem =
                this.parentElement;

            document.querySelectorAll(".faq-item")
                .forEach(function (item) {

                    if (item !== currentItem) {
                        item.classList.remove("open");
                    }

                });

            currentItem.classList.toggle("open");

        });

    });


    /* SUPPORT MODAL */

    const supportModal =
        document.getElementById("supportModal");

    const contactSupportBtn =
        document.getElementById("contactSupportBtn");

    const cardContactSupport =
        document.getElementById("cardContactSupport");

    const closeModal =
        document.getElementById("closeModal");

    const cancelBtn =
        document.getElementById("cancelBtn");


    function openSupportModal() {
        supportModal.classList.add("show");
    }


    function closeSupportModal() {
        supportModal.classList.remove("show");
    }


    contactSupportBtn.addEventListener(
        "click",
        openSupportModal
    );


    cardContactSupport.addEventListener(
        "click",
        openSupportModal
    );


    closeModal.addEventListener(
        "click",
        closeSupportModal
    );


    cancelBtn.addEventListener(
        "click",
        closeSupportModal
    );


    /* SUPPORT FORM */

    const supportForm =
        document.getElementById("supportForm");

    supportForm.addEventListener("submit", function (event) {

        event.preventDefault();

        alert("Support request submitted successfully!");

        supportForm.reset();

        closeSupportModal();

    });


    /* DOCUMENTATION / TUTORIAL BUTTONS */

    const linkButtons =
        document.querySelectorAll(".link-btn[data-message]");

    linkButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const message =
                this.getAttribute("data-message");

            alert(message + " will be available soon.");

        });

    });


    /* ARTICLE SEARCH */

    const articleSearch =
        document.getElementById("articleSearch");

    articleSearch.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {

            const value =
                this.value.trim();

            if (value === "") {
                alert("Please enter a search term.");
                return;
            }

            alert(
                'Searching help articles for: "' +
                value +
                '"'
            );

        }

    });


    /* TOP SEARCH */

    const helpSearch =
        document.getElementById("helpSearch");

    helpSearch.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {

            const value =
                this.value.trim().toLowerCase();

            if (value.includes("student")) {

                window.location.href = "students.html";

            } else if (value.includes("teacher")) {

                window.location.href = "teachers.html";

            } else if (value.includes("course")) {

                window.location.href = "courses.html";

            } else if (value.includes("fee")) {

                window.location.href = "fees.html";

            } else if (value.includes("setting")) {

                window.location.href = "settings.html";

            } else {

                alert("No matching page found.");

            }

        }

    });


    /* LOGOUT */

    const logoutBtn =
        document.getElementById("logoutBtn");

    logoutBtn.addEventListener("click", function (event) {

        event.preventDefault();

        const confirmLogout =
            confirm("Are you sure you want to logout?");

        if (confirmLogout) {
            window.location.href = "index.html";
        }

    });


    /* CLOSE SIDEBAR */

    document.addEventListener("click", function (event) {

        if (
            window.innerWidth <= 900 &&
            sidebar.classList.contains("open") &&
            !sidebar.contains(event.target) &&
            !mobileMenu.contains(event.target)
        ) {
            sidebar.classList.remove("open");
        }

    });


    /* ESCAPE CLOSE MODAL */

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeSupportModal();
        }

    });

});
document.addEventListener("DOMContentLoaded", function () {
// 
// MOBILE SIDEBAR
// 

    const menuBtn = document.getElementById("menuBtn");
    const sidebar = document.getElementById("sidebar");

    if (menuBtn && sidebar) {

        menuBtn.addEventListener("click", function () {
            sidebar.classList.toggle("open");
        });

    }

// 
// MARK ATTENDANCE
// 

    const markAttendanceBtn =
        document.getElementById("markAttendanceBtn");

    if (markAttendanceBtn) {

        markAttendanceBtn.addEventListener("click", function () {

            alert(
                "Attendance marking screen will open here."
            );

        });

    }

// 
// APPLY FILTER
// 

    const applyFilterBtn =
        document.getElementById("applyFilterBtn");

    if (applyFilterBtn) {

        applyFilterBtn.addEventListener("click", function () {

            const date =
                document.getElementById("attendanceDate").value;

            const course =
                document.getElementById("courseFilter").value;

            const batch =
                document.getElementById("batchFilter").value;

            alert(
                "Attendance Filter Applied\n\n" +
                "Date: " + date + "\n" +
                "Course: " + course + "\n" +
                "Batch: " + batch
            );

        });

    }

// 
//  EXPORT
// 

    const exportBtn =
        document.getElementById("exportBtn");

    if (exportBtn) {

        exportBtn.addEventListener("click", function () {

            alert(
                "Attendance report exported successfully."
            );

        });

    }

// 
// MONTH CHANGE
// 

    const monthSelect =
        document.getElementById("monthSelect");

    if (monthSelect) {

        monthSelect.addEventListener("change", function () {

            alert(
                "Attendance data updated for " +
                this.value
            );

        });

    }

// 
// NOTIFICATION
// 
    const notificationBtn =
        document.getElementById("notificationBtn");

    if (notificationBtn) {

        notificationBtn.addEventListener("click", function () {

            window.location.href =
                "notifications.html";

        });

    }

// 
//  GLOBAL SEARCH
// 

    const globalSearch =
        document.getElementById("globalSearch");

    if (globalSearch) {

        globalSearch.addEventListener("keydown", function (event) {

            if (event.key !== "Enter") {
                return;
            }

            const query =
                this.value.toLowerCase().trim();

            if (query.includes("student")) {

                window.location.href =
                    "students.html";

            } else if (query.includes("teacher")) {

                window.location.href =
                    "teachers.html";

            } else if (query.includes("course")) {

                window.location.href =
                    "courses.html";

            } else if (query.includes("batch")) {

                window.location.href =
                    "batches.html";

            } else if (query.includes("academic")) {

                window.location.href =
                    "academics.html";

            } else if (query.includes("attendance")) {

                window.location.href =
                    "attendance.html";

            } else if (query.includes("report")) {

                window.location.href =
                    "reports.html";

            } else if (query.includes("fee")) {

                window.location.href =
                    "fees.html";

            } else if (query.includes("notification")) {

                window.location.href =
                    "notifications.html";

            } else if (query.includes("setting")) {

                window.location.href =
                    "settings.html";

            } else if (query.includes("profile")) {

                window.location.href =
                    "profile.html";

            } else if (query.includes("help")) {

                window.location.href =
                    "help.html";

            } else {

                alert("No matching page found.");

            }

        });

    }


    // 
    //  LOGOUT
    // 
    const logoutBtn =
        document.getElementById("logoutBtn");

    if (logoutBtn) {

        logoutBtn.addEventListener("click", function (event) {

            event.preventDefault();

            const confirmLogout =
                confirm("Are you sure you want to logout?");

            if (confirmLogout) {

                localStorage.removeItem(
                    "edusmartLoggedIn"
                );

                window.location.href =
                    "login.html";

            }

        });

    }

// 
// CLOSE MOBILE SIDEBAR
// 

    document.addEventListener("click", function (event) {

        if (
            window.innerWidth <= 900 &&
            sidebar &&
            sidebar.classList.contains("open") &&
            !sidebar.contains(event.target) &&
            !menuBtn.contains(event.target)
        ) {
            sidebar.classList.remove("open");
        }

    });

});


/* VIEW ATTENDANCE*/

function viewAttendance(studentName) {

    alert(
        "Attendance Details\n\n" +
        "Student: " + studentName
    );

}
document.addEventListener("DOMContentLoaded", function () {

    const sidebar = document.getElementById("sidebar");
    const menuBtn = document.getElementById("menuBtn");

    /* SIDEBAR */

    if (menuBtn) {
        menuBtn.addEventListener("click", function () {
            sidebar.classList.toggle("open");
        });
    }


    /* NOTIFICATION */

    const notificationBtn =
        document.getElementById("notificationBtn");

    if (notificationBtn) {
        notificationBtn.addEventListener("click", function () {
            window.location.href = "notifications.html";
        });
    }


    /* CREATE ASSIGNMENT MODAL */

    const modal =
        document.getElementById("assignmentModal");

    const addAssignmentBtn =
        document.getElementById("addAssignmentBtn");

    const closeModal =
        document.getElementById("closeModal");

    addAssignmentBtn.addEventListener("click", function () {
        modal.classList.add("show");
    });

    closeModal.addEventListener("click", function () {
        modal.classList.remove("show");
    });


    /* FORM */

    const assignmentForm =
        document.getElementById("assignmentForm");

    assignmentForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const title =
            document.getElementById("assignmentTitle").value.trim();

        const course =
            document.getElementById("assignmentCourse").value;

        const dueDate =
            document.getElementById("dueDate").value;

        const teacher =
            document.getElementById("teacherName").value.trim();

        if (
            title === "" ||
            course === "" ||
            dueDate === "" ||
            teacher === ""
        ) {
            alert("Please fill all required fields.");
            return;
        }

        alert("Assignment created successfully!");

        assignmentForm.reset();
        modal.classList.remove("show");

    });


    /* CLOSE MODAL OUTSIDE */

    modal.addEventListener("click", function (e) {

        if (e.target === modal) {
            modal.classList.remove("show");
        }

    });


    /* ESC */

    document.addEventListener("keydown", function (e) {

        if (e.key === "Escape") {
            modal.classList.remove("show");
            sidebar.classList.remove("open");
        }

    });


    /* FILTER */

    const applyFilterBtn =
        document.getElementById("applyFilterBtn");

    applyFilterBtn.addEventListener("click", function () {

        const course =
            document.getElementById("courseFilter").value;

        const status =
            document.getElementById("statusFilter").value;

        alert(
            "Filter applied.\nCourse: " +
            course +
            "\nStatus: " +
            status
        );

    });


    /* SEARCH */

    const assignmentSearch =
        document.getElementById("assignmentSearch");

    assignmentSearch.addEventListener("keyup", function () {

        const searchValue =
            this.value.toLowerCase();

        const rows =
            document.querySelectorAll("#assignmentTable tbody tr");

        rows.forEach(function (row) {

            const text =
                row.textContent.toLowerCase();

            if (text.includes(searchValue)) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }

        });

    });


    /* EXPORT */

    const exportBtn =
        document.getElementById("exportBtn");

    exportBtn.addEventListener("click", function () {
        alert("Assignment report exported successfully!");
    });


    /* SUBMISSION DETAILS */

    document
        .getElementById("submissionDetailsBtn")
        .addEventListener("click", function () {

            alert(
                "Submission Overview\n\n" +
                "Submitted: 78%\n" +
                "Pending: 22%"
            );

        });


    /* DEADLINES */

    document
        .getElementById("deadlineBtn")
        .addEventListener("click", function () {

            alert(
                "Upcoming deadlines:\n\n" +
                "05 Dec - Physics Motion & Laws\n" +
                "07 Dec - Human Anatomy"
            );

        });


    /* GLOBAL SEARCH */

    const globalSearch =
        document.getElementById("globalSearch");

    globalSearch.addEventListener("keydown", function (e) {

        if (e.key !== "Enter") {
            return;
        }

        const value =
            this.value.toLowerCase().trim();

        if (value.includes("student")) {
            window.location.href = "students.html";
        }

        else if (value.includes("teacher")) {
            window.location.href = "teachers.html";
        }

        else if (value.includes("course")) {
            window.location.href = "courses.html";
        }

        else if (value.includes("batch")) {
            window.location.href = "batches.html";
        }

        else if (value.includes("attendance")) {
            window.location.href = "attendance.html";
        }

        else if (value.includes("fee")) {
            window.location.href = "fees.html";
        }

        else if (value.includes("assignment")) {
            window.location.href = "assignment.html";
        }

        else if (value.includes("report")) {
            window.location.href = "reports.html";
        }

        else if (value.includes("setting")) {
            window.location.href = "settings.html";
        }

        else {
            alert("No matching page found.");
        }

    });


    /* LOGOUT */

    const logoutBtn =
        document.getElementById("logoutBtn");

    logoutBtn.addEventListener("click", function () {

        const confirmLogout =
            confirm("Are you sure you want to logout?");

        if (confirmLogout) {

            localStorage.removeItem("edusmartLoggedIn");

            window.location.href = "login.html";

        }

    });

});


/* VIEW ASSIGNMENT */

function viewAssignment(name) {

    alert(
        "Assignment Details\n\n" +
        "Assignment: " + name +
        "\nStatus: Published"
    );

}


/* EDIT ASSIGNMENT */

function editAssignment(name) {

    alert(
        "Edit Assignment\n\n" +
        "You selected: " + name
    );

}
document.addEventListener("DOMContentLoaded", function () {

    /*SIDEBAR */

    const sidebar = document.getElementById("sidebar");
    const menuBtn = document.getElementById("menuBtn");

    if (menuBtn) {
        menuBtn.addEventListener("click", function () {
            sidebar.classList.toggle("open");
        });
    }


    /* NOTIFICATION */

    const notificationBtn =
        document.getElementById("notificationBtn");

    if (notificationBtn) {
        notificationBtn.addEventListener("click", function () {
            window.location.href = "notifications.html";
        });
    }


    /* TABS */

    const tabs =
        document.querySelectorAll(".tab");

    const tabContents =
        document.querySelectorAll(".tab-content");

    tabs.forEach(function (tab) {

        tab.addEventListener("click", function () {

            tabs.forEach(function (item) {
                item.classList.remove("active");
            });

            tabContents.forEach(function (content) {
                content.classList.remove("active");
            });

            tab.classList.add("active");

            const target =
                tab.getAttribute("data-tab");

            document
                .getElementById(target + "Tab")
                .classList.add("active");

        });

    });


    /*CREATE EXAM MODAL*/

    const modal =
        document.getElementById("examModal");

    const createExamBtn =
        document.getElementById("createExamBtn");

    const closeModal =
        document.getElementById("closeModal");

    createExamBtn.addEventListener("click", function () {
        modal.classList.add("show");
    });

    closeModal.addEventListener("click", function () {
        modal.classList.remove("show");
    });


    /*  CREATE EXAM FORM*/

    const examForm =
        document.getElementById("examForm");

    examForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const examName =
            document.getElementById("examName").value.trim();

        const course =
            document.getElementById("examCourse").value;

        const date =
            document.getElementById("examDate").value;

        const time =
            document.getElementById("examTime").value;

        const students =
            document.getElementById("totalStudents").value;

        if (
            examName === "" ||
            course === "" ||
            date === "" ||
            time === "" ||
            students === ""
        ) {
            alert("Please fill all required fields.");
            return;
        }

        alert("Exam created successfully!");

        examForm.reset();
        modal.classList.remove("show");

    });


    /* CLOSE MODAL OUTSIDE*/

    modal.addEventListener("click", function (e) {

        if (e.target === modal) {
            modal.classList.remove("show");
        }

    });


    /* EXAM SEARCH */

    const examSearch =
        document.getElementById("examSearch");

    examSearch.addEventListener("keyup", function () {

        const value =
            this.value.toLowerCase();

        const rows =
            document.querySelectorAll("#examTable tbody tr");

        rows.forEach(function (row) {

            const text =
                row.textContent.toLowerCase();

            row.style.display =
                text.includes(value) ? "" : "none";

        });

    });


    /*FILTER */

    const applyFilterBtn =
        document.getElementById("applyFilterBtn");

    applyFilterBtn.addEventListener("click", function () {

        const course =
            document.getElementById("courseFilter").value;

        const status =
            document.getElementById("statusFilter").value;

        alert(
            "Filter applied successfully.\n\n" +
            "Course: " + course +
            "\nStatus: " + status
        );

    });


    /* EXPORT */

    document
        .getElementById("exportExamBtn")
        .addEventListener("click", function () {

            alert("Exam schedule exported successfully!");

        });


    document
        .getElementById("exportResultBtn")
        .addEventListener("click", function () {

            alert("Result report exported successfully!");

        });


    /* GLOBAL SEARCH */

    const globalSearch =
        document.getElementById("globalSearch");

    globalSearch.addEventListener("keydown", function (e) {

        if (e.key !== "Enter") {
            return;
        }

        const value =
            this.value.toLowerCase().trim();

        if (value.includes("student")) {
            window.location.href = "students.html";
        }

        else if (value.includes("teacher")) {
            window.location.href = "teachers.html";
        }

        else if (value.includes("course")) {
            window.location.href = "courses.html";
        }

        else if (value.includes("batch")) {
            window.location.href = "batches.html";
        }

        else if (value.includes("assignment")) {
            window.location.href = "assignment.html";
        }

        else if (
            value.includes("exam") ||
            value.includes("result")
        ) {
            window.location.href = "exams.html";
        }

        else if (value.includes("attendance")) {
            window.location.href = "attendance.html";
        }

        else if (value.includes("fee")) {
            window.location.href = "fees.html";
        }

        else if (value.includes("report")) {
            window.location.href = "reports.html";
        }

        else if (value.includes("setting")) {
            window.location.href = "settings.html";
        }

        else {
            alert("No matching page found.");
        }

    });


    /* LOGOUT */

    const logoutBtn =
        document.getElementById("logoutBtn");

    logoutBtn.addEventListener("click", function () {

        const confirmLogout =
            confirm("Are you sure you want to logout?");

        if (confirmLogout) {

            localStorage.removeItem("edusmartLoggedIn");

            window.location.href = "login.html";

        }

    });


    /*  ESC KEY*/

    document.addEventListener("keydown", function (e) {

        if (e.key === "Escape") {

            modal.classList.remove("show");
            sidebar.classList.remove("open");

        }

    });

});


/*  VIEW EXAM */

function viewExam(examName) {

    alert(
        "Exam Details\n\n" +
        "Exam: " + examName +
        "\nStatus: Examination record available."
    );

}

document.addEventListener("DOMContentLoaded", () => {

    const menuBtn = document.getElementById("menuBtn");
    const sidebar = document.getElementById("sidebar");

    const modal = document.getElementById("classModal");
    const createClassBtn = document.getElementById("createClassBtn");
    const closeModal = document.getElementById("closeModal");
    const cancelModal = document.getElementById("cancelModal");
    const classForm = document.getElementById("classForm");

    const dayFilter = document.getElementById("dayFilter");
    const searchInput = document.getElementById("globalSearch");


    /* MOBILE SIDEBAR */

    if (menuBtn) {
        menuBtn.addEventListener("click", () => {
            sidebar.classList.toggle("open");
        });
    }


    /* CLOSE SIDEBAR WHEN CLICKING OUTSIDE */

    document.addEventListener("click", (event) => {

        if (
            window.innerWidth <= 900 &&
            sidebar.classList.contains("open") &&
            !sidebar.contains(event.target) &&
            !menuBtn.contains(event.target)
        ) {
            sidebar.classList.remove("open");
        }

    });


    /* OPEN MODAL */

    function openModal() {
        modal.classList.add("show");
    }

    function closeClassModal() {
        modal.classList.remove("show");
    }

    if (createClassBtn) {
        createClassBtn.addEventListener("click", openModal);
    }

    if (closeModal) {
        closeModal.addEventListener("click", closeClassModal);
    }

    if (cancelModal) {
        cancelModal.addEventListener("click", closeClassModal);
    }


    /* CLICK OUTSIDE MODAL */

    modal.addEventListener("click", (event) => {

        if (event.target === modal) {
            closeClassModal();
        }

    });


    /* ESCAPE */

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {
            closeClassModal();
        }

    });


    /* CREATE CLASS */

    if (classForm) {

        classForm.addEventListener("submit", (event) => {

            event.preventDefault();

            const className =
                document.getElementById("className").value;

            const course =
                document.getElementById("course").value;

            const teacher =
                document.getElementById("teacher").value;

            const date =
                document.getElementById("classDate").value;

            const time =
                document.getElementById("classTime").value;

            const link =
                document.getElementById("meetingLink").value;

            if (
                className &&
                course &&
                teacher &&
                date &&
                time &&
                link
            ) {

                alert(
                    `Live class "${className}" created successfully!`
                );

                classForm.reset();
                closeClassModal();

            }

        });

    }


    /* DAY FILTER */

    if (dayFilter) {

        dayFilter.addEventListener("change", () => {

            const selectedDay = dayFilter.value;

            const rows =
                document.querySelectorAll("#classesTable tbody tr");

            rows.forEach(row => {

                const rowDay = row.dataset.day;

                if (
                    selectedDay === "all" ||
                    selectedDay === rowDay
                ) {
                    row.style.display = "";
                } else {
                    row.style.display = "none";
                }

            });

        });

    }


    /* SEARCH */

    if (searchInput) {

        searchInput.addEventListener("input", () => {

            const search =
                searchInput.value.toLowerCase();

            const rows =
                document.querySelectorAll("#classesTable tbody tr");

            rows.forEach(row => {

                const text =
                    row.textContent.toLowerCase();

                row.style.display =
                    text.includes(search) ? "" : "none";

            });

        });

    }


    /* NOTIFICATION */

    const notificationBtn =
        document.getElementById("notificationBtn");

    if (notificationBtn) {

        notificationBtn.addEventListener("click", () => {

            window.location.href = "notifications.html";

        });

    }


    /* LOGOUT */

    const logoutBtn =
        document.getElementById("logoutBtn");

    if (logoutBtn) {

        logoutBtn.addEventListener("click", (event) => {

            event.preventDefault();

            const confirmLogout =
                confirm("Are you sure you want to logout?");

            if (confirmLogout) {

                localStorage.removeItem("edusmartLoggedIn");

                window.location.href = "login.html";

            }

        });

    }

});


/* JOIN LIVE CLASS */

function joinClass(className) {

    alert(
        `Joining "${className}"...\n\nLive meeting will open here.`
    );

}


/* VIEW CLASS */

function viewClass(className) {

    alert(
        `Class: ${className}\n\nClass details will be displayed here.`
    );

}


/* CREATE CLASS */

function createClass() {

    const modal =
        document.getElementById("classModal");

    if (modal) {
        modal.classList.add("show");
    }

}


/* SCHEDULE CLASS */

function scheduleClass() {

    const modal =
        document.getElementById("classModal");

    if (modal) {
        modal.classList.add("show");
    }

}


/* ATTENDANCE */

function viewAttendance() {

    window.location.href = "attendance.html";

}


/* RECORDINGS */

function showRecordings() {

    alert(
        "All recorded live classes will be displayed here."
    );

}


/* PLAY RECORDING */

function playRecording(title) {

    alert(
        `Playing recording:\n${title}`
    );

}

document.addEventListener("DOMContentLoaded", () => {

    const sidebar = document.getElementById("sidebar");
    const menuBtn = document.getElementById("menuBtn");

    const modal = document.getElementById("composeModal");
    const composeBtn = document.getElementById("composeBtn");

    const closeModal = document.getElementById("closeModal");
    const cancelModal = document.getElementById("cancelModal");

    const messageForm = document.getElementById("messageForm");

    const searchInput = document.getElementById("searchInput");
    const messageFilter = document.getElementById("messageFilter");

    /* MOBILE SIDEBAR */

    menuBtn.addEventListener("click", () => {
        sidebar.classList.toggle("open");
    });


    document.addEventListener("click", (event) => {

        if (
            window.innerWidth <= 900 &&
            sidebar.classList.contains("open") &&
            !sidebar.contains(event.target) &&
            !menuBtn.contains(event.target)
        ) {
            sidebar.classList.remove("open");
        }

    });


    /* MODAL */

    function openModal() {
        modal.classList.add("show");
    }

    function closeComposeModal() {
        modal.classList.remove("show");
    }

    composeBtn.addEventListener("click", openModal);

    closeModal.addEventListener("click", closeComposeModal);

    cancelModal.addEventListener("click", closeComposeModal);


    modal.addEventListener("click", (event) => {

        if (event.target === modal) {
            closeComposeModal();
        }

    });


    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {
            closeComposeModal();
        }

    });


    /* SEND MESSAGE */

    messageForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const recipient =
            document.getElementById("recipient").value;

        const subject =
            document.getElementById("subject").value;

        if (recipient && subject) {

            alert(
                `Message sent successfully to ${recipient}.`
            );

            messageForm.reset();
            closeComposeModal();

        }

    });


    /* MESSAGE FILTER */

    messageFilter.addEventListener("change", () => {

        const filter = messageFilter.value;

        const messages =
            document.querySelectorAll(".message-item");

        messages.forEach(message => {

            const type = message.dataset.type;

            if (
                filter === "all" ||
                type === filter ||
                (filter === "unread" &&
                 message.classList.contains("unread"))
            ) {

                message.style.display = "flex";

            } else {

                message.style.display = "none";

            }

        });

    });


    /* SEARCH */

    searchInput.addEventListener("input", () => {

        const search =
            searchInput.value.toLowerCase();

        const messages =
            document.querySelectorAll(".message-item");

        messages.forEach(message => {

            const text =
                message.textContent.toLowerCase();

            message.style.display =
                text.includes(search)
                    ? "flex"
                    : "none";

        });

    });


    /* NOTIFICATION */

    document.getElementById("notificationBtn")
        .addEventListener("click", () => {

            window.location.href = "notifications.html";

        });


    /* ANNOUNCEMENT */

    document.getElementById("announcementBtn")
        .addEventListener("click", () => {

            alert("New announcement form will open here.");

        });


    /* LOGOUT */

    document.getElementById("logoutBtn")
        .addEventListener("click", (event) => {

            event.preventDefault();

            const confirmLogout =
                confirm("Are you sure you want to logout?");

            if (confirmLogout) {

                localStorage.removeItem("edusmartLoggedIn");

                window.location.href = "login.html";

            }

        });

});


/* OPEN MESSAGE */

function openMessage(name) {

    alert(
        `Conversation with ${name}\n\nMessage details will appear here.`
    );

}


/* QUICK COMMUNICATION */

function sendToStudents() {

    alert("Opening message composer for Students.");

    document.getElementById("composeModal")
        .classList.add("show");

    document.getElementById("recipient").value =
        "Students";

}


function sendToTeachers() {

    alert("Opening message composer for Teachers.");

    document.getElementById("composeModal")
        .classList.add("show");

    document.getElementById("recipient").value =
        "Teachers";

}


function sendToParents() {

    alert("Opening message composer for Parents.");

    document.getElementById("composeModal")
        .classList.add("show");

    document.getElementById("recipient").value =
        "Parents";

}


function sendAnnouncement() {

    alert("Announcement composer will open here.");

    document.getElementById("composeModal")
        .classList.add("show");

}
document.addEventListener("DOMContentLoaded", () => {

    const sidebar = document.getElementById("sidebar");
    const menuBtn = document.getElementById("menuBtn");

    const chatForm = document.getElementById("chatForm");
    const messageInput = document.getElementById("messageInput");
    const chatMessages = document.getElementById("chatMessages");

    const clearChatBtn =
        document.getElementById("clearChatBtn");

    const notificationBtn =
        document.getElementById("notificationBtn");

    const helpAiBtn =
        document.getElementById("helpAiBtn");

    const logoutBtn =
        document.getElementById("logoutBtn");


    /* MOBILE SIDEBAR */

    menuBtn.addEventListener("click", () => {
        sidebar.classList.toggle("open");
    });


    document.addEventListener("click", (event) => {

        if (
            window.innerWidth <= 900 &&
            sidebar.classList.contains("open") &&
            !sidebar.contains(event.target) &&
            !menuBtn.contains(event.target)
        ) {
            sidebar.classList.remove("open");
        }

    });


    /* SEND MESSAGE */

    chatForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const message =
            messageInput.value.trim();

        if (message === "") {
            return;
        }

        addUserMessage(message);

        messageInput.value = "";

        showAIResponse(message);

    });


    /* CLEAR CHAT */

    clearChatBtn.addEventListener("click", () => {

        const confirmClear =
            confirm("Clear all chat messages?");

        if (!confirmClear) {
            return;
        }

        chatMessages.innerHTML = `
            <div class="message ai-message">

                <div class="message-avatar">
                    <i class="fa-solid fa-robot"></i>
                </div>

                <div class="message-bubble">

                    <p>
                        Hello! I'm EduSmart AI Assistant.
                        How can I help you today?
                    </p>

                    <span>Just now</span>

                </div>

            </div>
        `;

    });


    /* HELP */

    helpAiBtn.addEventListener("click", () => {

        alert(
            "You can ask EduSmart AI about students, attendance, fees, exams, courses, reports and live classes."
        );

    });


    /* NOTIFICATION */

    notificationBtn.addEventListener("click", () => {

        window.location.href =
            "notifications.html";

    });


    /* LOGOUT */

    logoutBtn.addEventListener("click", (event) => {

        event.preventDefault();

        const confirmLogout =
            confirm("Are you sure you want to logout?");

        if (confirmLogout) {

            localStorage.removeItem(
                "edusmartLoggedIn"
            );

            window.location.href =
                "login.html";

        }

    });


    /* GLOBAL SEARCH */

    const globalSearch =
        document.getElementById("globalSearch");

    globalSearch.addEventListener("keydown", (event) => {

        if (event.key === "Enter") {

            const value =
                globalSearch.value.trim();

            if (value !== "") {

                askQuestion(value);

                globalSearch.value = "";

            }

        }

    });

});


/* ADD USER MESSAGE */

function addUserMessage(message) {

    const chatMessages =
        document.getElementById("chatMessages");

    const messageElement =
        document.createElement("div");

    messageElement.className =
        "message user-message";

    messageElement.innerHTML = `

        <div class="message-bubble">

            <p>${escapeHTML(message)}</p>

            <span>Just now</span>

        </div>

    `;

    chatMessages.appendChild(messageElement);

    scrollChatToBottom();

}


/* AI RESPONSE */

function showAIResponse(question) {

    const typing =
        document.createElement("div");

    typing.className =
        "message ai-message";

    typing.id = "typingMessage";

    typing.innerHTML = `

        <div class="message-avatar">
            <i class="fa-solid fa-robot"></i>
        </div>

        <div class="message-bubble">

            <p>
                <i class="fa-solid fa-ellipsis"></i>
                AI is thinking...
            </p>

        </div>

    `;

    document.getElementById("chatMessages")
        .appendChild(typing);

    scrollChatToBottom();


    setTimeout(() => {

        const typingMessage =
            document.getElementById("typingMessage");

        if (typingMessage) {
            typingMessage.remove();
        }

        const answer =
            generateResponse(question);

        addAIMessage(answer);

    }, 700);

}


/* GENERATE DEMO RESPONSE */

function generateResponse(question) {

    const q =
        question.toLowerCase();

    if (
        q.includes("attendance") ||
        q.includes("present") ||
        q.includes("absent")
    ) {

        return `
            Today's attendance is <strong>91.4%</strong>.
            There are <strong>2,247 present</strong> students
            and <strong>211 absent</strong> students.
        `;

    }


    if (
        q.includes("fee") ||
        q.includes("fees") ||
        q.includes("payment")
    ) {

        return `
            Total pending fees are approximately
            <strong>₹8.7L</strong>.
            The collected amount is
            <strong>₹39.8L</strong>.
        `;

    }


    if (
        q.includes("exam") ||
        q.includes("examination")
    ) {

        return `
            There are <strong>6 upcoming exams</strong>.
            The next scheduled exam is a JEE Mock Test.
        `;

    }


    if (
        q.includes("live") ||
        q.includes("class")
    ) {

        return `
            There are currently <strong>3 live classes</strong>.
            JEE Mathematics, NEET Biology and UPSC Polity
            are currently in progress.
        `;

    }


    if (
        q.includes("student") ||
        q.includes("students")
    ) {

        return `
            EduSmart currently has
            <strong>2,458 students</strong>,
            <strong>186 teachers</strong>,
            <strong>42 courses</strong> and
            <strong>78 active batches</strong>.
        `;

    }


    if (
        q.includes("course") ||
        q.includes("courses")
    ) {

        return `
            There are currently
            <strong>42 active courses</strong>
            available in the institute.
        `;

    }


    if (
        q.includes("teacher") ||
        q.includes("teachers")
    ) {

        return `
            EduSmart currently has
            <strong>186 teachers</strong>
            registered in the system.
        `;

    }


    if (
        q.includes("report") ||
        q.includes("performance")
    ) {

        return `
            The average student performance is
            <strong>78.6%</strong>.
            Overall attendance is
            <strong>91.4%</strong>.
        `;

    }


    return `
        I can help you with
        <strong>students, teachers, courses, attendance,
        fees, exams, reports and live classes</strong>.
        Please ask me about one of these areas.
    `;

}


/* ADD AI MESSAGE */

function addAIMessage(message) {

    const chatMessages =
        document.getElementById("chatMessages");

    const messageElement =
        document.createElement("div");

    messageElement.className =
        "message ai-message";

    messageElement.innerHTML = `

        <div class="message-avatar">
            <i class="fa-solid fa-robot"></i>
        </div>

        <div class="message-bubble">

            <p>${message}</p>

            <span>Just now</span>

        </div>

    `;

    chatMessages.appendChild(messageElement);

    scrollChatToBottom();

}


/* QUICK QUESTION */

function askQuestion(question) {

    const input =
        document.getElementById("messageInput");

    input.value = question;

    document.getElementById("chatForm")
        .dispatchEvent(
            new Event("submit", {
                bubbles: true,
                cancelable: true
            })
        );

}


/* SCROLL CHAT */

function scrollChatToBottom() {

    const chatMessages =
        document.getElementById("chatMessages");

    chatMessages.scrollTop =
        chatMessages.scrollHeight;

}


/* SECURITY */

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}