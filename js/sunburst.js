



$(document).ready(function () {

    function responsiveSlider() {

        var $slider = $('.cards-container-1200');

        if ($(window).width() <= 1024) {

            if (!$slider.hasClass('slick-initialized')) {

                $slider.slick({
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    infinite: true,
                    arrows: false,
                    dots: true,
                    autoplay: false,
                    speed: 500,
                    adaptiveHeight: false,
                    centerMode: false
                });

            }

        } else {

            if ($slider.hasClass('slick-initialized')) {
                $slider.slick('unslick');
            }

        }
    }

    responsiveSlider();

    $(window).on('resize orientationchange', function () {
        responsiveSlider();
    });

});


$(document).ready(function () {

    $("#mobileMenuToggle").click(function () {

        $(".inner-nav").toggleClass("menu-open");

    });

});