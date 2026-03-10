// ========== ملف main.js - نسخة مبسطة بدون رسومات ==========

document.addEventListener('DOMContentLoaded', function() {
    // تفعيل الرابط النشط
    setActiveNavLink();
    
    // التعامل مع نموذج الحجز
    initBookingForm();
    
    // التعامل مع أزرار الحجز في صفحة الباقات
    initPackageButtons();
    
    // المودالات للمرافق
    initFacilityModals();
});

// ========== تفعيل الرابط النشط ==========
function setActiveNavLink() {
    let currentPage = window.location.pathname.split('/').pop();
    
    if (currentPage === '' || currentPage === '/' || currentPage === 'index.html') {
        currentPage = 'index.html';
    }
    
    if (!currentPage.includes('.html')) {
        currentPage = 'index.html';
    }

    const navLinks = document.querySelectorAll('.nav-list a');
    let linkFound = false;

    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        link.classList.remove('active');
        
        if (linkPage === currentPage) {
            link.classList.add('active');
            linkFound = true;
        }
    });

    if (!linkFound && navLinks.length > 0) {
        navLinks[0].classList.add('active');
    }
}

// ========== نظام المودالات للمرافق ==========
function initFacilityModals() {
    window.openFacilityModal = function(facilityType) {
        const modal = document.getElementById('facilityModal');
        if (!modal) return;
        
        const modalContent = document.getElementById('modalContent');
        
        let content = '';
        
        switch(facilityType) {
            case 'spa':
                content = `
                    <div class="modal-facility">
                        <h2>منتجع سبا فاخر</h2>
                        <div class="modal-description">
                            <h3>خدمات السبا</h3>
                            <ul>
                                <li>حمام دافئ بمنتجات عضوية</li>
                                <li>تدليك استرخائي لمدة 30 دقيقة</li>
                                <li>جاكوزي مائي</li>
                                <li>تنظيف الأذن والعيون</li>
                                <li>تقليم الأظافر</li>
                            </ul>
                        </div>
                        <div class="modal-price">$25 <span>للجلسة</span></div>
                        <div class="modal-actions">
                            <a href="packages.html" class="btn btn-primary">احجز الباقة</a>
                            <button class="btn btn-outline" onclick="closeFacilityModal()">إغلاق</button>
                        </div>
                    </div>
                `;
                break;
                
            case 'grooming':
                content = `
                    <div class="modal-facility">
                        <h2>صالون حلاقة احترافي</h2>
                        <div class="modal-description">
                            <h3>خدمات الحلاقة</h3>
                            <ul>
                                <li>قص وتصفيف حسب نوع الكلب</li>
                                <li>حلاقة كاملة أو جزئية</li>
                                <li>تمشيط وإزالة التشابك</li>
                                <li>تنظيف الغدد</li>
                                <li>صبغات طبيعية آمنة</li>
                            </ul>
                        </div>
                        <div class="modal-price">$30 <span>للجلسة</span></div>
                        <div class="modal-actions">
                            <a href="packages.html" class="btn btn-primary">احجز الباقة</a>
                            <button class="btn btn-outline" onclick="closeFacilityModal()">إغلاق</button>
                        </div>
                    </div>
                `;
                break;
                
            case 'rooms':
                content = `
                    <div class="modal-facility">
                        <h2>غرف فاخرة مكيفة</h2>
                        <div class="modal-description">
                            <h3>مواصفات الغرف</h3>
                            <ul>
                                <li>غرف بمساحات مختلفة (12م - 25م)</li>
                                <li>نظام تكييف مركزي</li>
                                <li>أسرة طبية مريحة</li>
                                <li>إضاءة طبيعية</li>
                                <li>ألعاب في كل غرفة</li>
                            </ul>
                        </div>
                        <div class="modal-price">$35+ <span>ليلة</span></div>
                        <div class="modal-actions">
                            <a href="packages.html" class="btn btn-primary">احجز الباقة</a>
                            <button class="btn btn-outline" onclick="closeFacilityModal()">إغلاق</button>
                        </div>
                    </div>
                `;
                break;
                
            case 'garden':
                content = `
                    <div class="modal-facility">
                        <h2>حديقة خاصة 500م</h2>
                        <div class="modal-description">
                            <h3>مميزات الحديقة</h3>
                            <ul>
                                <li>مساحة خضراء 500 متر مربع</li>
                                <li>مناطق مظللة</li>
                                <li>ألعاب خارجية</li>
                                <li>نافورة مياه</li>
                                <li>منطقة رملية</li>
                            </ul>
                        </div>
                        <div class="modal-price">ضمن الباقات</div>
                        <div class="modal-actions">
                            <a href="packages.html" class="btn btn-primary">احجز الباقة</a>
                            <button class="btn btn-outline" onclick="closeFacilityModal()">إغلاق</button>
                        </div>
                    </div>
                `;
                break;
                
            case 'transport':
                content = `
                    <div class="modal-facility">
                        <h2>خدمة النقل VIP</h2>
                        <div class="modal-description">
                            <h3>خدمة النقل</h3>
                            <ul>
                                <li>سيارات مجهزة للكلاب</li>
                                <li>تكييف وتدفئة</li>
                                <li>مقاعد مريحة</li>
                                <li>مياه ومكافآت</li>
                                <li>سائق مدرب</li>
                            </ul>
                        </div>
                        <div class="modal-price">$15 <span>للرحلة</span></div>
                        <div class="modal-actions">
                            <a href="packages.html" class="btn btn-primary">احجز الباقة</a>
                            <button class="btn btn-outline" onclick="closeFacilityModal()">إغلاق</button>
                        </div>
                    </div>
                `;
                break;
                
            case 'camera':
                content = `
                    <div class="modal-facility">
                        <h2>مراقبة لحظية 24/7</h2>
                        <div class="modal-description">
                            <h3>خدمة المراقبة</h3>
                            <ul>
                                <li>كاميرات عالية الدقة</li>
                                <li>بث مباشر</li>
                                <li>إشعارات فورية</li>
                                <li>تسجيل سحابي</li>
                            </ul>
                        </div>
                        <div class="modal-price">خدمة مجانية</div>
                        <div class="modal-actions">
                            <a href="packages.html" class="btn btn-primary">احجز الباقة</a>
                            <button class="btn btn-outline" onclick="closeFacilityModal()">إغلاق</button>
                        </div>
                    </div>
                `;
                break;
                
            case 'vet':
                content = `
                    <div class="modal-facility">
                        <h2>رعاية بيطرية متكاملة</h2>
                        <div class="modal-description">
                            <h3>الخدمات البيطرية</h3>
                            <ul>
                                <li>طبيب بيطري مقيم</li>
                                <li>فحص دوري</li>
                                <li>خدمات إسعاف</li>
                                <li>صيدلية متكاملة</li>
                            </ul>
                        </div>
                        <div class="modal-price">ضمن الباقات</div>
                        <div class="modal-actions">
                            <a href="packages.html" class="btn btn-primary">احجز الباقة</a>
                            <button class="btn btn-outline" onclick="closeFacilityModal()">إغلاق</button>
                        </div>
                    </div>
                `;
                break;
                
            case 'games':
                content = `
                    <div class="modal-facility">
                        <h2>ألعاب تفاعلية وتدريب</h2>
                        <div class="modal-description">
                            <h3>خدمات التدريب</h3>
                            <ul>
                                <li>جلسات تدريب يومية</li>
                                <li>ألعاب ذكاء</li>
                                <li>تمارين طاعة</li>
                                <li>ألعاب جماعية</li>
                            </ul>
                        </div>
                        <div class="modal-price">$15 للجلسة</div>
                        <div class="modal-actions">
                            <a href="packages.html" class="btn btn-primary">احجز الباقة</a>
                            <button class="btn btn-outline" onclick="closeFacilityModal()">إغلاق</button>
                        </div>
                    </div>
                `;
                break;
        }
        
        modalContent.innerHTML = content;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    };
    
    window.closeFacilityModal = function() {
        const modal = document.getElementById('facilityModal');
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    };
    
    window.onclick = function(event) {
        const modal = document.getElementById('facilityModal');
        const packageModal = document.getElementById('packageModal');
        
        if (event.target === modal) {
            closeFacilityModal();
        }
        
        if (event.target === packageModal) {
            closePackageModal();
        }
    };
}

