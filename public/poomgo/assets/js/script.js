$(function(){

    var introSwiper = new Swiper(".intro-swiper", {
    loop:true,
    effect:'fade',
    autoplay:{
        delay:50000
    },
    freeMode: true,
    pagination: {
        el: ".intro-banner .pagenation",
        type:"custom",
        renderCustom:function(swiper, current, total) {
            return `<span class="cur">${current}</span>/<span class="total">${total}</span>`
        },
    },
    navigation: {
        nextEl: ".intro-banner .btn-next",
        prevEl: ".intro-banner .btn-prev",
    }
    });

// .header . 넣기
    $('.header .gnb-items').each(function(idx,item){
        console.log($(item).children());
        if($(item).children().hasClass('sub-list')){
            $(item).addClass('subon');
        }
    })

    // function flowBanner1($img){
    //     var bannerLeft=0;
    //     var first=1;
    //     var last;
    //     var imgCnt=0;
    //     var $first;
    //     var $last;

    //     $img.each(function(){
    //         $(this).css("left",bannerLeft);
    //         bannerLeft += $(this).width();
    //         $(this).attr("id","banner"+(++imgCnt));
    //     });

    //     if(bannerLeft > 1224){
    //         last = imgCnt;
    //         setInterval(function(){
    //             $img.each(function(){
    //                 $(this).css("left",$(this).position().left-1);
    //             })
    //             $first=$("#banner"+first);
    //             $last=$("#banner"+last);

    //             if($first.position().left < - 2320) {
    //                 $first.css("left",$last.position().left + $last.width());
    //                 first++;
    //                 last++;
    //                 if(last > imgCnt){last=1;}
    //                 if(first > imgCnt){first=1;}
    //             }
    //         },50);
    //     }
    // }

    // function flowBanner2($img){
    //     var bannerLeft=0;
    //     var first=1;
    //     var last;
    //     var imgCnt=0;
    //     var $first;
    //     var $last;

    //     $img.each(function(){
    //         $(this).css("left",bannerLeft);
    //         bannerLeft -= $(this).width();
    //         $(this).attr("id","banner2"+(++imgCnt));
    //     });

    //     if(bannerLeft < -1224){
    //         last = imgCnt;
    //         setInterval(function(){
    //             $img.each(function(){
    //                 $(this).css("left",$(this).position().left+1);
    //             })
    //             $first=$("#banner2"+first);
    //             $last=$("#banner2"+last);
    //             if($first.position().left > 2320) {
    //                 $first.css("left", $last.position().left - $last.width());
    //                 first++;
    //                 last++;
    //                 if(last > imgCnt){last=1;}
    //                 if(first > imgCnt){first=1;}
    //             }
    //         },50);
    //     }
    // }

    // flowBanner1($(".row1 img"));
    // flowBanner2($(".row2 img"));


    const imgWidth = $('.brands-row.row img').width();
    console.log(imgWidth);

    const totalWidth = imgWidth*2;
    $('.sc-partners .wrap').width(totalWidth)

    brandSlide1 = gsap.to('.sc-partners .row1 .wrap',5,{
        xPercent:-50,
        ease:'none'
    })

    brandSlide1.repeat(-1)

    brandSlide2 = gsap.to('.sc-partners .row2 .wrap',5,{
        xPercent:50,
        ease:'none'
    })

    brandSlide2.repeat(-1)



    // gsap.to('.sc-slide .slide-items',{
    //     scrollTrigger:{
    //         trigger:".sc-slide",
    //         start:"top 100px",
    //         end:"bottom -300%",
    //         scrub:1,
    //         pin:true,
    //     },
    //     duration:3000,
    //     xPercent:-380
    // })
    gsap.to('.sc-slide .slide-items',{
        scrollTrigger:{
            trigger:".sc-slide",
            start:"top 100px", //[.sc-slide시작지점, 윈도우]
            end:"+=300%", // 내 영역의 몇배수까지 스크롤 하는지 끝지점이 끝지점에 도달하는
            scrub:1,
            pin:true,
            // markers:true
        },
        // duration:3000, 기다리는 모션이 아니기 때문에 필요 없음
        xPercent:-350,
        // onComplete:()=>{
        //     gsap.to('.sc-slide',{position:'fixed'})
        // }
    })


    // gsap.to('.sc-slide',{
    //     scrollTrigger:{
    //         trigger:".sc-tab",
    //         start:"top 100%",
    //         end:"bottom -300%",
    //         scrub:0,
    //         // pin:true,
    //         markers:true,
    //     },
    //     yPercent:100
    // })


    pannerTl = gsap.timeline({
        scrollTrigger:{
            trigger:".sc-catchphrase",
            start:"0% 100%",
            end:"bottom 50%",
            scrub:1,
            // markers:true
        },
    })

    
    pannerTl.addLabel('m1')
    .to('.sc-catchphrase .left-panner',{width:0},'m1')
    .to('.sc-catchphrase .right-panner',{width:0},'m1')

    // gsap.to('.sc-catchphrase .left-panner',{
    //     scrollTrigger:{
    //         trigger:".sc-tab .tab-area",
    //         start:"top -top",
    //         end:"bottom -20%",
    //         scrub:1,
    //     },
    //     duration:1000,
    //     xPercent:-100
    // })

    // gsap.to('.sc-catchphrase .right-panner',{
    //     scrollTrigger:{
    //         trigger:".sc-tab .tab-area",
    //         start:"top top",
    //         end:"bottom -20%",
    //         scrub:1,
    //     },
    //     duration:1000,
    //     xPercent:100
    // })



    const $header = $('.header');
    const $target = $('.sc-partners');
    let $window = $(window);
    let pageOffsetTop = $target.offset().top;

    $window.resize(function(){
        pageOffsetTop = $target.offset().top;
    })
    $window.on('scroll', function(){
        let scrolled = $window.scrollTop() > 0;
        $header.toggleClass('bg-white', scrolled);
        if($header.hasClass('bg-white')){
            $('.ic-logo').attr("src","./assets/images/poomgoBlue.svg");
        }else{
            $('.ic-logo').attr("src","./assets/images/logo.svg");
        }
    });


    
    $(".tab-area .btn-wrap .btn").click(function(e){
        e.preventDefault();
        const target=$(this).attr('href');
        let length = $(".tab-area .btn-wrap .btn").length;
        $(this).addClass('active').siblings().removeClass('active');
        $(target).addClass('active').siblings().removeClass('active');
        x= $(this).index()*200;
        $('.active-bg').css("transform",`translateX(${x}px`);
    })


    // $('[data-animate]').each(function(index,el){
    //     console.log(el);

    //     yVal = $(this).data('animate');

    //     gsap.fromTo(el,{
    //         opacity:0,
    //         yPercent:yVal
    //     },{
    //         scrollTrigger:{
    //             trigger:el,
    //             start:"top 80%", //[.sc-slide의 시작지점 , 윈도우]
    //             end:"bottom top",
    //             markers:true
    //         },
    //         opacity:1,
    //         yPercent:0
    //     })
    // })


    const animateEls = document.querySelectorAll('[data-animate]');
    animateEls.forEach(element => {
        console.log(element);
        
        // const yVal = element.dataset.animate;
        const yVal = (element.dataset.animate)? element.dataset.animate : 10;

        console.log(yVal)

        gsap.fromTo(element,{
            opacity:0,
            yPercent:yVal
        },{
            scrollTrigger:{
                trigger:element,
                start:"top 80%", //[.sc-slide의 시작지점 , 윈도우]
                end:"bottom top",
                // markers:true
            },
            opacity:1,
            yPercent:0
        })
    });


});