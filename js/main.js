// AOS অ্যানিমেশন চালু
AOS.init({ 
    once: true,    
    offset: 10,    
    duration: 400  
});

// স্ক্রল করলে ন্যাভবার ব্লার ও ছোট হবে
$(window).scroll(function() {
    if ($(window).scrollTop() > 40) { 
        $('.navbar').addClass('scrolled'); 
    } else { 
        $('.navbar').removeClass('scrolled'); 
    }
});

// মোবাইলে মেনু লিঙ্কে ক্লিক করলে তাৎক্ষণিক মেনু বন্ধ হওয়া এবং সুপার-ফাস্ট ইনস্ট্যান্ট স্ক্রোল
$(document).ready(function() {
    $('.navbar-nav .nav-link, .btn-nav').on('click', function(e) {
        if (this.hash !== "") {
            e.preventDefault();
            let targetHash = this.hash;
            
            // বুটস্ট্র্যাপের কোলাপ্স মেনু ইনস্ট্যান্ট বন্ধ করার সঠিক পদ্ধতি
            let navbarCollapse = document.getElementById('navbarNav');
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                let bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                if (bsCollapse) {
                    bsCollapse.hide();
                } else {
                    new bootstrap.Collapse(navbarCollapse).hide();
                }
            }

            // কোনো ল্যাগ বা সময় নষ্ট না করে ইনস্ট্যান্ট টার্গেট সেকশনে পৌঁছে যাওয়া (মাত্র ১০০ মিলি সেকেন্ড গতি)
            let targetOffset = $(targetHash).offset().top - 70;
            $('html, body').animate({
                scrollTop: targetOffset
            }, 100); 
        }
    });
});