// ========== نظام المودالات للحزم ==========
window.openPackageModal = function(packageType) {
    const modal = document.getElementById('packageModal');
    if (!modal) return;
    
    const modalContent = document.getElementById('packageModalContent');
    
    let content = '';
    
    switch(packageType) {
        case 'daily':
            content = `
                <div class="modal-facility">
                    <h2>حزمة اليوم الواحد</h2>
                    <div class="modal-description">
                        <p><strong>السعر:</strong> $20 في اليوم</p>
                        <p><strong>المدة:</strong> 1-3 أيام</p>
                        
                        <h4>المزايا</h4>
                        <ul>
                            <li>جلسة لعب واحدة (30 دقيقة)</li>
                            <li>وجبتان أساسيتان</li>
                            <li>منطقة لعب مشتركة</li>
                            <li>مياه نقية 24 ساعة</li>
                            <li>تقرير يومي</li>
                        </ul>
                    </div>
                    <div class="modal-actions">
                        <a href="contact.html?package=daily" class="btn btn-primary">احجز الآن</a>
                        <button class="btn btn-outline" onclick="closePackageModal()">إغلاق</button>
                    </div>
                </div>
            `;
            break;
            
        case 'premium':
            content = `
                <div class="modal-facility">
                    <h2>الحزمة الذهبية</h2>
                    <div class="modal-description">
                        <p><strong>السعر:</strong> $35 في اليوم</p>
                        <p><strong>المدة:</strong> 4-14 يوم</p>
                        
                        <h4>المزايا</h4>
                        <ul>
                            <li>3 جلسات لعب يومية</li>
                            <li>3 وجبات + سناك</li>
                            <li>غرفة خاصة مع تكييف</li>
                            <li>حلاقة أسبوعية</li>
                            <li>تقارير بالصور</li>
                            <li>تدريب يومي</li>
                        </ul>
                    </div>
                    <div class="modal-actions">
                        <a href="contact.html?package=premium" class="btn btn-primary">احجز الآن</a>
                        <button class="btn btn-outline" onclick="closePackageModal()">إغلاق</button>
                    </div>
                </div>
            `;
            break;
            
        case 'vip':
            content = `
                <div class="modal-facility">
                    <h2>الحزمة الملكية VIP</h2>
                    <div class="modal-description">
                        <p><strong>السعر:</strong> $50 في اليوم</p>
                        <p><strong>المدة:</strong> أي مدة</p>
                        
                        <h4>المزايا</h4>
                        <ul>
                            <li>5 جلسات لعب خاصة</li>
                            <li>قائمة طعام مخصصة</li>
                            <li>جناح فاخر + كاميرا</li>
                            <li>سبا وحلاقة يومية</li>
                            <li>نقل VIP مجاني</li>
                            <li>مكالمة فيديو</li>
                        </ul>
                    </div>
                    <div class="modal-actions">
                        <a href="contact.html?package=vip" class="btn btn-primary">احجز الآن</a>
                        <button class="btn btn-outline" onclick="closePackageModal()">إغلاق</button>
                    </div>
                </div>
            `;
            break;
    }
    
    modalContent.innerHTML = content;
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
};

