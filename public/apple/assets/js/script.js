$(window).on('load', function(){
    $(".sc-visual").addClass('show');
});




$(function(){ 


    

    const canvas = document.getElementById('canvas');
	const ctx = canvas.getContext('2d');
	canvas.width = 575;
	canvas.height = 696;
	const frameCount = 45;
	const currentFrame = (idx) => {
		return `https://www.apple.com/105/media/us/airpods-max/2020/996b980b-3131-44f1-af6c-fe72f9b3bfb5/anim/turn/large/large_${idx.toString().padStart(4, '0')}.jpg`;
	}; // 리턴 필수

	const images = [];
	const card = {
		frame: 0,
	};
	for (let i = 0; i < frameCount; i++) {
		const img = new Image();
		img.src = currentFrame(i + 1);
		images.push(img);
	}
	gsap.to(card, {
		frame: frameCount - 1,
		snap: 'frame',
		ease: 'none',
		scrollTrigger: {
			trigger: '.img-wrapper',
			scrub: 1,
			start: 'top top',
            end:'bottom top',
            // markers:true,
            pin:true
		},
		onUpdate: render,
	});
	images[0].onload = render;
	function render() {
		ctx.clearRect(0, 0, canvas.width, canvas.height);
		ctx.drawImage(images[card.frame], 0, 0 ,575,696);
	}





    $(window).scroll(function(){
        curr = $(this).scrollTop();
        target = $('.gnb-area').offset().top;
        if(curr >= target){
            $('.gnb-area').addClass('gnb-scroll');
        }else{
            $('.gnb-area').removeClass('gnb-scroll');
        }
    })





    $('.narrow-inner .desc').each(function(i,el){

        gsap.fromTo(el,{
            opacity:0
        },{
            scrollTrigger:{
                trigger:el,
                start:"top 70%",
                end:"bottom 70%",
                // markers:true,
                toggleActions:"play reverse play reverse"
            },
            opacity:1
        })

    })



    
    
    introImg = gsap.timeline({

    })


    gsap.to('.sc-visual .img', 1,{
        scrollTrigger:{
            trigger:".sc-visual",
            start:"top -10%",
            end:"bottom -50%",
            scrub:1,
        },
        scale:1.2
    })
    gsap.to('.sc-visual h2', 1,{
        scrollTrigger:{
            trigger:".sc-visual",
            start:"top -10%",
            end:"bottom -50%",
            scrub:1,
        },
        scale:0.8
    })

    designEn = gsap.timeline({
        defaults:{
            
        }
    })

   gsap.registerPlugin(ScrollTrigger);

// --------------------
// 1. 이미지 (고정 + 애니메이션)
// --------------------
gsap.to(".sc-design .group-enhanced .img-wrap .img", {
  scale: 0.8,
  ease: "none",
  scrollTrigger: {
    trigger: ".sc-design .group-enhanced",
    start: "top top",
    end: "+=2000",
    scrub: 1,
    pin: ".sticky-wrapper",
    pinSpacing: true,
    invalidateOnRefresh: true
  }
});

gsap.to(".sc-design .group-enhanced .img-top", {
  y: -30,
  ease: "none",
  scrollTrigger: {
    trigger: ".sc-design .group-enhanced",
    start: "top top",
    end: "+=2000",
    scrub: 1
  }
});


// --------------------
// 2. 텍스트 (따로 제어)
// --------------------
gsap.to(".txt1", {
  opacity: 1,
  y: 0,
  scrollTrigger: {
    trigger: ".sc-design .group-enhanced",
    start: "top 75%",
    end: "top 55%",
    scrub: 1
  }
});

gsap.to(".txt2", {
  opacity: 1,
  y: 0,
  scrollTrigger: {
    trigger: ".sc-design .group-enhanced",
    start: "top 65%",
    end: "top 45%",
    scrub: 1
  }
});

gsap.to(".txt3", {
  opacity: 1,
  y: 0,
  scrollTrigger: {
    trigger: ".sc-design .group-enhanced",
    start: "top 55%",
    end: "top 35%",
    scrub: 1
  }
});

gsap.to(".txt4", {
  opacity: 1,
  y: 0,
  scrollTrigger: {
    trigger: ".sc-design .group-enhanced",
    start: "top 45%",
    end: "top 25%",
    scrub: 1
  }
});


    
    // designEn.to('.sc-design .group-enhanced .img-wrap .img',{
    //     scrollTrigger:{
    //         trigger:".sc-design .group-enhanced",
    //         start:"top 10%",
    //         end:"bottom 30%",
    //         scrub:1,
    //         //markers:true,
    //         pin:true,
    //     },
    //     scale:0.8,
    // })
    // .to('.sc-design .group-enhanced .img-top',{
    //     scrollTrigger:{
    //         trigger:".sc-design .group-enhanced",
    //         start:"top 10%",
    //         end:"bottom 30%",
    //         scrub:1,
    //         //markers:true,
    //         pin:true,
    //     },
    //     y:-30,
    // }).to('.sc-design .group-enhanced .txt1',{
    //     scrollTrigger:{
    //         trigger:".sc-design .group-enhanced .text-wrap",
    //         start:"100% 100%",
    //         end:"bottom bottom",
    //         scrub:1,
    //         //markers:true,
    //     },
    //     opacity:0.999,
    //     y:0,
    // }).to('.sc-design .group-enhanced .txt2',{
    //     scrollTrigger:{
    //         trigger:".sc-design .group-enhanced .text-wrap",
    //         start:"100% 60%",
    //         end:"bottom bottom",
    //         scrub:1,
    //         //markers:true,
    //     },
    //     opacity:0.999,
    //     y:0,
    // }).to('.sc-design .group-enhanced .txt3',{
    //     scrollTrigger:{
    //         trigger:".sc-design .group-enhanced .text-wrap",
    //         start:"100% top",
    //         end:"bottom bottom",
    //         scrub:1,
    //         // markers:true,
    //         stagger:10,
    //     },
    //     opacity:0.999,
    //     y:0,
    // }).to('.sc-design .group-enhanced .txt4',{
    //     scrollTrigger:{
    //         trigger:".sc-design .group-enhanced .sticky-wrapper",
    //         start:"180% top",
    //         end:"220% bottom",
    //         scrub:1,
    //         //markers:true,
    //         stagger:10,
    //     },
    //     opacity:0.999,
    //     y:0,
    // })



let h = $('.sc-design .group-enhanced .img-wrap .img-top img').height() - 250;
$('.sc-design .group-enhanced .sticky-wrapper').css('height',h);
$('[data-animate]').each(function(index,el){   
    yVal = $(this).data('animate');
    console.log(yVal);
    elClass = $(this).attr("class");
    console.log(elClass);

    ymove =  gsap.timeline({
        defaults:{
            scrollTrigger:{
                trigger:el,
                start:"-30% top",
                end:"bottom top",
                //markers:true,
                scrub:1,
            },
            y:0,
        }
    })
    ymove.to('.'+elClass+' .ymove',{
        
    })
})

    $(document).on("click",'.wrap-control .play',function(){
        let video = $(this).closest(".video-area").find('video');
        video.get(0).play();
        $(this).addClass('paused').removeClass('play').find('.blind').text('정지');
        // let video = $("").get(0);
    });

    $(document).on("click", '.wrap-control .paused',function(){
        let video1 = $(this).closest(".video-area").find('video');
        $(this).addClass('play').removeClass('paused').find('.blind').text('재생');
        video1.get(0).pause();
    });
    

    const color = ['silver', 'gray', 'blue', 'pink', 'green'];
    const blind = ['실버', '스페이스 그레이', '스카이 블루', '핑크', '그린'];

    var slide1 = new Swiper(".front-swiper", {
        loop:true,
        autoplay: {delay: 3000,
            disableOnInteraction: false,
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
            renderBullet: function (index, className) {
                return '<li class="' + className + '"><button class="' + (color[index]) + '"><span class="ic-color"></span><span class="blind">' + (blind[index]) + '</span></button></li>';
                }
        },
    })
    var slide2 = new Swiper(".side-swiper", {
        loop:true,
        effect:'fade',
    })


    slide1.controller.control = slide2;
    // slide2.controller.control = slide1;








    $('.color-swiper-wrap .btn-control').click(function(){
        if($(this).hasClass('play')){
            // 자동재생하고싶다.
            $(this).addClass('paused').removeClass('play').find('.blind').text('정지');
            slide1.autoplay.start();
            slide2.autoplay.start();
        }else{
            $(this).addClass('play').removeClass('paused').find('.blind').text('재생');
            // 정지
            slide1.autoplay.stop();
            slide2.autoplay.stop();
        }
    })




    soundEn = gsap.timeline({
        scrollTrigger:{
            trigger:".sc-sound .text-area",
            start:"0% 0%",
            end:"+=500%",
            scrub:1,
            // stagger:5,
            // markers:true,
            pin:true,
        },
    })
    .addLabel('a')
    .to('.sc-sound .group-enhanced .img1',{
        opacity:0,
    },'a')
    .to('.sc-sound .group-enhanced .img2',{
        opacity:1,
    },'a')
    .to('.sc-sound .text-item.text1',{
        opacity:1
    },'a')



    .addLabel('b')
    .to('.sc-sound .group-enhanced .img3',{
        opacity:1,
    },'b')
    .to('.sc-sound .text-item.text1',{
        opacity:0,
        yPercent:-10
    },'b')
    .to('.sc-sound .text-item.text2',{
        opacity:1,
    },'b')



    
    .to('.sc-sound .group-enhanced .img3',{
        opacity:0,
    })
    
    .to('.sc-sound .group-enhanced .img4',{
        opacity:1,
    })





    soundEn2 = gsap.timeline({
        defaults:{
            scrollTrigger:{
                trigger:".sc-sound .text-area",
                start:"0% 0%",
                end:"+=500%",
                scrub:1,
                // stagger:5,
                // markers:true,
                pin:true,
            },
        }
    })
    soundEn2.to('.sc-sound .group-enhanced .img-wrap',{
      yPercent:-10
    })


    soundEn3 = gsap.timeline({
        defaults:{
            scrollTrigger:{
                trigger:".sc-sound .text-area",
                start:"0% 0%",
                end:"+=500%",
                scrub:1,
                // stagger:5,
                // markers:true,
                pin:true,
            },
        }
    })



})