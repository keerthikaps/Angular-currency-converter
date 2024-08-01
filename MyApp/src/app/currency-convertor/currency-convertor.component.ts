import { Component, OnInit, AfterViewInit, ViewChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-currency-convertor',
  templateUrl: './currency-convertor.component.html',
  styleUrls: ['./currency-convertor.component.css']
})
export class CurrencyConvertorComponent implements OnInit, AfterViewInit {
  @ViewChild('curItem1') curItem1!: ElementRef<HTMLSelectElement>;
  @ViewChild('curItem2') curItem2!: ElementRef<HTMLSelectElement>;
  @ViewChild('curInput1') curInput1!: ElementRef<HTMLInputElement>;
  @ViewChild('curInput2') curInput2!: ElementRef<HTMLInputElement>;
  @ViewChild('rateBox') rateBox!: ElementRef<HTMLParagraphElement>;
  @ViewChild('changeBtn') changeBtn!: ElementRef<HTMLElement>;

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    this.listeners();
    this.calc();
  }

  calc(): void {
    const curItem1Value = this.curItem1.nativeElement.value;
    const curItem2Value = this.curItem2.nativeElement.value;

    fetch(`https://api.exchangerate-api.com/v4/latest/${curItem1Value}`)
      .then((res) => res.json())
      .then((data) => {
        const rate = data.rates[curItem2Value];

        this.rateBox.nativeElement.textContent = `1 ${curItem1Value} = ${rate.toFixed(4)} ${curItem2Value}`;

        this.curInput2.nativeElement.value = (parseFloat(this.curInput1.nativeElement.value) * rate).toFixed(2);
      });
  }

  listeners(): void {
    this.curItem1.nativeElement.addEventListener('change', () => this.calc());
    this.curItem2.nativeElement.addEventListener('change', () => this.calc());
    this.curInput1.nativeElement.addEventListener('input', () => this.calc());
    this.curInput2.nativeElement.addEventListener('input', () => this.calc());

    this.changeBtn.nativeElement.addEventListener('click', () => {
      const temp = this.curItem1.nativeElement.value;
      this.curItem1.nativeElement.value = this.curItem2.nativeElement.value;
      this.curItem2.nativeElement.value = temp;
      this.calc();
      this.changeBtn.nativeElement.classList.toggle('rotate-btn');
    });
  }
}
