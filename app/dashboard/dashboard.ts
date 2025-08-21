import { Component, ElementRef, ViewChild } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NgxSliderModule, Options } from '@angular-slider/ngx-slider';
import Swiper from 'swiper';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

@Component({
  selector: 'app-dashboard',
  imports: [
    RouterModule,
    NgxSliderModule
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {


  @ViewChild('swiperRef') swiperRef!: ElementRef;
  swiper!: Swiper;

  ngAfterViewInit(): void {
 this.swiper = new Swiper(this.swiperRef.nativeElement, {
      direction: 'horizontal',
      loop: true,
      pagination: {
        el: '.swiper-pagination',
        clickable: true
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      scrollbar: {
        el: '.swiper-scrollbar',
      },
      autoplay: {
        delay: 1000,   // 3 seconds
        disableOnInteraction: false, // keep autoplay even after manual swipe
      },
      freeMode: true,
    });
  }

  slideNextImage() {
    this.swiper.slideNext();
  }

  slidePrevImage(){
    this.swiper.slidePrev();
  }
}
