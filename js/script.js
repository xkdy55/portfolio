$(document).ready(function () {

    // 새로고침 하면 맨 위로 스크롤(애니메이션) --------------
    $('html, body').animate({ scrollTop: 0 }, 800);




    // 네비 클릭하면 해당 위치로 스크롤이동 ---------------------
    $('.gnb>li>a').on("click", function (e) {
        console.log(this.hash)
        let hash = this.hash;

        e.preventDefault();
        if (this.hash !== '') {
            let hash = this.hash;
            // $(window).scrollTop();
            // let topsec = $(hash).offset().top

            $("html,body").animate({
                scrollTop: $(hash).offset().top
            }, 800)
        }
    })


    // 화면아래 고정 > 시간 --------------------------------------------------
    function updateClock() {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        const timeString = `${hours}:${minutes}:${seconds}`;

        $('#f_clock').text(timeString);
    }

    $(document).ready(function () {
        updateClock(); // 처음 한번 실행
        setInterval(updateClock, 1000); // 1초마다 갱신
    });





    // 섹션1 Intro 반응형 js
    $(document).ready(function () {
        runIntroByDevice(); // 처음 실행

        let resizeTimer;
        $(window).on('resize', function () {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(runIntroByDevice, 300); // 300ms 후에 실행
        });
    });

    let hasRun = false;

    function runIntroByDevice() {
        if (hasRun) return; // 이미 실행됐으면 다시 실행하지 않음
        hasRun = true;

        const width = $(window).width();
        let scrollAmount = 1400;

        if (width < 720) {
            console.log("모바일");
            scrollAmount = 1100;
        } else if (width < 1024) {
            console.log("태블릿");
            scrollAmount = 1100;
        } else {
            console.log("데스크탑");
            scrollAmount = 1400;
        }

        const intro_texts = $('.intro_text');
        let index = 0;

        intro_texts.hide(); // 모두 숨김
        $('body').css('overflow', 'hidden'); // 스크롤 잠금

        function showText() {
            if (index === intro_texts.length - 1) {
                const lastText = intro_texts.eq(index);

                lastText.fadeIn(200, function () {
                    setTimeout(() => {
                        lastText.addClass('intro_text_animation');

                        setTimeout(() => {
                            $('html, body').animate({
                                scrollTop: $(window).scrollTop() + scrollAmount
                            }, 1200, function () {
                                lastText.removeClass('intro_text_animation').hide();
                                $('body').css('overflow', 'auto');

                                setTimeout(() => {
                                    lastText.fadeIn(1000);
                                }, 700);
                            });
                        }, 500);
                    }, 800);
                });
            } else {
                intro_texts.eq(index)
                    .fadeIn(200)
                    .delay(500)
                    .fadeOut(200, function () {
                        index++;
                        showText();
                    });
            }
        }

        showText();
    }





    // 섹션3 skill 스킬바 js --------------------------------------------------
    let skillAnimated = false;

    $(window).on('scroll', function () {
        const skillOffset = $('#skill').offset().top;
        const scrollTop = $(window).scrollTop();
        const windowHeight = $(window).height();

        // 스크롤이 #skill 섹션에 도달했을 때
        if (!skillAnimated && scrollTop + windowHeight > skillOffset + 100) {
            skillAnimated = true; // 한 번만 실행되게 플래그 설정
            animateSkills();      // 스킬 애니메이션 실행
        }
    });

    function animateSkills() {
        $(".skill_box").each(function (i) {
            let skill = $(this).find(".skill_box_bar");
            let num = 0;
            let percent = parseInt(skill.text());
            console.log(percent);

            setTimeout(function () {
                let increase = setInterval(function () {
                    num++;
                    if (num > percent) {
                        clearInterval(increase);
                    } else {
                        skill.text(num + "%");
                    }
                }, 10);   // 스킬바 올라오는 시간

                skill.animate({
                    width: percent + "%"
                }, 500);
            }, i * percent * 8); // 각 스킬마다 딜레이
        });
    }




    // 섹션4 work  js --------------------------------------------------
    $('.work_box_basic_left').on('click', function () {
        $(this).closest('.work_left').next('.work_left_popup').css('display','flex'); 
    });
    $('.work_left_popup').on('click', function () {
        $(this).css('display','none'); 
    });

     $('.work_box_basic_right').on('click', function () {
        $(this).closest('.work_right').next('.work_right_popup').css('display','flex'); 
    });
    $('.work_right_popup').on('click', function () {
        $(this).css('display','none'); 
    });






    // 섹션5 project js --------------------------------------------------
    $('.project_github').hover(
        function () {
            // 호버O : active 클래스 추가
            $(this).closest('.project_box').addClass('project_box_right_active');
        },
        function () {
            // 호버X : active 클래스 제거
            $(this).closest('.project_box').removeClass('project_box_right_active');
        }
    );

    $('.project_box_left').hover(
        function () {
            // 호버O : active 클래스 추가
            $(this).closest('.project_box').addClass('project_box_left_active');
        },
        function () {
            // 호버X : active 클래스 제거
            $(this).closest('.project_box').removeClass('project_box_left_active');
        }
    );









    // 반응형 스크립트 --------------------------------------------------
    $(window).resize(function () {
        resazeable()
    })

    function resazeable() {
        if ($(window).width() < 720) {
            console.log('모바일에서 실행될 스크립트')
        } else if ($(window).width() < 1024) {
            console.log('태블릿에서 실행될 스크립트')
        } else {
            console.log('데스크탑에서 실행될 스크립트')

        }
    }
    resazeable()


    // 탑버튼 스크롤 내리면 보여지게 하기 -------------------------
    // $(window).scroll(function () {
    //     if ($(this).scrollTop() < 700) {
    //         $("#btn_top").hide(500);
    //     } else if ($(this).scrollTop() < 1000) {
    //         $("#btn_top").fadeIn(500);
    //     } else if ($(this).scrollTop() < 3000) {

    //     }
    // })
    // 탑버튼 클릭하면 최상단으로 이동
    // $("#btn_top").on("click", function () {
    //     $("html,body").animate({
    //         scrollTop: 0
    //     }, 500)
    // })




}) //jquery end --------------------------------------------------