window.closePackageModal = function() {
    const modal = document.getElementById('packageModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
};

// ========== أزرار الحزم ==========
function initPackageButtons() {
    const packageButtons = document.querySelectorAll('.book-package');
    
    packageButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const packageType = this.getAttribute('data-package');
            window.location.href = `contact.html?package=${packageType}`;
        });
    });
}

// ========== نموذج الحجز ==========
function initBookingForm() {
    const bookingForm = document.getElementById('bookingForm');
    
    if (!bookingForm) return;
    
    const urlParams = new URLSearchParams(window.location.search);
    const selectedPackage = urlParams.get('package');
    
    if (selectedPackage) {
        const packageSelect = document.getElementById('packageSelect');
        if (packageSelect) {
            packageSelect.value = selectedPackage;
        }
    }
    
    // تعيين الحد الأدنى للتاريخ
    const today = new Date().toISOString().split('T')[0];
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    
    if (checkinInput) checkinInput.min = today;
    if (checkoutInput) checkoutInput.min = today;
    
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            ownerName: document.getElementById('ownerName')?.value.trim() || '',
            email: document.getElementById('email')?.value.trim() || '',
            phone: document.getElementById('phone')?.value.trim() || '',
            checkin: document.getElementById('checkin')?.value || '',
            checkout: document.getElementById('checkout')?.value || '',
            package: document.getElementById('packageSelect')?.value || ''
        };
        
        if (validateForm(formData)) {
            showNotification('تم إرسال الحجز بنجاح! سنتواصل معك قريباً', 'success');
            bookingForm.reset();
        }
    });
    
    if (checkinInput && checkoutInput) {
        checkinInput.addEventListener('change', function() {
            checkoutInput.min = this.value;
        });
    }
}

// ========== التحقق من صحة النموذج ==========
function validateForm(data) {
    if (data.ownerName.length < 3) {
        showNotification('الاسم يجب أن يكون 3 أحرف على الأقل', 'error');
        return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showNotification('البريد الإلكتروني غير صحيح', 'error');
        return false;
    }
    
    if (data.phone.length < 8) {
        showNotification('رقم الهاتف يجب أن يكون 8 أرقام على الأقل', 'error');
        return false;
    }
    
    if (!data.checkin || !data.checkout) {
        showNotification('يجب اختيار تاريخي الدخول والخروج', 'error');
        return false;
    }
    
    const checkinDate = new Date(data.checkin);
    const checkoutDate = new Date(data.checkout);
    
    if (checkoutDate <= checkinDate) {
        showNotification('تاريخ الخروج يجب أن يكون بعد تاريخ الدخول', 'error');
        return false;
    }
    
    if (!data.package) {
        showNotification('يجب اختيار الحزمة', 'error');
        return false;
    }
    
    return true;
}

// ========== إظهار الإشعارات ==========
function showNotification(message, type = 'info') {
    const oldNotification = document.querySelector('.notification');
    if (oldNotification) {
        oldNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ========== التمرير السلس ==========
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth'
        });
    }
}

window.smoothScroll = smoothScroll;