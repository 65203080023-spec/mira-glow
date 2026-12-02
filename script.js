document.addEventListener("DOMContentLoaded", () => {
    // 1. Mobile Navigation Toggle
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-link");

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener("click", () => {
            navMenu.classList.toggle("active");
        });

        // ปิดเมนูมือถืออัตโนมัติเมื่อคลิกเลือกลิงก์
        navLinks.forEach((link) => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("active");
            });
        });
    }

    // 2. Sticky Navbar Shadow & Active Link Highlight on Scroll
    const navbar = document.getElementById("navbar");
    const sections = document.querySelectorAll("section[id], footer[id]");

    window.addEventListener("scroll", () => {
        // เพิ่มเงาให้ Navbar เมื่อเลื่อนหน้าจอลง
        if (window.scrollY > 30) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

        // ไฮไลต์เมนูตาม Section ที่กำลังดูอยู่
        let currentSection = "";
        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSection}`) {
                link.classList.add("active");
            }
        });
    });

    // 3. ข้อมูลรายละเอียดสินค้าสำหรับแสดงใน Modal (Pop-up)
    const productDetails = {
        toner: {
            category: "BRIGHTENING SKINCARE",
            title: "MIRA GLOW Brightening Toner",
            price: "ราคา 390 บาท (150 ml)",
            image: "images/product-01.jpg",
            description: "โทนเนอร์สูตรอ่อนโยนช่วยปรับสมดุลผิวหลังล้างหน้า เติมความชุ่มชื้นทันที พร้อมช่วยให้ผิวดูกระจ่างใสเปล่งประกายอย่างเป็นธรรมชาติ",
            features: [
                "ปลอบประโลมผิวและกระชับรูขุมขนอย่างอ่อนโยน",
                "ปราศจากแอลกอฮอล์และพาราเบน เหมาะกับผิววัยรุ่น",
                "ใช้เช็ดทำความสะอาดหรือตบเบาๆ เช้า-เย็น"
            ]
        },
        sunscreen: {
            category: "DAILY UV PROTECTION",
            title: "MIRA GLOW Daily Sunscreen SPF 50+",
            price: "ราคา 259 บาท",
            image: "images/product-02.jpg",
            description: "ครีมกันแดดเนื้อบางเบา เกลี่ยง่าย ไม่เหนียวเหนอะหนะ ไม่ทิ้งคราบขาว ช่วยปกป้องผิวจากรังสี UVA/UVB พร้อมปรับผิวให้ดูเรียบเนียนใสในทุกวัน",
            features: [
                "ปกป้องแสงแดดยาวนานตลอดวัน ไม่อุดตันรูขุมขน",
                "คุมมันระหว่างวัน เมคอัพติดทนนานขึ้น",
                "ทาก่อนออกแดด 15 นาทีเป็นประจำทุกเช้า"
            ]
        },
        cleanser: {
            category: "GENTLE CLEANSING",
            title: "MIRA GLOW Gentle Facial Cleanser",
            price: "ราคา 199 บาท",
            image: "images/product-03.jpg",
            description: "โฟมล้างหน้าฟองนุ่มละเอียด ทำความสะอาดสิ่งสกปรกและความมันส่วนเกินได้อย่างหมดจด โดยไม่ทำให้ผิวแห้งตึง",
            features: [
                "คงความชุ่มชื้นตามธรรมชาติ ให้ผิวนุ่มเด้งหลังล้าง",
                "อ่อนโยนต่อผิวแพ้ง่ายและผิวที่เป็นสิวง่าย",
                "ใช้ล้างทำความสะอาดผิวหน้าเป็นประจำ เช้า-เย็น"
            ]
        }
    };

    // 4. ระบบเปิด-ปิด Modal แสดงรายละเอียดสินค้า
    const productCards = document.querySelectorAll(".product-card");
    const productModal = document.getElementById("productModal");
    const modalCloseBtn = document.getElementById("modalCloseBtn");
    const modalOrderBtn = document.getElementById("modalOrderBtn");

    const modalImg = document.getElementById("modalProductImg");
    const modalCategory = document.getElementById("modalProductCategory");
    const modalTitle = document.getElementById("modalProductTitle");
    const modalPrice = document.getElementById("modalProductPrice");
    const modalDesc = document.getElementById("modalProductDesc");
    const modalFeatures = document.getElementById("modalProductFeatures");

    function openProductModal(productKey) {
        const data = productDetails[productKey];
        if (!data) return;

        modalImg.src = data.image;
        modalImg.alt = data.title;
        modalCategory.textContent = data.category;
        modalTitle.textContent = data.title;
        modalPrice.textContent = data.price;
        modalDesc.textContent = data.description;

        modalFeatures.innerHTML = "";
        data.features.forEach((item) => {
            const li = document.createElement("li");
            li.textContent = item;
            modalFeatures.appendChild(li);
        });

        productModal.classList.add("open");
        productModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function closeProductModal() {
        productModal.classList.remove("open");
        productModal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    productCards.forEach((card) => {
        card.addEventListener("click", () => {
            const key = card.getAttribute("data-product");
            openProductModal(key);
        });

        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                const key = card.getAttribute("data-product");
                openProductModal(key);
            }
        });
    });

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener("click", closeProductModal);
    }

    if (modalOrderBtn) {
        modalOrderBtn.addEventListener("click", closeProductModal);
    }

    if (productModal) {
        productModal.addEventListener("click", (e) => {
            if (e.target === productModal) {
                closeProductModal();
            }
        });
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && productModal.classList.contains("open")) {
            closeProductModal();
        }
    });
});