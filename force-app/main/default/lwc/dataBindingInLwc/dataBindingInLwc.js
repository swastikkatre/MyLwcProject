import { LightningElement } from 'lwc';

export default class dataBindingInLwc extends LightningElement {

 Num1 = 0;
 Num2 = 0;
 result = 0;

 handlerchange1(event){
    this.Num1 = parseInt(event.target.value);
 }

 handlerchange2(event){
    this.Num2 = parseInt(event.target.value);
 }

 sum(){
    this.result = this.Num1 + this.Num2;
}
sub(){
    this.result = this.Num1 - this.Num2;
}
mul(){
    this.result = this.Num1 * this.Num2;
}
div(){
    this.result = this.Num1 / this.Num2;
}
}