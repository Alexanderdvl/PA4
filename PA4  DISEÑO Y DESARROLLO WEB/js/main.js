
$(document).ready(function() {

    if ($('.slider-doomsday').length > 0) {

        $('.slider-doomsday').bxSlider({
            mode: 'horizontal',
            auto: false,
            controls: true,
            pager: true,
            speed: 500,
            adaptiveHeight: true,
            infiniteLoop: true
        });

    }

});
